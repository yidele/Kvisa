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
    kbdNext: 'הבא', kbdDone: 'סיום', kbdSpace: 'רווח',
    back: 'חזרה',
    // "how it works"
    infoTitle: 'ברוכים הבאים!',
    infoIntro: 'להפקדת הכביסה, יש לבצע את השלבים הבאים:',
    infoSteps: [
      ['מילוי פרטים', 'הזינו את שמכם, מספרי הטלפון ומספר שקיות הכביסה שאתם משאירים.'],
      ['אישור והדפסה', 'בדקו שהפרטים נכונים ולחצו על "אישור והדפסה".'],
      ['קבלת מדבקות וקבלה', 'תודפס מדבקה לכל שקית, וכן קבלה עם מספר הזיהוי שלכם.'],
      ['הדבקת המדבקות', 'הדביקו מדבקה אחת על כל שקית וודאו שהיא מחוברת היטב.'],
      ['הנחת השקיות בארון', 'הניחו את כל השקיות המסומנות בתוך הארון ושמרו את הקבלה.'],
    ],
    infoNoCallTitle: 'אין צורך להתקשר!',
    infoNoCall: 'לאחר שהנחתם את השקיות עם המדבקות בארון, אנחנו כבר מעודכנים!',
    infoNoCallSub: 'אין צורך בשיחת טלפון או בשליחת הודעה.',
    infoTimesTitle: 'זמני איסוף והחזרה',
    infoTimes: [
      'הכביסה נאספת מדי יום בסביבות השעה 6:30 בערב.',
      'כביסה שתופקד לאחר שעה זו תיאסף למחרת.',
      'הכביסה הנקייה תוחזר כעבור יומיים ממועד האיסוף.',
    ],
    infoKeepTitle: 'חשוב – שמרו את הקבלה!',
    infoKeepQ: 'לא השארתם את השקיות או שאתם לוקחים אותן בחזרה?',
    infoKeep: 'יש ללחוץ על "יש לי מספר זיהוי", להזין את מספר הזיהוי ואת 4 הספרות האחרונות של מספר הטלפון שלכם, ולבטל את ההפקדה.',
    infoNoteLabel: 'לתשומת לבכם:', infoNote: 'איננו אחראים לפריטים שאבדו או נשכחו.', infoThanks: 'תודה רבה!',
    start: 'התחלת הפקדת כביסה',
    haveId: 'יש לי מספר זיהוי', haveIdSub: 'בדיקת מצב הכביסה או ביטול הפקדה',
    // form and preview
    formTitle: 'הפרטים שלכם',
    first: 'שם פרטי', middle: 'שם אמצעי', optional: '(לא חובה)', last: 'שם משפחה',
    phoneHere: 'מספר טלפון כאן (באמריקה)', phoneIsrael: 'מספר טלפון בארץ ישראל',
    bags: 'כמה שקיות?', less: 'פחות', more: 'עוד', next: 'הצג את המדבקות שלי',
    previewTitle: 'בדקו את המדבקות',
    previewText: (b) => (b === 1 ? 'תקבלו מדבקה אחת לשקית, וקבלה אחת בשבילכם עם מספר הזיהוי.' : `תקבלו ${b} מדבקות, אחת לכל שקית, וקבלה אחת בשבילכם עם מספר הזיהוי.`),
    confirm: 'אישור והדפסה', edit: 'שינוי פרטים', sending: 'שולח…',
    bagOf: (i, n) => `שקית ${i} מתוך ${n}`,
    bagsN: (n) => (n === 1 ? 'שקית אחת' : `${n} שקיות`),
    // completed
    doneTitle: 'כמעט סיימנו!', printing: 'המדבקות והקבלה שלכם מודפסות כעת…',
    cardBag: 'מדבקה לשקית', cardBagNote: 'הדביקו על השקית', cardReceipt: 'הקבלה שלכם', cardReceiptNote: 'שמרו את הקבלה',
    beforeLeave: 'לפני שאתם יוצאים:',
    leaveSteps: ['הדביקו מדבקה אחת על כל שקית.', 'הניחו את כל השקיות המסומנות בתוך הארון.', 'שמרו את הקבלה עם מספר הזיהוי שלכם.'],
    doneNoCall: 'ברגע שהשקיות המסומנות נמצאות בארון, אנחנו כבר מעודכנים!',
    yourId: 'מספר הזיהוי שלכם',
    doneWarnQ: 'לא משאירים את השקיות או לוקחים אותן בחזרה?',
    doneWarn: 'חובה לבטל את ההפקדה. בחרו שפה במסך הראשי, לחצו על "יש לי מספר זיהוי" והזינו את מספר הזיהוי ואת 4 הספרות האחרונות של מספר הטלפון שלכם.',
    printAgain: 'הדפסה חוזרת', finish: 'סיום', resetIn: (s) => `המסך יחזור אוטומטית למסך הראשי בעוד ${s} שניות.`,
    // printed bag label and receipt
    lbBag: 'שקית כביסה', lbId: 'מספר זיהוי', lbDropOff: 'תאריך הפקדה:', lbPickup: 'תאריך איסוף:', lbReturn: 'החזרה צפויה:',
    lbKeepOn: 'אין להסיר את המדבקה',
    rcTitle: 'אישור הפקדת כביסה', rcId: 'מספר הזיהוי שלכם', rcName: 'שם:', rcPhone: 'טלפון:', rcBags: 'מספר שקיות:',
    rcHebDate: 'תאריך עברי:', rcReturn: 'מועד החזרה צפוי',
    rcNoCall: 'לאחר שהנחתם את השקיות המסומנות בארון, אנחנו כבר מעודכנים!',
    rcKeep: 'שמרו את הקבלה!', rcKeepQ: 'לא השארתם את השקיות או לקחתם אותן בחזרה?',
    rcCancel: 'לחצו על "יש לי מספר זיהוי" במסך הראשי, הזינו את מספר הזיהוי ואת 4 הספרות האחרונות של מספר הטלפון שלכם, ובטלו את ההפקדה.',
    rcContact: 'מספר הטלפון של כביסה',
    // "I have an ID number"
    lookupTitle: 'יש לי מספר זיהוי',
    idLabel: 'מספר הזיהוי (על הקבלה)', last4: '4 הספרות האחרונות של מספר הטלפון', find: 'המשך',
    statusTitle: 'ההפקדה שלכם',
    state_waiting: 'ממתין לאיסוף', state_picked_up: 'נאסף', state_cancelled: 'בוטל', state_returned: 'הוחזר',
    waitingNote: 'השקיות עוד לא נאספו. אם אתם לוקחים אותן בחזרה, בטלו כאן.',
    pickedNote: 'השקיות נאספו. לכל שינוי פנו בבקשה למשרד.',
    cancelBtn: 'ביטול ההפקדה', confirmCancelTitle: 'לבטל את ההפקדה?', confirmCancelText: 'הנהג לא יבוא לקחת את השקיות האלה.',
    yesCancel: 'כן, לבטל', noKeep: 'לא, להשאיר', cancelledMsg: 'ההפקדה בוטלה.',
    errFirst: 'נא להקליד שם פרטי.', errLast: 'נא להקליד שם משפחה.', errPhone: 'נא להקליד מספר טלפון תקין.',
    errBags: (max) => `מספר השקיות חייב להיות בין 1 ל־${max}.`,
    errId: 'נא להקליד את מספר הזיהוי מהקבלה.', errLast4: 'נא להקליד 4 ספרות.',
    notFound: 'לא מצאנו הפקדה עם המספר והספרות האלה. בדקו ונסו שוב.',
    errServer: 'משהו השתבש. נסו שוב, או פנו למשרד.', errOffline: 'אין חיבור לאינטרנט. נסו שוב בעוד רגע.',
  },
  en: {
    kbdNext: 'Next', kbdDone: 'Done', kbdSpace: 'space',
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
    haveId: 'I have an ID number', haveIdSub: 'Check or cancel a drop-off',
    formTitle: 'Your details',
    first: 'First name', middle: 'Middle name', optional: '(optional)', last: 'Last name',
    phoneHere: 'Phone number here (America)', phoneIsrael: 'Phone number in Israel',
    bags: 'How many bags?', less: 'Fewer', more: 'More', next: 'Show my labels',
    previewTitle: 'Check your labels',
    previewText: (b) => (b === 1 ? 'You will get 1 label for your bag, and 1 receipt for you with your ID number.' : `You will get ${b} labels, one for each bag, and 1 receipt for you with your ID number.`),
    confirm: 'Confirm & print', edit: 'Change details', sending: 'Sending…',
    bagOf: (i, n) => `Bag ${i} of ${n}`,
    bagsN: (n) => (n === 1 ? '1 bag' : `${n} bags`),
    doneTitle: "You're almost done!", printing: 'Your labels and receipt are printing…',
    cardBag: 'Bag label', cardBagNote: 'Attach to your bag', cardReceipt: 'Your receipt', cardReceiptNote: 'Keep for your records',
    beforeLeave: 'Before you leave:',
    leaveSteps: ['Attach one printed label to each bag.', 'Place all your labeled bags inside the closet.', 'Keep your receipt with your ID number.'],
    doneNoCall: 'Once your labeled bags are in the closet, we already know!',
    yourId: 'Your ID number',
    doneWarnQ: 'Not leaving your bags or taking them back?',
    doneWarn: 'You must cancel your drop-off. Select your language, press "I have an ID number," and enter your ID and the last 4 digits of your phone number to cancel.',
    printAgain: 'Print again', finish: 'Finish', resetIn: (s) => `This screen will automatically reset in ${s} seconds.`,
    lbBag: 'LAUNDRY BAG', lbId: 'LAUNDRY ID', lbDropOff: 'Drop-off:', lbPickup: 'Pickup:', lbReturn: 'Expected return:',
    lbKeepOn: 'DO NOT REMOVE THIS LABEL',
    rcTitle: 'YOUR RECEIPT', rcId: 'YOUR ID NUMBER', rcName: 'Name:', rcPhone: 'Phone:', rcBags: 'Total bags:',
    rcHebDate: 'Hebrew date:', rcReturn: 'EXPECTED RETURN',
    rcNoCall: 'Once your labeled bags are in the closet, we already know!',
    rcKeep: 'KEEP THIS RECEIPT', rcKeepQ: 'Not leaving your bags or taking them back?',
    rcCancel: 'Select "I have an ID number" on the tablet. Enter your ID and the last 4 digits of your phone number to cancel your drop-off.',
    rcContact: 'KVISA CONTACT NUMBER',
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
    kbdNext: 'ווייטער', kbdDone: 'פארטיג', kbdSpace: 'שפאציע',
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
    haveId: 'איך האב אן ID נומער', haveIdSub: 'נאכקוקן אדער אפשטעלן',
    formTitle: 'אייערע פרטים',
    first: 'ערשטע נאמען', middle: 'מיטלסטע נאמען', optional: '(נישט נייטיג)', last: 'פאמיליע נאמען',
    phoneHere: 'טעלעפאן נומער דא (אין אמעריקע)', phoneIsrael: 'טעלעפאן נומער אין ארץ ישראל',
    bags: 'וויפיל זעק?', less: 'ווייניגער', more: 'מער', next: 'ווייזט מיינע לעיבלס',
    previewTitle: 'קוקט איבער אייערע לעיבלס',
    previewText: (b) => (b === 1 ? 'איר וועט באקומען 1 לעיבל פאר אייער זאק, און 1 קבלה פאר אייך מיט אייער ID נומער.' : `איר וועט באקומען ${b} לעיבלס, איינס פאר יעדן זאק, און 1 קבלה פאר אייך מיט אייער ID נומער.`),
    confirm: 'באשטעטיגן און דרוקן', edit: 'טוישן פרטים', sending: 'שיקט…',
    bagOf: (i, n) => `זאק ${i} פון ${n}`,
    bagsN: (n) => (n === 1 ? '1 זאק' : `${n} זעק`),
    doneTitle: 'כמעט פארטיג!', printing: 'די לעיבלס און די קבלה ווערן יעצט געדרוקט…',
    cardBag: 'לעיבל פארן זאק', cardBagNote: 'קלעפט אויפן זאק', cardReceipt: 'אייער קבלה', cardReceiptNote: 'האלט עס אן',
    beforeLeave: 'איידער איר גייט אוועק:',
    leaveSteps: ['קלעפט איין לעיבל אויף יעדן זאק.', 'לייגט אריין אלע זעק מיט די לעיבלס אין שאנק.', 'האלט אן די קבלה מיט אייער ID נומער.'],
    doneNoCall: 'ווען די זעק מיט די לעיבלס זענען אין שאנק, ווייסן מיר שוין!',
    yourId: 'אייער ID נומער',
    doneWarnQ: 'לאזט איר נישט איבער די זעק, אדער איר נעמט זיי צוריק?',
    doneWarn: 'איר מוזט עס אפשטעלן. קלייבט אויס א שפראך, דרוקט "איך האב אן ID נומער", און שרייבט אריין דעם ID נומער און די לעצטע 4 ציפערן פון אייער טעלעפאן.',
    printAgain: 'דרוקט נאכאמאל', finish: 'ענדיגן', resetIn: (s) => `דער סקרין הייבט זיך אן פון אנפאנג אין ${s} סעקונדעס.`,
    lbBag: 'וועש זאק', lbId: 'ID נומער', lbDropOff: 'איבערגעלאזט:', lbPickup: 'אפגענומען:', lbReturn: 'קומט צוריק:',
    lbKeepOn: 'נישט אראפנעמען דעם לעיבל',
    rcTitle: 'אייער קבלה', rcId: 'אייער ID נומער', rcName: 'נאמען:', rcPhone: 'טעלעפאן:', rcBags: 'וויפיל זעק:',
    rcHebDate: 'אידישע דאטום:', rcReturn: 'ווען עס קומט צוריק',
    rcNoCall: 'ווען די זעק מיט די לעיבלס זענען אין שאנק, ווייסן מיר שוין!',
    rcKeep: 'האלט אן די קבלה!', rcKeepQ: 'לאזט איר נישט איבער די זעק, אדער איר נעמט זיי צוריק?',
    rcCancel: 'דרוקט "איך האב אן ID נומער" אויפן טאבלעט, שרייבט אריין דעם ID נומער און די לעצטע 4 ציפערן פון אייער טעלעפאן, און שטעלט אפ.',
    rcContact: 'כביסה טעלעפאן נומער',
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
  '4x6': { label: '4 × 6 in (shipping label printers: Rollo, Zebra, Munbyn…)', css: '4in 6in', receipt: '4in 13.2in' },
  '62mm': { label: '62 × 100 mm (Brother QL)', css: '62mm 100mm', receipt: '62mm 147mm' },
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

// The drop-off day, the pickup day (that evening when dropped off before 6:30 PM, otherwise the next day) and
// the expected return (2 days after pickup), as 'YYYY-MM-DD' in the organization's time zone.
export const PICKUP_CUTOFF_MIN = 18 * 60 + 30;
export function dropOffDays(date, timeZone = 'America/New_York') {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(date)).map((x) => [x.type, x.value]));
  const day0 = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day));
  const pick = day0 + (Number(p.hour) * 60 + Number(p.minute) >= PICKUP_CUTOFF_MIN ? 864e5 : 0);
  const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
  return { dropOff: iso(day0), pickup: iso(pick), ret: iso(pick + 2 * 864e5) };
}

const YI_DAYS = ['זונטאג', 'מאנטאג', 'דינסטאג', 'מיטוואך', 'דאנערשטאג', 'פרייטאג', 'שבת'];
const YI_MONTHS = ['יאנואר', 'פעברואר', 'מערץ', 'אפריל', 'מיי', 'יוני', 'יולי', 'אויגוסט', 'סעפטעמבער', 'אקטאבער', 'נאוועמבער', 'דעצעמבער'];

// A day ('YYYY-MM-DD') written in the person's language.
// short: "Sun, Nov 29" / "יום א׳, 29/11"   long: "Tuesday, Dec 1" / "יום ג׳, 1 בדצמבר"   day: "Nov 29" / "29 בנובמבר"
export function dayText(iso, lang, style = 'short') {
  const d = new Date(`${iso}T12:00:00Z`);
  const dd = d.getUTCDate();
  const mm = d.getUTCMonth();
  const f = (loc, o) => new Intl.DateTimeFormat(loc, { timeZone: 'UTC', ...o }).format(d);
  if (lang === 'yi') {
    const wd = YI_DAYS[d.getUTCDay()];
    return style === 'short' ? `${wd}, ${dd}/${mm + 1}` : style === 'long' ? `${wd}, ${dd} ${YI_MONTHS[mm]}` : `${dd} ${YI_MONTHS[mm]}`;
  }
  if (lang === 'he') {
    return style === 'short' ? `${f('he-IL', { weekday: 'short' })}, ${dd}/${mm + 1}`
      : style === 'long' ? f('he-IL', { weekday: 'short', day: 'numeric', month: 'long' }) : f('he-IL', { day: 'numeric', month: 'long' });
  }
  return style === 'short' ? f('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    : style === 'long' ? f('en-US', { weekday: 'long', month: 'short', day: 'numeric' }) : f('en-US', { month: 'short', day: 'numeric' });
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
