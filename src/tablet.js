// Tablet app (tablet/index.html): sign in once, then the walk-up screen fills the window.
// Works with a Tablet account, or with an administrator/dispatcher account for trying it out.
import { sb, state, roles, loadContext } from './lib/api.js';
import { brandLogo } from './lib/app.js';
import { html, setHtml, $, on } from './lib/dom.js';
import { errorState } from './components/ui.js';

let cleanup = null;
let starting = false;
let recovering = false;

// The tablet's shortcut can carry its login after '#' (…/tablet/#login=EMAIL&pw=PASSWORD), so it signs itself in
// every time it starts: Edge's kiosk mode forgets the login when it closes. The part after '#' is never sent
// to any server; it is read once and removed from the address.
const shortcutLogin = (() => {
  const p = new URLSearchParams(location.hash.replace(/^#/, ''));
  const email = p.get('login'), password = p.get('pw');
  if (!email || !password) return null;
  history.replaceState(null, '', location.pathname + location.search);
  return { email, password };
})();
let triedShortcutLogin = false;

function stop() {
  if (cleanup) { try { cleanup(); } catch { /* ignore */ } cleanup = null; }
}

function message(title, text) {
  setHtml(document.body, html`<div class="auth-wrap"><div class="card auth-card">
    <h1>${title}</h1><p>${text}</p>
    <button class="btn btn-block" data-action="sign-out">Sign out</button></div></div>`);
  $('[data-action=sign-out]').onclick = () => sb.auth.signOut();
}

// Same sign-in screen as the main site: sign in, create an (invited) account, or reset a password.
async function showSignIn() {
  stop();
  const mod = await import('./pages/login.js');
  mod.render(document.body, { brand: brandLogo('brand-logo', 'Kvisa') });
}

async function start() {
  try {
    await loadContext();
  } catch (err) {
    setHtml(document.body, html`<div class="auth-wrap"><div class="card">${errorState(err)}</div></div>`);
    on(document.body, 'click', '[data-action=reload]', () => location.reload());
    return;
  }
  if (!state.ctx || !state.ctx.active) return message('Account not active', 'Ask a Kvisa administrator to activate this account.');
  if (!roles.kiosk && !roles.staff) {
    return message('Not a tablet account', 'This account cannot run the tablet. Sign in with the tablet account, or an administrator or dispatcher account.');
  }
  const mod = await import('./pages/kiosk.js');
  stop();
  cleanup = mod.render(document.body);
}

// A swipe in from the left edge is the browser's "back", which would leave the app. Keep one extra history
// entry on top of this page, so "back" only steps onto it and stays here. Browsers skip entries added without a
// tap when going back, so the entry is put back on every tap.
function keepHistoryGuard() {
  if (!history.state || !history.state.kvisaGuard) history.pushState({ kvisaGuard: true }, '', location.href);
}
document.addEventListener('pointerdown', keepHistoryGuard, true);
window.addEventListener('popstate', keepHistoryGuard);

// New versions: every minute, compare the published version.txt with the one this page started with; when it
// changed, reload, but only while nobody is using the tablet (welcome screen or sign-in screen).
const UPDATE_CHECK_MS = window.KVISA_UPDATE_CHECK_MS || 60 * 1000;   // tests shorten it
let startedVersion = null;
async function publishedVersion() {
  try {
    const r = await fetch(`../version.txt?t=${Date.now()}`, { cache: 'no-store' });
    return r.ok ? (await r.text()).trim() : null;
  } catch { return null; }   // offline: try again next time
}
publishedVersion().then((v) => { startedVersion = v; });
setInterval(async () => {
  const v = await publishedVersion();
  if (!v || !startedVersion) { startedVersion = startedVersion || v; return; }
  const idle = document.querySelector('.kiosk[data-screen=welcome]') || document.querySelector('.auth-card');
  if (v !== startedVersion && idle && !document.querySelector('.modal-overlay')) location.reload();
}, UPDATE_CHECK_MS);

// Supabase calls must not be awaited inside this callback, so work is deferred with setTimeout.
sb.auth.onAuthStateChange((event, session) => {
  state.session = session;
  setTimeout(async () => {
    if (event === 'PASSWORD_RECOVERY') {
      recovering = true;
      stop();
      const m = await import('./pages/login.js');
      m.renderReset(document.body, () => { recovering = false; start(); });
      return;
    }
    if (recovering) return;
    if (!session) {
      state.ctx = null;
      if (shortcutLogin && !triedShortcutLogin) {
        triedShortcutLogin = true;
        const { error } = await sb.auth.signInWithPassword(shortcutLogin);
        if (!error) return;   // the SIGNED_IN event starts the tablet screen
      }
      showSignIn();
      return;
    }
    if ((event === 'INITIAL_SESSION' || event === 'SIGNED_IN') && !state.ctx && !starting) {
      starting = true;
      try { await start(); } finally { starting = false; }
    }
  }, 0);
});
