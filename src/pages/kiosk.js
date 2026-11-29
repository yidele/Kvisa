// Walk-up tablet screens:
//   welcome (language) → how it works → details → label preview → (confirm & print) → completed
//                      → "I have an ID number" (ID + last 4 phone digits) → waiting / picked up, cancel while waiting
// Full screen, no navigation to the rest of Kvisa, returns to the welcome screen when left alone.
import { sb, rpc, state, settings } from '../lib/api.js';
import { html, raw, setHtml, $, on } from '../lib/dom.js';
import { orderNo, fmtDate, friendlyError } from '../lib/format.js';
import { TEXT, LANGS, LABEL_SIZES, checkDropOff, checkLookup, labelPages, hebrewDate, dropOffDays, dayText } from '../lib/kiosk.js';
import { APP_NAME } from '../config.js';
import { LOGO, LOGO_WHITE, LOGO_FULL_WHITE } from '../lib/app.js';
import { attachKeyboard } from '../components/kioskKeyboard.js';

// Seconds without a touch before a screen goes back to the welcome screen.
const IDLE = { info: 60, form: 120, preview: 120, lookup: 90, status: 90 };
const DONE_SECONDS = 90;      // the completed screen counts down visibly, then starts over

const newKey = () => (crypto.randomUUID ? crypto.randomUUID()
  : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)));
const blankForm = () => ({ first: '', middle: '', last: '', phone: '', israel: '', bags: 1 });

// Boxes typed with the in-app keyboard: read-only to the browser, so the Windows keyboard never opens.
const KB = Object.fromEntries(['name', 'phone', 'digits'].map((k) => [k, raw(`data-kbd="${k}" readonly inputmode="none"`)]));

// See-through bubbles rising behind the welcome screen: [left %, size px, seconds to rise, delay s].
const BUBBLES = [[6, 90, 15, 0], [14, 28, 10, 3], [22, 56, 13, 7], [31, 18, 9, 1], [38, 120, 19, 5], [47, 34, 11, 9],
  [55, 70, 16, 2], [63, 22, 8, 6], [71, 100, 18, 10], [79, 40, 12, 4], [86, 26, 9, 8], [93, 64, 14, 1], [10, 46, 12, 11],
  [42, 24, 10, 13], [67, 52, 15, 12], [89, 140, 22, 6]];
const BUBBLES_HTML = raw(`<div class="kiosk-bubbles" aria-hidden="true">${BUBBLES.map(([x, s, d, w]) =>
  `<span style="left:${x}%;width:${s}px;height:${s}px;animation-duration:${d}s;animation-delay:-${w}s"></span>`).join('')}</div>`);

const svg = (cls, body) => raw(`<svg class="kiosk-ic-line ${cls}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`);
const ICON_NOCALL = svg('', '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><path d="M22 2 2 22"/>');
const ICON_CLOCK = svg('', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>');
const ICON_ALERT = svg('', '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>');
const ICON_TAG = svg('', '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.5"/>');
const ICON_RECEIPT = svg('', '<path d="M5 2v20l2-1.2 2 1.2 2-1.2 2 1.2 2-1.2 2 1.2 2-1.2V2l-2 1.2L15 2l-2 1.2L11 2 9 3.2 7 2Z"/><path d="M15.5 8h-7M15.5 12h-7M12.5 16h-4"/>');
const ICON_PRINT = svg('', '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>');
const ICON_ID = raw('<svg class="kiosk-ic sm" viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="11" width="36" height="26" rx="4"/><path d="M13 20h10M13 27h16M33 20h2"/></svg>');

// Leaving the screen (5 taps on the logo) asks for the signed-in account's password, then closes the app.
export function render(container) {
  const s = settings();
  const org = s.org_name || APP_NAME;
  const maxBags = s.kiosk_max_bags || 20;
  const labelSize = s.label_size || '4x6';
  let lang = 'he';
  let screen = 'welcome';
  let form = blankForm();
  let errors = {};
  let banner = '';
  let busy = false;
  let result = null;        // the drop-off just made
  let requestKey = newKey();
  let lookupForm = { id: '', last4: '' };
  let found = null;         // the drop-off found by ID
  let confirmingCancel = false;
  let lastActivity = Date.now();
  let doneLeft = 0;
  let taps = [];
  const t = () => TEXT[lang];
  const dir = () => LANGS[lang].dir;

  setHtml(container, html`<div class="kiosk"><div class="kiosk-screen"></div></div><div id="kiosk-print" aria-hidden="true"></div>`);
  const shell = $('.kiosk', container);
  const body = $('.kiosk-screen', container);
  const printArea = $('#kiosk-print', container);
  const pageStyle = document.createElement('style');
  const sizes = LABEL_SIZES[labelSize] || LABEL_SIZES['4x6'];
  pageStyle.textContent = `@page { size: ${sizes.css}; margin: 0; } @page receipt { size: ${sizes.receipt}; margin: 0; }`;
  document.head.appendChild(pageStyle);
  document.body.classList.add('kiosk-mode');
  const kb = attachKeyboard(shell, { text: () => TEXT[lang], lettersFor: () => (lang === 'en' ? 'en' : 'he') });

  // ---------------- screens ----------------
  const head = (backTo) => html`<header class="kiosk-head">
    <button type="button" class="kiosk-logo" data-k="logo" aria-label="${org}"><img src="${LOGO_WHITE}" alt=""></button>
    ${backTo ? html`<button type="button" class="btn kiosk-back" data-go="${backTo}">${dir() === 'rtl' ? '→' : '←'} ${t().back}</button>` : ''}
  </header>`;
  const err = (k) => (errors[k] ? html`<small class="kiosk-err" id="err-${k}">${errors[k]}</small>` : '');
  const inv = (k) => (errors[k] ? raw(`aria-invalid="true" aria-describedby="err-${k}"`) : '');
  const bannerBox = () => (banner ? html`<div class="notice notice-error" role="alert">${banner}</div>` : '');
  const when = (v) => fmtDate(v, s.time_zone);

  // the two little cards on the preview and completed screens: one for the bag labels, one for the receipt
  const card = (cls, title, icon, no, foot, note) => html`<div class="kiosk-pcard ${cls}">
    <div class="kiosk-pcard-box"><span class="kiosk-pcard-title">${title}</span>${icon}<span class="kiosk-pcard-no" dir="ltr">${no}</span>
      <span class="kiosk-pcard-foot">${foot}</span></div><span class="kiosk-pcard-note">${note}</span></div>`;
  const cards = (no, bags) => html`<div class="kiosk-pcards">
    ${card('bag', t().cardBag, ICON_TAG, no === null ? 'K-····' : orderNo(no), t().bagOf(1, bags), t().cardBagNote)}
    ${card('receipt', t().cardReceipt, ICON_RECEIPT, no === null ? '····' : `ID ${no}`, t().bagsN(bags), t().cardReceiptNote)}</div>`;

  const screens = {
    welcome: () => html`${BUBBLES_HTML}<div class="kiosk-welcome">
      <button type="button" class="kiosk-brand" data-k="logo" aria-label="${org}"><img class="kiosk-mark" src="${LOGO_FULL_WHITE}" alt=""></button>
      <div class="kiosk-langs">${Object.entries(LANGS).map(([k, l]) =>
        html`<button type="button" class="kiosk-lang-btn" data-lang="${k}" lang="${k}" dir="${l.dir}">${l.name}</button>`)}</div>
    </div>`,

    info: () => html`${head('welcome')}<div class="kiosk-body"><section class="kiosk-card kiosk-info-page">
      <div class="kiosk-info-top"><h1>${t().infoTitle}</h1><p class="kiosk-sub">${t().infoIntro}</p></div>
      <div class="kiosk-info-grid">
        <ol class="kiosk-how">${t().infoSteps.map(([title, text], i) => html`<li><span class="kiosk-how-no" aria-hidden="true">${i + 1}</span><span><strong>${title}</strong><small>${text}</small></span></li>`)}</ol>
        <div class="kiosk-info-side">
          <div class="kiosk-nocall"><strong>${ICON_NOCALL}${t().infoNoCallTitle}</strong><p>${t().infoNoCall}</p><p class="kiosk-nocall-sub">${t().infoNoCallSub}</p></div>
          <div class="kiosk-times"><strong>${ICON_CLOCK}${t().infoTimesTitle}</strong><ul>${t().infoTimes.map((x) => html`<li>${x}</li>`)}</ul></div>
          <div class="kiosk-keep"><strong>${ICON_ALERT}${t().infoKeepTitle}</strong><p>${t().infoKeepQ}</p><p>${t().infoKeep}</p></div>
        </div>
      </div>
      <div class="kiosk-info-actions">
        <button type="button" class="btn btn-primary btn-lg btn-block kiosk-submit" data-go="form">${t().start} <span aria-hidden="true">${dir() === 'rtl' ? '←' : '→'}</span></button>
        <button type="button" class="kiosk-idlink" data-go="lookup">${ICON_ID}<span><strong>${t().haveId}</strong><small>${t().haveIdSub}</small></span></button>
      </div>
      <p class="kiosk-note">${t().infoNoteLabel} ${t().infoNote}<strong>${t().infoThanks}</strong></p>
    </section></div>`,

    form: () => html`${head('info')}<div class="kiosk-body"><form class="kiosk-card" data-form="dropoff" novalidate autocomplete="off">
      <h1>${t().formTitle}</h1>
      ${bannerBox()}
      <div class="kiosk-names">
        <label class="field kiosk-field"><span>${t().first}</span>
          <input name="first" value="${form.first}" maxlength="40" ${KB.name} dir="auto" ${inv('first')}>${err('first')}</label>
        <label class="field kiosk-field"><span>${t().middle} <small class="muted">${t().optional}</small></span>
          <input name="middle" value="${form.middle}" maxlength="40" ${KB.name} dir="auto"></label>
        <label class="field kiosk-field"><span>${t().last}</span>
          <input name="last" value="${form.last}" maxlength="40" ${KB.name} dir="auto" ${inv('last')}>${err('last')}</label>
      </div>
      <div class="kiosk-phones">
        <label class="field kiosk-field"><span>${t().phoneHere}</span>
          <input name="phone" value="${form.phone}" maxlength="25" ${KB.phone} dir="ltr" ${inv('phone')}>${err('phone')}</label>
        <label class="field kiosk-field"><span>${t().phoneIsrael}</span>
          <input name="israel" value="${form.israel}" maxlength="30" ${KB.phone} dir="ltr"></label>
      </div>
      <div class="field kiosk-field"><span id="bags-label">${t().bags}</span>
        <div class="kiosk-stepper" role="group" aria-labelledby="bags-label">
          <button type="button" class="btn" data-k="less" aria-label="${t().less}">−</button>
          <output class="kiosk-bags" aria-live="polite">${form.bags}</output>
          <button type="button" class="btn" data-k="more" aria-label="${t().more}">+</button>
        </div>${err('bags')}</div>
      <button type="submit" class="btn btn-primary btn-lg btn-block kiosk-submit">${t().next}</button>
    </form></div>`,

    preview: () => html`${head('form')}<div class="kiosk-body"><section class="kiosk-card kiosk-labels">
      <h1>${t().previewTitle}</h1>
      ${bannerBox()}
      <p class="kiosk-sub">${t().previewText(form.bags)}</p>
      ${cards(null, form.bags)}
      <div class="kiosk-actions">
        <button type="button" class="btn btn-lg" data-go="form">${t().edit}</button>
        <button type="button" class="btn btn-lg btn-primary" data-k="confirm" ${busy ? raw('disabled') : ''}>${busy ? t().sending : t().confirm}</button>
      </div></section></div>`,

    done: () => html`${head(null)}<div class="kiosk-body"><section class="kiosk-card kiosk-summary" aria-live="polite">
      <div class="kiosk-check" aria-hidden="true">✓</div>
      <h1>${t().doneTitle}</h1>
      <p class="kiosk-printing"><span class="spinner"></span>${t().printing}</p>
      ${cards(result.order_no, result.bags)}
      <div class="kiosk-leave"><strong>${t().beforeLeave}</strong>
        <ol class="kiosk-how">${t().leaveSteps.map((x, i) => html`<li><span class="kiosk-how-no" aria-hidden="true">${i + 1}</span><span>${x}</span></li>`)}</ol></div>
      <div class="kiosk-nocall"><strong>${ICON_NOCALL}${t().infoNoCallTitle}</strong><p>${t().doneNoCall}</p><p class="kiosk-nocall-sub">${t().infoNoCallSub}</p></div>
      <div class="kiosk-idbox"><span>${t().yourId}</span><div class="kiosk-orderno" dir="ltr">${result.order_no}</div>
        <small><bdi>${result.name}</bdi> · ${t().bagsN(result.bags)} · ${dayText(dropOffDays(result.created_at, s.time_zone).dropOff, lang, 'day')}</small></div>
      <div class="kiosk-keep"><strong>${ICON_ALERT}${t().doneWarnQ}</strong><p>${t().doneWarn}</p></div>
      <div class="kiosk-actions">
        <button type="button" class="btn btn-lg" data-k="print">${ICON_PRINT}${t().printAgain}</button>
        <button type="button" class="btn btn-lg btn-primary" data-go="welcome">${t().finish} ✓</button>
      </div>
      <p class="muted kiosk-countdown">${t().resetIn(doneLeft)}</p>
    </section></div>`,

    lookup: () => html`${head('info')}<div class="kiosk-body"><form class="kiosk-card" data-form="lookup" novalidate autocomplete="off">
      <h1>${t().lookupTitle}</h1>
      ${bannerBox()}
      <label class="field kiosk-field"><span>${t().idLabel}</span>
        <input name="id" value="${lookupForm.id}" maxlength="9" ${KB.digits} dir="ltr" ${inv('id')}>${err('id')}</label>
      <label class="field kiosk-field"><span>${t().last4}</span>
        <input name="last4" value="${lookupForm.last4}" maxlength="4" ${KB.digits} dir="ltr" ${inv('last4')}>${err('last4')}</label>
      <button type="submit" class="btn btn-primary btn-lg btn-block kiosk-submit" ${busy ? raw('disabled') : ''}>${busy ? t().sending : t().find}</button>
    </form></div>`,

    status: () => html`${head('lookup')}<div class="kiosk-body"><section class="kiosk-card kiosk-status">
      <h1>${t().statusTitle}</h1>
      ${bannerBox()}
      <div class="kiosk-found">
        <div class="kiosk-found-head"><span dir="ltr">ID ${found.order_no}</span><span>${t().bagsN(found.bags)} · ${when(found.created_at)}</span></div>
        <p class="kiosk-state ${found.state}">${t()['state_' + found.state]}</p>
        ${found.state === 'waiting' ? html`<p class="kiosk-sub">${t().waitingNote}</p>` : ''}
        ${found.state === 'picked_up' ? html`<p class="kiosk-sub">${t().pickedNote}</p>` : ''}
        ${found.state === 'cancelled' && found.justCancelled ? html`<p class="kiosk-sub">${t().cancelledMsg}</p>` : ''}
      </div>
      ${found.can_cancel ? (confirmingCancel ? html`<div class="kiosk-confirm">
          <strong>${t().confirmCancelTitle}</strong><span>${t().confirmCancelText}</span>
          <div class="kiosk-actions">
            <button type="button" class="btn btn-lg" data-k="keep">${t().noKeep}</button>
            <button type="button" class="btn btn-lg btn-danger" data-k="cancel-yes" ${busy ? raw('disabled') : ''}>${busy ? t().sending : t().yesCancel}</button>
          </div></div>`
        : html`<button type="button" class="btn btn-lg btn-block kiosk-cancel" data-k="cancel-ask">${t().cancelBtn}</button>`) : ''}
      <button type="button" class="btn btn-lg btn-primary kiosk-finish" data-go="welcome">${t().finish}</button>
    </section></div>`,
  };

  function draw() {
    shell.setAttribute('dir', screen === 'welcome' ? 'ltr' : dir());
    shell.setAttribute('lang', screen === 'welcome' ? 'en' : lang);
    shell.dataset.screen = screen;
    setHtml(body, screens[screen]());
    const first = $('input[aria-invalid=true]', body);
    if (first) kb.open(first); else kb.refresh();
  }

  function go(next) {
    readForms();
    errors = {}; banner = ''; confirmingCancel = false;
    kb.close();
    if (next === 'welcome') { reset(); return; }
    if (next === 'lookup' && screen !== 'status') { lookupForm = { id: '', last4: '' }; }
    if (next === 'done') doneLeft = DONE_SECONDS;
    screen = next;
    lastActivity = Date.now();
    draw();
    window.scrollTo(0, 0);
  }

  function readForms() {
    const f = $('form[data-form=dropoff]', body);
    if (f) form = { ...form, first: f.elements.first.value, middle: f.elements.middle.value, last: f.elements.last.value,
      phone: f.elements.phone.value, israel: f.elements.israel.value };
    const lf = $('form[data-form=lookup]', body);
    if (lf) lookupForm = { id: lf.elements.id.value, last4: lf.elements.last4.value };
  }

  function reset() {
    kb.close();
    screen = 'welcome'; lang = 'he';
    form = blankForm(); lookupForm = { id: '', last4: '' }; found = null; confirmingCancel = false;
    result = null; errors = {}; banner = ''; busy = false;
    requestKey = newKey();
    setHtml(printArea, '');
    draw();
  }

  // One label per bag, then one receipt for the person, all in the person's language. A bag label has the ID
  // in big with his name in small, the drop-off, pickup and expected return days, and Kvisa's number (never
  // his own). The receipt has his ID, name and phone, the expected return, how to cancel, and Kvisa's number.
  function renderLabels() {
    const r = result;
    const tl = TEXT[lang];
    const d = dropOffDays(r.created_at, s.time_zone);
    const day = (iso) => dayText(iso, lang, 'short');
    const row = (k, v) => html`<div class="k-row"><span>${k}</span><b>${v}</b></div>`;
    const top = (sub) => html`<div class="k-top"><img class="k-logo" src="${LOGO}" alt="${org}"><div class="k-sub">${sub}</div></div>`;
    const phone = s.org_phone ? html`<div class="k-phone" dir="ltr">${s.org_phone}</div>` : '';
    setHtml(printArea, html`${labelPages(r.bags).map((p) => html`<div class="k-label bag" data-size="${labelSize}" dir="${LANGS[lang].dir}" lang="${lang}">
      ${top(tl.lbBag)}
      <div class="k-mid"><div class="k-cap">${tl.lbId}</div><div class="k-label-no" dir="ltr">${orderNo(r.order_no)}</div>
        <div class="k-name" dir="auto">${r.name}</div></div>
      <div class="k-box k-bagof">${tl.bagOf(p.index, p.of)}</div>
      <div class="k-rows">${row(tl.lbDropOff, day(d.dropOff))}${row(tl.lbPickup, day(d.pickup))}${row(tl.lbReturn, day(d.ret))}</div>
      <div class="k-foot"><div class="k-strong">${tl.lbKeepOn}</div>${phone}</div>
    </div>`)}<div class="k-label receipt" data-size="${labelSize}" dir="${LANGS[lang].dir}" lang="${lang}">
      ${top(tl.rcTitle)}
      <div class="k-mid"><div class="k-cap">${tl.rcId}</div><div class="k-label-no" dir="ltr">${r.order_no}</div></div>
      <div class="k-rows">${row(tl.rcName, html`<bdi>${r.name}</bdi>`)}${row(tl.rcPhone, html`<span dir="ltr">${r.phone}</span>`)}
        ${row(tl.rcBags, r.bags)}${row(tl.lbDropOff, day(d.dropOff))}${lang === 'en' ? '' : row(tl.rcHebDate, hebrewDate(r.created_at, s.time_zone))}</div>
      <div class="k-box k-return"><div class="k-cap">${tl.rcReturn}</div><div class="k-big">${dayText(d.ret, lang, 'long')}</div></div>
      <div class="k-box k-nocall">${ICON_NOCALL}<div class="k-big">${tl.infoNoCallTitle}</div><div class="k-small">${tl.rcNoCall}</div></div>
      <div class="k-keep"><div class="k-strong">${tl.rcKeep}</div><div class="k-keepq">${tl.rcKeepQ}</div><div class="k-small">${tl.rcCancel}</div></div>
      <div class="k-foot"><div class="k-cap">${tl.rcContact}</div>${phone}<div class="k-strong">${tl.infoThanks}</div></div>
    </div>`);
  }

  // print once the logo on the labels has loaded
  async function printLabels() {
    await Promise.all([...printArea.querySelectorAll('img')].map((img) => (img.complete ? null
      : new Promise((done) => { img.onload = done; img.onerror = done; setTimeout(done, 3000); }))));
    setTimeout(() => window.print(), 150);
  }

  function failed(e) {
    const msg = friendlyError(e.raw || e);
    return /reach the server/.test(msg) || !navigator.onLine ? t().errOffline : `${t().errServer} (${msg})`;
  }

  function toPreview() {
    readForms();
    const c = checkDropOff(form, maxBags, lang);
    errors = c.errors; banner = '';
    if (!c.ok) { draw(); return; }
    form = { ...form, ...c.value };
    go('preview');
  }

  async function confirmAndPrint() {
    busy = true; banner = ''; draw();
    try {
      result = await rpc('kiosk_submit', { p_first: form.first, p_middle: form.middle, p_last: form.last,
        p_phone: form.phone, p_israel_phone: form.israel, p_bags: form.bags, p_request_key: requestKey });
      busy = false;
      renderLabels();
      go('done');
      printLabels();
    } catch (e) {
      // keep the same request key: a retry after a lost reply must not create a second order
      busy = false;
      banner = failed(e);
      draw();
    }
  }

  async function lookUp() {
    readForms();
    const c = checkLookup(lookupForm, lang);
    errors = c.errors; banner = '';
    if (!c.ok) { draw(); return; }
    busy = true; draw();
    try {
      found = await rpc('kiosk_lookup', { p_order_no: c.value.id, p_last4: c.value.last4 });
      found.last4 = c.value.last4;
      busy = false;
      go('status');
    } catch (e) {
      busy = false;
      banner = /KVISA_NOT_FOUND/.test(String(e.raw?.message || e.message)) ? t().notFound : failed(e);
      draw();
    }
  }

  async function cancelDropOff() {
    busy = true; draw();
    try {
      await rpc('kiosk_cancel', { p_order_no: found.order_no, p_last4: found.last4 });
      found = { ...found, state: 'cancelled', can_cancel: false, justCancelled: true };
    } catch (e) {
      banner = failed(e);
    } finally {
      busy = false; confirmingCancel = false;
      draw();
    }
  }

  async function exitTablet() {
    kb.close();
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.setAttribute('dir', 'ltr');   // for the office, always in English
    setHtml(overlay, html`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="kx-title"><form class="modal-form" novalidate>
      <header class="modal-head"><h2 id="kx-title">Leave tablet mode</h2></header>
      <div class="modal-body"><p>Type the tablet account's password to close the app.</p>
        <label class="field"><span>Password</span><input name="password" type="password" autocomplete="current-password"></label></div>
      <div class="form-error" role="alert" hidden></div>
      <footer class="modal-foot"><button type="button" class="btn" data-x="cancel">Cancel</button>
        <button type="submit" class="btn btn-danger">Leave</button></footer></form></div>`);
    container.appendChild(overlay);
    const f = $('form', overlay);
    f.elements.password.focus();
    $('[data-x=cancel]', overlay).onclick = () => overlay.remove();
    f.onsubmit = async (e) => {
      e.preventDefault();
      const { error } = await sb.auth.signInWithPassword({ email: state.ctx.email, password: f.elements.password.value });
      if (error) { const box = $('.form-error', overlay); box.textContent = 'Wrong password.'; box.hidden = false; return; }
      overlay.remove();
      // Close the browser window (the tablet opens it full screen with nothing else), which leaves the
      // tablet on the Windows desktop and keeps the login. If the browser refuses, sign out instead.
      window.close();
      setTimeout(() => { if (!window.closed) sb.auth.signOut(); }, 600);
    };
  }

  const offs = [
    on(container, 'click', '[data-lang]', (e, el) => { lang = el.dataset.lang; go('info'); }),
    on(container, 'click', '[data-go]', (e, el) => go(el.dataset.go)),
    on(container, 'click', '[data-k]', (e, el) => {
      const k = el.dataset.k;
      if (k === 'less' || k === 'more') {
        form.bags = Math.min(maxBags, Math.max(1, form.bags + (k === 'more' ? 1 : -1)));
        $('.kiosk-bags', body).textContent = form.bags;
      } else if (k === 'confirm') { if (!busy) confirmAndPrint(); }
      else if (k === 'print') printLabels();
      else if (k === 'cancel-ask') { confirmingCancel = true; draw(); }
      else if (k === 'keep') { confirmingCancel = false; draw(); }
      else if (k === 'cancel-yes') { if (!busy) cancelDropOff(); }
      else if (k === 'logo') {
        const now = Date.now();
        taps = taps.filter((x) => now - x < 4000).concat(now);
        if (taps.length >= 5) { taps = []; exitTablet(); }
      }
    }),
    // typing into a box clears its "please type…" message
    on(container, 'input', 'input[data-kbd]', (e, el) => {
      if (!errors[el.name]) return;
      delete errors[el.name];
      el.removeAttribute('aria-invalid');
      $(`#err-${el.name}`, body)?.remove();
    }),
    on(container, 'submit', 'form[data-form]', (e, f) => {
      e.preventDefault();
      if (busy) return;
      if (f.dataset.form === 'dropoff') toPreview(); else lookUp();
    }),
  ];
  const touch = () => { lastActivity = Date.now(); };
  ['pointerdown', 'keydown', 'input'].forEach((ev) => container.addEventListener(ev, touch));

  const timer = setInterval(() => {
    if (screen === 'welcome' || busy || document.querySelector('.modal-overlay')) return;
    if (screen === 'done') {
      doneLeft -= 1;
      if (doneLeft <= 0) reset();
      else { const el = $('.kiosk-countdown', body); if (el) el.textContent = t().resetIn(doneLeft); }
      return;
    }
    if (Date.now() - lastActivity > IDLE[screen] * 1000) reset();
  }, 1000);

  // Keep the tablet screen awake while this page is open (where the browser allows it).
  let wake = null;
  const keepAwake = async () => { try { if (document.visibilityState === 'visible' && navigator.wakeLock) wake = await navigator.wakeLock.request('screen'); } catch { /* not allowed */ } };
  document.addEventListener('visibilitychange', keepAwake);
  keepAwake();

  draw();

  return () => {
    clearInterval(timer);
    offs.forEach((off) => off());
    kb.destroy();
    document.removeEventListener('visibilitychange', keepAwake);
    if (wake) wake.release().catch(() => {});
    pageStyle.remove();
    document.body.classList.remove('kiosk-mode');
  };
}
