// Tablet (kiosk) helpers: wording in Hebrew, English and Yiddish, input checks, label sizes.
// Pure — no DOM, no network — unit tested in tests/unit.

export const LANGS = {
  he: { dir: 'rtl', name: 'עברית' },
  en: { dir: 'ltr', name: 'English' },
  yi: { dir: 'rtl', name: 'אידיש' },
};

// Every language has exactly the same keys (checked by a unit test).
// The "how it works" steps are a draft until the organization sends its own wording.
export const TEXT = {
  he: {
    tagline: 'מסירת כביסה',
    kbdNext: 'הבא', kbdDone: 'סיום', kbdSpace: 'רווח',
    bagOf: (i, n) => `שקית ${i} מתוך ${n}`,
    labelPut: 'הדביקו את המדבקה על השקית', receiptTitle: 'קבלה — לשמור!',
    receiptCancel: 'לביטול: בטאבלט, לחצו "יש לי מספר מזהה"',
    back: 'חזרה',
    infoTitle: 'ברוכים הבאים!',
    infoIntro: 'עקבו אחרי השלבים הפשוטים האלה כדי למסור את הכביסה.',
    infoSteps: [
      ['הזינו את הפרטים שלכם', 'מלאו את שמכם, מספרי הטלפון ומספר השקיות שאתם משאירים.'],
      ['אישור והדפסה', 'בדקו את הפרטים ולחצו "אישור והדפסה".'],
      ['קחו את המדבקות והקבלה', 'תודפס מדבקה לכל שקית, וגם קבלה עם המספר המזהה האישי שלכם.'],
      ['הדביקו מדבקה על כל שקית', 'ודאו שעל כל שקית מודבקת היטב המדבקה שלה.'],
      ['השאירו את השקיות בארון', 'שימו את כל השקיות המדובקות בתוך הארון ושמרו את הקבלה.'],
    ],
    infoNoCallTitle: 'אין צורך להתקשר!',
    infoNoCall: 'ברגע שהשארתם את השקיות המדובקות בארון, אנחנו כבר יודעים שהן שם!',
    infoNoCallSub: 'אין צורך בשיחת טלפון או בהודעה.',
    infoTimesTitle: 'זמני איסוף והחזרה',
    infoTimes: [
      'הכביסה נאספת כל יום בסביבות 6:30 בערב.',
      'כביסה שנמסרה אחרי 6:30 בערב תיאסף למחרת.',
      'הכביסה הנקייה חוזרת יומיים אחרי האיסוף.',
    ],
    infoKeepTitle: 'חשוב — שמרו את הקבלה!',
    infoKeepQ: 'לא השארתם את השקיות, או שאתם לוקחים אותן בחזרה?',
    infoKeep: 'לחצו "יש לי מספר מזהה", הקלידו את המספר המזהה ואת 4 הספרות האחרונות של הטלפון, ובטלו את המסירה.',
    infoNoteLabel: 'לתשומת לבכם:', infoNote: 'איננו אחראים על פריטים שאבדו או שנשכחו.', infoThanks: 'תודה רבה!',
    start: 'התחלת מסירת כביסה',
    continue: 'המשך', haveId: 'יש לי מספר מזהה', haveIdSub: 'בדיקה או ביטול של מסירה',
    formTitle: 'הפרטים שלכם',
    first: 'שם פרטי', middle: 'שם אמצעי', optional: '(לא חובה)', last: 'שם משפחה',
    phoneHere: 'מספר טלפון כאן (באמריקה)', phoneIsrael: 'מספר טלפון בארץ ישראל',
    bags: 'כמה שקיות?', less: 'פחות', more: 'עוד', next: 'הצג את המדבקות שלי',
    previewTitle: 'בדקו את המדבקות',
    previewText: (b) => (b === 1 ? 'תקבלו מדבקה אחת לשקית, וקבלה אחת בשבילכם עם המספר המזהה.' : `תקבלו ${b} מדבקות, אחת לכל שקית, וקבלה אחת בשבילכם עם המספר המזהה.`),
    receipt: 'הקבלה שלכם', confirm: 'אישור והדפסה', edit: 'שינוי פרטים', sending: 'שולח…',
    doneTitle: 'הושלם!', printing: 'המדבקות מודפסות עכשיו…',
    stick: (b) => (b === 1 ? 'הדביקו את המדבקה על השקית ושמרו את הקבלה.' : 'הדביקו מדבקה אחת על כל שקית ושמרו את הקבלה.'),
    yourId: 'המספר המזהה שלכם', name: 'שם', bagsCount: 'שקיות', bagsWord: 'שקיות', date: 'תאריך',
    cancelNote: 'אם מסיבה כלשהי אתם לוקחים את השקיות בחזרה, היכנסו עם המספר המזהה ובטלו את המסירה.',
    howLogin: 'בטאבלט הזה: בחרו שפה ואז "יש לי מספר מזהה".',
    printAgain: 'הדפסה חוזרת', finish: 'סיום', resetIn: (s) => `המסך יחזור להתחלה בעוד ${s} שניות`,
    lookupTitle: 'יש לי מספר מזהה',
    idLabel: 'המספר המזהה (על הקבלה)', last4: '4 הספרות האחרונות של מספר הטלפון', find: 'המשך',
    statusTitle: 'המסירה שלכם',
    state_waiting: 'ממתין לאיסוף', state_picked_up: 'נאסף', state_cancelled: 'בוטל', state_returned: 'הוחזר',
    waitingNote: 'השקיות עוד לא נאספו. אם אתם לוקחים אותן בחזרה, בטלו כאן.',
    pickedNote: 'השקיות נאספו. לכל שינוי פנו בבקשה למשרד.',
    cancelBtn: 'ביטול המסירה', confirmCancelTitle: 'לבטל את המסירה?', confirmCancelText: 'הנהג לא יבוא לקחת את השקיות האלה.',
    yesCancel: 'כן, לבטל', noKeep: 'לא, להשאיר', cancelledMsg: 'המסירה בוטלה.',
    errFirst: 'נא להקליד שם פרטי.', errLast: 'נא להקליד שם משפחה.', errPhone: 'נא להקליד מספר טלפון תקין.',
    errBags: (max) => `מספר השקיות חייב להיות בין 1 ל־${max}.`,
    errId: 'נא להקליד את המספר המזהה מהקבלה.', errLast4: 'נא להקליד 4 ספרות.',
    notFound: 'לא מצאנו מסירה עם המספר והספרות האלה. בדקו ונסו שוב.',
    errServer: 'משהו השתבש. נסו שוב, או פנו למשרד.', errOffline: 'אין חיבור לאינטרנט. נסו שוב בעוד רגע.',
  },
  en: {
    tagline: 'Laundry drop-off',
    kbdNext: 'Next', kbdDone: 'Done', kbdSpace: 'space',
    bagOf: (i, n) => `Bag ${i} of ${n}`,
    labelPut: 'Put this label on your bag', receiptTitle: 'RECEIPT — KEEP THIS',
    receiptCancel: 'To cancel: on the tablet, tap "I have an ID number"',
    back: 'Back',
    infoTitle: 'Welcome!',
    infoIntro: 'Follow these simple steps to drop off your laundry.',
    infoSteps: [
      ['Enter your information', 'Fill in your name, phone numbers and the number of bags you are leaving.'],
      ['Confirm & print', 'Review your information and press "Confirm & print."'],
      ['Collect your labels & receipt', 'One label will print for each bag, plus a receipt with your personal ID number.'],
      ['Label every bag', 'Make sure each bag has its own printed label securely attached.'],
      ['Leave your bags in the closet', 'Place all your labeled bags inside the closet and keep your receipt.'],
    ],
    infoNoCallTitle: 'NO NEED TO CALL!',
    infoNoCall: "Once you leave your labeled bags in the closet, we already know they're there!",
    infoNoCallSub: 'No phone call or text message is needed.',
    infoTimesTitle: 'Pickup & return schedule',
    infoTimes: [
      'Laundry is picked up daily around 6:30 PM.',
      'Drop-offs after 6:30 PM are picked up the next day.',
      'Clean laundry is returned 2 days after pickup.',
    ],
    infoKeepTitle: 'Important — Keep your receipt!',
    infoKeepQ: "Didn't leave your bags or taking them back?",
    infoKeep: 'Press "I have an ID number," enter your ID and the last 4 digits of your phone number, and cancel your drop-off.',
    infoNoteLabel: 'Please note:', infoNote: 'We are not responsible for any lost or left items.', infoThanks: 'Thank you!',
    start: 'Start Laundry Drop-Off',
    continue: 'Continue', haveId: 'I have an ID number', haveIdSub: 'Check or cancel a drop-off',
    formTitle: 'Your details',
    first: 'First name', middle: 'Middle name', optional: '(optional)', last: 'Last name',
    phoneHere: 'Phone number here (America)', phoneIsrael: 'Phone number in Israel',
    bags: 'How many bags?', less: 'Fewer', more: 'More', next: 'Show my labels',
    previewTitle: 'Check your labels',
    previewText: (b) => (b === 1 ? 'You will get 1 label for your bag, and 1 receipt for you with your ID number.' : `You will get ${b} labels, one for each bag, and 1 receipt for you with your ID number.`),
    receipt: 'Your receipt', confirm: 'Confirm & print', edit: 'Change details', sending: 'Sending…',
    doneTitle: 'Completed!', printing: 'Your labels are printing now…',
    stick: (b) => (b === 1 ? 'Put the label on your bag and keep the receipt.' : 'Put one label on each bag and keep the receipt.'),
    yourId: 'Your ID number', name: 'Name', bagsCount: 'Bags', bagsWord: 'bags', date: 'Date',
    cancelNote: 'If for some reason you are taking your bags back, make sure to log in with your ID number and cancel.',
    howLogin: 'On this tablet: choose your language, then "I have an ID number".',
    printAgain: 'Print again', finish: 'Finish', resetIn: (s) => `This screen starts over in ${s} seconds`,
    lookupTitle: 'I have an ID number',
    idLabel: 'Your ID number (on your receipt)', last4: 'Last 4 digits of your phone number', find: 'Continue',
    statusTitle: 'Your drop-off',
    state_waiting: 'Waiting for pickup', state_picked_up: 'Picked up', state_cancelled: 'Cancelled', state_returned: 'Returned',
    waitingNote: 'Your bags have not been picked up yet. If you are taking them back, cancel here.',
    pickedNote: 'Your bags were picked up. To change anything, please ask the office.',
    cancelBtn: 'Cancel my drop-off', confirmCancelTitle: 'Cancel this drop-off?', confirmCancelText: 'The driver will not come for these bags.',
    yesCancel: 'Yes, cancel', noKeep: 'No, keep it', cancelledMsg: 'Your drop-off was cancelled.',
    errFirst: 'Please type your first name.', errLast: 'Please type your last name.', errPhone: 'Please type a valid phone number.',
    errBags: (max) => `Number of bags must be from 1 to ${max}.`,
    errId: 'Please type the ID number from your receipt.', errLast4: 'Please type 4 digits.',
    notFound: "We didn't find a drop-off with this ID and these digits. Please check and try again.",
    errServer: 'Something went wrong. Please try again, or ask the office.', errOffline: 'No internet connection. Please try again in a moment.',
  },
  yi: {
    tagline: 'אפגעבן וועש',
    kbdNext: 'ווייטער', kbdDone: 'פארטיג', kbdSpace: 'שפאציע',
    bagOf: (i, n) => `זאק ${i} פון ${n}`,
    labelPut: 'קלעפט דעם לעיבל אויף אייער זאק', receiptTitle: 'קבלה — האלט עס אן!',
    receiptCancel: 'אפצושטעלן: אויפן טאבלעט, דרוקט "איך האב אן ID נומער"',
    back: 'צוריק',
    infoTitle: 'ברוכים הבאים!',
    infoIntro: 'פאלגט די פשוטע טריט אפצוגעבן אייער וועש.',
    infoSteps: [
      ['שרייבט אריין אייערע פרטים', 'שרייבט אריין אייער נאמען, טעלעפאן נומערן, און וויפיל זעק איר לאזט איבער.'],
      ['באשטעטיגן און דרוקן', 'קוקט איבער אייערע פרטים און דרוקט "באשטעטיגן און דרוקן".'],
      ['נעמט די לעיבלס און די קבלה', 'סיווערט געדרוקט א לעיבל פאר יעדן זאק, און א קבלה מיט אייער פערזענליכן ID נומער.'],
      ['קלעפט א לעיבל אויף יעדן זאק', 'מאכט זיכער אז יעדער זאק האט זיין אייגענעם לעיבל גוט אנגעקלעפט.'],
      ['לייגט די זעק אין שאנק', 'לייגט אריין אלע זעק מיט די לעיבלס אין שאנק, און האלט אן די קבלה.'],
    ],
    infoNoCallTitle: 'מען דארף נישט אנרופן!',
    infoNoCall: 'ווען איר לאזט איבער די זעק מיט די לעיבלס אין שאנק, ווייסן מיר שוין אז זיי זענען דארט!',
    infoNoCallSub: 'מען דארף נישט אנרופן און נישט שיקן קיין מעסעדזש.',
    infoTimesTitle: 'ווען מען נעמט אפ און ברענגט צוריק',
    infoTimes: [
      'די וועש ווערט אפגענומען יעדן טאג בערך 6:30 אווענט.',
      'וועש וואס ווערט איבערגעלאזט נאך 6:30 ווערט אפגענומען דעם קומענדיגן טאג.',
      'די ריינע וועש קומט צוריק צוויי טעג נאכן אפנעמען.',
    ],
    infoKeepTitle: 'וויכטיג — האלט אן די קבלה!',
    infoKeepQ: 'האט איר נישט איבערגעלאזט די זעק, אדער איר נעמט זיי צוריק?',
    infoKeep: 'דרוקט "איך האב אן ID נומער", שרייבט אריין דעם ID נומער און די לעצטע 4 ציפערן פון אייער טעלעפאן, און שטעלט אפ.',
    infoNoteLabel: 'באמערקונג:', infoNote: 'מיר זענען נישט פאראנטווארטליך פאר פארלוירענע אדער איבערגעלאזטע זאכן.', infoThanks: 'א הארציגן דאנק!',
    start: 'אנהייבן אפגעבן וועש',
    continue: 'ווייטער', haveId: 'איך האב אן ID נומער', haveIdSub: 'נאכקוקן אדער אפשטעלן',
    formTitle: 'אייערע פרטים',
    first: 'ערשטע נאמען', middle: 'מיטלסטע נאמען', optional: '(נישט נייטיג)', last: 'פאמיליע נאמען',
    phoneHere: 'טעלעפאן נומער דא (אין אמעריקע)', phoneIsrael: 'טעלעפאן נומער אין ארץ ישראל',
    bags: 'וויפיל זעק?', less: 'ווייניגער', more: 'מער', next: 'ווייזט מיינע לעיבלס',
    previewTitle: 'קוקט איבער אייערע לעיבלס',
    previewText: (b) => (b === 1 ? 'איר וועט באקומען 1 לעיבל פאר אייער זאק, און 1 קבלה פאר אייך מיט אייער ID נומער.' : `איר וועט באקומען ${b} לעיבלס, איינס פאר יעדן זאק, און 1 קבלה פאר אייך מיט אייער ID נומער.`),
    receipt: 'אייער קבלה', confirm: 'באשטעטיגן און דרוקן', edit: 'טוישן פרטים', sending: 'שיקט…',
    doneTitle: 'פארטיג!', printing: 'די לעיבלס ווערן יעצט געדרוקט…',
    stick: (b) => (b === 1 ? 'קלעפט דעם לעיבל אויף אייער זאק און האלט אן די קבלה.' : 'קלעפט איין לעיבל אויף יעדן זאק און האלט אן די קבלה.'),
    yourId: 'אייער ID נומער', name: 'נאמען', bagsCount: 'זעק', bagsWord: 'זעק', date: 'דאטום',
    cancelNote: 'אויב איר נעמט צוריק אייערע זעק צוליב סיי וועלכע סיבה, געדענקט אריינצוגיין מיט אייער ID נומער און עס אפשטעלן.',
    howLogin: 'אויף דעם טאבלעט: קלייבט אייער שפראך, און דערנאך "איך האב אן ID נומער".',
    printAgain: 'דרוקט נאכאמאל', finish: 'ענדיגן', resetIn: (s) => `דער סקרין הייבט זיך אן פון אנפאנג אין ${s} סעקונדעס`,
    lookupTitle: 'איך האב אן ID נומער',
    idLabel: 'אייער ID נומער (אויף די קבלה)', last4: 'די לעצטע 4 ציפערן פון אייער טעלעפאן נומער', find: 'ווייטער',
    statusTitle: 'אייער אפגעבונג',
    state_waiting: 'ווארט אויף אפנעמען', state_picked_up: 'אפגענומען', state_cancelled: 'אפגעשטעלט', state_returned: 'צוריקגעברענגט',
    waitingNote: 'די זעק זענען נאך נישט אפגענומען. אויב איר נעמט זיי צוריק, שטעלט עס אפ דא.',
    pickedNote: 'די זעק זענען אפגענומען געווארן. צו טוישן עפעס, ביטע פרעגט אין אפיס.',
    cancelBtn: 'אפשטעלן מיין אפגעבונג', confirmCancelTitle: 'אפשטעלן די אפגעבונג?', confirmCancelText: 'דער דרייווער וועט נישט קומען נאך די זעק.',
    yesCancel: 'יא, אפשטעלן', noKeep: 'ניין, לאזן', cancelledMsg: 'אייער אפגעבונג איז אפגעשטעלט געווארן.',
    errFirst: 'ביטע שרייבט אריין אייער ערשטע נאמען.', errLast: 'ביטע שרייבט אריין אייער פאמיליע נאמען.', errPhone: 'ביטע שרייבט אריין א ריכטיגע טעלעפאן נומער.',
    errBags: (max) => `די צאל זעק מוז זיין פון 1 ביז ${max}.`,
    errId: 'ביטע שרייבט אריין דעם ID נומער פון אייער קבלה.', errLast4: 'ביטע שרייבט אריין 4 ציפערן.',
    notFound: 'מיר האבן נישט געטראפן קיין אפגעבונג מיט דעם נומער און די ציפערן. ביטע קוקט איבער און פרובירט נאכאמאל.',
    errServer: 'עפעס איז נישט געגאנגען. פרובירט נאכאמאל, אדער פרעגט אין אפיס.', errOffline: 'נישטא קיין אינטערנעט. פרובירט נאכאמאל אין א מינוט.',
  },
};

// Label sizes offered in Settings. css = the @page size of a bag label; receipt = the (longer) receipt.
export const LABEL_SIZES = {
  '4x6': { label: '4 × 6 in (shipping label printers: Rollo, Zebra, Munbyn…)', css: '4in 6in', receipt: '4in 7.5in' },
  '62mm': { label: '62 × 100 mm (Brother QL)', css: '62mm 100mm', receipt: '62mm 125mm' },
  '2.25x1.25': { label: '2.25 × 1.25 in (Dymo small)', css: '2.25in 1.25in', receipt: '2.25in 1.25in' },
  letter: { label: 'Full page (regular printer)', css: 'letter', receipt: 'letter' },
};

// Hebrew numerals: 16 → ט״ז, 787 → תשפ״ז (15 and 16 are written ט״ו / ט״ז, never spelling God's name).
export function gematria(n) {
  const ones = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
  const tens = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
  const hundreds = ['', 'ק', 'ר', 'ש', 'ת'];
  let x = n % 1000;
  let out = 'ת'.repeat(Math.floor(x / 400)); x %= 400;
  out += hundreds[Math.floor(x / 100)]; x %= 100;
  if (x === 15) out += 'טו';
  else if (x === 16) out += 'טז';
  else out += tens[Math.floor(x / 10)] + ones[x % 10];
  return out.length === 1 ? `${out}׳` : `${out.slice(0, -1)}״${out.slice(-1)}`;
}

// The Hebrew date in Hebrew letters, e.g. "ט״ז כסלו תשפ״ז".
export function hebrewDate(date, timeZone = 'America/New_York') {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('he-u-ca-hebrew', { day: 'numeric', month: 'long', year: 'numeric', timeZone })
    .formatToParts(new Date(date)).map((p) => [p.type, p.value]));
  return `${gematria(Number(parts.day))} ${parts.month} ${gematria(Number(parts.year))}`;
}

// The ordinary date written in the person's language.
export function localDate(date, lang, timeZone = 'America/New_York') {
  const locale = { he: 'he-IL', yi: 'yi', en: 'en-US' }[lang] || 'en-US';
  return new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone }).format(new Date(date));
}

export const phoneDigits = (p) => String(p ?? '').replace(/\D/g, '');
const tidy = (s) => String(s ?? '').trim().replace(/\s+/g, ' ');

// Drop-off form. The phone in Israel is optional and taken as typed.
// Returns { ok, errors: { first?, last?, phone?, bags? }, value }.
export function checkDropOff(v, maxBags, lang = 'he') {
  const t = TEXT[lang] || TEXT.he;
  const value = { first: tidy(v.first), middle: tidy(v.middle), last: tidy(v.last),
    phone: String(v.phone ?? '').trim(), israel: String(v.israel ?? '').trim().slice(0, 30), bags: Number(v.bags) };
  const errors = {};
  if (!value.first || value.first.length > 40) errors.first = t.errFirst;
  if (!value.last || value.last.length > 40) errors.last = t.errLast;
  const d = phoneDigits(value.phone).length;
  if (d < 7 || d > 15) errors.phone = t.errPhone;
  if (!Number.isInteger(value.bags) || value.bags < 1 || value.bags > maxBags) errors.bags = t.errBags(maxBags);
  return { ok: !Object.keys(errors).length, errors, value };
}

// "I have an ID number": the ID (order number, "K-" optional) and the last 4 digits of a phone.
export function checkLookup(v, lang = 'he') {
  const t = TEXT[lang] || TEXT.he;
  const id = phoneDigits(v.id);
  const last4 = phoneDigits(v.last4);
  const errors = {};
  if (!id || id.length > 9) errors.id = t.errId;
  if (last4.length !== 4) errors.last4 = t.errLast4;
  return { ok: !Object.keys(errors).length, errors, value: { id: id ? Number(id) : null, last4 } };
}

// ---------------------------------------------------------------
// In-app keyboard: the Windows keyboard never opens; each kind of box gets only the keys it needs.
// ---------------------------------------------------------------
export const KBD_ALLOWED = {
  name: /^[\p{L}\p{M} '\-]$/u,     // letters in any language, space, apostrophe, dash
  phone: /^[0-9+\-() ]$/,
  digits: /^[0-9]$/,
};

export const KBD_LAYOUTS = {
  phone: [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['+', '0', '-'], ['(', ')', 'space']],
  digits: [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['0']],
  en: [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', "'", '-']],
  he: [['ק', 'ר', 'א', 'ט', 'ו', 'ן', 'ם', 'פ'], ['ש', 'ד', 'ג', 'כ', 'ע', 'י', 'ח', 'ל', 'ך', 'ף'],
    ['ז', 'ס', 'ב', 'ה', 'נ', 'מ', 'צ', 'ת', 'ץ'], ['ײ', 'װ', 'ױ', "'", '-']],
};

// The new value of a box after one key: 'back', 'space' or a character. Characters the box doesn't
// accept are ignored; names start each word with a capital (English) and never get double spaces.
export function typeKey(value, key, kind, max = 40) {
  const v = String(value ?? '');
  if (key === 'back') return Array.from(v).slice(0, -1).join('');
  const ch = key === 'space' ? ' ' : key;
  if (!KBD_ALLOWED[kind]?.test(ch) || Array.from(v).length >= max) return v;
  if (kind === 'name' && ch === ' ' && (v === '' || v.endsWith(' '))) return v;
  const wordStart = v === '' || /[ \-']$/.test(v);
  return v + (kind === 'name' && wordStart && /^[a-z]$/.test(ch) ? ch.toUpperCase() : ch);
}

// One label per bag: [{ index: 1, of: 3 }, …]
export function labelPages(bags) {
  const n = Math.max(1, Math.min(100, Number(bags) || 1));
  return Array.from({ length: n }, (_, i) => ({ index: i + 1, of: n }));
}
