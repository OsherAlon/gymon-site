/**
 * Text written for this site only — the home and support pages and the page
 * chrome. Everything legal comes from the app's JSON, never from here.
 *
 * Hebrew is gender-neutral throughout (the project rule): no second-person
 * singular, "אפשר ל-" / "יש ל-" / impersonal forms instead.
 *
 * Labels of in-app buttons are NOT written here: the support page takes them
 * from the app's `home.json`, so the steps name exactly what the screen says.
 */

/**
 * Is the blog public? false (user decision 2026-10-20): the site ships without the blog until
 * real, editor-reviewed articles exist. Off = no Blog link anywhere (top bar, home links), no
 * /blog/** or /he/blog/** pages or assets in docs/ (astro.config.mjs removes them), and
 * verify.mjs checks that they are absent. Turning the blog back on is this one line.
 */
export const BLOG_PUBLIC = false;

export const SUPPORT_EMAIL = 'gymon.official@gmail.com';
export const APPLE_SUBSCRIPTIONS_URL = 'https://apps.apple.com/account/subscriptions';

/**
 * Gymon's App Store listing (live since 2026-10-20). Set to null only if the
 * listing is ever pulled: the badges then render but lead nowhere.
 * The storefront-neutral form 'https://apps.apple.com/app/id6817270194' returned
 * 404 on 2026-10-20, so this is the listing URL as given (/us/ storefront).
 */
export const APP_STORE_URL = 'https://apps.apple.com/us/app/gymon-%D7%9E%D7%A2%D7%A7%D7%91-%D7%90%D7%99%D7%9E%D7%95%D7%A0%D7%99%D7%9D/id6817270194';

/**
 * App Store Connect "provider token" (`pt`) for campaign links. null until the app is live.
 * Campaign links carry one `ct` token per PLACEMENT (blog-inline, blog-end), never per
 * article — Apple hides campaigns under 5 downloads (SEO doctrine §1).
 */
export const APP_STORE_PROVIDER_TOKEN = null;

export const copy = {
  en: {
    langName: 'English',
    switchTo: 'עברית',
    // Google Play is not live: a neutral text pill, not Google's badge (see SiteChrome.astro).
    playSoon: { name: 'Google Play', soon: 'Coming soon' },
    home: {
      title: 'Gymon',
      tagline: 'Gymon is an app for tracking personal workouts.',
      screenAlt: "The Gymon app's home screen: this week's workouts and today's steps.",
    },
    nav: { home: 'Home', privacy: 'Privacy Policy', terms: 'Terms of Use', support: 'Support', 'delete-account': 'Delete account', blog: 'Blog', pricing: 'Pricing' },
    // Home "what's inside" marquee (2026-10-07). Feature cards, NOT testimonials: Gymon has no
    // users yet and invented reviews are prohibited. Every claim is checked against the shipped
    // app (gymon app/src + departments/legal/app_store_listing_draft.md). Data-driven, so real
    // reviews (with permission) can replace these later.
    // Home zigzag showcase (2026-10-07): one row per App Store screenshot, texts describe what
    // that screen shows (evidence in the commit message). Order: logger, chat, plan, progress, summary.
    // Pricing page (2026-10-07). Real App Store Connect prices (Israel storefront), the trial and
    // the renewal terms as in the app's paywall (questionnaire.json paywall.*) and the store copy
    // (gymon departments/legal/app_store_listing_draft.md §3). Premium vs free from
    // app/src/lib/entitlementRules.ts. Save % = floor((1 − 149.90 / (12 × 19.90)) × 100) = 37,
    // the same formula as app/src/lib/paywallOffer.ts.
    // Home cinematic hero (2026-10-07, user-supplied CinematicHero). Badges = moments the App
    // Store logger screenshot shows (rest 1:30; set 3 at 40 kg × 6). Card heading = the store
    // subtitle ("Personal plan, log & AI coach"); description = home.tagline.
    cinematic: {
      tagline2: 'Every set, logged.',
      cardHeading: 'A personal plan, a log and an AI coach.',
      badges: [
        { icon: '⏱️', title: 'Rest timer', subtitle: '1:30' },
        { icon: '✅', title: 'Set 3 done', subtitle: '40 kg × 6 reps' },
      ],
      ctaHeading: 'Now on iPhone',
      ctaDescription: 'Start with 14 days free, then monthly or yearly.',
      ctaLink: 'See pricing',
    },
    pricing: {
      title: 'Pricing',
      description: 'Gymon Premium: ₪19.90 a month or ₪149.90 a year, with a 14-day free trial for eligible new subscribers.',
      heading: 'One plan. All of Gymon.',
      sub: 'Try it free for 14 days, then choose monthly or yearly.',
      badge: '14-day free trial',
      cardTitle: 'Gymon Premium',
      cardDescription: 'Everything in the app, on iPhone.',
      plans: [
        { id: 'yearly', name: 'Yearly', price: '₪149.90', period: 'per year', perMonth: '₪12.49 a month', save: 'Save 37%', featured: true },
        { id: 'monthly', name: 'Monthly', price: '₪19.90', period: 'per month' },
      ],
      premiumTitle: 'Premium includes',
      premium: ['Unlimited workouts in My workouts', 'Train with every workout in your plan', 'Chat with Gymon', 'Workout history', 'Personal records'],
      freeTitle: 'Free, without a subscription',
      free: ['One workout in My workouts, to train with and log', 'Your other workouts stay saved and open with Premium'],
      cta: 'Start your 14-day free trial',
      ctaSoon: 'Coming soon to the App Store',
      terms: [
        'The free trial is for eligible new subscribers. Payment is charged to your Apple ID when the trial ends, or when you confirm the purchase if no trial applies.',
        'The subscription renews automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel in your Apple ID settings (Settings › your name › Subscriptions). Deleting your Gymon account does not cancel the subscription.',
        'Prices shown are the App Store prices in Israel. Prices are set by the App Store and may differ by country or region and currency; the App Store shows your price before you buy.',
      ],
    },
    showcase: [
      { key: 'logger', tag: 'Workout log', title: 'Log a set in seconds', text: "Weight and reps for each set, with last time's numbers already filled in. Mark a set as done and the rest timer starts.", alt: 'The workout log in Gymon: sets with weight and reps, three marked done.' },
      { key: 'chat', tag: 'Chat with Gymon', title: 'Stuck? Ask Gymon', text: "Ask about a lift that won't budge and get practical ideas for the next workout.", alt: 'A chat with Gymon about a bench press that has stalled.' },
      { key: 'plan', tag: 'Your plan', title: 'A week built around you', text: 'Your goal, how often you train and where, turned into a typical week of workouts.', alt: "Gymon's plan overview: the goal, four sessions a week, and the week's workouts." },
      { key: 'progress', tag: 'Profile', title: 'Steps and weight in one place', text: 'Your weekly step average, the days you hit your step goal, and your weight against your target.', alt: 'The Gymon profile: weekly step average, daily step goal and body weight against a goal.' },
      { key: 'summary', tag: 'Workout summary', title: 'Every workout, wrapped up', text: 'When you finish: the time, the exercises completed, the total weight lifted and every set.', alt: 'A Gymon workout summary: duration, exercises completed, total weight and sets.' },
    ],
    features: {
      title: "What's inside Gymon",
      description: 'A quick look at what the app does.',
      items: [
        { icon: 'plan', title: 'A plan built for you', tag: 'Short questionnaire', text: 'Answer a few questions about your goal, experience, equipment and training days, and get a weekly plan with sets, reps and rest.' },
        { icon: 'log', title: "Last time's numbers, right there", tag: 'Workout log', text: 'Every set shows the weight and reps from the last run of the same workout, so the next small step is clear.' },
        { icon: 'timer', title: 'A rest timer that starts itself', tag: 'Workout log', text: 'Mark a set as done and the rest timer starts. Timed exercises like running get a stopwatch instead.' },
        { icon: 'chat', title: 'Build a workout in a chat', tag: 'Chat with Gymon', text: 'Say what you want to train, how much time you have and what to avoid, and Gymon builds the workout with you.' },
        { icon: 'trend', title: 'Your best set, per exercise', tag: 'History', text: 'See past sessions of each exercise, the best set in each, and how your volume moves over time.' },
        { icon: 'lang', title: 'Fully in Hebrew, right to left', tag: 'Language', text: 'Every screen works in Hebrew from right to left, and in English.' },
        { icon: 'book', title: 'How-to for every exercise', tag: 'Exercise library', text: 'Each exercise in the library comes with instructions on how to do it, in Hebrew too.' },
        { icon: 'health', title: 'Steps from Apple Health', tag: 'Optional', text: 'With your permission, Gymon reads steps and workouts from Health. It never writes to Health, and the data stays on your phone.' },
      ],
    },
    support: {
      title: 'Support',
      contactTitle: 'Contact',
      contactBody: 'For any question, problem or request, write to:',
      subscriptionTitle: 'Cancelling a subscription',
      subscriptionBody:
        'A subscription bought through the App Store is managed by Apple, and is cancelled in the Apple ID settings rather than inside Gymon.',
      subscriptionSteps: [
        'On iPhone: Settings → your name → Subscriptions → Gymon → Cancel Subscription.',
      ],
      subscriptionLink: 'Manage subscriptions at Apple',
      deleteTitle: 'Deleting the account',
      deleteLead: 'The account is deleted from inside the app:',
      // {profile} {settings} {deleteRow} {cta} {confirm} are the app's own
      // labels, filled in from `home.json` at build time.
      deleteSteps: [
        'Open the {profile} tab and tap the {settings} (gear) button at the top of the screen.',
        'Tap {deleteRow}.',
        'The screen that opens lists what will and will not be deleted. Tap {cta}, then confirm with {confirm}.',
      ],
      deleteWithoutApp: 'Deleting the account without the app, by email',
      documentsTitle: 'Documents',
    },
    // gymon.app/delete-account (Google Play "Delete account URL"; see deleteAccountPage in
    // src/lib/legal.ts). Every statement is checked against the app and the privacy policy
    // (app/src/locales/en/privacyPolicy.json `retention`, `payments`, `rights.howToday`) and
    // the delete-account Edge Function. Legal department, 2026-12-07.
    deleteAccount: {
      title: 'Delete your Gymon account',
      lead: 'This page explains how to delete an account in Gymon, the workout-tracking app developed by Osher Alon, and what happens to the data. An account can be deleted from inside the app, or without the app by email.',
      inAppTitle: 'In the app',
      inAppLead: 'On iPhone and on Android:',
      inAppNote: 'The deletion takes effect immediately and cannot be undone.',
      emailTitle: 'Without the app, by email',
      emailLead: 'To delete the account without installing or opening the app, send an email from the address the account is registered with to:',
      emailSubject: 'Delete my Gymon account',
      emailInclude: [
        'Subject: “Delete my Gymon account”.',
        'The email address the account is registered with, if the request is sent from a different address — for example, when the account was opened with Sign in with Apple and the address was hidden (an address ending in privaterelay.appleid.com).',
        'If a subscription was ever bought: a request to delete the subscription record kept by RevenueCat, the subscription service Gymon uses, as well (see below).',
      ],
      emailAfter:
        'Each request is verified before anything is deleted, so that no one can delete another person’s account. A request sent from the address the account is registered with needs nothing more; for a request sent from another address, the reply will explain how to confirm it. The account is deleted, and a confirmation sent, within 30 days of the request.\nAn account that was never registered (used without an email address, Google or Apple) has no detail by which it can be found, so it cannot be deleted by email. It can be deleted only in the app, as above, before signing out or removing the app.',
      dataTitle: 'What is deleted and what is kept',
      kept: [
        'Health data stays in Apple Health (iPhone) or Health Connect (Android). Gymon only reads it, with permission, on the device, and does not store it.',
        'Messages and photos already sent to OpenAI for processing may be kept there for up to 30 days, under OpenAI’s policy.',
        'Purchase records are kept by the store the purchase was made through (Apple or Google), under its own policy.',
        'The subscription record at RevenueCat, which holds only an internal account number and purchase data, is not deleted automatically. It is deleted on request, at gymon.official@gmail.com.',
        'For an account opened with Sign in with Apple and deleted from an Android device or by email, the link between the Apple account and Gymon stays in the Apple account. It can be removed in the Apple account settings, under Sign in with Apple.',
        'Emails sent to the support address, including the deletion request, stay in the support mailbox, separately from the account.',
      ],
      subscriptionTitle: 'Cancelling a subscription',
      subscriptionBody:
        'Deleting the account, or removing the app, does not cancel an active subscription. A subscription is cancelled separately, with the store it was bought through — preferably before deleting the account:',
      subscriptionSteps: [
        'iPhone (App Store): Settings → your name → Subscriptions → Gymon → Cancel Subscription. Or at https://apps.apple.com/account/subscriptions',
        'Android (Google Play): the Google Play app → profile picture → Payments & subscriptions → Subscriptions → Gymon → Cancel subscription. Or at https://play.google.com/store/account/subscriptions',
      ],
    },
    notFound: { title: 'Page not found', body: 'This page does not exist.' },
    blog: {
      title: 'Blog',
      heading: 'Blog',
      subheading: 'Training, strength and recovery — practical notes from the Gymon team.',
      by: 'by',
      readTime: (n) => `${n} min read`,
      dateLocale: 'en-US',
      back: 'All articles',
      scrollToRead: 'Scroll to read',
      disclaimer: 'General information only, not medical advice. Anyone with a medical condition, an injury or pain should consult a qualified professional before starting or changing a training routine.',
      empty: 'No articles yet.',
      article: {
        // Trust line (UX doctrine §6: say what the AI did, name the human, show the dates).
        drafted: 'Drafted with AI assistance from the sources listed below',
        reviewed: (name, date) => `Fact-checked and edited by ${name} on ${date}`,
        notReviewed: 'Not yet reviewed by the editor',
        published: (date) => `Published ${date}`,
        updated: (date) => `Updated ${date}`,
        sampleBanner: 'Sample article — it shows the article layout. It has not been reviewed and is not indexed.',
        bottomLine: 'Bottom line',
        keyPoints: 'Key points',
        // v2 layout (user decision 2026-10-07): idea cards, numbered steps, study detail only in the sources.
        inShort: 'In short',
        apply: 'How to apply it',
        step: (n) => `Step ${n}`,
        found: 'What it found',
        certainty: 'How sure',
        sourcesNote: 'study details and how sure each finding is',
        toc: 'In this article',
        faq: 'Common questions',
        quiz: 'Check yourself',
        quizAnswer: 'Show the answer',
        quizCorrect: 'Answer:',
        sources: 'Sources',
        source: 'Source',
        openSource: 'Open the source',
        toList: 'All sources',
        close: 'Close',
        abstractOnly: 'abstract or excerpt read, not the full text',
        tier: { PRIMARY: 'Primary research', AUTHORITY: 'Authority / position stand', SECONDARY: 'Secondary source' },
        type: {
          'meta-analysis': 'Meta-analysis',
          'systematic-review': 'Systematic review',
          rct: 'Randomised trial',
          cohort: 'Cohort study',
          'cross-sectional': 'Cross-sectional study',
          review: 'Review',
          'position-stand': 'Position stand',
          guideline: 'Guideline',
          other: 'Other',
        },
        evidence: {
          strong: 'Strong evidence',
          moderate: 'Moderate evidence',
          limited: 'Limited evidence',
          mixed: 'Mixed evidence',
          insufficient: 'Not enough evidence',
        },
        callout: { note: 'Note', myth: 'Common myth', safety: 'Safety' },
        gymon: {
          'log-example': 'Example from a Gymon log',
          'plan-logic': "How Gymon's plan builder decides",
          'teardown-finding': "From Gymon's review of workout apps",
          illustrative: 'Illustrative numbers, not user data.',
          cols: ['Set', 'Previous', 'kg', 'Reps', '✓'],
        },
        editor: {
          heading: 'About the editor',
          name: 'Osher Alon',
          // ⚠ User to confirm: this is Osher's public bio. Truthful by design (no credential claimed).
          bio: 'Edited by Osher Alon, founder of Gymon. Osher is not a certified coach or dietitian. Every article is checked against the sources listed at its end. For medical questions, consult a qualified professional.',
        },
        howMade:
          'How this article was made: an AI model drafted it from the research listed under Sources, and was allowed to cite only those sources. Automated checks then tested every reference link and every number against its source, and Osher Alon fact-checked and edited the article before publication. Corrections: ',
        howMadeSample:
          'How this sample was made: it was written by an AI coding assistant to demonstrate the article layout. Its two sources are real and checkable, but no editor has reviewed it. Corrections: ',
        aiImage: 'Header image: AI-generated.',
        endCta: {
          heading: 'Log it in Gymon',
          iphone: 'Gymon is an iPhone app.',
          soon: 'Coming soon to the App Store.',
          android: 'Android: coming soon.',
          link: 'Get Gymon on the App Store',
        },
        // CTA copy registry (UX doctrine §7: never AI-written; the writer only picks a slot).
        ctaSlots: {
          'log-sets': "Gymon shows last session's weight and reps next to every set, so the next small step is always in view.",
          'track-progress': 'Gymon keeps every set, so progress over weeks is something to read, not to remember.',
          'plan-builder': 'Gymon builds a plan from goal, experience, equipment and training days, and sets the sets, reps and rest for it.',
        },
        ctaInlineLink: 'See Gymon',
        calc: {
          'one-rep-max': {
            title: 'Estimate a one-rep max',
            unit: 'kg',
            weight: 'Weight lifted (kg)',
            reps: 'Reps completed (1 to 12)',
            result: 'Estimated 1RM',
            epley: 'Epley',
            brzycki: 'Brzycki',
            range: (lo, hi) => `The two formulas give ${lo} to ${hi} kg.`,
            invalidWeight: 'Enter a weight between 1 and 500 kg.',
            invalidReps: 'Enter whole reps between 1 and 12.',
            note: 'An estimate from one hard set, not a test. Formulas: Epley, weight × (1 + reps ÷ 30); Brzycki, weight × 36 ÷ (37 − reps).',
          },
        },
      },
    },
  },
  he: {
    langName: 'עברית',
    switchTo: 'English',
    playSoon: { name: 'Google Play', soon: 'בקרוב' },
    home: {
      title: 'Gymon',
      tagline: 'Gymon היא אפליקציה למעקב אחר אימוני כושר אישיים.',
      screenAlt: 'מסך הבית באפליקציית Gymon: האימונים של השבוע והצעדים של היום.',
    },
    nav: { home: 'דף הבית', privacy: 'מדיניות פרטיות', terms: 'תנאי שימוש', support: 'תמיכה', 'delete-account': 'מחיקת חשבון', blog: 'בלוג', pricing: 'מחירים' },
    cinematic: {
      tagline2: 'כל סט, מתועד.',
      cardHeading: 'תוכנית אישית, יומן ומאמן AI.',
      badges: [
        { icon: '⏱️', title: 'טיימר מנוחה', subtitle: '1:30' },
        { icon: '✅', title: 'סט 3 הושלם', subtitle: '6 חזרות ב־40 ק״ג' },
      ],
      ctaHeading: 'עכשיו באייפון',
      ctaDescription: 'מתחילים ב־14 ימי ניסיון חינם, ואחר כך מנוי חודשי או שנתי.',
      ctaLink: 'למחירים',
    },
    pricing: {
      title: 'מחירים',
      description: 'Gymon Premium: ‏19.90 ₪ לחודש או 149.90 ₪ לשנה, עם 14 ימי ניסיון חינם למנויים חדשים שזכאים לכך.',
      heading: 'מנוי אחד. כל Gymon.',
      sub: '14 ימים חינם לניסיון, ואחר כך מנוי חודשי או שנתי.',
      badge: '14 ימי ניסיון חינם',
      cardTitle: 'Gymon Premium',
      cardDescription: 'כל מה שיש באפליקציה, באייפון.',
      plans: [
        { id: 'yearly', name: 'שנתי', price: '₪149.90', period: 'לשנה', perMonth: '₪12.49 לחודש', save: 'חיסכון 37%', featured: true },
        { id: 'monthly', name: 'חודשי', price: '₪19.90', period: 'לחודש' },
      ],
      premiumTitle: 'מה כלול ב-Premium',
      premium: ["אימונים ללא הגבלה ב'האימונים שלי'", 'אפשר להתאמן בכל האימונים שבתוכנית', 'שיחה עם Gymon', 'היסטוריית האימונים', 'שיאים אישיים'],
      freeTitle: 'בחינם, בלי מנוי',
      free: ["אימון אחד ב'האימונים שלי', להתאמן בו ולתעד אותו", 'שאר האימונים נשמרים ונפתחים עם Premium'],
      cta: 'מתחילים 14 ימי ניסיון חינם',
      ctaSoon: 'בקרוב ב-App Store',
      terms: [
        'תקופת הניסיון מיועדת למנויים חדשים שזכאים לה. החיוב נעשה בחשבון ה-Apple בתום תקופת הניסיון, או באישור הרכישה כשאין תקופת ניסיון.',
        'המנוי מתחדש אוטומטית אלא אם בוטל לפחות 24 שעות לפני תום התקופה. ניהול וביטול: הגדרות ← השם ← מינויים. מחיקת החשבון ב-Gymon אינה מבטלת את המנוי.',
        'המחירים המוצגים הם מחירי ה-App Store בישראל. המחירים נקבעים ב-App Store ועשויים להשתנות לפי מדינה או אזור ומטבע; ה-App Store מציג את המחיר לפני הרכישה.',
      ],
    },
    showcase: [
      { key: 'logger', tag: 'יומן אימון', title: 'מתעדים סט בשניות', text: 'משקל וחזרות לכל סט, והמספרים מהפעם הקודמת כבר ממולאים. מסמנים סט כבוצע וטיימר המנוחה מתחיל.', alt: 'יומן האימון ב-Gymon: סטים עם משקל וחזרות, שלושה מסומנים כבוצעו.' },
      { key: 'chat', tag: 'שיחה עם Gymon', title: 'נתקעים? שואלים את Gymon', text: 'שואלים על תרגיל שלא מתקדם ומקבלים רעיונות מעשיים לאימון הבא.', alt: 'שיחה עם Gymon על לחיצת חזה שנתקעה.' },
      { key: 'plan', tag: 'התוכנית', title: 'שבוע שנבנה סביבכם', text: 'המטרה, התדירות ומקום האימון הופכים לשבוע אימונים טיפוסי.', alt: 'סקירת התוכנית ב-Gymon: המטרה, ארבעה אימונים בשבוע והאימונים של השבוע.' },
      { key: 'progress', tag: 'פרופיל', title: 'צעדים ומשקל במקום אחד', text: 'ממוצע הצעדים השבועי, הימים שבהם הושג יעד הצעדים, והמשקל מול היעד.', alt: 'הפרופיל ב-Gymon: ממוצע צעדים שבועי, יעד צעדים יומי ומשקל מול יעד.' },
      { key: 'summary', tag: 'סיכום אימון', title: 'כל אימון, בסיכום אחד', text: 'בסיום: משך האימון, התרגילים שהושלמו, המשקל הכולל וכל הסטים.', alt: 'סיכום אימון ב-Gymon: משך, תרגילים שהושלמו, משקל כולל וסטים.' },
    ],
    features: {
      title: 'מה יש ב-Gymon',
      description: 'הצצה קצרה למה שהאפליקציה עושה.',
      items: [
        { icon: 'plan', title: 'תוכנית שנבנית במיוחד', tag: 'שאלון קצר', text: 'עונים על כמה שאלות על המטרה, הניסיון, הציוד וימי האימון, ומקבלים תוכנית שבועית עם סטים, חזרות ומנוחה.' },
        { icon: 'log', title: 'המספרים מהפעם הקודמת, מול העיניים', tag: 'יומן אימון', text: 'ליד כל סט מופיעים המשקל והחזרות מהפעם הקודמת של אותו אימון, כך שהצעד הבא ברור.' },
        { icon: 'timer', title: 'טיימר מנוחה שמתחיל לבד', tag: 'יומן אימון', text: 'מסמנים סט כבוצע וטיימר המנוחה מתחיל. בתרגילים מבוססי זמן, כמו ריצה, יש שעון עצר.' },
        { icon: 'chat', title: 'בונים אימון בשיחה', tag: 'שיחה עם Gymon', text: 'מספרים מה רוצים לאמן, כמה זמן יש וממה להימנע, ו-Gymon בונה איתכם את האימון.' },
        { icon: 'trend', title: 'הסט הטוב ביותר בכל תרגיל', tag: 'היסטוריה', text: 'רואים את האימונים הקודמים בכל תרגיל, את הסט הטוב ביותר בכל אחד ואת מגמת הנפח לאורך זמן.' },
        { icon: 'lang', title: 'עברית מלאה, מימין לשמאל', tag: 'שפה', text: 'כל המסכים עובדים בעברית מימין לשמאל, וגם באנגלית.' },
        { icon: 'book', title: 'הוראות ביצוע לכל תרגיל', tag: 'מאגר תרגילים', text: 'לכל תרגיל במאגר יש הוראות ביצוע, גם בעברית.' },
        { icon: 'health', title: 'צעדים מ-Apple Health', tag: 'לבחירה', text: 'בהרשאה, Gymon קורא צעדים ואימונים מ-Health. שום דבר לא נכתב ל-Health, והנתונים נשארים בטלפון.' },
      ],
    },
    support: {
      title: 'תמיכה',
      contactTitle: 'יצירת קשר',
      contactBody: 'לכל שאלה, תקלה או בקשה אפשר לכתוב לכתובת:',
      subscriptionTitle: 'ביטול מנוי',
      subscriptionBody:
        'מנוי שנרכש דרך App Store מנוהל אצל Apple, והביטול שלו נעשה בהגדרות ה-Apple ID ולא בתוך Gymon.',
      subscriptionSteps: ['באייפון: הגדרות ← השם בראש המסך ← מינויים ← Gymon ← ביטול המינוי.'],
      subscriptionLink: 'ניהול מינויים אצל Apple',
      deleteTitle: 'מחיקת חשבון',
      deleteLead: 'מחיקת החשבון נעשית מתוך האפליקציה:',
      deleteSteps: [
        'בלשונית {profile}, לחיצה על כפתור {settings} (גלגל השיניים) בראש המסך.',
        'לחיצה על {deleteRow}.',
        'במסך שנפתח מופיע מה יימחק ומה לא. לחיצה על {cta}, ואז אישור ב{confirm}.',
      ],
      deleteWithoutApp: 'מחיקת החשבון בלי האפליקציה, באימייל',
      documentsTitle: 'מסמכים',
    },
    deleteAccount: {
      title: 'מחיקת חשבון Gymon',
      lead: 'בדף הזה מוסבר איך מוחקים חשבון ב-Gymon, אפליקציית מעקב האימונים שפותחה על ידי אושר אלון (Osher Alon), ומה קורה למידע. אפשר למחוק את החשבון מתוך האפליקציה, או בלי האפליקציה, באימייל.',
      inAppTitle: 'מתוך האפליקציה',
      inAppLead: 'באייפון ובאנדרואיד:',
      inAppNote: 'המחיקה מתבצעת מיד, ואי אפשר לבטל אותה.',
      emailTitle: 'בלי האפליקציה, באימייל',
      emailLead: 'כדי למחוק את החשבון בלי להתקין או לפתוח את האפליקציה, יש לשלוח אימייל מהכתובת שהחשבון רשום בה אל:',
      emailSubject: 'מחיקת חשבון Gymon',
      emailInclude: [
        'נושא: "מחיקת חשבון Gymon".',
        'כתובת האימייל שהחשבון רשום בה, אם הבקשה נשלחת מכתובת אחרת — למשל כשהחשבון נפתח עם "התחברות עם Apple" והכתובת הוסתרה (כתובת שמסתיימת ב-privaterelay.appleid.com).',
        'אם נרכש אי פעם מנוי: בקשה למחוק גם את רשומת המנוי שנשמרת ב-RevenueCat, שירות המנויים ש-Gymon משתמשת בו (פירוט בהמשך).',
      ],
      emailAfter:
        'כל בקשה נבדקת לפני שנמחק משהו, כדי שאי אפשר יהיה למחוק חשבון של מישהו אחר. בקשה שנשלחת מהכתובת שהחשבון רשום בה לא דורשת שום דבר נוסף; בבקשה מכתובת אחרת, התשובה תסביר איך לאשר אותה. החשבון נמחק, ונשלח אישור על כך, תוך 30 יום מהבקשה.\nחשבון שלא נרשם מעולם (שימוש בלי כתובת אימייל, Google או Apple) אין בו שום פרט שאפשר לאתר אותו לפיו, ולכן אי אפשר למחוק אותו באימייל. אפשר למחוק אותו רק מתוך האפליקציה, כמתואר למעלה, לפני יציאה מהחשבון או הסרת האפליקציה.',
      dataTitle: 'מה נמחק ומה נשמר',
      kept: [
        'נתוני בריאות נשארים ב-Apple Health (באייפון) או ב-Health Connect (באנדרואיד). Gymon רק קוראת אותם, בהרשאה, במכשיר, ולא שומרת אותם.',
        'הודעות ותמונות שכבר נשלחו לעיבוד אצל OpenAI עשויות להישמר שם עד 30 יום, לפי המדיניות של OpenAI.',
        'רשומות הרכישה נשמרות אצל החנות שדרכה נעשתה הרכישה (Apple או Google), לפי המדיניות שלה.',
        'רשומת המנוי ב-RevenueCat, שיש בה רק מספר חשבון פנימי ונתוני רכישה, לא נמחקת אוטומטית. היא נמחקת לפי בקשה, בכתובת gymon.official@gmail.com.',
        'בחשבון שנפתח עם "התחברות עם Apple" ונמחק ממכשיר אנדרואיד או באימייל, הקישור בין חשבון ה-Apple ל-Gymon נשאר בחשבון ה-Apple. אפשר להסיר אותו בהגדרות חשבון ה-Apple, תחת "התחברות עם Apple".',
        'אימיילים שנשלחו לכתובת התמיכה, כולל בקשת המחיקה, נשארים בתיבת התמיכה, בנפרד מהחשבון.',
      ],
      subscriptionTitle: 'ביטול מנוי',
      subscriptionBody:
        'מחיקת החשבון, או הסרת האפליקציה, לא מבטלת מנוי פעיל. ביטול המנוי נעשה בנפרד, מול החנות שדרכה נרכש — עדיף לפני מחיקת החשבון:',
      subscriptionSteps: [
        'אייפון (App Store): הגדרות ← השם בראש המסך ← מינויים ← Gymon ← ביטול המינוי. או בכתובת https://apps.apple.com/account/subscriptions',
        'אנדרואיד (Google Play): אפליקציית Google Play ← תמונת הפרופיל ← תשלומים ומינויים ← מינויים ← Gymon ← ביטול המינוי. או בכתובת https://play.google.com/store/account/subscriptions',
      ],
    },
    notFound: { title: 'הדף לא נמצא', body: 'הדף הזה לא קיים.' },
    blog: {
      title: 'בלוג',
      heading: 'בלוג',
      subheading: 'אימונים, כוח והתאוששות — הערות מעשיות מצוות Gymon.',
      by: 'מאת',
      readTime: (n) => (n === 1 ? 'דקת קריאה אחת' : `${n} דקות קריאה`),
      dateLocale: 'he-IL',
      back: 'כל המאמרים',
      scrollToRead: 'גללו לקריאה',
      disclaimer: 'מידע כללי בלבד, ולא ייעוץ רפואי. במקרה של מצב רפואי, פציעה או כאב, יש להתייעץ עם איש מקצוע מוסמך לפני התחלה או שינוי של שגרת אימונים.',
      empty: 'עדיין אין מאמרים.',
      article: {
        drafted: 'נכתב בסיוע AI על בסיס המקורות שבסוף המאמר',
        reviewed: (name, date) => `נבדק ונערך על ידי ${name} ב-${date}`,
        notReviewed: 'טרם עבר בדיקה ועריכה אנושית',
        published: (date) => `פורסם ב-${date}`,
        updated: (date) => `עודכן ב-${date}`,
        sampleBanner: 'מאמר לדוגמה — מציג את תבנית המאמר. הוא לא נבדק ולא מאונדקס במנועי חיפוש.',
        bottomLine: 'השורה התחתונה',
        keyPoints: 'עיקרי הדברים',
        inShort: 'בקצרה',
        apply: 'איך מיישמים',
        step: (n) => `שלב ${n}`,
        found: 'מה נמצא',
        certainty: 'רמת הוודאות',
        sourcesNote: 'פרטי המחקרים ועד כמה כל ממצא ודאי',
        toc: 'במאמר',
        faq: 'שאלות נפוצות',
        quiz: 'בדיקה עצמית',
        quizAnswer: 'הצגת התשובה',
        quizCorrect: 'התשובה:',
        sources: 'מקורות',
        source: 'מקור',
        openSource: 'לפתיחת המקור',
        toList: 'כל המקורות',
        close: 'סגירה',
        abstractOnly: 'נקרא תקציר או קטע, לא המאמר המלא',
        tier: { PRIMARY: 'מחקר ראשוני', AUTHORITY: 'גוף מקצועי / עמדה רשמית', SECONDARY: 'מקור משני' },
        type: {
          'meta-analysis': 'מטא-אנליזה',
          'systematic-review': 'סקירה שיטתית',
          rct: 'ניסוי מבוקר',
          cohort: 'מחקר עוקבה',
          'cross-sectional': 'מחקר חתך',
          review: 'סקירה',
          'position-stand': 'עמדה רשמית',
          guideline: 'הנחיה',
          other: 'אחר',
        },
        evidence: {
          strong: 'ראיות חזקות',
          moderate: 'ראיות בינוניות',
          limited: 'ראיות מוגבלות',
          mixed: 'ראיות לא חד-משמעיות',
          insufficient: 'אין מספיק ראיות',
        },
        callout: { note: 'הערה', myth: 'מיתוס נפוץ', safety: 'בטיחות' },
        gymon: {
          'log-example': 'דוגמה מיומן אימונים ב-Gymon',
          'plan-logic': 'איך בונה התוכניות של Gymon מחליט',
          'teardown-finding': 'מתוך הסקירה של Gymon על אפליקציות אימון',
          illustrative: 'מספרים להמחשה, לא נתוני משתמשים.',
          cols: ['סט', 'קודם', 'ק"ג', 'חזרות', '✓'],
        },
        editor: {
          heading: 'על העריכה',
          name: 'אושר אלון',
          // ⚠ לאישור המשתמשת: הביוגרפיה הפומבית. ניסוח ניטרלי מגדרית, בלי הסמכה שאין.
          bio: 'עריכה: אושר אלון, מייסדת Gymon. אושר אינה מאמנת מוסמכת או דיאטנית. כל מאמר נבדק מול המקורות המופיעים בסופו. בשאלות רפואיות יש לפנות לאיש מקצוע מוסמך.',
        },
        howMade:
          'איך נכתב המאמר: מודל AI כתב טיוטה על בסיס המחקר שמופיע תחת "מקורות", והורשה לצטט רק אותו. בדיקות אוטומטיות בדקו כל קישור לכל מקור וכל מספר מול המקור שלו, ואושר אלון בדק וערך את המאמר לפני הפרסום. לתיקונים: ',
        howMadeSample:
          'איך נכתבה הדוגמה: עוזר תכנות מבוסס AI כתב אותה כדי להדגים את תבנית המאמר. שני המקורות אמיתיים ואפשר לבדוק אותם, אבל איש לא בדק ולא ערך את הטקסט. לתיקונים: ',
        aiImage: 'תמונת הפתיחה נוצרה ב-AI.',
        endCta: {
          heading: 'לתעד ב-Gymon',
          iphone: 'Gymon היא אפליקציה לאייפון.',
          soon: 'בקרוב ב-App Store.',
          android: 'אנדרואיד: בקרוב.',
          link: 'להורדת Gymon ב-App Store',
        },
        ctaSlots: {
          'log-sets': 'ב-Gymon המשקל והחזרות מהאימון הקודם מופיעים ליד כל סט, כך שהצעד הבא תמיד מול העיניים.',
          'track-progress': 'Gymon שומרת כל סט, כך שההתקדמות לאורך שבועות כתובה ולא נשענת על הזיכרון.',
          'plan-builder': 'Gymon בונה תוכנית לפי מטרה, ניסיון, ציוד וימי אימון, וקובעת בה סטים, חזרות ומנוחה.',
        },
        ctaInlineLink: 'להכיר את Gymon',
        calc: {
          'one-rep-max': {
            title: 'הערכת חזרה מקסימלית (1RM)',
            unit: 'ק"ג',
            weight: 'המשקל שהורם (ק"ג)',
            reps: 'מספר החזרות (1 עד 12)',
            result: '1RM משוער',
            epley: 'Epley',
            brzycki: 'Brzycki',
            range: (lo, hi) => `שתי הנוסחאות נותנות ${lo} עד ${hi} ק"ג.`,
            invalidWeight: 'יש להזין משקל בין 1 ל-500 ק"ג.',
            invalidReps: 'יש להזין מספר שלם של חזרות, 1 עד 12.',
            note: 'הערכה מסט קשה אחד, לא מבחן. הנוסחאות: Epley — משקל כפול (1 ועוד חזרות חלקי 30); Brzycki — משקל כפול 36 חלקי (37 פחות חזרות).',
          },
        },
      },
    },
  },
};
