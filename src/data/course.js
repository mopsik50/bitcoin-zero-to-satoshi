export const personas = {
  beginner: {
    title: "מתחיל מוחלט",
    description: "התחל מהיסודות, המשך לקנייה ראשונה ורק לאחר מכן לאבטחה ומס.",
    recommended: ["genesis", "what-is-bitcoin", "first-buy-israel", "wallet-basics", "tax-event"]
  },
  dca: {
    title: "משקיע DCA",
    description: "התמקד בעלות אמיתית, הוראת קבע, תיעוד ומשיכה מסודרת לארנק.",
    recommended: ["compare-fees", "dca-israel", "withholding-tax", "wallet-basics", "money-trail"]
  },
  holder: {
    title: "מחזיק לטווח ארוך",
    description: "חזק את המשמורת העצמית, התיעוד וההכנה למימוש עתידי.",
    recommended: ["wallet-basics", "self-custody", "money-trail", "bank-return", "expert-help"]
  },
  active: {
    title: "משתמש פעיל",
    description: "התמקד באירועי מס, איחוד נתונים ועלויות נסתרות בין פלטפורמות.",
    recommended: ["tax-event", "withholding-tax", "expert-help", "money-trail", "compare-fees"]
  },
  complex: {
    title: "נתיב כספים מורכב",
    description: "לפני מימוש, סדר את ההיסטוריה וקבל בדיקה מקצועית לפי הצורך.",
    recommended: ["money-trail", "expert-help", "bank-return", "tax-event", "alternative-exits"]
  }
};

export const lessons = [
  {
    id: "genesis",
    track: "core",
    status: "published",
    level: "מתחיל",
    title: "הבלוק הראשון: הרגע שבו ביטקוין התחיל",
    summary: "פתיחה סיפורית ל־Genesis Block ולרעיון של מערכת כסף ללא מנהל מרכזי.",
    lastReviewed: "2026-07-17",
    sources: ["https://github.com/bitcoin/bitcoin"]
  },
  {
    id: "what-is-bitcoin",
    track: "core",
    status: "published",
    level: "מתחיל",
    title: "מהו ביטקוין — בלי סיסמאות",
    summary: "רשת, נכס דיגיטלי וכללי קונצנזוס: מה הם ומה ההבדל ביניהם.",
    lastReviewed: "2026-07-17",
    sources: ["https://bitcoin.org/bitcoin.pdf"]
  },
  {
    id: "wallet-basics",
    track: "core",
    status: "published",
    level: "משתמש",
    title: "ארנק, מפתח וכתובת",
    summary: "מה הארנק באמת שומר, מה אסור לשתף ואיך בודקים כתובת לפני העברה.",
    lastReviewed: "2026-07-17",
    sources: ["https://github.com/bitcoinbook/bitcoinbook"]
  },
  {
    id: "self-custody",
    track: "core",
    status: "published",
    level: "מחזיק",
    title: "משמורת עצמית וגיבוי",
    summary: "מעבר מבורסה לארנק פרטי, גיבוי בטוח ובדיקת שחזור בלי לחשוף סודות.",
    lastReviewed: "2026-07-17",
    sources: ["https://github.com/bitcoinbook/bitcoinbook"]
  },
  {
    id: "first-buy-israel",
    track: "israel",
    status: "draft",
    level: "מתחיל",
    title: "איפה קונים ביטקוין בישראל",
    summary: "גוף ישראלי מפוקח, בורסה זרה, OTC וקנייה פרטית — יתרונות, מגבלות ותיעוד.",
    lastReviewed: "2026-07-17",
    sources: ["https://www.gov.il/he/departments/capital_market_authority"]
  },
  {
    id: "compare-fees",
    track: "israel",
    status: "draft",
    level: "משתמש",
    title: "איך באמת משווים עמלות",
    summary: "עמלת קנייה היא רק חלק מהעלות: מרווח, המרת מטבע, משיכה, רשת ומשמרת.",
    lastReviewed: "2026-07-17",
    sources: ["https://www.gov.il/he/departments/capital_market_authority"]
  },
  {
    id: "dca-israel",
    track: "israel",
    status: "draft",
    level: "משתמש",
    title: "DCA למשקיע הישראלי",
    summary: "הוראת קבע, תדירות משיכה, שמירת מסמכים והאיזון בין נוחות לעלות.",
    lastReviewed: "2026-07-17",
    sources: ["https://www.gov.il/he/departments/capital_market_authority"]
  },
  {
    id: "tax-event",
    track: "israel",
    status: "draft",
    level: "משתמש",
    title: "מהו אירוע מס בביטקוין",
    summary: "קנייה, מכירה, תשלום, החלפה, מתנה והעברה בין ארנקים — מה דורש דיווח ובדיקה.",
    lastReviewed: "2026-07-17",
    sources: ["https://www.gov.il/he/departments/israel_tax_authority"]
  },
  {
    id: "withholding-tax",
    track: "israel",
    status: "draft",
    level: "משתמש",
    title: "ניכוי מס במקור: מה הוא פותר ומה לא",
    summary: "מתי מנכים מס, מה קורה כשעלות הרכישה חסרה ומדוע עדיין עשוי להידרש דוח.",
    lastReviewed: "2026-07-17",
    sources: ["https://www.gov.il/he/departments/israel_tax_authority"]
  },
  {
    id: "expert-help",
    track: "israel",
    status: "draft",
    level: "מתקדם",
    title: "מתי צריך תוכנת מס, רואה חשבון או חוות דעת",
    summary: "חלוקה מעשית לפי מספר פלטפורמות, פעילות, נתונים חסרים וגודל המימוש.",
    lastReviewed: "2026-07-17",
    sources: ["https://www.gov.il/he/departments/israel_tax_authority"]
  },
  {
    id: "money-trail",
    track: "israel",
    status: "draft",
    level: "מתקדם",
    title: "נתיב הכסף והוכחת מקור",
    summary: "איך מחברים העברות בנקאיות, דוחות בורסה, כתובות ו־TXID לסיפור שניתן לבדיקה.",
    lastReviewed: "2026-07-17",
    sources: ["https://www.boi.org.il/roles/supervisionregulation/nbt/"]
  },
  {
    id: "bank-return",
    track: "israel",
    status: "draft",
    level: "מתקדם",
    title: "איך מתכוננים להחזרת כסף לבנק",
    summary: "פנייה מראש, מסמכים, נתיב מפוקח, טיפול בדרישות והבדל בין מדיניות לביצוע.",
    lastReviewed: "2026-07-17",
    sources: ["https://www.boi.org.il/roles/supervisionregulation/nbt/"]
  },
  {
    id: "alternative-exits",
    track: "israel",
    status: "draft",
    level: "מתקדם",
    title: "מימוש מחוץ להעברה בנקאית רגילה",
    summary: "OTC, שימוש ישיר, כרטיסים ומכירה פרטית — עלויות, מס, תיעוד וסיכונים.",
    lastReviewed: "2026-07-17",
    sources: ["https://www.gov.il/he/departments/israel_tax_authority"]
  },
  {
    id: "regulation-center",
    track: "israel",
    status: "draft",
    level: "כל הרמות",
    title: "מרכז עדכוני רגולציה בישראל",
    summary: "עמוד גרסאות עם סטטוס: בתוקף, טיוטה או תזכיר — ותאריך אימות לכל שינוי.",
    lastReviewed: "2026-07-17",
    sources: ["https://www.gov.il/he/departments/ministry_of_finance", "https://www.boi.org.il/"]
  }
];
