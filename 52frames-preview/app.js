(function () {
  "use strict";

  var APP_VERSION = "2026.12.29.preview6";
  var META = window.PORTFOLIO_META;
  var DATA = window.PORTFOLIO_DATA;
  var TOTAL = DATA.length;
  var BASE = META.photoBaseUrl;
  var PHOTO_DIR = META.photoDir || "../52frames/assets/photos/";
  var YEAR_COLOR = { 2024: "var(--y2024)", 2025: "var(--y2025)", 2026: "var(--y2026)" };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var I18N = {
    he: {
      dir: "rtl",
      pageTitle: "דורון שטיין · פורטפוליו 52Frames (תצוגה מקדימה)",
      pageDesc: "שלוש שנים, 156 שבועות ברצף ב־52Frames — פורטפוליו הצילום של דורון שטיין מנתניה (2024–2026).",
      previewBanner: "<strong>תצוגה מקדימה לפני שחרור</strong> · גרסה משודרגת בהשראת 52Frames Wrapped (EXIF, סיפורים, גלריית שיאים וכרטיס PNG)",
      previewBack: "לאתר הרשמי הנוכחי",
      navAria: "ניווט בדף",
      navBrand: "דורון שטיין <b>· 52Frames</b>",
      navLens: "מאחורי העדשה",
      navYears: "שלוש השנים",
      navStreak: "הרצף",
      navJourney: "המסע",
      navExplorer: "כל 156",
      navCard: "כרטיס שיתוף",
      shareBtn: "שיתוף",
      shareAria: "העתקת קישור לעמוד",
      shareCopied: "הקישור הועתק! אפשר לשלוח לחברים",
      updateAvailable: "יש גרסה חדשה של האתר",
      updateRefresh: "רענון",
      updateCloseAria: "סגירת ההודעה",
      themeAria: "החלפת מצב בהיר/כהה",
      heroName: "דורון שטיין",
      heroTitle: "שלוש שנים בפריימים",
      heroWho: "נתניה, ישראל · חבר ב־52Frames מאז ינואר 2024",
      heroSub: 'מהפריים הראשון של 2024 ועד <span class="en" dir="ltr">Hourglass</span> שסוגרת את 2026: <strong>156 הגשות ברצף, בלי להחמיץ אף שבוע אחד</strong>, בשלוש שנים מלאות.',
      ctaProfile: "לפרופיל ב־52Frames",
      ctaFacebook: "פייסבוק",
      hsZoom: "הגדלה",
      progAria: "הרצף כולו: 156 הגשות, מ־2024 שבוע 1 ועד 2026 שבוע 52",
      progStart: "2024 · שבוע 1",
      progEnd: "2026 · שבוע 52 הוגש",
      statsAria: "מספרי הפורטפוליו",
      statSubLabel: "הגשות בסך הכול",
      statSubNote: "155 פורסמו, Hourglass ממתינה לפרסום",
      statCommLabel: "תגובות שהתקבלו",
      statCommNote: "בממוצע 4.6 תגובות לתמונה שפורסמה",
      statLoveLabel: "לבבות שהתקבלו",
      statLoveNote: "בממוצע 14.8 לבבות לתמונה שפורסמה",
      statFollowLabel: "עוקבים / עוקב אחריהם",
      statFollowNote: "קהילה פעילה ב־52Frames",
      badgesLabel: "התגים על הפרופיל:",
      badgeAllTime: "רצף כל הזמנים",
      badgeStaff: "בחירת הצוות",
      badgeExtra: "Extra Credit",
      polaroidTitle: "שלוש שנים, שלוש תמונות מפתח",
      polaroidLead: "מכל שנה בפורטפוליו נבחרה התמונה שעוררה הכי הרבה שיח בקהילה. לחצו על כל פולארויד כדי לפתוח אותה במסך מלא ולקרוא את הסיפור מאחוריה.",
      lensTitle: "מאחורי העדשה",
      lensLead: "פילוח אמיתי מתוך נתוני ה־EXIF של 144 התמונות עם פרטי מצלמה: בין ה־Canon EOS 5D Mark IV ל־Samsung Galaxy S23+, ועד לשיאי החשיפה.",
      lensShift: function (by) {
        return "התפתחות לפי שנה (Canon מול Galaxy): 2024 (" + by[2024][0] + " / " + by[2024][1] + ") · 2025 (" + by[2025][0] + " / " + by[2025][1] + ") · 2026 (" + by[2026][0] + " / " + by[2026][1] + ")";
      },
      recLongest: "החשיפה הארוכה ביותר",
      recFastest: "התריס המהיר ביותר",
      recIso: "ה־ISO הגבוה ביותר",
      yearsTitle: "שלוש שנים, שלושה פרקים",
      yearsLead: "כל שנה נסגרה ב־52 מתוך 52. התגובות הגיעו לשיא ב־2025, הלבבות ממשיכים לעלות משנה לשנה, וב־2026 הגיעה התמונה המדוברת והאהובה ביותר בפורטפוליו כולו.",
      yearSub: { 2024: "השנה הראשונה · 52/52", 2025: "השנה השנייה · 52/52", 2026: "השנה השלישית · 52/52" },
      dlComments: "תגובות",
      dlLoves: "לבבות",
      dlViews: "צפיות",
      dlLovesAvg: "לבבות לתמונה",
      yearTopLabel: function (w, c, staff) {
        return "המדוברת של השנה · שבוע " + w + " · " + c + " תגובות" + (staff ? " · בחירת הצוות" : "");
      },
      yearsNote: 'הצפיות הן סכום שדה הצפיות (<span class="en" dir="ltr">num_views</span>) ב־52Frames: <strong>2,966 צפיות</strong> על 155 התמונות שפורסמו.',
      streakTitle: "רצף שלא נשבר",
      streakLead: "כל משבצת היא שבוע — כל 156 השבועות של 2024–2026 במבט אחד. לחצו על כל תמונה או מספר כדי לקפוץ ישר אליה במסע.",
      streakViewAria: "מצב תצוגת הרצף",
      streakModeThumbs: "תמונות ממוזערות",
      streakModeNums: "מספרי שבועות",
      streakYearDone: "52 מתוך 52",
      streakCellLabel: function (y, w, title, pending) {
        return y + " שבוע " + w + ", " + title + (pending ? ", הוגשה וממתינה לפרסום" : "");
      },
      streakNote: 'המשבצת האחרונה, <strong>2026 שבוע 52</strong>, מסומנת במסגרת מקווקוות: <span class="en" dir="ltr">Hourglass</span> הוגשה וממתינה לפרסום.',
      podiumTitle: "המדוברות של כל הזמנים",
      podiumLead: "מתוך 712 התגובות שהתקבלו על 155 התמונות שפורסמו, שלוש התמונות האלה אספו יחד 75. שתיים מהן גם נבחרו לבחירת הצוות.",
      podiumRank: function (rank, y, w, staff) {
        return "מקום " + rank + " · " + y + " שבוע " + w + (staff ? " · בחירת הצוות" : "");
      },
      commentsWord: "תגובות",
      lovesWord: "לבבות",
      challengePrefix: "האתגר: ",
      viewOn52: "לצפייה בפרסום ב־52Frames",
      journeyTitle: "המסע, מההתחלה",
      journeyLead: 'עברו בין כל 156 ההגשות לפי הסדר — עכשיו כולל הסיפור שכתבת לכל תמונה ונתוני ה־EXIF, ורקע אווירה שמתאים את עצמו לכל פריים.',
      journeyWeek: function (y, w) { return y + " · שבוע " + w; },
      journeySubOf: function (n, tot) { return "הגשה " + n + " מתוך " + tot; },
      journeyPendingBadge: "הוגשה · ממתינה לפרסום",
      journeyPending: "הוגשה וממתינה לפרסום · התמונה והקישור יתווספו כשתופיע בפרופיל",
      photoPending: "התמונה תופיע כאן אחרי הפרסום ב־52Frames",
      prev: "הקודם",
      next: "הבא",
      qrText: "סרקו בטלפון כדי להגיע לאתר",
      qrDownload: "הורדת קוד QR",
      hsHint: "גלריית השיאים שלי: לחצו על אחד הריבועים כדי להחליף תמונה, או על התמונה הגדולה כדי לעבור לבאה.",
      play: "הפעלה",
      pause: "עצירה",
      playAria: "הפעלת המסע",
      pauseAria: "עצירת המסע",
      prevAria: "לשבוע הקודם",
      nextAria: "לשבוע הבא",
      sliderAria: "בחירת הגשה במסע",
      cardStudioTitle: "כרטיס שיתוף אישי (PNG)",
      cardStudioLead: "בחרו אחת מ־3 תמונות השיא, והורידו כרטיס סיכום מעוצב ומוכן לשיתוף בוואטסאפ, פייסבוק או אינסטגרם — בשפה הפעילה כרגע.",
      cardDownload: "הורדת כרטיס PNG",
      cardDownloaded: "הכרטיס הורד בהצלחה!",
      cardSubtitle: "שלוש שנים בפריימים · 2024–2026",
      cardKpi1: "שבועות ברצף",
      cardKpi2: "לבבות",
      cardKpi3: "תגובות",
      explorerTitle: "כל 156 התמונות",
      explorerLead: 'הפורטפוליו המלא, כולל חיפוש לפי כותרת, אתגר, מצלמה או תיאור, וסינון לפי שנה או Extra Credit.',
      searchPlaceholder: "חיפוש לפי כותרת, אתגר, תיאור או מצלמה (למשל Canon, Galaxy, Tunnel)",
      searchAria: "חיפוש תמונות",
      filterAll: "הכול · 156",
      filterTop: "הכי מדוברות",
      filterLoved: "הכי אהובות",
      filterStaff: "בחירת הצוות",
      filterExtra: "Extra Credit · 33",
      sortAsc: "סדר: מההתחלה",
      sortDesc: "סדר: מהסוף להתחלה",
      showingCount: function (shown, tot) { return "מציג " + shown + " מתוך " + tot + " תמונות"; },
      cardWeek: function (y, w) { return '<span class="mono">' + y + '</span> · שבוע <span class="mono">' + w + "</span>"; },
      cardPendingNote: "ממתינה לפרסום · התמונה והקישור יתווספו עם הפרסום",
      staffPick: "בחירת הצוות",
      emptyMsg: "לא נמצאה תמונה שמתאימה לחיפוש הזה.",
      clearBtn: "ניקוי החיפוש והסינון",
      week52Title: 'הפרק השלישי נסגר ב־<span class="en" dir="ltr">Hourglass</span>',
      week52Body: "שבוע 52 של 2026 הוגש, והרצף שלם: שלוש שנים, 156 הגשות, בלי שבוע אחד חסר. התמונה עדיין ממתינה לפרסום בפרופיל.",
      week52Status: "הוגשה · ממתינה לפרסום",
      footerNote: 'הנתונים, התיאורים ונתוני ה־EXIF סונכרנו מהפרופיל של דורון ב־52Frames ב־28 בדצמבר 2026 (155 פורסמו + שבוע 52 ממתין לפרסום).',
      footerProfile: "פרופיל 52Frames",
      lbAria: "תצוגת תמונה מוגדלת",
      lbCloseAria: "סגירת התצוגה המוגדלת",
      lbPrevAria: "לתמונה הקודמת",
      lbNextAria: "לתמונה הבאה",
      zoomAria: function (title, y, w) { return "הגדלת התמונה " + title + ", " + y + " שבוע " + w; },
      lbSub: function (item) {
        return item[0] + " · שבוע " + item[1] + " · האתגר: " + item[2]
          + " · " + item[5] + " תגובות · " + item[6] + " לבבות"
          + (item[7] ? " · בחירת הצוות" : "");
      },
      extraSearchPending: " הוגשה ממתינה לפרסום pending",
      extraSearchStaff: " בחירת הצוות committee staff pick"
    },
    en: {
      dir: "ltr",
      pageTitle: "Doron Stein · 52Frames Portfolio (Preview)",
      pageDesc: "Three full years, 156 consecutive weekly challenges on 52Frames — photography portfolio by Doron Stein (Netanya, Israel).",
      previewBanner: "<strong>Pre-release Preview</strong> · Wrapped-inspired upgrade (EXIF stats, photo stories, hero showcase &amp; PNG share card)",
      previewBack: "Back to Current Live Site",
      navAria: "Page navigation",
      navBrand: "Doron Stein <b>· 52Frames</b>",
      navLens: "EXIF & Lens",
      navYears: "Years",
      navStreak: "Streak",
      navJourney: "Journey",
      navExplorer: "All 156",
      navCard: "Share Card",
      shareBtn: "Share",
      shareAria: "Copy link to this page",
      shareCopied: "Link copied! Ready to share with friends",
      updateAvailable: "A new version of this page is available",
      updateRefresh: "Refresh",
      updateCloseAria: "Dismiss notification",
      themeAria: "Toggle light or dark theme",
      heroName: "Doron Stein",
      heroTitle: "Three Years in Frames",
      heroWho: "Netanya, Israel · 52Frames member since Jan 2024",
      heroSub: 'From the very first frame of 2024 to <span class="en">Hourglass</span> closing out 2026: <strong>156 consecutive weekly submissions, never missing a single week</strong> across three full years.',
      ctaProfile: "52Frames Profile",
      ctaFacebook: "Facebook",
      hsZoom: "Zoom",
      progAria: "Full streak: 156 submissions from 2024 Week 1 to 2026 Week 52",
      progStart: "2024 · Week 1",
      progEnd: "2026 · Week 52 submitted",
      statsAria: "Portfolio statistics",
      statSubLabel: "Total Submissions",
      statSubNote: "155 published, Hourglass awaiting publication",
      statCommLabel: "Comments Received",
      statCommNote: "Avg. 4.6 comments per published photo",
      statLoveLabel: "Loves Received",
      statLoveNote: "Avg. 14.8 loves per published photo",
      statFollowLabel: "Followers / Following",
      statFollowNote: "Active in the 52Frames community",
      badgesLabel: "Profile Badges:",
      badgeAllTime: "All-Time Streak",
      badgeStaff: "Committee Pick",
      badgeExtra: "Extra Credit",
      polaroidTitle: "Three Years, Three Signature Frames",
      polaroidLead: "Each year's most talked-about frame, laid out as prints on a table. Click any Polaroid to open it full-screen and read the story behind the shot.",
      lensTitle: "Behind the Lens",
      lensLead: "Real EXIF telemetry across 144 frames with camera metadata: balancing the Canon EOS 5D Mark IV and Samsung Galaxy S23+, plus exposure extremes.",
      lensShift: function (by) {
        return "By year (Canon vs. Galaxy): 2024 (" + by[2024][0] + " / " + by[2024][1] + ") · 2025 (" + by[2025][0] + " / " + by[2025][1] + ") · 2026 (" + by[2026][0] + " / " + by[2026][1] + ")";
      },
      recLongest: "Longest Exposure",
      recFastest: "Fastest Shutter",
      recIso: "Highest ISO",
      yearsTitle: "Three Years, Three Chapters",
      yearsLead: "Every year finished 52 out of 52. Comments peaked in 2025, loves climbed every year, and 2026 brought the most talked-about and most loved frame in the portfolio.",
      yearSub: { 2024: "Year One · 52/52", 2025: "Year Two · 52/52", 2026: "Year Three · 52/52" },
      dlComments: "Comments",
      dlLoves: "Loves",
      dlViews: "Views",
      dlLovesAvg: "Loves / Photo",
      yearTopLabel: function (w, c, staff) {
        return "Most discussed · Week " + w + " · " + c + " comments" + (staff ? " · Committee Pick" : "");
      },
      yearsNote: 'Views are the sum of <span class="en">num_views</span> recorded by 52Frames: <strong>2,966 total views</strong> across 155 published photos.',
      streakTitle: "An Unbroken Streak",
      streakLead: "Every tile is a week — all 156 frames across 2024–2026 at a glance. Click any thumbnail or week number to jump straight to it in the Journey.",
      streakViewAria: "Streak view mode",
      streakModeThumbs: "Thumbnails",
      streakModeNums: "Week numbers",
      streakYearDone: "52 of 52",
      streakCellLabel: function (y, w, title, pending) {
        return y + " Week " + w + ", " + title + (pending ? ", submitted and awaiting publication" : "");
      },
      streakNote: 'The final tile, <strong>2026 Week 52</strong>, is outlined with a dashed border: <span class="en">Hourglass</span> is awaiting publication.',
      podiumTitle: "All-Time Most Talked About",
      podiumLead: "Out of 712 comments across 155 published photos, these three frames sparked 75 conversations — and two were selected as Committee Picks.",
      podiumRank: function (rank, y, w, staff) {
        return "#" + rank + " · " + y + " Week " + w + (staff ? " · Committee Pick" : "");
      },
      commentsWord: "comments",
      lovesWord: "loves",
      challengePrefix: "Challenge: ",
      viewOn52: "View on 52Frames",
      journeyTitle: "The Journey, From Frame One",
      journeyLead: 'Step through all 156 weekly submissions — now with your original story caption, EXIF camera settings, and a photo-reactive ambient backdrop.',
      journeyWeek: function (y, w) { return y + " · Week " + w; },
      journeySubOf: function (n, tot) { return "Frame " + n + " of " + tot; },
      journeyPendingBadge: "Submitted · Awaiting publication",
      journeyPending: "Submitted & awaiting publication — photo and link will appear once live",
      photoPending: "Photo will appear here once published on 52Frames",
      prev: "Prev",
      next: "Next",
      qrText: "Scan with your phone to open the site",
      qrDownload: "Download QR code",
      hsHint: "My highlights gallery: tap a square to switch photo, or tap the big photo for the next one.",
      play: "Play",
      pause: "Pause",
      playAria: "Play slideshow",
      pauseAria: "Pause slideshow",
      prevAria: "Previous week",
      nextAria: "Next week",
      sliderAria: "Select frame in journey",
      cardStudioTitle: "Shareable Wrapped Card (PNG)",
      cardStudioLead: "Pick one of 3 signature frames and download a crisp 1080×1350 summary card ready for WhatsApp, Facebook, or Instagram — in the active language.",
      cardDownload: "Download PNG Card",
      cardDownloaded: "Card downloaded!",
      cardSubtitle: "Three Years in Frames · 2024–2026",
      cardKpi1: "Weeks Streak",
      cardKpi2: "Loves",
      cardKpi3: "Comments",
      explorerTitle: "All 156 Photos",
      explorerLead: 'Browse the complete archive. Search by title, challenge, story caption, or camera — or filter by year and Extra Credit.',
      searchPlaceholder: "Search by title, challenge, story, or camera (e.g. Canon, Galaxy, Tunnel)",
      searchAria: "Search photos",
      filterAll: "All · 156",
      filterTop: "Most Commented",
      filterLoved: "Most Loved",
      filterStaff: "Committee Picks",
      filterExtra: "Extra Credit · 33",
      sortAsc: "Order: Oldest first",
      sortDesc: "Order: Newest first",
      showingCount: function (shown, tot) { return "Showing " + shown + " of " + tot + " photos"; },
      cardWeek: function (y, w) { return '<span class="mono">' + y + '</span> · Week <span class="mono">' + w + "</span>"; },
      cardPendingNote: "Awaiting publication — photo & link coming soon",
      staffPick: "Committee Pick",
      emptyMsg: "No photos match that search.",
      clearBtn: "Clear search & filters",
      week52Title: 'Chapter Three Closes with <span class="en">Hourglass</span>',
      week52Body: "Week 52 of 2026 is submitted and the streak is complete: three full years, 156 frames, zero weeks missed.",
      week52Status: "Submitted · Awaiting publication",
      footerNote: 'Stats, captions, and EXIF metadata synced from Doron’s 52Frames profile on December 28, 2026 (155 published + Week 52 awaiting publication).',
      footerProfile: "52Frames Profile",
      lbAria: "Expanded photo view",
      lbCloseAria: "Close lightbox",
      lbPrevAria: "Previous photo",
      lbNextAria: "Next photo",
      zoomAria: function (title, y, w) { return "Zoom photo " + title + ", " + y + " Week " + w; },
      lbSub: function (item) {
        return item[0] + " · Week " + item[1] + " · Challenge: " + item[2]
          + " · " + item[5] + " comments · " + item[6] + " loves"
          + (item[7] ? " · Committee Pick" : "");
      },
      extraSearchPending: " submitted awaiting pending הוגשה ממתינה",
      extraSearchStaff: " committee staff pick בחירת הצוות"
    }
  };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function isPending(item) { return !item[4]; }
  function imgSrc(item) { return PHOTO_DIR + item[0] + "-week-" + pad(item[1]) + ".jpg"; }
  function exifParts(item) {
    var parts = [];
    if (item[9]) parts.push(item[9]);
    if (item[11]) parts.push(item[11] + "mm");
    if (item[10]) parts.push(item[10]);
    if (item[12]) parts.push(item[12]);
    if (item[13]) parts.push("ISO " + item[13]);
    return parts;
  }

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "he") return urlLang;
    try {
      var saved = localStorage.getItem("52frames_lang");
      if (saved === "en" || saved === "he") return saved;
    } catch (e) {}
    return "he";
  }

  var lang = detectInitialLang();
  var t = I18N[lang];
  var cur = 0;
  var timer = null;
  var filter = "all";
  var descending = false;
  var lbCur = 0;
  var lbReturnFocus = null;
  var hsPos = 0;
  var selectedCardIdx = META.cardChoices[0];

  /* ---------- theme toggle ---------- */
  var themeBtn = document.getElementById("themeBtn");
  var themeIcon = document.getElementById("themeIcon");
  var SUN_PATH = "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5h0a1 1 0 0 0-1 1v2a1 1 0 0 0 2 0V3a1 1 0 0 0-1-1zm0 17a1 1 0 0 0-1 1v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-1-1zM4.22 5.64l1.42 1.42a1 1 0 1 0 1.41-1.41L5.64 4.22a1 1 0 0 0-1.42 1.42zm12.73 12.73l1.42 1.42a1 1 0 0 0 1.41-1.41l-1.42-1.42a1 1 0 0 0-1.41 1.41zM2 12a1 1 0 0 0 1 1h2a1 1 0 0 0 0-2H3a1 1 0 0 0-1 1zm17 0a1 1 0 0 0 1 1h2a1 1 0 0 0 0-2h-2a1 1 0 0 0-1 1zM5.64 19.78l1.42-1.42a1 1 0 1 0-1.41-1.41l-1.42 1.42a1 1 0 0 0 1.41 1.41zM18.36 7.05l1.42-1.42a1 1 0 0 0-1.41-1.41l-1.42 1.42a1 1 0 1 0 1.41 1.41z";
  var MOON_PATH = "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z";

  function isDarkNow() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function syncThemeIcon() {
    themeIcon.innerHTML = '<path d="' + (isDarkNow() ? SUN_PATH : MOON_PATH) + '"/>';
  }
  try {
    var savedTheme = localStorage.getItem("52frames_theme");
    if (savedTheme === "light" || savedTheme === "dark") document.documentElement.setAttribute("data-theme", savedTheme);
  } catch (e) {}
  syncThemeIcon();
  themeBtn.addEventListener("click", function () {
    var nextTheme = isDarkNow() ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    try { localStorage.setItem("52frames_theme", nextTheme); } catch (e) {}
    syncThemeIcon();
  });

  /* ---------- toast & share ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  }
  document.getElementById("shareBtn").addEventListener("click", function () {
    var shareUrl = window.location.href;
    if (navigator.share) { navigator.share({ title: document.title, url: shareUrl }).catch(function () {}); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(function () { showToast(t.shareCopied); }).catch(function () { showToast(t.shareCopied); });
    } else { showToast(t.shareCopied); }
  });

  /* ---------- hero interactive showcase ---------- */
  var heroMist = document.getElementById("heroMist");
  var hsMainImg = document.getElementById("hsMainImg");
  var hsTitle = document.getElementById("hsTitle");
  var hsMeta = document.getElementById("hsMeta");
  var hsRail = document.getElementById("hsRail");
  var hsNextBtn = document.getElementById("hsNextBtn");
  var hsZoomBtn = document.getElementById("hsZoomBtn");

  function showHeroPick(pos) {
    hsPos = (pos + META.heroShowcase.length) % META.heroShowcase.length;
    var dataIdx = META.heroShowcase[hsPos];
    var item = DATA[dataIdx];
    var src = imgSrc(item);
    hsMainImg.src = src;
    hsMainImg.alt = item[3];
    hsTitle.textContent = item[3];
    hsMeta.textContent = t.journeyWeek(item[0], item[1]) + " · " + item[2] + (item[7] ? " · " + t.staffPick : "");
    heroMist.classList.add("fading");
    setTimeout(function () {
      heroMist.style.backgroundImage = 'url("' + src + '")';
      heroMist.classList.remove("fading");
    }, 120);
    hsRail.querySelectorAll(".hs-thumb").forEach(function (b, i) {
      b.setAttribute("aria-pressed", i === hsPos ? "true" : "false");
    });
  }

  function renderHeroRail() {
    hsRail.innerHTML = META.heroShowcase.map(function (dataIdx, i) {
      var item = DATA[dataIdx];
      return '<button class="hs-thumb" type="button" data-hs="' + i + '" aria-pressed="' + (i === hsPos ? "true" : "false") + '" title="' + esc(item[3]) + '" aria-label="' + esc(item[3]) + '">'
        + '<img src="' + imgSrc(item) + '" alt="" decoding="async" /></button>';
    }).join("");
  }

  hsRail.addEventListener("click", function (e) {
    var b = e.target.closest("[data-hs]");
    if (b) showHeroPick(parseInt(b.getAttribute("data-hs"), 10));
  });
  hsNextBtn.addEventListener("click", function (e) {
    if (e.target.closest("#hsZoomBtn")) return;
    showHeroPick(hsPos + 1);
  });
  hsZoomBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    lbOpen(META.heroShowcase[hsPos], hsZoomBtn);
  });
  hsZoomBtn.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      lbOpen(META.heroShowcase[hsPos], hsZoomBtn);
    }
  });

  /* ---------- helpers ---------- */
  function photoBtn(item, idx) {
    var label = t.zoomAria(item[3], item[0], item[1]);
    return '<button class="ph-btn" type="button" data-lightbox="' + idx + '" aria-label="' + esc(label) + '">'
      + '<img src="' + imgSrc(item) + '" alt="' + esc(label) + '" loading="lazy" decoding="async" /></button>';
  }

  function runCountUp() {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (reduced) { el.textContent = target.toLocaleString("en-US"); return; }
      var start = null, dur = 1150;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
    requestAnimationFrame(function () { document.getElementById("progressBar").style.width = "100%"; });
  }

  /* ---------- fanned polaroids ---------- */
  function renderPolaroids() {
    var fan = document.getElementById("polaroidFan");
    fan.innerHTML = META.polaroidPicks.map(function (idx) {
      var item = DATA[idx];
      return '<button type="button" class="polaroid" data-lightbox="' + idx + '" aria-label="' + esc(t.zoomAria(item[3], item[0], item[1])) + '">'
        + '<img src="' + imgSrc(item) + '" alt="" loading="lazy" decoding="async" />'
        + '<div class="p-cap en" dir="ltr">' + esc(item[3]) + '</div>'
        + '<div class="p-yr" dir="ltr">' + item[0] + ' · W' + pad(item[1]) + '</div>'
        + '</button>';
    }).join("");
  }

  /* ---------- behind the lens ---------- */
  function renderLens() {
    var gs = META.gearStats;
    var canonPct = Math.round((gs.canonCount / gs.withCamera) * 100);
    var samsungPct = 100 - canonPct;
    document.getElementById("camBar").innerHTML =
      '<div class="c-canon" style="width:' + canonPct + '%"></div>'
      + '<div class="c-samsung" style="width:' + samsungPct + '%"></div>';
    document.getElementById("camLegend").innerHTML =
      '<span><i class="dot" style="background:#2db7c4"></i>Canon EOS 5D Mark IV · <span class="mono">' + gs.canonCount + ' (' + canonPct + '%)</span></span>'
      + '<span><i class="dot" style="background:#eba43c"></i>Samsung Galaxy S23+ · <span class="mono">' + gs.samsungCount + ' (' + samsungPct + '%)</span></span>';
    document.getElementById("camShift").textContent = t.lensShift(gs.byYear);

    var recs = [
      { k: t.recLongest, r: gs.longest },
      { k: t.recFastest, r: gs.fastest },
      { k: t.recIso, r: gs.highestIso }
    ];
    document.getElementById("exifRecords").innerHTML = recs.map(function (entry) {
      var r = entry.r;
      return '<button type="button" class="exif-rec" data-lightbox="' + r.idx + '">'
        + '<div class="er-k">' + esc(entry.k) + '</div>'
        + '<div class="er-v">' + esc(r.val) + '</div>'
        + '<div class="er-t en" dir="ltr">' + esc(r.title) + ' · ' + r.year + ' W' + pad(r.week) + '</div>'
        + '</button>';
    }).join("");
  }

  /* ---------- years ---------- */
  function renderYears() {
    document.getElementById("yearsBox").innerHTML = META.years.map(function (yInfo) {
      var rows = DATA.filter(function (d) { return d[0] === yInfo.year && d[4]; });
      var comms = rows.reduce(function (s, d) { return s + (d[5] || 0); }, 0);
      var loves = rows.reduce(function (s, d) { return s + (d[6] || 0); }, 0);
      var avgLoves = (loves / rows.length).toFixed(1);
      var top = DATA[yInfo.topIdx];
      return '<article class="year-card" style="--yc:' + yInfo.colorVar + '">'
        + '<div class="yy">' + yInfo.year + '</div>'
        + '<div class="ysub">' + esc(t.yearSub[yInfo.year]) + '</div>'
        + '<dl>'
        + '<div><dt>' + esc(t.dlComments) + '</dt><dd>' + comms.toLocaleString("en-US") + '</dd></div>'
        + '<div><dt>' + esc(t.dlLoves) + '</dt><dd>' + loves.toLocaleString("en-US") + '</dd></div>'
        + '<div><dt>' + esc(t.dlViews) + '</dt><dd>' + yInfo.views.toLocaleString("en-US") + '</dd></div>'
        + '<div><dt>' + esc(t.dlLovesAvg) + '</dt><dd>' + avgLoves + '</dd></div>'
        + '</dl>'
        + '<div class="ytop">'
        + photoBtn(top, yInfo.topIdx)
        + '<div class="tl">' + esc(t.yearTopLabel(top[1], top[5], top[7])) + '</div>'
        + '<div class="tt en" dir="ltr">' + esc(top[3]) + '</div>'
        + '<a href="' + BASE + top[4] + '" target="_blank" rel="noopener">' + esc(t.viewOn52) + '</a>'
        + '</div></article>';
    }).join("");
  }

  /* ---------- streak ---------- */
  var streakCard = document.getElementById("streakCard");
  var streakViewSwitch = document.getElementById("streakViewSwitch");
  var streakModeThumbs = document.getElementById("streakModeThumbs");
  var streakModeNums = document.getElementById("streakModeNums");
  var streakMode = "thumbs";
  try {
    var savedMode = localStorage.getItem("52frames_streak_mode");
    if (savedMode === "numbers" || savedMode === "thumbs") streakMode = savedMode;
  } catch (e) {}

  function renderStreak() {
    var isThumbs = streakMode === "thumbs";
    streakModeThumbs.setAttribute("aria-pressed", isThumbs ? "true" : "false");
    streakModeNums.setAttribute("aria-pressed", isThumbs ? "false" : "true");
    streakCard.classList.toggle("thumbs-mode", isThumbs);
    var html = "";
    [2024, 2025, 2026].forEach(function (year) {
      html += '<div class="ygroup"><div class="ylabel" style="--yc:' + YEAR_COLOR[year] + '">'
        + '<span class="yn">' + year + '</span>'
        + '<span class="yd">' + esc(t.streakYearDone) + '</span>'
        + '</div><div class="ycells">';
      DATA.forEach(function (item, idx) {
        if (item[0] !== year) return;
        var pending = isPending(item);
        var label = t.streakCellLabel(year, item[1], item[3], pending);
        if (isThumbs && !pending) {
          html += '<button type="button" class="cell thumb y' + year + '" data-idx="' + idx + '" aria-label="' + esc(label) + '" title="' + esc(label) + '">'
            + '<img src="' + imgSrc(item) + '" alt="" loading="lazy" decoding="async" />'
            + '<span class="wk-badge" aria-hidden="true">' + item[1] + '</span></button>';
        } else {
          html += '<button type="button" class="cell y' + year + (pending ? " pending-submitted" : "") + '" data-idx="' + idx + '" aria-label="' + esc(label) + '" title="' + esc(label) + '">'
            + item[1] + '</button>';
        }
      });
      html += "</div></div>";
    });
    streakCard.innerHTML = html;
  }
  streakViewSwitch.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-streak-mode]");
    if (!btn) return;
    var next = btn.getAttribute("data-streak-mode");
    if (next === streakMode) return;
    streakMode = next;
    try { localStorage.setItem("52frames_streak_mode", streakMode); } catch (err) {}
    renderStreak();
  });

  /* ---------- podium ---------- */
  function renderPodium() {
    var ranked = DATA.filter(function (i) { return i[5] !== null; })
      .slice().sort(function (a, b) { return b[5] - a[5]; }).slice(0, 3);
    var maxC = ranked[0][5];
    var order = [ranked[1], ranked[0], ranked[2]];
    document.getElementById("podiumBox").innerHTML = order.map(function (item) {
      var rank = ranked.indexOf(item) + 1;
      return '<div class="pod" style="--qc:' + YEAR_COLOR[item[0]] + ';--pct:' + Math.round((item[5] / maxC) * 100) + ';--o:' + rank + '">'
        + '<div class="pod-card">' + photoBtn(item, DATA.indexOf(item)) + '<div class="body">'
        + '<div class="rank">' + esc(t.podiumRank(rank, item[0], item[1], item[7])) + '</div>'
        + '<div class="comments">' + item[5] + ' <small>' + esc(t.commentsWord) + '</small></div>'
        + '<div class="title en" dir="ltr">' + esc(item[3]) + '</div>'
        + '<div class="chal">' + esc(t.challengePrefix) + '<span class="en" dir="ltr">' + esc(item[2]) + '</span> · ' + item[6] + ' ' + esc(t.lovesWord) + '</div>'
        + '<a class="go" href="' + BASE + item[4] + '" target="_blank" rel="noopener">' + esc(t.viewOn52) + '</a>'
        + '</div></div><div class="pedestal" aria-hidden="true"><span>' + rank + '</span></div></div>';
    }).join("");
  }

  /* ---------- photo-reactive journey ---------- */
  var jBox = document.getElementById("journeyBox");
  var jMist = document.getElementById("jMist");
  var jGhost = document.getElementById("jGhost");
  var jWeek = document.getElementById("jWeek");
  var jQuarter = document.getElementById("jQuarter");
  var jComments = document.getElementById("jComments");
  var jChalPrefix = document.getElementById("jChalPrefix");
  var jChal = document.getElementById("jChal");
  var jPending = document.getElementById("jPending");
  var jTitle = document.getElementById("jTitle");
  var jStory = document.getElementById("jStory");
  var jExif = document.getElementById("jExif");
  var jLink = document.getElementById("jLink");
  var jPos = document.getElementById("jPos");
  var jSlider = document.getElementById("jSlider");
  var jPrev = document.getElementById("jPrev");
  var jNext = document.getElementById("jNext");
  var jPlay = document.getElementById("jPlay");
  var jPlayIcon = document.getElementById("jPlayIcon");
  var jPlayText = document.getElementById("jPlayText");
  var jPhoto = document.getElementById("jPhoto");
  var jPhotoBtn = document.getElementById("jPhotoBtn");
  var jPhotoPending = document.getElementById("jPhotoPending");

  var jYears = document.getElementById("jYears");
  [2024, 2025, 2026].forEach(function (y) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "j-year"; b.setAttribute("data-y", y); b.textContent = y;
    b.style.setProperty("--yc", YEAR_COLOR[y]);
    jYears.appendChild(b);
  });
  jYears.addEventListener("click", function (e) {
    var b = e.target.closest(".j-year"); if (!b) return;
    var y = parseInt(b.getAttribute("data-y"), 10);
    var first = DATA.findIndex(function (r) { return r[0] === y; });
    if (first >= 0) { stopPlay(); showIdx(first, true); }
  });
  function syncYearBtns() {
    jYears.querySelectorAll(".j-year").forEach(function (b) {
      b.setAttribute("aria-pressed", parseInt(b.getAttribute("data-y"), 10) === DATA[cur][0] ? "true" : "false");
    });
  }

  function showIdx(idx, animate) {
    cur = Math.max(0, Math.min(TOTAL - 1, idx));
    syncYearBtns();
    var item = DATA[cur];
    jBox.style.setProperty("--qc", YEAR_COLOR[item[0]]);
    jGhost.textContent = pad(item[1]);
    jWeek.textContent = t.journeyWeek(item[0], item[1]);
    jQuarter.textContent = t.journeySubOf(cur + 1, TOTAL);
    jComments.hidden = false;
    jComments.textContent = isPending(item)
      ? t.journeyPendingBadge
      : item[5] + " " + t.commentsWord + " · " + item[6] + " " + t.lovesWord + (item[7] ? " · " + t.staffPick : "");
    jChalPrefix.textContent = t.challengePrefix;
    jChal.textContent = item[2];
    jTitle.textContent = item[3];
    if (item[8]) { jStory.textContent = item[8]; jStory.hidden = false; }
    else { jStory.textContent = ""; jStory.hidden = true; }
    var ex = exifParts(item);
    if (ex.length) {
      jExif.innerHTML = ex.map(function (p) { return '<span class="exif-pill">' + esc(p) + '</span>'; }).join("");
      jExif.hidden = false;
    } else { jExif.innerHTML = ""; jExif.hidden = true; }

    if (animate && !reduced) {
      jTitle.classList.remove("swap");
      void jTitle.offsetWidth;
      jTitle.classList.add("swap");
    }
    if (item[4]) {
      var src = imgSrc(item);
      jLink.hidden = false; jPending.hidden = true;
      jLink.href = BASE + item[4];
      jPhotoBtn.hidden = false; jPhotoPending.hidden = true;
      jPhoto.src = src;
      if (animate && !reduced) {
        jMist.classList.add("fading");
        setTimeout(function () {
          jMist.style.backgroundImage = 'url("' + src + '")';
          jMist.classList.remove("fading");
        }, 110);
      } else {
        jMist.style.backgroundImage = 'url("' + src + '")';
      }
      var lbl = t.zoomAria(item[3], item[0], item[1]);
      jPhoto.alt = lbl;
      jPhotoBtn.setAttribute("aria-label", lbl);
      if (cur + 1 < TOTAL && DATA[cur + 1][4]) { var pre = new Image(); pre.src = imgSrc(DATA[cur + 1]); }
    } else {
      jLink.hidden = true; jPending.hidden = false;
      jPhotoBtn.hidden = true; jPhotoPending.hidden = false;
      jMist.style.backgroundImage = "none";
    }
    jPos.textContent = (cur + 1) + " / " + TOTAL;
    jSlider.value = cur + 1;
    jPrev.disabled = cur === 0;
    jNext.disabled = cur === TOTAL - 1;
  }

  function syncPlayButton() {
    if (timer) {
      jPlayIcon.innerHTML = '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>';
      jPlayText.textContent = t.pause;
      jPlay.setAttribute("aria-label", t.pauseAria);
    } else {
      jPlayIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
      jPlayText.textContent = t.play;
      jPlay.setAttribute("aria-label", t.playAria);
    }
  }
  function stopPlay() { if (timer) { clearInterval(timer); timer = null; } syncPlayButton(); }
  function startPlay() {
    if (cur === TOTAL - 1) showIdx(0, true);
    timer = setInterval(function () {
      if (cur >= TOTAL - 1) { stopPlay(); return; }
      showIdx(cur + 1, true);
      if (cur === TOTAL - 1) stopPlay();
    }, 2600);
    syncPlayButton();
  }
  jPrev.addEventListener("click", function () { stopPlay(); showIdx(cur - 1, true); });
  jNext.addEventListener("click", function () { stopPlay(); showIdx(cur + 1, true); });
  jSlider.addEventListener("input", function () { stopPlay(); showIdx(parseInt(jSlider.value, 10) - 1, false); });
  jPlay.addEventListener("click", function () {
    if (timer) { stopPlay(); return; }
    startPlay();
    var r = jPhotoBtn.getBoundingClientRect();
    if (r.top < 70 || r.bottom > window.innerHeight - 10) jPhotoBtn.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  });
  streakCard.addEventListener("click", function (e) {
    var btn = e.target.closest(".cell");
    if (!btn) return;
    stopPlay();
    var ix = parseInt(btn.getAttribute("data-idx"), 10);
    showIdx(ix, false);
    lbOpen(ix, btn);
  });

  /* ---------- shareable wrapped card PNG studio ---------- */
  var csPicker = document.getElementById("csPicker");
  var wrappedCanvas = document.getElementById("wrappedCanvas");

  function renderCardPicker() {
    csPicker.innerHTML = META.cardChoices.map(function (idx) {
      var item = DATA[idx];
      return '<button type="button" class="cs-choice" data-card-idx="' + idx + '" aria-pressed="' + (idx === selectedCardIdx ? "true" : "false") + '">'
        + '<img src="' + imgSrc(item) + '" alt="" />'
        + '<span class="en" dir="ltr">' + esc(item[3]) + '</span>'
        + '</button>';
    }).join("");
  }

  function drawWrappedCard() {
    var ctx = wrappedCanvas.getContext("2d");
    var W = 1080, H = 1350;
    var item = DATA[selectedCardIdx];
    var img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () {
      // Background
      var grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#151822");
      grad.addColorStop(1, "#0d0e13");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Header text
      ctx.fillStyle = "#8ed7d5";
      ctx.font = '600 28px "IBM Plex Mono", monospace';
      ctx.textAlign = "left";
      ctx.fillText("52FRAMES · 2024–2026", 68, 86);
      ctx.textAlign = "right";
      ctx.fillStyle = "#eba43c";
      ctx.fillText("156 / 156", W - 68, 86);

      // Featured photo with rounded corners
      var px = 68, py = 122, pw = W - 136, ph = 640, r = 28;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(px + r, py);
      ctx.arcTo(px + pw, py, px + pw, py + ph, r);
      ctx.arcTo(px + pw, py + ph, px, py + ph, r);
      ctx.arcTo(px, py + ph, px, py, r);
      ctx.arcTo(px, py, px + pw, py, r);
      ctx.closePath();
      ctx.clip();
      var cover = Math.max(pw / img.width, ph / img.height);
      ctx.save();
      ctx.filter = "blur(28px) brightness(0.55)";
      ctx.drawImage(img, px + (pw - img.width * cover) / 2, py + (ph - img.height * cover) / 2, img.width * cover, img.height * cover);
      ctx.restore();
      var scale = Math.min(pw / img.width, ph / img.height);
      var dw = img.width * scale, dh = img.height * scale;
      ctx.drawImage(img, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
      ctx.restore();

      // Photo caption pill
      ctx.fillStyle = "rgba(15,16,22,0.78)";
      ctx.fillRect(px, py + ph - 66, pw, 66);
      ctx.fillStyle = "#f4f1ea";
      ctx.font = 'italic 700 30px "Playfair Display", Georgia, serif';
      ctx.textAlign = "left";
      ctx.fillText(item[3] + "  (" + item[0] + " W" + pad(item[1]) + ")", px + 24, py + ph - 22);

      // Photographer Name & Subtitle
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      ctx.font = lang === "he" ? '900 72px "Frank Ruhl Libre", Georgia, serif' : '800 68px "Playfair Display", Georgia, serif';
      ctx.fillText(t.heroName, W / 2, 860);
      ctx.fillStyle = "#eba43c";
      ctx.font = lang === "he" ? '700 32px "Heebo", sans-serif' : '600 30px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(t.cardSubtitle, W / 2, 914);

      // 3 KPIs
      var kpis = [
        { v: "156", l: t.cardKpi1 },
        { v: "2,299", l: t.cardKpi2 },
        { v: "712", l: t.cardKpi3 }
      ];
      kpis.forEach(function (k, i) {
        var cx = 210 + i * 330;
        ctx.fillStyle = "#eba43c";
        ctx.font = '600 64px "IBM Plex Mono", monospace';
        ctx.fillText(k.v, cx, 1020);
        ctx.fillStyle = "#b8b5ac";
        ctx.font = lang === "he" ? '600 26px "Heebo", sans-serif' : '600 24px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(k.l, cx, 1062);
      });

      // 3x52 mini streak matrix (156 squares)
      var cols = 52, sq = 13, gap = 5;
      var gridW = cols * (sq + gap) - gap;
      var startX = (W - gridW) / 2;
      var startY = 1126;
      var rowColors = ["#2db7c4", "#f27449", "#5c98e6"];
      for (var row = 0; row < 3; row++) {
        ctx.fillStyle = rowColors[row];
        for (var col = 0; col < cols; col++) {
          ctx.fillRect(startX + col * (sq + gap), startY + row * (sq + 8), sq, sq);
        }
      }

      // Footer URL
      ctx.fillStyle = "rgba(244,241,234,0.55)";
      ctx.font = '500 24px "IBM Plex Mono", monospace';
      ctx.textAlign = "left";
      ctx.fillText("dostein.github.io/52frames", 68, 1285);
      drawQR(ctx, W - 68 - 140, 1196, 140, "#111", "#fff", 10);
      ctx.textAlign = "center";
    };
    img.src = imgSrc(item);
  }


  /* ---------- QR code ---------- */
  var SITE_URL = "https://dostein.github.io/52frames/";
  function qrModules() { var q = qrcode(0, "M"); q.addData(SITE_URL); q.make(); return q; }
  function drawQR(ctx, x, y, size, dark, light, pad) {
    var q = qrModules(), n = q.getModuleCount(), cell = (size - pad * 2) / n;
    ctx.fillStyle = light; ctx.fillRect(x, y, size, size);
    ctx.fillStyle = dark;
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) ctx.fillRect(x + pad + c * cell, y + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
  }
  var qrCanvas = document.getElementById("qrCanvas");
  drawQR(qrCanvas.getContext("2d"), 0, 0, 320, "#111", "#fff", 16);
  document.getElementById("qrDownloadBtn").addEventListener("click", function () {
    var big = document.createElement("canvas"); big.width = big.height = 1024;
    drawQR(big.getContext("2d"), 0, 0, 1024, "#111", "#fff", 48);
    var a = document.createElement("a"); a.download = "doron-stein-52frames-qr.png"; a.href = big.toDataURL("image/png");
    document.body.appendChild(a); a.click(); a.remove();
  });

  csPicker.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-card-idx]");
    if (!btn) return;
    selectedCardIdx = parseInt(btn.getAttribute("data-card-idx"), 10);
    renderCardPicker();
    drawWrappedCard();
  });

  document.getElementById("csDownloadBtn").addEventListener("click", function () {
    var a = document.createElement("a");
    a.download = "doron-stein-52frames-" + lang + ".png";
    a.href = wrappedCanvas.toDataURL("image/png");
    a.click();
    showToast(t.cardDownloaded);
  });

  /* ---------- explorer ---------- */
  var grid = document.getElementById("grid");
  var countEl = document.getElementById("count");
  var emptyEl = document.getElementById("empty");
  var searchEl = document.getElementById("search");
  var chipsEl = document.getElementById("chips");
  var sortBtn = document.getElementById("sortBtn");

  function cardHtml(item) {
    var badge = isPending(item)
      ? '<span class="cbadge">' + esc(t.journeyPendingBadge) + '</span>'
      : '<span class="cbadge">' + item[5] + ' ' + esc(t.commentsWord) + ' · ' + item[6] + ' ' + esc(t.lovesWord) + '</span>';
    var action = item[4]
      ? '<a class="go" href="' + BASE + item[4] + '" target="_blank" rel="noopener">' + esc(t.viewOn52)
        + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2zM14 3v2h3.6l-9.8 9.8 1.4 1.4L19 6.4V10h2V3z"/></svg></a>'
      : '<span class="pending-note">' + esc(t.cardPendingNote) + '</span>';
    var photo = item[4] ? photoBtn(item, DATA.indexOf(item)) : '<div class="ph-pending">' + esc(t.photoPending) + '</div>';
    var camLine = item[9] ? '<div class="cam-line">' + esc(item[9] + (item[10] ? " · " + item[10] : "")) + '</div>' : '';
    var tags = (item[7] ? '<span class="staff-tag">' + esc(t.staffPick) + '</span>' : '')
      + (item[14] ? '<span class="ec-tag">Extra Credit</span>' : '');
    return '<article class="card" style="--qc:' + YEAR_COLOR[item[0]] + '">'
      + photo + '<div class="body">'
      + '<div class="top"><span class="wk">' + t.cardWeek(item[0], item[1]) + '</span>' + badge + '</div>'
      + '<div class="chal">' + esc(t.challengePrefix) + '<span class="en" dir="ltr">' + esc(item[2]) + '</span></div>'
      + '<h3 class="title en" dir="ltr">' + esc(item[3]) + '</h3>'
      + camLine
      + (tags ? '<div class="meta2">' + tags + '</div>' : '')
      + action + '</div></article>';
  }

  function renderExplorer() {
    var term = searchEl.value.trim().toLowerCase();
    var rows = DATA.filter(function (item) {
      if (filter === "top" && !(item[5] >= 9)) return false;
      if (filter === "loved" && !(item[6] >= 25)) return false;
      if (filter === "staff" && !item[7]) return false;
      if (filter === "extra" && !item[14]) return false;
      if (/^\d{4}$/.test(filter) && item[0] !== parseInt(filter, 10)) return false;
      if (term) {
        var hay = (item[0] + " " + item[1] + " " + item[2] + " " + item[3] + " " + (item[8] || "") + " " + (item[9] || "")
          + (isPending(item) ? t.extraSearchPending : "")
          + (item[7] ? t.extraSearchStaff : "")).toLowerCase();
        if (hay.indexOf(term) === -1) return false;
      }
      return true;
    });
    if (filter === "top") rows.sort(function (a, b) { return b[5] - a[5]; });
    else if (filter === "loved") rows.sort(function (a, b) { return b[6] - a[6]; });
    else if (descending) rows = rows.slice().reverse();

    grid.innerHTML = rows.map(cardHtml).join("");
    countEl.textContent = t.showingCount(rows.length, TOTAL);
    emptyEl.classList.toggle("show", rows.length === 0);
    grid.style.display = rows.length === 0 ? "none" : "";
    sortBtn.textContent = descending ? t.sortDesc : t.sortAsc;
    sortBtn.setAttribute("aria-pressed", descending ? "true" : "false");
  }

  searchEl.addEventListener("input", renderExplorer);
  chipsEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".chip[data-filter]");
    if (!btn) return;
    filter = btn.getAttribute("data-filter");
    chipsEl.querySelectorAll(".chip[data-filter]").forEach(function (c) { c.setAttribute("aria-pressed", c === btn ? "true" : "false"); });
    renderExplorer();
  });
  sortBtn.addEventListener("click", function () { descending = !descending; renderExplorer(); });
  document.getElementById("clearBtn").addEventListener("click", function () {
    searchEl.value = ""; filter = "all";
    chipsEl.querySelectorAll(".chip[data-filter]").forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-filter") === "all" ? "true" : "false"); });
    renderExplorer(); searchEl.focus();
  });

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbStage = document.getElementById("lbStage");
  var lbImg = document.getElementById("lbImg");
  var lbTitle = document.getElementById("lbTitle");
  var lbSub = document.getElementById("lbSub");
  var lbCaption = document.getElementById("lbCaption");
  var lbExif = document.getElementById("lbExif");
  var lbLink = document.getElementById("lbLink");
  var lbPos = document.getElementById("lbPos");
  var lbPrev = document.getElementById("lbPrev");
  var lbNext = document.getElementById("lbNext");
  var lbClose = document.getElementById("lbClose");

  function lbShow(idx) {
    lbCur = Math.max(0, Math.min(TOTAL - 1, idx));
    var item = DATA[lbCur];
    lbImg.src = imgSrc(item);
    lbImg.alt = t.zoomAria(item[3], item[0], item[1]);
    lbTitle.textContent = item[3];
    lbSub.textContent = t.lbSub(item);
    lbCaption.textContent = item[8] || "";
    lbExif.textContent = exifParts(item).join(" · ");
    lbLink.href = BASE + item[4];
    lbPos.textContent = (lbCur + 1) + " / " + TOTAL;
    lbPrev.disabled = lbCur === 0;
    lbNext.disabled = lbCur + 1 >= TOTAL || isPending(DATA[lbCur + 1]);
    if (lbCur + 1 < TOTAL && DATA[lbCur + 1][4]) { var pre = new Image(); pre.src = imgSrc(DATA[lbCur + 1]); }
  }
  function lbOpen(idx, trigger) {
    if (isPending(DATA[idx])) return;
    lbReturnFocus = trigger || null;
    lbShow(idx);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }
  function lbCloseFn() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lbReturnFocus) lbReturnFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lightbox]");
    if (btn) lbOpen(parseInt(btn.getAttribute("data-lightbox"), 10), btn);
  });
  jPhotoBtn.addEventListener("click", function () { stopPlay(); lbOpen(cur, jPhotoBtn); });
  lbClose.addEventListener("click", lbCloseFn);
  lbPrev.addEventListener("click", function () { lbShow(lbCur - 1); });
  lbNext.addEventListener("click", function () { lbShow(lbCur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lbCloseFn(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") lbCloseFn();
    else if (e.key === "ArrowLeft") {
      if (t.dir === "rtl" && !lbNext.disabled) lbShow(lbCur + 1);
      else if (t.dir === "ltr" && !lbPrev.disabled) lbShow(lbCur - 1);
    } else if (e.key === "ArrowRight") {
      if (t.dir === "rtl" && !lbPrev.disabled) lbShow(lbCur - 1);
      else if (t.dir === "ltr" && !lbNext.disabled) lbShow(lbCur + 1);
    }
  });
  var touchStartX = null;
  lbStage.addEventListener("touchstart", function (e) { if (e.touches.length === 1) touchStartX = e.touches[0].clientX; }, { passive: true });
  lbStage.addEventListener("touchend", function (e) {
    if (touchStartX === null) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) < 42) return;
    var goNext = t.dir === "rtl" ? dx > 0 : dx < 0;
    if (goNext && !lbNext.disabled) lbShow(lbCur + 1);
    else if (!goNext && !lbPrev.disabled) lbShow(lbCur - 1);
  }, { passive: true });

  /* ---------- scroll reveals ---------- */
  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        if (ent.isIntersecting) { ent.target.classList.add("in-view"); io.unobserve(ent.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll("[data-reveal]").forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- language switching ---------- */
  function applyLanguage(newLang, updateUrl) {
    lang = newLang === "en" ? "en" : "he";
    t = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title = t.pageTitle;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.pageDesc);

    document.getElementById("langHe").setAttribute("aria-pressed", lang === "he" ? "true" : "false");
    document.getElementById("langEn").setAttribute("aria-pressed", lang === "en" ? "true" : "false");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (typeof t[key] === "string") el.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (typeof t[key] === "string") el.innerHTML = t[key];
    });

    document.getElementById("mainNav").setAttribute("aria-label", t.navAria);
    document.getElementById("shareBtn").setAttribute("aria-label", t.shareAria);
    themeBtn.setAttribute("aria-label", t.themeAria);
    document.getElementById("progressTrack").setAttribute("aria-label", t.progAria);
    document.getElementById("statsSection").setAttribute("aria-label", t.statsAria);
    streakViewSwitch.setAttribute("aria-label", t.streakViewAria);
    searchEl.placeholder = t.searchPlaceholder;
    searchEl.setAttribute("aria-label", t.searchAria);
    jPrev.setAttribute("aria-label", t.prevAria);
    jNext.setAttribute("aria-label", t.nextAria);
    jSlider.setAttribute("aria-label", t.sliderAria);
    lb.setAttribute("aria-label", t.lbAria);
    lbClose.setAttribute("aria-label", t.lbCloseAria);
    lbPrev.setAttribute("aria-label", t.lbPrevAria);
    lbNext.setAttribute("aria-label", t.lbNextAria);

    renderHeroRail();
    showHeroPick(hsPos);
    renderPolaroids();
    renderLens();
    renderYears();
    renderStreak();
    renderPodium();
    showIdx(cur, false);
    syncPlayButton();
    renderCardPicker();
    drawWrappedCard();
    renderExplorer();
    if (!lb.hidden) lbShow(lbCur);

    try { localStorage.setItem("52frames_lang", lang); } catch (e) {}
    if (updateUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      if (lang === "en") url.searchParams.set("lang", "en");
      else url.searchParams.delete("lang");
      window.history.replaceState(null, "", url.toString());
    }
  }

  document.getElementById("langHe").addEventListener("click", function () { applyLanguage("he", true); });
  document.getElementById("langEn").addEventListener("click", function () { applyLanguage("en", true); });

  /* ---------- update checker ---------- */
  var updateBanner = document.getElementById("updateBanner");
  var updateRefreshBtn = document.getElementById("updateRefreshBtn");
  var updateCloseBtn = document.getElementById("updateCloseBtn");
  var latestDetectedVersion = null;
  var updateDismissed = false;

  function checkForUpdate() {
    if (updateDismissed || !window.fetch) return;
    fetch("version.json?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (info) {
        if (!info || !info.version || info.version === APP_VERSION) return;
        latestDetectedVersion = info.version;
        updateCloseBtn.setAttribute("aria-label", t.updateCloseAria);
        updateBanner.hidden = false;
      })
      .catch(function () {});
  }
  updateRefreshBtn.addEventListener("click", function () {
    var url = new URL(window.location.href);
    url.searchParams.set("v", latestDetectedVersion || String(Date.now()));
    window.location.replace(url.toString());
  });
  updateCloseBtn.addEventListener("click", function () { updateDismissed = true; updateBanner.hidden = true; });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") checkForUpdate(); });

  /* ---------- init ---------- */
  applyLanguage(lang, false);
  runCountUp();
  setTimeout(checkForUpdate, 3000);
  setInterval(checkForUpdate, 5 * 60 * 1000);
})();
