/**
 * PROGRAMMING I (C & C++) - W3SCHOOLS USLUBIDAGI INTERAKTIV PLATFORMA
 * Kimyo International University in Tashkent (KIUT)
 * Muallif: Humoyun Saydullayev
 */

// ==================== TRANSLATIONS (UZ, EN, RU) ====================
// Quiz Arena: yakuniy imtihon alohida ID da, oxirgi modul bosqiçi ma'lumotdan hisoblanadi
const FINAL_EXAM_ID = 99;
const LAST_MODULE_LEVEL = (typeof QUIZ_ARENA_DATA !== "undefined" && QUIZ_ARENA_DATA.levels)
    ? Math.max(...QUIZ_ARENA_DATA.levels.filter(l => !l.isFinalExam).map(l => l.id))
    : 21;
function allLevelIds() {
    return (typeof QUIZ_ARENA_DATA !== "undefined" && QUIZ_ARENA_DATA.levels) ? QUIZ_ARENA_DATA.levels.map(l => l.id) : [];
}

const TRANSLATIONS = {
    "uz": {
        "platformTitle": "Programming I (C & C++)",
        "sidebarTopicsBtn": "Mavzular",
        "sidebarTopicsTitle": "Mavzular menyusi",
        "modeCLabel": "C tili (C99)",
        "modeCppLabel": "C++ tili (C++20)",
        "compareBoth": "Yonma-yon taqqoslaş",
        "modulePrefix": "Modul",
        "levelPrefix": "Bosqiç",
        "whyBadge": "Mohiyat",
        "whyTitle": "Nima uçun kerak? Real dunyodagi mohiyati:",
        "theoryTitle": "Nazariya & Sintaksis qoidalari",
        "theoryBadge": "Mohiyat & Qoidalar",
        "theoryFormulaTitle": "📐 Sintaksis şabloni / Asosiy formula:",
        "theoryPointsTitle": "💡 Muhim qoidalar & Körsatmalar:",
        "theoryEmpty": "Uşbu mavzu böyiça nazariy qoidalar va misollar quyidagi bloklarda töliq berilgan.",
        "asciiBannerTitle": "📊 Standart ASCII Jadvali (Standard ASCII Table - KIUT Computer Science)",
        "pitfallsBadge": "Ehtiyot böling",
        "pitfallsTitle": "Keng tarqalgan xatolar va Eslatmalar (Common Pitfalls)",
        "pitfallsFooter": "💡 Uşbu qoidalarga amal qiliş kodingizdagi xotira xatolari, çeksiz sikllar va noaniq xatti-harakatlarning (Undefined Behavior) oldini oladi.",
        "flowchartTitle": "Uşbu kodning işlaş blok-sxemasi (Flowchart):",
        "copy": "Nusxa oliş",
        "copied": "Nusxalandi! ✓",
        "runBtn": "▶ Işga tuşiriş (Run)",
        "runningBtn": "Bajarilmoqda...",
        "compilingMsg": "Kompilyatsiya qilinmoqda (gcc -O2 / g++)...",
        "outputTitle": "Natija (Terminal Output):",
        "outputStatus": "Muvaffaqiyatli bajarildi ✓",
        "explainedTitle": "Kodni satrma-satr tahlili (Example Explained):",
        "footerBio": "Öqituvçi & Dasturiy ta'minot muhandisi. C va C++ dasturlaş tillari, tizimli dasturlaş hamda algoritmlar böyiça töliq 1-semestr öquv qöllanmasi muallifi.",
        "quickTitle": "Asosiy Mavzular",
        "socialTitle": "Boğlaniş va Ijtimoiy Tarmoqlar",
        "socialDesc": "Savol, taklif va mulohazalar uçun quyidagi tarmoqlar orqali boğlanişingiz mumkin:",
        "interactiveLab": "Interaktiv Laboratoriya & Simulyator",
        "liveTest": "Jonli tajriba",
        "cImpl": "C tili kodi (C99)",
        "cppImpl": "C++ tili kodi (C++20)",
        "searchPlaceholder": "Mavzulardan qidiriş...",
        "clearBtn": "Tozalaş",
        "courseOutline": "📚 Kurs Mundarijasi",
        "modulesBadge": "21 ta modul",
        "prevTopic": "Oldingi mavzu",
        "nextTopic": "Keyingi mavzu",
        "noSearchResults": "Mavzu topilmadi",
        "exerciseHeaderTitle": "🎯 Öz bilimingizni sinab köring (W3Schools Exercise)",
        "exerciseSubtitle": "Mavzuni mustahkamlaş uçun interaktiv maşq",
        "checkAnswerBtn": "✓ Javobni tekşiriş",
        "hintBtn": "💡 Maslahat",
        "showAnswerBtn": "👁️ Javobni köriş",
        "retryBtn": "🔄 Qayta uriniş",
        "selectOptionPrompt": "Iltimos, avval variantlardan birini tanlang!",
        "fillBlankPrompt": "Iltimos, böş joyga javobni yozing!",
        "fillPlaceholder": "Javobni kiriting...",
        "alreadySolvedLabel": "✓ Muvaffaqiyatli topşirilgan!",
        "quizArenaLabel": "Quiz Arena",
        "arenaCalloutText": "Öyin şu yerda!",
        "backToCourseLabel": "📖 Darslarga qaytiş",
        "arenaRankActive": "Daraja faol",
        "arenaNextRank": "Keyingi unvon:",
        "arenaMaxRank": "Maksimal",
        "arenaStreak": "Streak (Zanjir)",
        "arenaCorrect": "Töğri yeçilgan",
        "arenaBadges": "Yutuqlar (Badges)",
        "arenaCompletedLevels": "Tugallangan bosqiç",
        "arenaFinalExamBtn": "🎓 Yakuniy Imtihon (Final Exam — 4..21 modullar aralaş savollari)",
        "arenaQuickBtn": "⚡ Tezkor Öyin (Survival - 20s Taymer, 3 Jon)",
        "arenaBadgesBtn": "🏆 Yutuqlar kolleksiyasini köriş",
        "arenaTrackTitle": "Savollar Yönalişini Tanlang (3 ta tur)",
        "arenaTrackDesc": "Har bir bosqiç 10 tadan savoldan iborat. Yakuniy imtihon esa 4-21 modullar böyiça aralaş savollardan tuzilgan:",
        "trackPillQuestions": "10 ta savol / bosqiç",
        "trackC_title": "🟦 C Dasturlaş Tili",
        "trackC_desc": "printf, scanf, körsatkiçlar, xotira va sof C sintaksisi böyiça töliq testlar.",
        "trackCpp_title": "🟨 C++ Dasturlaş Tili",
        "trackCpp_desc": "cin, cout, oqimlar, havolalar, toifalar va zamonaviy C++20 imkoniyatlari.",
        "trackDual_title": "🟣 C va C++ Kombinatsiyasi",
        "trackDual_desc": "Ikki til örtasidagi farqlar, moslik, sintaktik farqlar va taqqoslaş testlari.",
        "arenaMapTitle": "Modullar & Yakuniy Imtihon Sinovlari Xaritasi",
        "arenaMapDesc": "Barça mavzular oçiq! Xohlagan modul testini yoki Yakuniy Imtihonni erkin tanlab yeçing va XP töplang!",
        "btnStartQuiz": "▶ Boşlaş (10 savol)",
        "btnRetakeQuiz": "🔄 Qayta sinov",
        "btnStartFinal": "🎓 Imtihonni boşlaş (50 savol)",
        "finalBadgeText": "🎓 Yakuniy Imtihon",
        "finalExamCardDesc": "4-bosqiçdan 21-bosqiçgaça barça mavzularni qamrab oluvçi, 50 ta kodli va aralaştirilgan (shuffled) yakuniy saralaş imtihoni.",
        "finalExamCardCounter": "📝 50 ta aralaş yakuniy imtihon savoli (4-21 mavzular)",
        "normalCardCounter": "📝 10 ta test savoli",
        "ingameExit": "✕ Çiqiş",
        "ingameQuestionLabel": "Savol",
        "ingameLivesTitle": "Qolgan jonlar:",
        "ingameTimerLabel": "⏱️ Qolgan vaqt:",
        "ingameFillPlaceholder": "Javobingizni yozing...",
        "ingameSubmitBtn": "Tasdiqlaş ✓",
        "ingameNextBtn": "Keyingi savolga ötiş ►",
        "ingameContinueBtn": "Davom etiş ►",
        "ingameCorrectHeading": "✓ Barakalla! Töğri javob! (+10 XP)",
        "ingameWrongHeading": "✕ Notöğri javob! (-1 Jon)",
        "ingameCorrectAnsLabel": "Töğri javob:",
        "ingameGameOverBtn": "💔 Jonlaringiz tugadi! Natijani köriş",
        "summaryWinTitle": "Ğalaba! Bosqiç Zabt Etildi!",
        "summaryFinalWinTitle": "🎓 Tabriklaymiz! Yakuniy Imtihon Zabt Etildi!",
        "summaryFinalWinSub": "Siz 4-21 modullardagi C va C++ fanidan umumiy yakuniy imtihon sinovidan muvaffaqiyatli ötib, fanni töliq özlaştirganingizni isbotladingiz!",
        "summaryWinSub": "Siz uşbu bosqiç sinovlaridan muvaffaqiyatli ötdingiz va yangi bilim çöqqisini zabt etdingiz!",
        "summaryFailTitle": "Öyin Tugadi!",
        "summaryFailSub": "Barça jonlaringiz tugadi. Qayta urinib köring va rekord örnating!",
        "summaryTrackLabel": "Yönaliş",
        "summaryCorrectLabel": "Töğri javoblar",
        "summaryScoreLabel": "Töplangan ball",
        "summaryLivesLabel": "Qolgan jonlar",
        "summaryNextLevel": "Keyingi bosqiçga ötiş ►",
        "summaryGoFinal": "🎓 Yakuniy Imtihonga ötiş ►",
        "summaryReplay": "🔄 Qayta öynaş",
        "summaryRetakeExam": "🔄 Imtihonni qayta topşiriş",
        "summaryBackMap": "🗺️ Xaritaga qaytiş",
        "badgesModalTitle": "Yutuqlar va Medallar Kolleksiyasi",
        "badgesModalSub": "Bilimingizni sinab, barça maxsus nişonlarni qölga kiriting!",
        "badgeUnlocked": "Oçildi ✓",
        "badgeLocked": "Qulflangan",
        "modalClose": "Yopiş"
    }
};

// ==================== STATE MANAGEMENT ====================
let currentModuleId = "module_01";
let currentSubtopicId = "sub_1_1";
let currentLang = "uz";
let currentLanguageMode = "c"; // 'c' | 'cpp' | 'dual'
let sidebarOpen = false;
let sidebarCollapsedDesktop = false;
let currentArenaTrack = "c"; // 'c' | 'cpp' | 'dual'
let selectedTopicOptions = {};

// ==================== INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Theme yuklash (standart: yorug' rejim)
    const savedTheme = localStorage.getItem("prog_theme") || "light";
    applyTheme(savedTheme);

    // 2. Tilni yuklash
    // Sayt faqat özbek tilida
    currentLang = "uz";
    localStorage.removeItem("prog_lang");

    // 3. Chap paneldagi 15 ta modul akordeonini qurish
    renderModulesAccordion();

    // 4. Joriy mavzuni yuklash (manzilda #/7-2 bölsa — şu mavzu)
    const hashTarget = location.hash.replace(/^#\/?/, "").match(/^(\d+)-(\d+)$/);
    const hashSub = hashTarget ? `sub_${hashTarget[1]}_${hashTarget[2]}` : null;
    const hashMod = hashSub ? PROGRAMMING_COURSE.find(md => md.subtopics.some(s => s.id === hashSub)) : null;
    if (hashMod) {
        currentModuleId = hashMod.id;
        currentSubtopicId = hashSub;
    }
    selectModule(currentModuleId, false);
    if (location.hash === "#/kod" && typeof openPlayground === "function") setTimeout(openPlayground, 0);

    // 5. Highlight.js sozlash
    if (window.hljs) {
        hljs.configure({ ignoreUnescapedHTML: true });
    }

    // 6. Gamifikatsiya va mashqlar tizimini initsializatsiya qilish
    if (typeof initGamification === "function") {
        initGamification();
    }

    // 7. Talabalar tizimi (Auth & Profil)
    if (typeof initAuthSystem === "function") {
        initAuthSystem();
    }

    // 8. Sidebar holatini ekran o'lchamiga moslash
    const initSidebar = document.getElementById("leftSidebar");
    const initToggleBtn = document.getElementById("sidebarToggleBtn");
    if (initSidebar && initToggleBtn) {
        if (window.innerWidth <= 850) {
            initSidebar.classList.add("collapsed");
            initToggleBtn.classList.remove("active");
        } else {
            initSidebar.classList.remove("collapsed");
            initToggleBtn.classList.add("active");
        }
    }
});

// ==================== THEME MANAGEMENT ====================
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(newTheme);
}

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("prog_theme", theme);

    const hljsDark = document.getElementById("hljsDark");
    const hljsLight = document.getElementById("hljsLight");
    const themeBtn = document.getElementById("themeToggle");

    // Kod oynalari ikkala rejimda ham töq (Python darsligi uslubi) — doim töq sintaksis mavzusi
    if (hljsDark) hljsDark.removeAttribute("disabled");
    if (hljsLight) hljsLight.setAttribute("disabled", "true");
    if (themeBtn) themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";

    rehighlightAllCodes();
}

function rehighlightAllCodes() {
    if (window.hljs) {
        document.querySelectorAll("pre:not(.ce-pre) > code:not(.nohighlight)").forEach(block => {
            hljs.highlightElement(block);
        });
    }
}

// ==================== TIL ALMASHTIRISH ====================
function changeLanguage(lang) {
    lang = "uz";
    currentLang = lang;
    localStorage.setItem("prog_lang", lang);

    document.documentElement.lang = lang;

    const t = TRANSLATIONS[lang] || TRANSLATIONS.uz;

    // Sarlavhalar va matnlarni yangilash (data-i18n orqali)
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (t[key]) {
            el.textContent = t[key];
        }
    });

    // Maxsus elementlar matnlari
    const sidebarBtnLabel = document.getElementById("sidebarBtnLabel");
    if (sidebarBtnLabel) sidebarBtnLabel.textContent = t.sidebarTopicsBtn || "Mavzular";

    const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");
    if (sidebarToggleBtn) {
        sidebarToggleBtn.setAttribute("title", t.sidebarTopicsTitle || "Mavzular menyusi");
        sidebarToggleBtn.setAttribute("aria-label", t.sidebarTopicsTitle || "Mavzular menyusi");
    }

    const lblModeC = document.getElementById("lblModeC");
    if (lblModeC) lblModeC.textContent = t.modeCLabel || "C tili (C99)";

    const lblModeCpp = document.getElementById("lblModeCpp");
    if (lblModeCpp) lblModeCpp.textContent = t.modeCppLabel || "C++ tili (C++20)";

    const lblModeDual = document.getElementById("lblModeDual");
    if (lblModeDual) lblModeDual.textContent = t.compareBoth || "Yonma-yon taqqoslaş";

    const quizArenaToggleBtn = document.getElementById("quizArenaToggleBtn");
    if (quizArenaToggleBtn && quizArenaToggleBtn.classList.contains("return-mode")) {
        const lbl = quizArenaToggleBtn.querySelector(".arena-label");
        if (lbl) lbl.textContent = t.backToCourseLabel || "Nazariyaga qaytiş";
        quizArenaToggleBtn.setAttribute("title", t.backToCourseLabel || "Nazariyaga qaytiş");
    } else {
        const headerArenaLabel = document.getElementById("headerArenaLabel");
        if (headerArenaLabel) headerArenaLabel.textContent = t.quizArenaLabel || "Quiz Arena";
        if (quizArenaToggleBtn) quizArenaToggleBtn.setAttribute("title", `C & C++ ${t.quizArenaLabel}`);
    }

    const searchInput = document.getElementById("sidebarSearch");
    if (searchInput) searchInput.placeholder = t.searchPlaceholder || "Mavzulardan qidiriş...";

    const clearSearchBtn = document.getElementById("clearSearchBtn");
    if (clearSearchBtn) clearSearchBtn.setAttribute("title", t.clearBtn || "Tozalaş");

    const outlineTitle = document.getElementById("sidebarSectionTitle") || document.querySelector(".sidebar-section-title");
    if (outlineTitle) outlineTitle.textContent = t.courseOutline || "📚 Kurs Mundarijasi";

    const progressBadge = document.getElementById("sidebarProgressBadge");
    if (progressBadge) progressBadge.textContent = t.modulesBadge || "21 ta modul";

    const whyBadge = document.getElementById("whyBadge");
    if (whyBadge) whyBadge.textContent = t.whyBadge || "Mohiyat";

    const pitfallsBadge = document.getElementById("pitfallsBadge");
    if (pitfallsBadge) pitfallsBadge.textContent = t.pitfallsBadge || "Ehtiyot böling";

    const pitfallsNoteFooter = document.getElementById("pitfallsNoteFooter");
    if (pitfallsNoteFooter) pitfallsNoteFooter.textContent = t.pitfallsFooter || "";

    const asciiBannerTitleText = document.getElementById("asciiBannerTitleText");
    if (asciiBannerTitleText) asciiBannerTitleText.textContent = t.asciiBannerTitle || "";

    // Footer
    const footerAuthorBio = document.getElementById("footerAuthorBio");
    if (footerAuthorBio) footerAuthorBio.textContent = t.footerBio || "";

    const footerQuickTitle = document.getElementById("footerQuickTitle");
    if (footerQuickTitle) footerQuickTitle.textContent = t.quickTitle || "Asosiy Mavzular";

    const footerSocialTitle = document.getElementById("footerSocialTitle");
    if (footerSocialTitle) footerSocialTitle.textContent = t.socialTitle || "";

    const footerSocialDesc = document.getElementById("footerSocialDesc");
    if (footerSocialDesc) footerSocialDesc.textContent = t.socialDesc || "";

    // Chap sidebar va asosiy dars maydonini qayta chizish
    renderModulesAccordion();
    renderContent();

    // Agar Quiz Arena ochiq bo'lsa, uni ham tanlangan tilda qayta chizish
    const arenaView = document.getElementById("quizArenaView");
    if (arenaView && arenaView.style.display !== "none") {
        renderQuizArenaDashboard();
    }
}

// ==================== C / C++ / YONMA-YON REJIM ====================
function setLanguageMode(mode) {
    currentLanguageMode = mode;

    document.querySelectorAll(".lang-tab-btn").forEach(btn => btn.classList.remove("active"));
    if (mode === "c") {
        document.getElementById("btnModeC").classList.add("active");
    } else if (mode === "cpp") {
        document.getElementById("btnModeCpp").classList.add("active");
    } else if (mode === "dual") {
        document.getElementById("btnModeDual").classList.add("active");
    }

    renderExamples();
}

// ==================== BARCHA SUBTOPIKLAR RO'YXATI (PREV/NEXT UCHUN) ====================
function getAllSubtopicsList() {
    const list = [];
    PROGRAMMING_COURSE.forEach(m => {
        m.subtopics.forEach(s => {
            list.push({
                moduleId: m.id,
                subId: s.id,
                moduleNum: m.num,
                moduleTitle: m.shortTitle[currentLang] || m.shortTitle.uz,
                subTitle: s.title[currentLang] || s.title.uz
            });
        });
    });
    return list;
}

// ==================== CHAP SIDEBAR: 15 TA MODUL AKORDEONI ====================
function renderModulesAccordion() {
    const container = document.getElementById("modulesAccordion");
    if (!container) return;
    container.innerHTML = "";

    const SECTIONS = {
        1: { uz: "🧭 Asoslar: sanoq va algoritm" },
        4: { uz: "⚙️ C va C++: dasturlaş asoslari" },
        16: { uz: "🔧 C tili: çuqurlaştirilgan" },
        19: { uz: "🏛️ C++ va OOP" }
    };

    PROGRAMMING_COURSE.forEach(mod => {
        if (SECTIONS[mod.num]) {
            const head = document.createElement("div");
            head.className = "sidebar-group-title";
            head.textContent = SECTIONS[mod.num][currentLang] || SECTIONS[mod.num].uz;
            container.appendChild(head);
        }
        const item = document.createElement("div");
        item.className = "sidebar-module-item";
        item.id = `sidebar_item_${mod.id}`;

        const isCurrentMod = (mod.id === currentModuleId);
        if (isCurrentMod) {
            item.classList.add("active");
        }

        const titleText = mod.shortTitle[currentLang] || mod.shortTitle.uz;

        item.innerHTML = `
            <button class="module-toggle-btn" onclick="toggleModuleAccordion('${mod.id}')" title="${mod.title[currentLang] || mod.title.uz}">
                <div class="module-title-wrapper">
                    <span class="module-icon">${mod.icon || '📌'}</span>
                    <span class="module-name-text">${titleText}</span>
                </div>
                <span class="module-arrow">▶</span>
            </button>
            <div class="sidebar-subtopics-list" id="sublist_${mod.id}">
                ${mod.subtopics.map(sub => {
                    const isSubActive = (isCurrentMod && sub.id === currentSubtopicId);
                    const subTitle = sub.title[currentLang] || sub.title.uz;
                    return `
                        <button class="subtopic-nav-btn ${isSubActive ? 'active' : ''}" 
                                id="navbtn_${sub.id}"
                                onclick="selectSubtopic('${mod.id}', '${sub.id}')">
                            ${subTitle}
                        </button>
                    `;
                }).join("")}
            </div>
        `;

        container.appendChild(item);
    });
}

function toggleModuleAccordion(moduleId) {
    const item = document.getElementById(`sidebar_item_${moduleId}`);
    if (!item) return;

    const wasActive = item.classList.contains("active");

    // Boshqa barcha modullarni yopish (ixcham ko'rinish)
    document.querySelectorAll(".sidebar-module-item").forEach(el => {
        if (el !== item) el.classList.remove("active");
    });

    if (wasActive) {
        item.classList.remove("active");
    } else {
        item.classList.add("active");
        // Birinchi subtopikni tanlash
        selectModule(moduleId, true);
    }
}

function selectModule(moduleId, autoSelectFirstSub = true) {
    // Agar Quiz Arenada bo'lsa, avtomatik darslarga qaytish
    if (document.body.classList.contains("in-quiz-arena")) {
        toggleQuizArena(false);
    }
    // Drawer yoki mobil sidebarni yopish va fokusni darsga qaratish
    const sidebar = document.getElementById("leftSidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (sidebar) sidebar.classList.remove("drawer-focus-mode", "open");
    if (backdrop) backdrop.classList.remove("active");

    currentModuleId = moduleId;
    const mod = PROGRAMMING_COURSE.find(m => m.id === moduleId);
    if (!mod) return;

    if (autoSelectFirstSub && mod.subtopics.length > 0) {
        currentSubtopicId = mod.subtopics[0].id;
    }

    updateSidebarActiveStates();
    renderContent();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectSubtopic(moduleId, subId) {
    // Agar Quiz Arenada bo'lsa, avtomatik darslarga qaytish
    if (document.body.classList.contains("in-quiz-arena")) {
        toggleQuizArena(false);
    }
    // Kichik yoki snapped ekranlarda (<= 850px) mavzu tanlangach sidebarni yopish
    if (window.innerWidth <= 850) {
        toggleSidebar(false);
    }
    const sidebar = document.getElementById("leftSidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (sidebar) sidebar.classList.remove("drawer-focus-mode", "open");
    if (backdrop) backdrop.classList.remove("active");

    currentModuleId = moduleId;
    currentSubtopicId = subId;

    updateSidebarActiveStates();
    renderContent();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateSidebarActiveStates() {
    document.querySelectorAll(".sidebar-module-item").forEach(item => {
        item.classList.remove("active");
    });

    const activeModItem = document.getElementById(`sidebar_item_${currentModuleId}`);
    if (activeModItem) {
        activeModItem.classList.add("active");
    }

    document.querySelectorAll(".subtopic-nav-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    const activeSubBtn = document.getElementById(`navbtn_${currentSubtopicId}`);
    if (activeSubBtn) {
        activeSubBtn.classList.add("active");
        activeSubBtn.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    updatePrevNextButtons();
}

// ==================== PREV / NEXT NAVIGATSIYA ====================
function updatePrevNextButtons() {
    const list = getAllSubtopicsList();
    const curIndex = list.findIndex(item => item.moduleId === currentModuleId && item.subId === currentSubtopicId);

    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;

    const topPrevBtn = document.getElementById("topPrevBtn");
    const topNextBtn = document.getElementById("topNextBtn");
    const bottomPrevBtn = document.getElementById("bottomPrevBtn");
    const bottomNextBtn = document.getElementById("bottomNextBtn");

    const topPrevLabel = document.getElementById("topPrevLabel");
    const topNextLabel = document.getElementById("topNextLabel");
    const bottomPrevLabel = document.getElementById("bottomPrevLabel");
    const bottomNextLabel = document.getElementById("bottomNextLabel");

    // Prev sozlamalari
    if (curIndex <= 0) {
        if (topPrevBtn) topPrevBtn.disabled = true;
        if (bottomPrevBtn) bottomPrevBtn.disabled = true;
        if (topPrevLabel) topPrevLabel.textContent = t.prevTopic;
        if (bottomPrevLabel) bottomPrevLabel.textContent = t.prevTopic;
    } else {
        const prevItem = list[curIndex - 1];
        if (topPrevBtn) topPrevBtn.disabled = false;
        if (bottomPrevBtn) bottomPrevBtn.disabled = false;
        const prevText = `${t.prevTopic}: ${prevItem.subTitle}`;
        if (topPrevLabel) topPrevLabel.textContent = t.prevTopic;
        if (bottomPrevLabel) bottomPrevLabel.textContent = prevText;
    }

    // Next sozlamalari
    if (curIndex === -1 || curIndex >= list.length - 1) {
        if (topNextBtn) topNextBtn.disabled = true;
        if (bottomNextBtn) bottomNextBtn.disabled = true;
        if (topNextLabel) topNextLabel.textContent = t.nextTopic;
        if (bottomNextLabel) bottomNextLabel.textContent = t.nextTopic;
    } else {
        const nextItem = list[curIndex + 1];
        if (topNextBtn) topNextBtn.disabled = false;
        if (bottomNextBtn) bottomNextBtn.disabled = false;
        const nextText = `${t.nextTopic}: ${nextItem.subTitle}`;
        if (topNextLabel) topNextLabel.textContent = t.nextTopic;
        if (bottomNextLabel) bottomNextLabel.textContent = nextText;
    }
}

function goToPrevTopic() {
    const list = getAllSubtopicsList();
    const curIndex = list.findIndex(item => item.moduleId === currentModuleId && item.subId === currentSubtopicId);
    if (curIndex > 0) {
        const prev = list[curIndex - 1];
        selectSubtopic(prev.moduleId, prev.subId);
    }
}

function goToNextTopic() {
    const list = getAllSubtopicsList();
    const curIndex = list.findIndex(item => item.moduleId === currentModuleId && item.subId === currentSubtopicId);
    if (curIndex !== -1 && curIndex < list.length - 1) {
        const next = list[curIndex + 1];
        selectSubtopic(next.moduleId, next.subId);
    }
}

// ==================== SIDEBAR SEARCH FILTER ====================
// Qidiruv uçun matnni bir xil körinişga keltiriş: yangi va eski imlo, apostroflar farq qilmasin
function normalizeSearchText(text) {
    return String(text || "").toLowerCase()
        .replace(/ş/g, "sh").replace(/ç/g, "ch").replace(/ö/g, "o").replace(/ğ/g, "g")
        .replace(/['‘’ʻ`]/g, "")
        .replace(/\s+/g, " ");
}

function filterSidebarTopics(query) {
    const q = normalizeSearchText((query || "").trim());
    const clearBtn = document.getElementById("clearSearchBtn");
    if (clearBtn) {
        clearBtn.style.display = q ? "block" : "none";
    }
    document.querySelectorAll(".sidebar-group-title").forEach(h => { h.style.display = q ? "none" : ""; });

    const items = document.querySelectorAll(".sidebar-module-item");
    const list = document.getElementById("modulesAccordion");
    let emptyMsg = document.getElementById("sidebarNoResults");

    // Qidiruv böş bölganda (barçasini asl holatiga qaytariş)
    if (!q) {
        if (emptyMsg) emptyMsg.hidden = true;
        items.forEach(item => {
            item.style.display = "";
            const modId = item.id.replace("sidebar_item_", "");
            const mod = PROGRAMMING_COURSE.find(m => m.id === modId);
            if (mod) {
                mod.subtopics.forEach(s => {
                    const btn = document.getElementById(`navbtn_${s.id}`);
                    if (btn) btn.style.display = "";
                });
            }
            if (modId === currentModuleId) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });
        return;
    }

    // Qidiruv sözi bölganda filtrlaş
    let anyMatch = false;
    items.forEach(item => {
        const modId = item.id.replace("sidebar_item_", "");
        const mod = PROGRAMMING_COURSE.find(m => m.id === modId);
        if (!mod) return;

        const modText = normalizeSearchText(`${mod.title.uz || ""} ${mod.title.en || ""} ${mod.title.ru || ""}`);
        const modMatched = modText.includes(q);

        let subtopicMatched = false;
        mod.subtopics.forEach(s => {
            const btn = document.getElementById(`navbtn_${s.id}`);
            const subText = normalizeSearchText([
                s.title.uz, s.title.en, s.title.ru,
                s.desc && s.desc.uz, s.desc && s.desc[currentLang],
                ...(s.examples || []).map(e => `${e.name} ${e.desc || ""}`),
                ...((s.theory && s.theory.points) || [])
            ].filter(Boolean).join(" "));
            if (modMatched || subText.includes(q)) {
                subtopicMatched = true;
                if (btn) btn.style.display = "";
            } else {
                if (btn) btn.style.display = "none";
            }
        });

        if (modMatched || subtopicMatched) {
            anyMatch = true;
            item.style.display = "";
            item.classList.add("active");
        } else {
            item.style.display = "none";
        }
    });

    if (!emptyMsg && list) {
        emptyMsg = document.createElement("div");
        emptyMsg.id = "sidebarNoResults";
        emptyMsg.className = "sidebar-no-results";
        list.appendChild(emptyMsg);
    }
    if (emptyMsg) {
        const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;
        emptyMsg.textContent = `🔍 ${t.noSearchResults || "Mavzu topilmadi"}`;
        emptyMsg.hidden = anyMatch;
    }
}

function clearSidebarSearch() {
    const searchInput = document.getElementById("sidebarSearch");
    if (searchInput) {
        searchInput.value = "";
        filterSidebarTopics("");
        searchInput.focus();
    }
}

// ==================== SIDEBAR TOGGLE (MOBIL & DESKTOP - ASOSIY OYNANI O'NGGA SURISH) ====================
function toggleSidebar(forcedState) {
    const sidebar = document.getElementById("leftSidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const toggleBtn = document.getElementById("sidebarToggleBtn");
    if (!sidebar) return;

    // Agar Quiz Arena ochiq bo'lsa, darslarga qaytish va sidebarni to'g'ridan-to'g'ri ochib ko'rsatish
    const arenaView = document.getElementById("quizArenaView");
    if (arenaView && arenaView.style.display !== "none") {
        toggleQuizArena(false);
        sidebar.classList.remove("collapsed");
        if (toggleBtn) toggleBtn.classList.add("active");
        if (backdrop && window.innerWidth <= 580) backdrop.classList.add("active");
        return;
    }

    const isCurrentlyCollapsed = sidebar.classList.contains("collapsed");
    const willOpen = (typeof forcedState === "boolean") ? forcedState : isCurrentlyCollapsed;

    if (willOpen) {
        sidebar.classList.remove("collapsed");
        if (toggleBtn) toggleBtn.classList.add("active");
        if (backdrop && window.innerWidth <= 580) backdrop.classList.add("active");
    } else {
        sidebar.classList.add("collapsed");
        if (toggleBtn) toggleBtn.classList.remove("active");
        if (backdrop) backdrop.classList.remove("active");
    }
}

// ==================== ASOSIY MAZMUNNI CHIZISH ====================
function renderContent() {
    const mod = PROGRAMMING_COURSE.find(m => m.id === currentModuleId);
    if (!mod) return;

    const sub = mod.subtopics.find(s => s.id === currentSubtopicId) || mod.subtopics[0];
    if (!sub) return;

    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;
    const modPrefix = t.modulePrefix || "Modul";

    // 1. Badge va sarlavhalar
    const badge = document.getElementById("topicModuleBadge");
    if (badge) badge.textContent = `${modPrefix} ${mod.num}`;

    const titleEl = document.getElementById("currentTopicTitle");
    if (titleEl) titleEl.textContent = sub.title[currentLang] || sub.title.uz;

    const breadcrumbSub = document.getElementById("currentSubtopicPill");
    if (breadcrumbSub) breadcrumbSub.textContent = mod.shortTitle[currentLang] || mod.shortTitle.uz;

    const breadcrumbModule = document.getElementById("breadcrumbModule");
    if (breadcrumbModule) breadcrumbModule.textContent = `${modPrefix} ${mod.num}`;

    const breadcrumbSubText = document.getElementById("breadcrumbSub");
    if (breadcrumbSubText) breadcrumbSubText.textContent = sub.title[currentLang] || sub.title.uz;

    const descEl = document.getElementById("currentTopicDesc");
    if (descEl) descEl.innerHTML = formatExplanation(sub.desc[currentLang] || sub.desc.uz);

    // 2. Nima uchun kerak? bloki
    const whyEl = document.getElementById("currentWhyNeeded");
    if (whyEl) whyEl.innerHTML = formatExplanation((sub.whyNeeded[currentLang] || sub.whyNeeded.uz).replace(/^(Nima uçun kerak|Why is it needed|Зачем это нужно)\?\s*/, ""));

    // 3. ASOSIY NAZARIYA KARTASI VA JADVALLAR (Bitta sahifada to'liq ko'rsatiladi!)
    renderTheoryMainCard(sub);

    // 4. ASCII Jadvali Rasmi (2-modulda ko'rsatish)
    const asciiBanner = document.getElementById("asciiBannerCard");
    if (asciiBanner) {
        if (mod.num === 2 || sub.hasAsciiImage) {
            asciiBanner.style.display = "block";
        } else {
            asciiBanner.style.display = "none";
        }
    }

    // 5. Misollar va Kod Muharririni chiqarish (C, C++ yoki Yonma-yon)
    renderExamples();

    // 6. Xatolar va Eslatmalar (Pitfalls)
    const pitList = document.getElementById("pitfallsList");
    if (pitList) {
        pitList.innerHTML = "";
        const pitfallsList = sub.pitfalls || [];

        if (pitfallsList && pitfallsList.length > 0) {
            pitfallsList.forEach(p => {
                const li = document.createElement("li");
                li.innerHTML = formatRich(p);
                pitList.appendChild(li);
            });
        }
    }

    // 7. W3Schools uslubidagi interaktiv mashq (Exercise)
    if (typeof renderTopicExercise === "function") {
        renderTopicExercise();
    }

    updatePrevNextButtons();
    syncLocationHash();
}

// ==================== MANZIL (HASH) ORQALI NAVIGATSIYA: #/7-2, #/kod ====================
let applyingHash = false;

function subIdToHash(subId) {
    return "#/" + String(subId).replace(/^sub_/, "").replace(/_/g, "-");
}

function syncLocationHash() {
    if (applyingHash || !currentSubtopicId) return;
    const h = subIdToHash(currentSubtopicId);
    if (location.hash !== h && location.hash !== "#/kod") {
        if (location.hash) history.pushState(null, "", h);
        else history.replaceState(null, "", h);
    }
}

function applyLocationHash() {
    const h = location.hash.replace(/^#\/?/, "");
    if (h === "kod") {
        if (typeof openPlayground === "function") openPlayground();
        return true;
    }
    if (typeof closePlayground === "function") closePlayground();
    const m = h.match(/^(\d+)-(\d+)$/);
    if (!m) return false;
    const subId = `sub_${m[1]}_${m[2]}`;
    const mod = PROGRAMMING_COURSE.find(md => md.subtopics.some(s => s.id === subId));
    if (!mod) return false;
    if (subId !== currentSubtopicId || document.body.classList.contains("in-quiz-arena")) {
        applyingHash = true;
        try { selectSubtopic(mod.id, subId); } finally { applyingHash = false; }
    }
    return true;
}

window.addEventListener("hashchange", applyLocationHash);

// ==================== ASOSIY NAZARIYA KARTASI VA JADVALLAR ====================
function renderTheoryMainCard(sub) {
    const body = document.getElementById("theoryCardBody");
    if (!body) return;
    body.innerHTML = "";

    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;

    if (!sub.theory) {
        body.innerHTML = `<p style="font-size:0.9rem;color:var(--text-muted);">${t.theoryEmpty || "Uşbu mavzu böyiça nazariy qoidalar va misollar quyidagi bloklarda töliq berilgan."}</p>`;
        return;
    }

    // Formula yoki Sintaksis shabloni
    if (sub.theory.formula) {
        const formBox = document.createElement("div");
        formBox.className = "theory-formula-box";
        formBox.innerHTML = `
            <div class="theory-formula-title">${t.theoryFormulaTitle}</div>
            <div class="theory-formula-code">${escapeHtml(sub.theory.formula)}</div>
        `;
        body.appendChild(formBox);
    }

    // TAQDIMOT VA DARSLIKDAGI NAZARIY JADVALLAR (TABLES)
    if (sub.theory.tables && sub.theory.tables.length > 0) {
        const tablesContainer = document.createElement("div");
        tablesContainer.className = "theory-tables-container";

        sub.theory.tables.forEach(tbl => {
            const tblWrapper = document.createElement("div");
            tblWrapper.className = "theory-table-wrapper";

            const tblTitle = typeof tbl.title === "object" ? (tbl.title[currentLang] || tbl.title.uz) : tbl.title;
            const tblDesc = typeof tbl.desc === "object" ? (tbl.desc[currentLang] || tbl.desc.uz) : tbl.desc;

            let tblHtml = `
                <div class="theory-table-title">
                    <span class="tbl-icon">📊</span>
                    <span>${tblTitle}</span>
                </div>
            `;
            if (tblDesc) {
                tblHtml += `<div class="theory-table-desc">${tblDesc}</div>`;
            }
            tblHtml += `<div class="table-responsive"><table class="data-table">`;

            if (tbl.headers && tbl.headers.length > 0) {
                tblHtml += `<thead><tr>${tbl.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>`;
            }

            if (tbl.rows && tbl.rows.length > 0) {
                tblHtml += `<tbody>`;
                tbl.rows.forEach(row => {
                    tblHtml += `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`;
                });
                tblHtml += `</tbody>`;
            }
            tblHtml += `</table></div>`;
            tblWrapper.innerHTML = tblHtml;
            tablesContainer.appendChild(tblWrapper);
        });

        body.appendChild(tablesContainer);
    }

    // Muhim qoidalar röyxati
    const pointsList = sub.theory.points || [];

    if (pointsList && pointsList.length > 0) {
        const pointsBox = document.createElement("div");
        pointsBox.className = "theory-points-box";
        let pointsHtml = `<div class="theory-points-title">${t.theoryPointsTitle}</div><ul class="theory-points-list">`;
        pointsList.forEach(pt => {
            pointsHtml += `<li>${formatRich(pt)}</li>`;
        });
        pointsHtml += `</ul>`;
        pointsBox.innerHTML = pointsHtml;
        body.appendChild(pointsBox);
    }
}

// ==================== MISOLLAR VA YONMA-YON TAQQOSLASHNI CHIZISH ====================
function renderExamples() {
    const mod = PROGRAMMING_COURSE.find(m => m.id === currentModuleId);
    if (!mod) return;
    const sub = mod.subtopics.find(s => s.id === currentSubtopicId) || mod.subtopics[0];
    if (!sub || !sub.examples) return;

    const container = document.getElementById("examplesContainer");
    if (!container) return;
    container.innerHTML = "";

    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;

    sub.examples.forEach((ex, index) => {
        const exId = `ex_${sub.id}_${index}`;
        const card = document.createElement("div");
        card.className = "example-card";

        // Satrma-satr tahlili HTML
        let explainedHtml = "";
        if (ex.explanation && ex.explanation.length > 0) {
            explainedHtml = `
                <div class="explanation-box">
                    <div class="explanation-title">
                        <span>📖</span>
                        <span>${t.explainedTitle}</span>
                    </div>
                    <ul class="explanation-list">
                        ${ex.explanation.map(item => `<li>${formatExplanation(item)}</li>`).join("")}
                    </ul>
                </div>
            `;
        }

        // Agar misolda blok-sxema diagrammasi (diagram) bo'lsa
        let diagramHtml = "";
        if (ex.diagram) {
            diagramHtml = `
                <div class="flowchart-diagram-box">
                    <div class="diagram-header">
                        <span class="diagram-icon">📊</span>
                        <strong>Blok-sxema çizmasi (Flowchart):</strong>
                    </div>
                    <div class="diagram-img-wrapper">
                        <img src="${ex.diagram}" alt="${escapeHtml(ex.name)}" class="flowchart-img">
                    </div>
                </div>
            `;
        }

        // AGAR YONMA-YON (DUAL) REJIM BO'LSA
        if (currentLanguageMode === "dual") {
            card.innerHTML = `
                <div class="example-header">
                    <h3 class="example-title">
                        <span style="color:var(--primary);">📌</span>
                        <span>${ex.name}</span>
                    </h3>
                    <p class="example-subtitle">${formatRich(ex.desc || "")}</p>
                </div>
                ${diagramHtml}

                <!-- 2-USTUNLI YONMA-YON GRID -->
                <div class="dual-code-grid">
                    <!-- CHAP: C TILI KODI -->
                    <div class="code-col">
                        <div class="code-editor-box">
                            <div class="code-editor-header">
                                <div class="code-editor-title">
                                    <span class="lang-badge c-badge">C</span>
                                    <span>${t.cImpl}</span>
                                </div>
                                <div class="code-editor-actions">
                                    <button class="btn-editor" onclick="copySnippetCode('code_c_${exId}', this)" title="Nusxa oliş">
                                        📋 ${t.copy}
                                    </button>
                                </div>
                            </div>
                            <div class="code-editor-body">
                                <pre><code id="code_c_${exId}" class="language-c">${escapeHtml(ex.codeC)}</code></pre>
                            </div>
                        </div>
                        <div class="output-box" id="box_c_${exId}">
                            <div class="output-header">
                                <span>${t.outputTitle}</span>
                                <span class="output-badge">${t.outputStatus}</span>
                            </div>
                            <div class="output-content" id="output_c_${exId}">${escapeHtml(ex.terminalOutput)}</div>
                        </div>
                    </div>

                    <!-- O'NG: C++ TILI KODI -->
                    <div class="code-col">
                        <div class="code-editor-box">
                            <div class="code-editor-header">
                                <div class="code-editor-title">
                                    <span class="lang-badge cpp-badge">C++</span>
                                    <span>${t.cppImpl}</span>
                                </div>
                                <div class="code-editor-actions">
                                    <button class="btn-editor" onclick="copySnippetCode('code_cpp_${exId}', this)" title="Nusxa oliş">
                                        📋 ${t.copy}
                                    </button>
                                </div>
                            </div>
                            <div class="code-editor-body">
                                <pre><code id="code_cpp_${exId}" class="language-cpp">${escapeHtml(ex.codeCpp)}</code></pre>
                            </div>
                        </div>
                        <div class="output-box" id="box_cpp_${exId}">
                            <div class="output-header">
                                <span>${t.outputTitle}</span>
                                <span class="output-badge">${t.outputStatus}</span>
                            </div>
                            <div class="output-content" id="output_cpp_${exId}">${escapeHtml(ex.terminalOutputCpp || ex.terminalOutput)}</div>
                        </div>
                    </div>
                </div>

                <!-- Satrma-satr tahlil -->
                ${explainedHtml}
            `;
        } 
        // AGAR YAGONA REJIM BO'LSA (C YOKI C++)
        else {
            const isCpp = (currentLanguageMode === "cpp");
            const codeToDisplay = isCpp ? ex.codeCpp : ex.codeC;
            const langClass = isCpp ? "language-cpp" : "language-c";
            const langBadgeText = isCpp ? "C++" : "C";
            const langBadgeClass = isCpp ? "cpp-badge" : "c-badge";

            card.innerHTML = `
                <div class="example-header">
                    <h3 class="example-title">
                        <span style="color:var(--primary);">📌</span>
                        <span>${ex.name}</span>
                    </h3>
                    <p class="example-subtitle">${formatRich(ex.desc || "")}</p>
                </div>
                ${diagramHtml}

                <div class="code-editor-box">
                    <div class="code-editor-header">
                        <div class="code-editor-title">
                            <span class="lang-badge ${langBadgeClass}">${langBadgeText}</span>
                            <span>${isCpp ? t.cppImpl : t.cImpl}</span>
                        </div>
                        <div class="code-editor-actions">
                            <button class="btn-editor" onclick="copySnippetCode('code_single_${exId}', this)" title="Kodni nusxalaş">
                                📋 ${t.copy}
                            </button>
                        </div>
                    </div>
                    <div class="code-editor-body">
                        <pre><code id="code_single_${exId}" class="${langClass}">${escapeHtml(codeToDisplay)}</code></pre>
                    </div>
                </div>

                <div class="output-box" id="box_single_${exId}">
                    <div class="output-header">
                        <span>${t.outputTitle}</span>
                        <span class="output-badge">${t.outputStatus}</span>
                    </div>
                    <div class="output-content" id="output_single_${exId}">${escapeHtml(currentLanguageMode === "cpp" ? (ex.terminalOutputCpp || ex.terminalOutput) : ex.terminalOutput)}</div>
                </div>

                ${explainedHtml}
            `;
        }

        container.appendChild(card);
    });

    rehighlightAllCodes();
    if (window.enhanceExamples) window.enhanceExamples(container, sub);
    if (window.enhanceRunners) window.enhanceRunners(container, sub);
}

function copySnippetCode(elementId, btn) {
    const codeEl = document.getElementById(elementId);
    if (!codeEl) return;
    const text = codeEl.innerText || codeEl.textContent;

    navigator.clipboard.writeText(text).then(() => {
        const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;
        const oldText = btn.innerHTML;
        btn.innerHTML = `✓ ${t.copied}`;
        setTimeout(() => {
            btn.innerHTML = oldText;
        }, 2000);
    });
}

// Izohdagi <iostream> kabi matnlar teg bölib ketmasin; `kod` -> <code>
function formatExplanation(text) {
    return escapeHtml(text)
        .replace(/&lt;(\/?)strong&gt;/g, "<$1strong>")
        .replace(/`([^`]+)`/g, "<code>$1</code>");
}

// Nazariya/xatolar matni: mavjud HTML teglari saqlanadi, `kod` -> <code>kod</code>
function formatRich(text) {
    if (!text) return "";
    return String(text).replace(/`([^`]+)`/g, (m, code) => `<code>${escapeHtml(code)}</code>`);
}

function escapeHtml(text) {
    if (!text) return "";
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// =============================================================================
// GAMIFIKATSIYA, W3SCHOOLS MAŞQLARI VA QUIZ ARENA ÖYIN DVIJOGI
// =============================================================================

let USER_GAME_STATE = {
    xp: 0,
    streak: 0,
    maxStreak: 0,
    correctCount: 0,
    completedExercises: {},
    unlockedLevels: allLevelIds(),
    levelScores: {},
    trackScores: {},
    trackXp: { c: 0, cpp: 0, dual: 0 },
    unlockedBadges: [],
    hasPerfectLevel: false
};

// Quiz Arena joriy öyin holati
let currentArenaGame = {
    active: false,
    mode: "campaign", // 'campaign' | 'survival'
    levelId: 1,
    currentQuestionIndex: 0,
    questions: [],
    lives: 3,
    score: 0,
    correctInRun: 0,
    survivalTimer: null,
    timeLeft: 20
};

// ==================== INISTIALIZATSIYA VA LOCALSTORAGE ====================
function initGamification() {
    loadGameState();
    updateHeaderXpDisplay();
}

function loadGameState() {
    try {
        const saved = localStorage.getItem("prog_c_game_state_v1");
        if (saved) {
            const parsed = JSON.parse(saved);
            USER_GAME_STATE = Object.assign(USER_GAME_STATE, parsed);
            if (!Array.isArray(USER_GAME_STATE.unlockedLevels) || USER_GAME_STATE.unlockedLevels.length === 0) {
                USER_GAME_STATE.unlockedLevels = allLevelIds();
            } else {
                allLevelIds().forEach(lvl => {
                    if (!USER_GAME_STATE.unlockedLevels.includes(lvl)) {
                        USER_GAME_STATE.unlockedLevels.push(lvl);
                    }
                });
            }
            // Eski saqlanma: yakuniy imtihon avval 16-bosqiç edi — natijalarini 99 ga köçiramiz
            if (!USER_GAME_STATE.finalExamIdMigrated) {
                const ls = USER_GAME_STATE.levelScores || {};
                if (ls[16]) { ls[FINAL_EXAM_ID] = ls[16]; delete ls[16]; }
                const ts = USER_GAME_STATE.trackScores || {};
                Object.keys(ts).forEach(k => {
                    if (/^16_/.test(k)) { ts[k.replace(/^16_/, FINAL_EXAM_ID + "_")] = ts[k]; delete ts[k]; }
                });
                USER_GAME_STATE.finalExamIdMigrated = true;
            }
            if (!USER_GAME_STATE.trackScores) {
                USER_GAME_STATE.trackScores = {};
            }
            if (!USER_GAME_STATE.trackXp || typeof USER_GAME_STATE.trackXp !== "object") {
                USER_GAME_STATE.trackXp = {
                    c: USER_GAME_STATE.xp || 0,
                    cpp: 0,
                    dual: 0
                };
            }
        } else {
            if (!USER_GAME_STATE.trackXp) {
                USER_GAME_STATE.trackXp = { c: 0, cpp: 0, dual: 0 };
            }
        }
    } catch (e) {
        console.warn("Gamestate yuklaşda xatolik:", e);
    }
}

function saveGameState() {
    try {
        localStorage.setItem("prog_c_game_state_v1", JSON.stringify(USER_GAME_STATE));
        if (typeof syncCurrentUserGameState === "function") {
            syncCurrentUserGameState();
        }
        updateHeaderXpDisplay();
    } catch (e) {
        console.warn("Gamestate saqlaşda xatolik:", e);
    }
}

function updateHeaderXpDisplay() {
    const el = document.getElementById("headerXpDisplay");
    if (el) el.textContent = USER_GAME_STATE.xp;
}

function addXP(amount, reasonText, track) {
    const num = Number(amount) || 0;
    USER_GAME_STATE.xp += num;
    if (!USER_GAME_STATE.trackXp || typeof USER_GAME_STATE.trackXp !== "object") {
        USER_GAME_STATE.trackXp = { c: 0, cpp: 0, dual: 0 };
    }
    const resolvedTrack = track || (typeof currentArenaGame !== "undefined" && currentArenaGame && currentArenaGame.track) || (typeof currentArenaTrack !== "undefined" ? currentArenaTrack : "c");
    if (typeof USER_GAME_STATE.trackXp[resolvedTrack] !== "number") {
        USER_GAME_STATE.trackXp[resolvedTrack] = 0;
    }
    USER_GAME_STATE.trackXp[resolvedTrack] += num;
    saveGameState();
    triggerXpChipAnimation(num);
    checkBadgeUnlocks();
    if (reasonText) {
        showToastNotification(`+${num} XP! ${reasonText}`, "success");
    }
}

function triggerXpChipAnimation(amount) {
    const chip = document.querySelector(".header-xp-chip");
    if (!chip) return;
    chip.classList.add("xp-pop");
    setTimeout(() => chip.classList.remove("xp-pop"), 600);
}

function getUserRank(xp, track) {
    const activeTrack = track || (typeof currentArenaTrack !== "undefined" ? currentArenaTrack : "c");
    let trackPrefix = "C";
    if (activeTrack === "cpp") trackPrefix = "C++";
    else if (activeTrack === "dual") trackPrefix = "C & C++";

    const baseRanks = [
        { minXp: 0, icon: "🟢", color: "#10b981", uz: "Boşlovçi (Novice)", en: "Novice", ru: "Новичок (Novice)" },
        { minXp: 100, icon: "🔵", color: "#3b82f6", uz: "Şogird (Apprentice)", en: "Apprentice", ru: "Ученик (Apprentice)" },
        { minXp: 250, icon: "🟣", color: "#8b5cf6", uz: "Dasturçi (Coder)", en: "Coder", ru: "Программист (Coder)" },
        { minXp: 450, icon: "🟡", color: "#f59e0b", uz: "Tajribali (Specialist)", en: "Specialist", ru: "Специалист (Specialist)" },
        { minXp: 700, icon: "🟠", color: "#f97316", uz: "Muhandis (Engineer)", en: "Engineer", ru: "Инженер (Engineer)" },
        { minXp: 1000, icon: "👑", color: "#ec4899", uz: "Guru / Master", en: "Master", ru: "Мастер (Master)" }
    ];

    const lang = (typeof currentLang !== "undefined") ? currentLang : "uz";

    const ranks = baseRanks.map(r => {
        let titleName = r.uz;
        if (lang === "en") titleName = r.en;
        else if (lang === "ru") titleName = r.ru;

        return {
            minXp: r.minXp,
            title: `${trackPrefix} ${titleName}`,
            icon: r.icon,
            color: r.color
        };
    });

    const numXp = Number(xp) || 0;
    let currentRank = ranks[0];
    let nextRank = null;
    for (let i = 0; i < ranks.length; i++) {
        if (numXp >= ranks[i].minXp) {
            currentRank = ranks[i];
            nextRank = ranks[i + 1] || null;
        }
    }
    const currentMin = currentRank.minXp;
    const nextMin = nextRank ? nextRank.minXp : currentMin + 300;
    const progress = Math.min(100, Math.max(0, Math.round(((numXp - currentMin) / (nextMin - currentMin)) * 100)));
    return { currentRank, nextRank, progress, currentMin, nextMin };
}

function checkBadgeUnlocks() {
    if (typeof QUIZ_ARENA_DATA === "undefined" || !QUIZ_ARENA_DATA.badges) return;
    QUIZ_ARENA_DATA.badges.forEach(badge => {
        if (!USER_GAME_STATE.unlockedBadges.includes(badge.id)) {
            if (badge.check && badge.check(USER_GAME_STATE)) {
                USER_GAME_STATE.unlockedBadges.push(badge.id);
                saveGameState();
                playSound("badge");
                triggerConfetti();
                showToastNotification(`🏆 Yangi yutuq oçildi: "${badge.title}"!`, "badge");
            }
        }
    });
}

// ==================== OVOZ EFFEKTLARI (FOYDALANUVCHI TALABIGA KO'RA O'CHIRILGAN) ====================
function playSound(type) {
    // Test va mashqlar jarayonida shovqinsiz, sokin rejim (Silent Mode)
    return;
}

// ==================== ZARRALAR (CONFETTI) ANIMATSIYASI ====================
function triggerConfetti() {
    const colors = ["#2563eb", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4"];
    const container = document.createElement("div");
    container.className = "game-confetti-wrap";
    document.body.appendChild(container);

    for (let i = 0; i < 45; i++) {
        const piece = document.createElement("div");
        piece.className = "game-confetti-piece";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = (Math.random() * 0.3) + "s";
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        container.appendChild(piece);
    }
    setTimeout(() => container.remove(), 2500);
}

// ==================== TOAST XABARNOMALAR ====================
function showToastNotification(message, type = "info") {
    let container = document.getElementById("gameToastContainer");
    if (!container) {
        container = document.createElement("div");
        container.id = "gameToastContainer";
        container.className = "game-toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `game-toast-item toast-${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("toast-fadeout");
        setTimeout(() => toast.remove(), 400);
    }, 3200);
}

// =============================================================================
// 1. HAR BIR MAVZU UCHUN W3SCHOOLS MASHQLARI (SUBTOPIC EXERCISE COMPONENT)
// =============================================================================

// Javobni solishtirish yordamchi funksiyasi
function isTopicAnswerCorrect(userVal, answers) {
    if (!userVal || !answers || !answers.length) return false;
    const cleanUser = userVal.trim().toLowerCase().replace(/\s+/g, "").replace(/[“”‘’]/g, "'");

    return answers.some(ans => {
        const cleanAns = ans.trim().toLowerCase().replace(/\s+/g, "").replace(/[“”‘’]/g, "'");
        if (cleanUser === cleanAns) return true;

        // Qo'shtirnoqsiz solishtirish: 'A' vs A, "A" vs A
        const noQuotesUser = cleanUser.replace(/^['"]|['"]$/g, "");
        const noQuotesAns = cleanAns.replace(/^['"]|['"]$/g, "");
        if (noQuotesUser && noQuotesUser === noQuotesAns) return true;

        // Nuqta-vergul bilan yoki siz: break; vs break
        if (cleanUser.replace(/;$/, "") === cleanAns.replace(/;$/, "")) return true;

        return false;
    });
}

// Mavzuning barça maşqlari (massiv yoki bitta obyekt)
function getTopicExercises(subId) {
    if (typeof EXERCISES_DATA === "undefined") return [];
    const data = EXERCISES_DATA[subId];
    if (!data) return [];
    return Array.isArray(data) ? data : [data];
}

function findTopicExercise(exId) {
    return getTopicExercises(currentSubtopicId).find(e => e.id === exId) || null;
}

function renderTopicExercise() {
    const container = document.getElementById("topicExerciseSection");
    if (!container) return;

    const list = getTopicExercises(currentSubtopicId);
    const mod = PROGRAMMING_COURSE.find(m => m.id === currentModuleId);
    const isLastSub = !!(mod && mod.subtopics.length && mod.subtopics[mod.subtopics.length - 1].id === currentSubtopicId);
    const hasLevel = !!(mod && typeof QUIZ_ARENA_DATA !== "undefined" && QUIZ_ARENA_DATA.levels.some(l => l.id === mod.num));

    if (!list.length && !(isLastSub && hasLevel)) {
        container.innerHTML = "";
        container.style.display = "none";
        return;
    }

    container.style.display = "block";
    let html = list.map((ex, i) => buildTopicExerciseCard(ex, i, list.length)).join("");

    // Modul oxirida: shu modulning 10+ savollik testiga ötiş
    if (isLastSub && hasLevel) {
        const track = ["c", "cpp", "dual"].includes(currentLanguageMode) ? currentLanguageMode : "c";
        const lbl = currentLang === "en"
            ? { h: `Module ${mod.num} test`, p: "You finished this module. Check yourself with the module quiz in Quiz Arena.", b: "📝 Start the module test" }
            : (currentLang === "ru"
                ? { h: `Тест модуля ${mod.num}`, p: "Модуль пройден. Проверьте себя тестом модуля в Quiz Arena.", b: "📝 Начать тест модуля" }
                : { h: `${mod.num}-modul testi`, p: "Modul tugadi. Endi Quiz Arena'dagi modul testi bilan özingizni tekşiring.", b: "📝 Modul testini boşlaş" });
        html += `
            <div class="module-test-cta">
                <div class="module-test-text">
                    <h3>🏁 ${lbl.h}</h3>
                    <p>${lbl.p}</p>
                </div>
                <button class="btn-ex-submit module-test-btn" onclick="toggleQuizArena(true); startQuizLevel(${mod.num}, '${track}')">${lbl.b}</button>
            </div>
        `;
    }

    container.innerHTML = html;

    // Highlight.js ni faqat nohighlight bölmagan kod bloklari uçun çaqiriş
    if (window.hljs) {
        container.querySelectorAll("pre code:not(.nohighlight)").forEach(el => hljs.highlightElement(el));
    }
}

function buildTopicExerciseCard(ex, index, total) {
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;
    const isSolved = !!USER_GAME_STATE.completedExercises[ex.id];
    const counter = total > 1 ? `${index + 1}/${total} · ` : "";

    let contentHtml = "";

    // 1. KODDA BÖŞ JOYNI TÖLDIRIŞ (FILL IN THE BLANK)
    if (ex.type === "fill_blank") {
        const parts = ex.codeSnippet.split("___");
        const preVal = isSolved && ex.answers ? ex.answers[0] : "";

        // Kod qismlarini xavfsiz sintaksis bilan bo'yash (Highlight.js inputni o'chirib yubormasligi uchun)
        let codeBefore = escapeHtml(parts[0] || "");
        let codeAfter = escapeHtml(parts[1] || "");
        if (window.hljs) {
            try {
                codeBefore = hljs.highlight(parts[0] || "", { language: "cpp" }).value;
                codeAfter = hljs.highlight(parts[1] || "", { language: "cpp" }).value;
            } catch (e) {
                // fallback to escapeHtml
            }
        }

        contentHtml = `
            <div class="exercise-code-box">
                <div class="exercise-code-header">
                    <span class="ex-code-lang">C / C++ Kod maydoni</span>
                    <span class="ex-type-pill">⌨️ ${currentLang === 'en' ? "Fill in the blank" : (currentLang === 'ru' ? "Заполните пропуск" : "Böş joyni töldiring")}</span>
                </div>
                <div class="exercise-code-editor">
                    <pre class="hljs"><code class="nohighlight hljs-fill-code">${codeBefore}<input type="text" id="exInput_${ex.id}" class="ex-fill-input ${isSolved ? 'is-correct' : ''}" value="${escapeHtml(preVal)}" placeholder="${escapeHtml(t.fillPlaceholder || '?')}" autocomplete="off" spellcheck="false" onkeydown="if(event.key==='Enter') checkTopicExercise('${ex.id}')">${codeAfter}</code></pre>
                </div>
            </div>
            <div class="exercise-actions-row">
                <button class="btn-ex-submit" id="btnSubmit_${ex.id}" onclick="checkTopicExercise('${ex.id}')">
                    ${t.checkAnswerBtn}
                </button>
                <button class="btn-ex-secondary" onclick="toggleExerciseHint('${ex.id}')">
                    ${t.hintBtn}
                </button>
                <button class="btn-ex-secondary" onclick="revealExerciseAnswer('${ex.id}')">
                    ${t.showAnswerBtn}
                </button>
                <button class="btn-ex-secondary" onclick="resetTopicExercise('${ex.id}')" title="${currentLang === 'en' ? 'Retry exercise' : (currentLang === 'ru' ? 'Попробовать снова' : 'Maşqni qaytadan yeçiş')}">
                    ${t.retryBtn || (currentLang === 'en' ? "🔄 Retry" : (currentLang === 'ru' ? "🔄 Повторить" : "🔄 Qayta uriniş"))}
                </button>
            </div>
        `;
    } 
    // 2. KOD NATIJASINI TOPISH YOKI 4 VARIANTLI TEST (PREDICT OUTPUT / MULTIPLE CHOICE)
    else {
        const currentSel = selectedTopicOptions[ex.id];
        const optionsHtml = (ex.options || []).map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            let cls = "";
            if (isSolved && idx === ex.correctIndex) {
                cls = "correct-option";
            } else if (currentSel === idx) {
                cls = "selected-option";
            }
            return `
                <button class="ex-option-card ${cls}" id="opt_${ex.id}_${idx}" onclick="selectTopicExerciseOption('${ex.id}', ${idx}, this)" ondblclick="checkTopicExercise('${ex.id}')">
                    <span class="opt-letter">${letter}</span>
                    <span class="opt-text">${escapeHtml(opt)}</span>
                </button>
            `;
        }).join("");

        contentHtml = `
            ${ex.codeSnippet ? `
                <div class="exercise-code-box">
                    <div class="exercise-code-header">
                        <span class="ex-code-lang">Kod tahlili</span>
                        <span class="ex-type-pill">${ex.type === 'predict_output' ? (currentLang === 'en' ? "🖥️ Predict the output" : (currentLang === 'ru' ? "🖥️ Найдите вывод кода" : "🖥️ Kod natijasini toping")) : (currentLang === 'en' ? "❓ Choose the correct answer" : (currentLang === 'ru' ? "❓ Выберите правильный ответ" : "❓ Töğri javobni tanlang"))}</span>
                    </div>
                    <div class="exercise-code-editor">
                        <pre><code class="language-cpp">${escapeHtml(ex.codeSnippet)}</code></pre>
                    </div>
                </div>
            ` : ''}
            <div class="exercise-options-grid" id="optionsGrid_${ex.id}">
                ${optionsHtml}
            </div>
            <div class="exercise-actions-row">
                <button class="btn-ex-submit" id="btnSubmit_${ex.id}" onclick="checkTopicExercise('${ex.id}')">
                    ${t.checkAnswerBtn}
                </button>
                <button class="btn-ex-secondary" onclick="toggleExerciseHint('${ex.id}')">
                    ${t.hintBtn}
                </button>
                <button class="btn-ex-secondary" onclick="revealExerciseAnswer('${ex.id}')">
                    ${t.showAnswerBtn}
                </button>
                <button class="btn-ex-secondary" onclick="resetTopicExercise('${ex.id}')" title="${currentLang === 'en' ? 'Retry exercise' : (currentLang === 'ru' ? 'Попробовать снова' : 'Maşqni qaytadan yeçiş')}">
                    ${t.retryBtn || (currentLang === 'en' ? "🔄 Retry" : (currentLang === 'ru' ? "🔄 Повторить" : "🔄 Qayta uriniş"))}
                </button>
            </div>
        `;
    }

    return `
        <div class="w3-exercise-card ${isSolved ? 'solved-card' : ''}" id="card_${ex.id}">
            <div class="exercise-card-topbar">
                <div class="ex-header-title-wrap">
                    <span class="ex-header-icon">🎯</span>
                    <div>
                        <h3 class="exercise-card-title">${t.exerciseHeaderTitle}</h3>
                        <p class="exercise-card-sub">${t.exerciseSubtitle}</p>
                    </div>
                </div>
                <div class="ex-header-badge-group">
                    <span class="ex-xp-badge">+${ex.xp || 15} XP</span>
                    ${isSolved ? `<span class="ex-solved-badge">${t.alreadySolvedLabel}</span>` : ''}
                </div>
            </div>

            <div class="exercise-prompt">
                <h4 class="exercise-sub-title">${counter}${formatExplanation(ex.title || "")}</h4>
                <p class="exercise-question-text">${formatExplanation(ex.question || "")}</p>
            </div>

            ${contentHtml}

            <!-- Maslahat qutisi (Hint) -->
            <div class="ex-hint-drawer" id="hintDrawer_${ex.id}" style="display:none;">
                <span class="hint-icon">💡</span>
                <span class="hint-text">${formatExplanation(ex.hint || "Uşbu mavzu nazariyasi va misollariga diqqat qiling.")}</span>
            </div>

            <!-- Natija va xatolik xabarnomasi -->
            <div class="exercise-feedback-box" id="feedback_${ex.id}" style="${isSolved ? 'display:block;' : 'display:none;'}">
                ${isSolved ? `
                    <div class="feedback-inner success-feedback animate-fade-in">
                        <span class="fb-icon">✓</span>
                        <div class="fb-body">
                            <strong>${currentLang === 'en' ? "Awesome! Exercise completed correctly!" : (currentLang === 'ru' ? "Отлично! Упражнение выполнено верно!" : "Ajoyib! Maşq töğri bajarilgan!")}</strong>
                            <p>${formatExplanation(ex.explanation || "")}</p>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

// Mashq tekshirish: Fill-in yoki Multiple Choice
function checkTopicExercise(exId) {
    const ex = findTopicExercise(exId);
    if (!ex) return;

    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;
    const feedback = document.getElementById(`feedback_${exId}`);
    if (!feedback) return;

    // 1. Böş joyni töldiriş (Fill-blank)
    if (ex.type === "fill_blank") {
        const input = document.getElementById(`exInput_${exId}`);
        if (!input) return;

        const userVal = input.value.trim();
        if (!userVal) {
            input.focus();
            input.classList.add("shake-input");
            setTimeout(() => input.classList.remove("shake-input"), 500);

            feedback.style.display = "block";
            feedback.innerHTML = `
                <div class="feedback-inner wrong-feedback animate-fade-in">
                    <span class="fb-icon">⚠️</span>
                    <div class="fb-body">
                        <strong>${t.fillBlankPrompt || (currentLang === 'en' ? "Please type your answer in the blank!" : (currentLang === 'ru' ? "Пожалуйста, введите ответ в поле!" : "Iltimos, böş joyga javobni yozing!"))}</strong>
                    </div>
                </div>
            `;
            return;
        }

        const isMatch = isTopicAnswerCorrect(userVal, ex.answers);
        if (isMatch) {
            handleExerciseSuccess(ex, feedback, input);
        } else {
            handleExerciseWrong(ex, feedback, input);
        }
    } 
    // 2. Variant tanlash (Multiple choice / Predict output)
    else {
        const selectedIdx = selectedTopicOptions[exId];
        const grid = document.getElementById(`optionsGrid_${exId}`);

        if (selectedIdx === undefined || selectedIdx === null) {
            if (grid) {
                grid.classList.add("shake-input");
                setTimeout(() => grid.classList.remove("shake-input"), 500);
            }
            feedback.style.display = "block";
            feedback.innerHTML = `
                <div class="feedback-inner wrong-feedback animate-fade-in">
                    <span class="fb-icon">⚠️</span>
                    <div class="fb-body">
                        <strong>${t.selectOptionPrompt || "Iltimos, variantlardan birini tanlang!"}</strong>
                    </div>
                </div>
            `;
            return;
        }

        const isCorrect = (selectedIdx === ex.correctIndex);
        const selBtn = document.getElementById(`opt_${exId}_${selectedIdx}`);

        const allBtns = document.querySelectorAll(`[id^="opt_${exId}_"]`);
        allBtns.forEach(b => b.classList.remove("wrong-option", "correct-option"));

        if (isCorrect) {
            if (selBtn) selBtn.classList.add("correct-option");
            handleExerciseSuccess(ex, feedback, null);
        } else {
            if (selBtn) selBtn.classList.add("wrong-option");
            handleExerciseWrong(ex, feedback, null);
        }
    }
}

// 2-Mashq: Variant tanlanganda
function selectTopicExerciseOption(exId, selectedIdx, btn) {
    const ex = findTopicExercise(exId);
    if (!ex) return;

    selectedTopicOptions[exId] = selectedIdx;

    const allBtns = document.querySelectorAll(`[id^="opt_${exId}_"]`);
    allBtns.forEach(b => b.classList.remove("selected-option", "wrong-option", "correct-option"));

    if (btn) {
        btn.classList.add("selected-option");
    }

    const feedback = document.getElementById(`feedback_${exId}`);
    if (feedback && feedback.querySelector(".wrong-feedback")) {
        feedback.style.display = "none";
    }
}

// Mashqni qaytadan boshlash (Reset)
function resetTopicExercise(exId) {
    const ex = findTopicExercise(exId);
    if (!ex) return;

    delete selectedTopicOptions[exId];

    if (ex.type === "fill_blank") {
        const input = document.getElementById(`exInput_${exId}`);
        if (input) {
            input.value = "";
            input.classList.remove("is-correct", "is-wrong", "is-revealed", "shake-input");
            input.focus();
        }
    } else {
        const allBtns = document.querySelectorAll(`[id^="opt_${exId}_"]`);
        allBtns.forEach(b => b.classList.remove("selected-option", "wrong-option", "correct-option"));
    }

    const card = document.getElementById(`card_${exId}`);
    if (card) card.classList.remove("solved-card");

    const feedback = document.getElementById(`feedback_${exId}`);
    if (feedback) {
        feedback.style.display = "none";
        feedback.innerHTML = "";
    }

    const hint = document.getElementById(`hintDrawer_${exId}`);
    if (hint) hint.style.display = "none";
}

function handleExerciseSuccess(ex, feedbackEl, inputEl) {
    playSound("correct");
    triggerConfetti();

    if (inputEl) {
        inputEl.classList.remove("is-wrong");
        inputEl.classList.add("is-correct");
    }

    const wasAlreadySolved = !!USER_GAME_STATE.completedExercises[ex.id];
    USER_GAME_STATE.streak++;
    if (USER_GAME_STATE.streak > USER_GAME_STATE.maxStreak) {
        USER_GAME_STATE.maxStreak = USER_GAME_STATE.streak;
    }
    USER_GAME_STATE.correctCount++;

    if (!wasAlreadySolved) {
        USER_GAME_STATE.completedExercises[ex.id] = true;
        addXP(ex.xp || 15, currentLang === 'en' ? "Exercise completed correctly!" : (currentLang === 'ru' ? "Упражнение выполнено верно!" : "Maşq töğri bajarildi!"));
    } else {
        saveGameState();
    }

    feedbackEl.style.display = "block";
    feedbackEl.innerHTML = `
        <div class="feedback-inner success-feedback animate-fade-in">
            <span class="fb-icon">✓</span>
            <div class="fb-body">
                <strong>${currentLang === 'en' ? `Correct! +${ex.xp || 15} XP added!` : (currentLang === 'ru' ? `Правильно! +${ex.xp || 15} XP начислено!` : `Töğri! ${!wasAlreadySolved ? `+${ex.xp || 15} XP qöşildi!` : 'Qayta töğri yeçildi!'}`)}</strong>
                <span class="fb-streak-chip">🔥 Streak: ${USER_GAME_STATE.streak}</span>
                <p class="fb-explanation">${formatExplanation(ex.explanation || "")}</p>
            </div>
        </div>
    `;

    const card = document.getElementById(`card_${ex.id}`);
    if (card) card.classList.add("solved-card");
}

function handleExerciseWrong(ex, feedbackEl, inputEl) {
    playSound("wrong");
    USER_GAME_STATE.streak = 0;
    saveGameState();

    if (inputEl) {
        inputEl.classList.add("is-wrong", "shake-input");
        setTimeout(() => inputEl.classList.remove("shake-input"), 500);
        inputEl.focus();
    }

    feedbackEl.style.display = "block";
    feedbackEl.innerHTML = `
        <div class="feedback-inner wrong-feedback animate-fade-in">
            <span class="fb-icon">✕</span>
            <div class="fb-body">
                <strong>${currentLang === 'en' ? "Incorrect answer." : (currentLang === 'ru' ? "Неверный ответ." : "Notöğri javob.")}</strong>
                <p>${currentLang === 'en' ? "Check your code again or use the <strong>💡 Hint</strong> button below!" : (currentLang === 'ru' ? "Проверьте код еще раз или воспользуйтесь кнопкой <strong>💡 Подсказка</strong> ниже!" : "Kodni yana bir bor tekşirib köring yoki quyidagi <strong>💡 Maslahat</strong> tugmasidan foydalaning!")}</p>
            </div>
        </div>
    `;
}

function toggleExerciseHint(exId) {
    const hint = document.getElementById(`hintDrawer_${exId}`);
    if (!hint) return;
    if (hint.style.display === "none" || !hint.style.display) {
        hint.style.display = "flex";
        hint.classList.add("animate-slide-down");
    } else {
        hint.style.display = "none";
    }
}

function revealExerciseAnswer(exId) {
    const ex = findTopicExercise(exId);
    if (!ex) return;

    if (ex.type === "fill_blank") {
        const input = document.getElementById(`exInput_${exId}`);
        if (input && ex.answers) {
            input.value = ex.answers[0];
            input.classList.remove("is-wrong");
            input.classList.add("is-revealed");
        }
    } else if (ex.options && ex.correctIndex !== undefined) {
        selectedTopicOptions[exId] = ex.correctIndex;
        const allBtns = document.querySelectorAll(`[id^="opt_${exId}_"]`);
        allBtns.forEach(b => b.classList.remove("wrong-option", "selected-option"));
        const correctBtn = document.getElementById(`opt_${exId}_${ex.correctIndex}`);
        if (correctBtn) {
            correctBtn.classList.add("correct-option");
        }
    }

    const feedback = document.getElementById(`feedback_${exId}`);
    if (feedback) {
        feedback.style.display = "block";
        feedback.innerHTML = `
            <div class="feedback-inner revealed-feedback animate-fade-in">
                <span class="fb-icon">👁️</span>
                <div class="fb-body">
                    <strong>${currentLang === 'en' ? "Correct answer revealed:" : (currentLang === 'ru' ? "Показан правильный ответ:" : "Töğri javob körsatildi:")}</strong> <code>${escapeHtml(ex.type === 'fill_blank' ? ex.answers.join(currentLang === 'en' ? " or " : (currentLang === 'ru' ? " или " : " yoki ")) : String(ex.options[ex.correctIndex]))}</code>
                    <p>${formatExplanation(ex.explanation || "")}</p>
                </div>
            </div>
        `;
    }
}

// =============================================================================
// 2. TÖLIQ QUIZ ARENA ÖYIN PANELI (ARENA DASHBOARD & GAME ENGINE)
// =============================================================================

function toggleQuizArena(forceState) {
    const arenaView = document.getElementById("quizArenaView");
    const mainContent = document.getElementById("mainContent");
    const leftSidebar = document.getElementById("leftSidebar");
    const btn = document.getElementById("quizArenaToggleBtn");
    const langSelector = document.querySelector(".lang-view-selector");
    const arenaCallout = document.getElementById("arenaCalloutHint");
    const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (!arenaView || !mainContent) return;

    const isOpening = (forceState !== undefined) ? forceState : (arenaView.style.display === "none" || !arenaView.style.display);
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;

    if (isOpening) {
        document.body.classList.add("in-quiz-arena");
        arenaView.style.display = "block";
        mainContent.style.display = "none";
        if (leftSidebar) {
            leftSidebar.classList.remove("drawer-focus-mode", "open");
            leftSidebar.classList.add("sidebar-hidden-arena");
        }
        if (backdrop) backdrop.classList.remove("active");
        if (sidebarToggleBtn) sidebarToggleBtn.classList.remove("active");

        // O'yinga kirganda yuqoridagi tugma "Nazariyaga qaytish" bo'lib tursin:
        if (btn) {
            btn.classList.add("return-mode");
            btn.innerHTML = `
                <span class="arena-icon">📖</span>
                <span class="arena-label">${(t.backToCourseLabel || 'Darslarga qaytiş').replace(/^📖\s*/, '')}</span>
            `;
            btn.setAttribute("title", t.backToCourseLabel || "Nazariyaga qaytiş");
        }

        if (langSelector) langSelector.style.display = "none";
        if (arenaCallout) arenaCallout.style.display = "none";
        renderQuizArenaDashboard();
        window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
        document.body.classList.remove("in-quiz-arena");
        arenaView.style.display = "none";
        mainContent.style.display = "block";
        if (leftSidebar) {
            leftSidebar.classList.remove("sidebar-hidden-arena", "drawer-focus-mode", "open");
            if (window.innerWidth > 850) {
                leftSidebar.classList.remove("collapsed");
                sidebarCollapsedDesktop = false;
            } else {
                leftSidebar.classList.add("collapsed");
            }
        }
        if (backdrop) backdrop.classList.remove("active");
        if (sidebarToggleBtn) {
            if (window.innerWidth > 850) {
                sidebarToggleBtn.classList.add("active");
            } else {
                sidebarToggleBtn.classList.remove("active");
            }
        }

        // Nazariyaga qaytganda tugma qayta "Quiz Arena" ga aylanadi:
        if (btn) {
            btn.classList.remove("return-mode");
            const xpVal = USER_GAME_STATE.xp || 0;
            btn.innerHTML = `
                <span class="arena-icon">🎮</span>
                <span class="arena-label" id="headerArenaLabel">${t.quizArenaLabel || 'Quiz Arena'}</span>
                <span class="header-xp-chip">⭐ <span id="headerXpDisplay">${xpVal}</span> XP</span>
            `;
            btn.setAttribute("title", `C & C++ ${t.quizArenaLabel || 'Quiz Arena'}`);
        }

        if (langSelector) langSelector.style.display = "flex";
        if (arenaCallout) arenaCallout.style.display = "inline-flex";
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function setArenaTrack(trackId) {
    if (["c", "cpp", "dual"].includes(trackId)) {
        currentArenaTrack = trackId;
        renderQuizArenaDashboard();
    }
}

function renderQuizArenaDashboard() {
    const container = document.getElementById("quizArenaView");
    if (!container) return;

    if (typeof QUIZ_ARENA_DATA === "undefined") {
        container.innerHTML = `<div class="arena-empty-state"><p>Quiz ma'lumotlari yuklanmoqda...</p></div>`;
        return;
    }

    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;
    const activeTrack = currentArenaTrack || "c";
    if (!USER_GAME_STATE.trackXp || typeof USER_GAME_STATE.trackXp !== "object") {
        USER_GAME_STATE.trackXp = { c: USER_GAME_STATE.xp || 0, cpp: 0, dual: 0 };
    }
    const trackXp = (typeof USER_GAME_STATE.trackXp[activeTrack] === "number")
        ? USER_GAME_STATE.trackXp[activeTrack]
        : (USER_GAME_STATE.xp || 0);
    const rankInfo = getUserRank(trackXp, activeTrack);
    const badgesCount = (USER_GAME_STATE.unlockedBadges || []).length;
    const totalBadges = (QUIZ_ARENA_DATA.badges || []).length;
    const completedLevelsCount = (QUIZ_ARENA_DATA.levels || []).filter(lvl => {
        const trackKey = `${lvl.id}_${activeTrack}`;
        return !!((USER_GAME_STATE.trackScores && USER_GAME_STATE.trackScores[trackKey]) || (activeTrack === 'c' && USER_GAME_STATE.levelScores && USER_GAME_STATE.levelScores[lvl.id]));
    }).length;

    // 16 ta modul darajalari kartalari (15 ta modul + 16-bosqich Yakuniy Imtihon)
    const levelsHtml = (QUIZ_ARENA_DATA.levels || []).map(lvl => {
        // Barcha mavzular ochiq - birini tugatmasdan boshqasini erkin ishlash imkoniyati
        const isUnlocked = true;
        const trackKey = `${lvl.id}_${currentArenaTrack}`;
        const scoreData = (USER_GAME_STATE.trackScores && USER_GAME_STATE.trackScores[trackKey]) || USER_GAME_STATE.levelScores[lvl.id];
        const isCompleted = !!scoreData;
        const stars = isCompleted ? (scoreData.stars || 3) : 0;
        const starsDisplay = isCompleted ? "⭐".repeat(stars) : "☆☆☆";

        const trackBadgeText = currentArenaTrack === 'c' ? 'C tili' : (currentArenaTrack === 'cpp' ? 'C++' : 'C & C++');
        const trackClass = `level-track-${currentArenaTrack}`;
        const isFinal = lvl.isFinalExam || lvl.id === FINAL_EXAM_ID;

        const levelTitleText = isFinal 
            ? `${t.finalBadgeText} (4..${LAST_MODULE_LEVEL})` 
            : lvl.title;
        const levelDescText = isFinal 
            ? t.finalExamCardDesc 
            : lvl.desc;
        const qCount = (lvl.questions && lvl.questions[currentArenaTrack]) 
            ? lvl.questions[currentArenaTrack].length 
            : (isFinal ? 50 : 20);
        const levelCounterText = isFinal 
            ? `${lvl.icon || '🏆'} ${qCount} ta final savol (4..${LAST_MODULE_LEVEL})` 
            : `🎯 ${qCount} ta test savoli`;
        const playBtnText = isCompleted 
            ? t.btnRetakeQuiz 
            : (isFinal ? t.btnStartFinal : t.btnStartQuiz);

        return `
            <div class="arena-level-card ${isFinal ? 'level-final-exam' : ''} level-unlocked ${isCompleted ? 'level-done' : ''}">
                <div class="level-card-header">
                    <span class="level-number-badge ${isFinal ? 'badge-final' : ''}">${isFinal ? t.finalBadgeText : `${t.levelPrefix} ${lvl.id}`}</span>
                    <span class="level-track-tag ${trackClass}">${trackBadgeText}</span>
                    <span class="level-stars">${starsDisplay}</span>
                </div>
                <div class="level-icon-wrap">${lvl.icon}</div>
                <h4 class="level-title">${levelTitleText}</h4>
                <p class="level-desc">${levelDescText}</p>
                <div class="level-q-counter">
                    <span>${levelCounterText}</span>
                </div>
                
                <div class="level-card-footer">
                    <button class="btn-play-level ${isFinal ? 'btn-play-final' : ''}" onclick="startQuizLevel(${lvl.id})">
                        ${playBtnText}
                    </button>
                </div>
            </div>
        `;
    }).join("");

    container.innerHTML = `
        <div class="quiz-arena-wrapper">
            <!-- YUQORI GAMER PROFILI VA STATISTIKA PANELI -->
            <div class="arena-hero-banner">
                <div class="arena-hero-topline">
                    <div class="arena-player-profile">
                        <div class="player-rank-avatar" style="border-color:${rankInfo.currentRank.color};">
                            <span class="rank-avatar-icon">${rankInfo.currentRank.icon}</span>
                        </div>
                        <div class="player-rank-info">
                            <div class="player-name-row">
                                <h2 class="player-rank-title">C &amp; C++ Quiz Arena</h2>
                                <span class="player-rank-badge" style="background:${rankInfo.currentRank.color}22; color:${rankInfo.currentRank.color}; border:1px solid ${rankInfo.currentRank.color}44;">${rankInfo.currentRank.title}</span>
                            </div>
                            <div class="player-xp-progress-wrap">
                                <div class="player-xp-progress-bar">
                                    <div class="player-xp-progress-fill" style="width:${rankInfo.progress}%; background:${rankInfo.currentRank.color};"></div>
                                </div>
                                <div class="player-xp-labels">
                                    <span>${trackXp} XP</span>
                                    <span>${t.arenaNextRank} ${rankInfo.nextRank ? rankInfo.nextRank.title : t.arenaMaxRank} (${rankInfo.nextMin} XP)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="arena-top-actions">
                        <button class="btn-arena-action btn-return-lessons" onclick="toggleQuizArena(false)">
                            ${t.backToCourseLabel}
                        </button>
                    </div>
                </div>

                <!-- STATISTIKA CHIPLARI -->
                <div class="arena-stats-strip">
                    <div class="stat-pill">
                        <span class="stat-pill-icon">🔥</span>
                        <div class="stat-pill-val">${USER_GAME_STATE.streak}</div>
                        <div class="stat-pill-lbl">${t.arenaStreak}</div>
                    </div>
                    <div class="stat-pill">
                        <span class="stat-pill-icon">🎯</span>
                        <div class="stat-pill-val">${USER_GAME_STATE.correctCount}</div>
                        <div class="stat-pill-lbl">${t.arenaCorrect}</div>
                    </div>
                    <div class="stat-pill">
                        <span class="stat-pill-icon">🏆</span>
                        <div class="stat-pill-val">${badgesCount}/${totalBadges}</div>
                        <div class="stat-pill-lbl">${t.arenaBadges}</div>
                    </div>
                    <div class="stat-pill">
                        <span class="stat-pill-icon">🗺️</span>
                        <div class="stat-pill-val">${completedLevelsCount}/${(QUIZ_ARENA_DATA.levels || []).length}</div>
                        <div class="stat-pill-lbl">${t.arenaCompletedLevels}</div>
                    </div>
                </div>

                <!-- TEZKOR REJIMLAR VA YAKUNIY IMTIHON TUGMALARI -->
                <div class="arena-modes-bar">
                    <button class="btn-mode-final-top" onclick="startQuizLevel(${FINAL_EXAM_ID})">
                        ${t.arenaFinalExamBtn}
                    </button>
                    <button class="btn-mode-quick" onclick="startSurvivalMode()">
                        ${t.arenaQuickBtn}
                    </button>
                    <button class="btn-mode-badges" onclick="openBadgesModal()">
                        ${t.arenaBadgesBtn} (${badgesCount}/${totalBadges})
                    </button>
                </div>
            </div>

            <!-- 3 TA YO'NALISH TUGMALARI (C, C++, DUAL) -->
            <div class="arena-track-section">
                <div class="arena-track-header">
                    <div class="track-header-left">
                        <span class="arena-section-icon">🎯</span>
                        <div>
                            <h3 class="arena-section-title">${t.arenaTrackTitle}</h3>
                            <p class="arena-section-desc">${t.arenaTrackDesc}</p>
                        </div>
                    </div>
                </div>

                <div class="arena-track-tabs">
                    <button class="arena-track-tab-btn ${currentArenaTrack === 'c' ? 'active-track-c' : ''}" onclick="setArenaTrack('c')">
                        <div class="track-btn-top">
                            <span class="track-pill-badge pill-c">C tili (C99)</span>
                            <span class="track-count-badge">${t.trackPillQuestions}</span>
                        </div>
                        <div class="track-btn-title">${t.trackC_title}</div>
                        <div class="track-btn-desc">${t.trackC_desc}</div>
                    </button>

                    <button class="arena-track-tab-btn ${currentArenaTrack === 'cpp' ? 'active-track-cpp' : ''}" onclick="setArenaTrack('cpp')">
                        <div class="track-btn-top">
                            <span class="track-pill-badge pill-cpp">C++ (C++20)</span>
                            <span class="track-count-badge">${t.trackPillQuestions}</span>
                        </div>
                        <div class="track-btn-title">${t.trackCpp_title}</div>
                        <div class="track-btn-desc">${t.trackCpp_desc}</div>
                    </button>

                    <button class="arena-track-tab-btn ${currentArenaTrack === 'dual' ? 'active-track-dual' : ''}" onclick="setArenaTrack('dual')">
                        <div class="track-btn-top">
                            <span class="track-pill-badge pill-dual">C & C++</span>
                            <span class="track-count-badge">${t.trackPillQuestions}</span>
                        </div>
                        <div class="track-btn-title">${t.trackDual_title}</div>
                        <div class="track-btn-desc">${t.trackDual_desc}</div>
                    </button>
                </div>
            </div>

            <!-- MODULLAR VA YAKUNIY IMTIHON XARITASI -->
            <div class="arena-section-header">
                <div class="arena-section-title-wrap">
                    <span class="arena-section-icon">🗺️</span>
                    <div>
                        <h3 class="arena-section-title">${t.arenaMapTitle}</h3>
                        <p class="arena-section-desc">${t.arenaMapDesc}</p>
                    </div>
                </div>
            </div>

            <div class="arena-levels-grid">
                ${levelsHtml}
            </div>
        </div>
    `;
}

// ==================== YAKUNIY IMTIHON: 4-DAN 15-GACHA BARCHA MAVZULAR VA 16-BOSQICH SAVOLLARINI YIG'ISH VA SHUFFLE QILISH (50 TA SAVOL) ====================
function getFinalExamQuestions(track) {
    if (typeof QUIZ_ARENA_DATA === "undefined" || !QUIZ_ARENA_DATA.levels) return [];

    const activeTrack = track || currentArenaTrack || "c";
    let pool = [];

    // 4-bosqichdan 15-bosqichgacha bo'lgan barcha mavzular savollarini yig'ish
    for (let id = 4; id <= LAST_MODULE_LEVEL; id++) {
        const lvl = QUIZ_ARENA_DATA.levels.find(l => l.id === id);
        if (lvl && lvl.questions) {
            let qs = [];
            if (Array.isArray(lvl.questions)) {
                qs = lvl.questions;
            } else if (Array.isArray(lvl.questions[activeTrack])) {
                qs = lvl.questions[activeTrack];
            } else {
                qs = lvl.questions.c || [];
            }
            qs.forEach((q, qIndex) => {
                pool.push(Object.assign({}, q, { fromLevel: id, originalIndex: qIndex }));
            });
        }
    }

    // 16-bosqichdagi 50 ta maxsus yakuniy imtihon savollari ham qo'shiladi
    const lvl16 = QUIZ_ARENA_DATA.levels.find(l => l.id === FINAL_EXAM_ID);
    if (lvl16 && lvl16.questions && Array.isArray(lvl16.questions[activeTrack])) {
        lvl16.questions[activeTrack].forEach(q => pool.push(Object.assign({}, q, { fromLevel: FINAL_EXAM_ID })));
    }

    // Fisher-Yates shuffle bo'yicha to'liq aralashtirish
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    // 4 dan 15 gacha barcha 12 ta moduldan kamida 2 tadan savol kafolatlangan holda tanlanadi (24 ta)
    const selected = [];
    const usedIndices = new Set();

    for (let id = 4; id <= LAST_MODULE_LEVEL; id++) {
        let countFromMod = 0;
        for (let i = 0; i < pool.length && countFromMod < 2; i++) {
            if (!usedIndices.has(i) && pool[i].fromLevel === id) {
                selected.push(pool[i]);
                usedIndices.add(i);
                countFromMod++;
            }
        }
    }

    // Jami 50 ta savolga yetguncha qolgan ombordan (shu jumladan 16-modul savollaridan) to'ldiriladi
    for (let i = 0; i < pool.length && selected.length < 50; i++) {
        if (!usedIndices.has(i)) {
            selected.push(pool[i]);
            usedIndices.add(i);
        }
    }

    // Tanlangan 50 ta savolni yana bir bor to'liq tasodifiy tartibda aralashtiramiz (shuffle)
    for (let i = selected.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [selected[i], selected[j]] = [selected[j], selected[i]];
    }

    return selected;
}

// =============================================================================
// 3. ÖYIN JARAYONI (QUIZ GAMEPLAY: LEVEL & SURVIVAL RUN)
// =============================================================================

// Javob variantlari tartibini har safar aralaştiriş (töğri javob doim bir joyda turmasin)
function shuffleQuestionOptions(list) {
    return list.map(q => {
        if (!q.options || q.type === "fill_blank") return q;
        if (q.options.some(o => /yuqoridagi|barçasi|barchasi/i.test(o))) return q;
        const order = q.options.map((_, i) => i);
        for (let i = order.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [order[i], order[j]] = [order[j], order[i]];
        }
        return Object.assign({}, q, {
            options: order.map(i => q.options[i]),
            answer: order.indexOf(q.answer)
        });
    });
}

function startQuizLevel(levelId, track) {
    if (track) currentArenaTrack = track;
    if (typeof QUIZ_ARENA_DATA === "undefined") return;
    const lvl = QUIZ_ARENA_DATA.levels.find(l => l.id === levelId);
    if (!lvl) return;

    const isFinal = (levelId === FINAL_EXAM_ID || !!lvl.isFinalExam);
    let qList = [];

    if (isFinal) {
        // 4-bosqichdan 15-bosqichgacha bo'lgan barcha mavzular savollarini yig'ib, aralashtirib taqdim etamiz
        qList = getFinalExamQuestions(currentArenaTrack);
    } else if (lvl.questions && typeof lvl.questions === "object") {
        if (Array.isArray(lvl.questions)) {
            qList = lvl.questions;
        } else if (Array.isArray(lvl.questions[currentArenaTrack])) {
            qList = lvl.questions[currentArenaTrack];
        } else {
            qList = lvl.questions.c || lvl.questions.cpp || lvl.questions.dual || [];
        }
    }

    currentArenaGame = {
        active: true,
        mode: "campaign",
        track: currentArenaTrack,
        levelId: levelId,
        isFinalExam: isFinal,
        currentQuestionIndex: 0,
        questions: shuffleQuestionOptions(qList),
        lives: isFinal ? 15 : 3, // Yakuniy imtihonda 50 ta savol uchun 15 ta jon beriladi
        score: 0,
        correctInRun: 0,
        survivalTimer: null,
        timeLeft: 20
    };

    renderActiveQuizQuestion();
}

function startSurvivalMode(track) {
    if (track) currentArenaTrack = track;
    if (typeof QUIZ_ARENA_DATA === "undefined") return;
    // Tanlangan yo'nalish bo'yicha barcha bosqichlardan savollarni yig'ib tasodifiy 10 ta tanlash
    let allQs = [];
    (QUIZ_ARENA_DATA.levels || []).forEach(l => {
        if (l.questions) {
            if (Array.isArray(l.questions)) {
                allQs = allQs.concat(l.questions);
            } else if (Array.isArray(l.questions[currentArenaTrack])) {
                allQs = allQs.concat(l.questions[currentArenaTrack]);
            } else {
                allQs = allQs.concat(l.questions.c || []);
            }
        }
    });

    // Shuffle
    allQs.sort(() => Math.random() - 0.5);
    const chosen = allQs.slice(0, 10);

    currentArenaGame = {
        active: true,
        mode: "survival",
        track: currentArenaTrack,
        levelId: 0,
        currentQuestionIndex: 0,
        questions: shuffleQuestionOptions(chosen),
        lives: 3,
        score: 0,
        correctInRun: 0,
        survivalTimer: null,
        timeLeft: 20
    };

    renderActiveQuizQuestion();
}

function renderActiveQuizQuestion() {
    const container = document.getElementById("quizArenaView");
    if (!container) return;

    if (currentArenaGame.survivalTimer) {
        clearInterval(currentArenaGame.survivalTimer);
        currentArenaGame.survivalTimer = null;
    }

    const qIdx = currentArenaGame.currentQuestionIndex;
    const totalQ = currentArenaGame.questions.length;

    // Agar savollar tugagan bo'lsa
    if (qIdx >= totalQ) {
        finishQuizRun(true);
        return;
    }

    const q = currentArenaGame.questions[qIdx];
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;
    const maxLives = currentArenaGame.isFinalExam ? 15 : 3;
    const livesHearts = currentArenaGame.isFinalExam
        ? `<span class="final-lives-pill" title="${t.ingameLivesTitle} ${currentArenaGame.lives}">❤️ <strong>${currentArenaGame.lives}</strong> / ${maxLives}</span>`
        : ("❤️".repeat(Math.max(0, currentArenaGame.lives)) + "🖤".repeat(Math.max(0, 3 - currentArenaGame.lives)));
    let trackLabel = currentArenaGame.track === 'c'
        ? '🟦 C tili (C99)'
        : (currentArenaGame.track === 'cpp' ? '🟨 C++ tili (C++20)' : '🟣 C & C++ Kombinatsiyasi');
    if (currentArenaGame.isFinalExam) {
        trackLabel = `${t.finalBadgeText} | ${trackLabel}`;
    }
    const trackBadgeClass = `q-track-${currentArenaGame.track || 'c'}`;

    // Survival taymerni yoqish
    if (currentArenaGame.mode === "survival") {
        currentArenaGame.timeLeft = 20;
        currentArenaGame.survivalTimer = setInterval(() => {
            currentArenaGame.timeLeft--;
            const timerEl = document.getElementById("survivalTimerNum");
            const barEl = document.getElementById("survivalTimerBar");
            if (timerEl) timerEl.textContent = `${currentArenaGame.timeLeft}s`;
            if (barEl) barEl.style.width = `${(currentArenaGame.timeLeft / 20) * 100}%`;

            if (currentArenaGame.timeLeft <= 0) {
                clearInterval(currentArenaGame.survivalTimer);
                currentArenaGame.survivalTimer = null;
                handleTimeOut();
            }
        }, 1000);
    }

    let answersUi = "";
    if (q.type === "fill_blank") {
        answersUi = `
            <div class="in-game-fill-box">
                <input type="text" id="inGameFillInput" class="in-game-input" placeholder="${t.ingameFillPlaceholder}" autocomplete="off" spellcheck="false" onkeydown="if(event.key==='Enter') submitInGameFillAnswer()">
                <button class="btn-ingame-submit" id="btnInGameSubmit" onclick="submitInGameFillAnswer()">
                    ${t.ingameSubmitBtn}
                </button>
            </div>
        `;
    } else {
        const optionsList = (q.options || []).map((opt, i) => {
            const letter = String.fromCharCode(65 + i);
            return `
                <button class="in-game-choice-btn" id="choiceBtn_${i}" onclick="selectInGameChoice(${i}, this)">
                    <span class="choice-letter">${letter}</span>
                    <span class="choice-text">${escapeHtml(opt)}</span>
                </button>
            `;
        }).join("");
        answersUi = `<div class="in-game-choices-grid">${optionsList}</div>`;
    }

    container.innerHTML = `
        <div class="in-game-stage animate-fade-in">
            <!-- ÖYIN TEPASI (LIVES, PROGRESS, TIMER) -->
            <div class="in-game-topbar">
                <button class="btn-exit-game" onclick="renderQuizArenaDashboard()">
                    ${t.ingameExit}
                </button>
                <div class="in-game-progress-indicator">
                    <div class="q-progress-info-row">
                        <span class="q-progress-text">${t.ingameQuestionLabel} ${qIdx + 1} / ${totalQ}</span>
                        <span class="q-track-badge ${trackBadgeClass}">${trackLabel}</span>
                    </div>
                    <div class="q-progress-bar">
                        <div class="q-progress-fill" style="width:${((qIdx + 1) / totalQ) * 100}%;"></div>
                    </div>
                </div>
                <div class="in-game-lives" title="${t.ingameLivesTitle} ${currentArenaGame.lives}">
                    ${livesHearts}
                </div>
            </div>

            ${currentArenaGame.mode === 'survival' ? `
                <div class="survival-timer-wrap">
                    <div class="survival-timer-bar" id="survivalTimerBar" style="width:100%;"></div>
                    <div class="survival-timer-label">${t.ingameTimerLabel} <strong id="survivalTimerNum">20s</strong></div>
                </div>
            ` : ''}

            <!-- SAVOL VA KOD KARTASI -->
            <div class="in-game-question-card">
                <div class="in-game-q-badge">
                    ${q.type === 'fill_blank' ? (currentLang === 'en' ? "⌨️ Fill in the blank" : (currentLang === 'ru' ? "⌨️ Заполните пропуск" : "⌨️ Böş joyni töldiring")) : (q.type === 'predict_output' ? (currentLang === 'en' ? "🖥️ Predict output" : (currentLang === 'ru' ? "🖥️ Найдите вывод" : "🖥️ Kod natijasini toping")) : (currentLang === 'en' ? "❓ Correct answer" : (currentLang === 'ru' ? "❓ Правильный ответ" : "❓ Töğri javob")))}
                </div>
                <h3 class="in-game-question-title">${escapeHtml(q.q)}</h3>

                ${q.code ? `
                    <div class="in-game-code-wrapper">
                        <pre><code class="language-cpp">${escapeHtml(q.code)}</code></pre>
                    </div>
                ` : ''}

                <!-- JAVOB VARIANTLARI -->
                ${answersUi}

                <!-- JAVOB IZOHI VA KEYINGISI TUGMASI -->
                <div class="in-game-feedback-area" id="inGameFeedbackArea" style="display:none;"></div>
            </div>
        </div>
    `;

    if (window.hljs) {
        container.querySelectorAll("pre code").forEach(el => hljs.highlightElement(el));
    }
}

// Choice tanlanganda
function selectInGameChoice(idx, btn) {
    const q = currentArenaGame.questions[currentArenaGame.currentQuestionIndex];
    if (!q) return;

    if (currentArenaGame.survivalTimer) {
        clearInterval(currentArenaGame.survivalTimer);
        currentArenaGame.survivalTimer = null;
    }

    const isCorrect = (idx === q.answer);
    evaluateInGameAnswer(isCorrect, q);

    const allBtns = document.querySelectorAll(".in-game-choice-btn");
    allBtns.forEach((b, i) => {
        b.disabled = true;
        if (i === q.answer) b.classList.add("is-correct-choice");
        if (i === idx && !isCorrect) b.classList.add("is-wrong-choice");
    });
}

// Fill-in the blank kiritilganda
function submitInGameFillAnswer() {
    const input = document.getElementById("inGameFillInput");
    const q = currentArenaGame.questions[currentArenaGame.currentQuestionIndex];
    if (!input || !q) return;

    if (currentArenaGame.survivalTimer) {
        clearInterval(currentArenaGame.survivalTimer);
        currentArenaGame.survivalTimer = null;
    }

    const userVal = input.value.trim().toLowerCase().replace(/\s+/g, "");
    if (!userVal) {
        input.focus();
        return;
    }

    input.disabled = true;
    const btn = document.getElementById("btnInGameSubmit");
    if (btn) btn.disabled = true;

    const isCorrect = (q.answers || []).some(ans => ans.trim().toLowerCase().replace(/\s+/g, "") === userVal);
    if (isCorrect) {
        input.classList.add("is-correct-input");
    } else {
        input.classList.add("is-wrong-input");
    }

    evaluateInGameAnswer(isCorrect, q);
}

function handleTimeOut() {
    const q = currentArenaGame.questions[currentArenaGame.currentQuestionIndex];
    if (!q) return;
    evaluateInGameAnswer(false, q, "Vaqt tugadi! ⏱️");
}

function evaluateInGameAnswer(isCorrect, q, customMsg) {
    const feedbackArea = document.getElementById("inGameFeedbackArea");
    if (!feedbackArea) return;
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;

    if (isCorrect) {
        playSound("correct");
        currentArenaGame.correctInRun++;
        currentArenaGame.score += (currentArenaGame.mode === "survival" ? 20 : 15);
        USER_GAME_STATE.streak++;
        if (USER_GAME_STATE.streak > USER_GAME_STATE.maxStreak) {
            USER_GAME_STATE.maxStreak = USER_GAME_STATE.streak;
        }
        USER_GAME_STATE.correctCount++;
        addXP(10, null);

        feedbackArea.style.display = "block";
        feedbackArea.innerHTML = `
            <div class="ingame-fb-card ingame-fb-success animate-fade-in">
                <div class="fb-heading">${t.ingameCorrectHeading}</div>
                <p class="fb-desc">${formatExplanation(q.explanation)}</p>
                <button class="btn-next-question" onclick="advanceNextQuestion()">
                    ${t.ingameNextBtn}
                </button>
            </div>
        `;
    } else {
        playSound("wrong");
        currentArenaGame.lives--;
        USER_GAME_STATE.streak = 0;
        saveGameState();

        feedbackArea.style.display = "block";
        feedbackArea.innerHTML = `
            <div class="ingame-fb-card ingame-fb-wrong animate-fade-in">
                <div class="fb-heading">✕ ${customMsg || t.ingameWrongHeading}</div>
                <p class="fb-desc"><strong>${t.ingameCorrectAnsLabel}</strong> ${q.type === 'fill_blank' ? q.answers.join(" yoki ") : escapeHtml(q.options[q.answer])}</p>
                <p class="fb-desc">${formatExplanation(q.explanation)}</p>
                ${currentArenaGame.lives <= 0 ? `
                    <button class="btn-game-over-btn" onclick="finishQuizRun(false)">
                        ${t.ingameGameOverBtn}
                    </button>
                ` : `
                    <button class="btn-next-question" onclick="advanceNextQuestion()">
                        ${t.ingameContinueBtn}
                    </button>
                `}
            </div>
        `;
    }
}

function advanceNextQuestion() {
    currentArenaGame.currentQuestionIndex++;
    renderActiveQuizQuestion();
}

function finishQuizRun(isWin) {
    if (currentArenaGame.survivalTimer) {
        clearInterval(currentArenaGame.survivalTimer);
        currentArenaGame.survivalTimer = null;
    }

    const container = document.getElementById("quizArenaView");
    if (!container) return;

    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;
    const totalQ = currentArenaGame.questions.length;
    const correct = currentArenaGame.correctInRun;
    const isLevelPassed = (correct >= Math.ceil(totalQ * 0.6)) && (currentArenaGame.lives > 0);
    const isFinal = (currentArenaGame.isFinalExam || currentArenaGame.levelId === FINAL_EXAM_ID);
    let trackLabel = currentArenaGame.track === 'c'
        ? '🟦 C tili (C99)'
        : (currentArenaGame.track === 'cpp' ? '🟨 C++ tili (C++20)' : '🟣 C & C++ Kombinatsiyasi');
    if (isFinal) {
        trackLabel = `${t.finalBadgeText} | ${trackLabel}`;
    }

    let stars = 1;
    if (correct === totalQ) stars = 3;
    else if (correct >= Math.floor(totalQ * 0.8)) stars = 3;
    else if (correct >= Math.floor(totalQ * 0.6)) stars = 2;

    if (currentArenaGame.mode === "campaign" && isLevelPassed) {
        const lvlId = currentArenaGame.levelId;
        const trackKey = `${lvlId}_${currentArenaGame.track || 'c'}`;

        USER_GAME_STATE.levelScores[lvlId] = {
            score: correct,
            total: totalQ,
            stars: stars,
            track: currentArenaGame.track,
            perfect: (correct === totalQ),
            isFinalExam: isFinal
        };

        if (!USER_GAME_STATE.trackScores) USER_GAME_STATE.trackScores = {};
        USER_GAME_STATE.trackScores[trackKey] = {
            score: correct,
            total: totalQ,
            stars: stars,
            perfect: (correct === totalQ)
        };

        if (correct === totalQ) {
            USER_GAME_STATE.hasPerfectLevel = true;
        }

        // Keyingi bosqichni ochish (16 gacha)
        const nextLvlId = lvlId >= LAST_MODULE_LEVEL ? FINAL_EXAM_ID : lvlId + 1;
        if (lvlId !== FINAL_EXAM_ID && !USER_GAME_STATE.unlockedLevels.includes(nextLvlId)) {
            USER_GAME_STATE.unlockedLevels.push(nextLvlId);
        }

        const xpAward = isFinal ? 60 : 30;
        addXP(xpAward, isFinal ? (currentLang === 'en' ? "🎓 Final Exam passed with distinction!" : (currentLang === 'ru' ? "🎓 Итоговый экзамен сдан на отлично!" : "🎓 Yakuniy Imtihon a'lo darajada topşirildi!")) : (currentLang === 'en' ? "Level completed successfully!" : (currentLang === 'ru' ? "Уровень успешно пройден!" : "Bosqiç muvaffaqiyatli yakunlandi!")));
        triggerConfetti();
        playSound("badge");
    } else if (currentArenaGame.mode === "survival" && correct >= 5) {
        addXP(correct * 5, currentLang === 'en' ? "Great score in Survival mode!" : (currentLang === 'ru' ? "Отличный результат в режиме выживания!" : "Survival öyinida ajoyib natija!"));
        triggerConfetti();
        playSound("badge");
    }

    saveGameState();
    checkBadgeUnlocks();

    const winTitle = isFinal
        ? t.summaryFinalWinTitle
        : t.summaryWinTitle;
    const winSubtitle = isFinal
        ? t.summaryFinalWinSub
        : t.summaryWinSub;

    container.innerHTML = `
        <div class="run-summary-card animate-fade-in">
            <div class="summary-icon-big">
                ${isLevelPassed ? (isFinal ? '🎓' : '🏆') : '💔'}
            </div>
            <h2 class="summary-title">
                ${isLevelPassed ? winTitle : t.summaryFailTitle}
            </h2>
            <div class="summary-stars">
                ${isLevelPassed ? "⭐".repeat(stars) : "☆☆☆"}
            </div>
            <p class="summary-subtitle">
                ${isLevelPassed ? winSubtitle : t.summaryFailSub}
            </p>

            <div class="summary-stats-box">
                <div class="sum-stat">
                    <span class="sum-lbl">${t.summaryTrackLabel}</span>
                    <span class="sum-val">${trackLabel}</span>
                </div>
                <div class="sum-stat">
                    <span class="sum-lbl">${t.summaryCorrectLabel}</span>
                    <span class="sum-val">${correct} / ${totalQ}</span>
                </div>
                <div class="sum-stat">
                    <span class="sum-lbl">${t.summaryScoreLabel}</span>
                    <span class="sum-val">+${currentArenaGame.score} ball</span>
                </div>
                <div class="sum-stat">
                    <span class="sum-lbl">${t.summaryLivesLabel}</span>
                    <span class="sum-val">${currentArenaGame.isFinalExam ? `❤️ ${currentArenaGame.lives} / 15` : "❤️".repeat(Math.max(0, currentArenaGame.lives))}</span>
                </div>
            </div>

            <div class="summary-actions-row">
                ${currentArenaGame.mode === 'campaign' && isLevelPassed && currentArenaGame.levelId !== FINAL_EXAM_ID ? `
                    <button class="btn-summary-primary" onclick="startQuizLevel(${currentArenaGame.levelId >= LAST_MODULE_LEVEL ? FINAL_EXAM_ID : currentArenaGame.levelId + 1})">
                        ${currentArenaGame.levelId >= LAST_MODULE_LEVEL ? t.summaryGoFinal : t.summaryNextLevel}
                    </button>
                ` : ''}
                <button class="btn-summary-secondary" onclick="${currentArenaGame.mode === 'campaign' ? `startQuizLevel(${currentArenaGame.levelId})` : 'startSurvivalMode()'}">
                    ${isFinal ? t.summaryRetakeExam : t.summaryReplay}
                </button>
                <button class="btn-summary-outline" onclick="renderQuizArenaDashboard()">
                    ${t.summaryBackMap}
                </button>
                <button class="btn-summary-outline" onclick="toggleQuizArena(false)">
                    ${t.backToCourseLabel}
                </button>
            </div>
        </div>
    `;
}

// =============================================================================
// 4. YUTUQLAR (BADGES & ACHIEVEMENTS) MODALI
// =============================================================================

function openBadgesModal() {
    let modal = document.getElementById("badgesModalOverlay");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "badgesModalOverlay";
        modal.className = "game-modal-overlay";
        modal.onclick = (e) => {
            if (e.target === modal) closeBadgesModal();
        };
        document.body.appendChild(modal);
    }

    if (typeof QUIZ_ARENA_DATA === "undefined" || !QUIZ_ARENA_DATA.badges) return;
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;

    const badgesListHtml = QUIZ_ARENA_DATA.badges.map(b => {
        const isUnlocked = USER_GAME_STATE.unlockedBadges.includes(b.id);
        return `
            <div class="badge-item-card ${isUnlocked ? 'badge-unlocked' : 'badge-locked'}">
                <div class="badge-card-icon">${isUnlocked ? b.icon : '🔒'}</div>
                <div class="badge-card-info">
                    <div class="badge-card-title-row">
                        <h4 class="badge-card-title">${b.title}</h4>
                        ${isUnlocked ? `<span class="badge-status-pill">${t.badgeUnlocked}</span>` : `<span class="badge-status-pill pill-locked">${t.badgeLocked}</span>`}
                    </div>
                    <p class="badge-card-desc">${b.desc}</p>
                </div>
            </div>
        `;
    }).join("");

    modal.innerHTML = `
        <div class="game-modal-dialog animate-pop-in">
            <div class="modal-dialog-header">
                <div class="modal-title-group">
                    <span class="modal-header-icon">🏆</span>
                    <div>
                        <h3 class="modal-title">${t.badgesModalTitle}</h3>
                        <p class="modal-subtitle">${t.badgesModalSub}</p>
                    </div>
                </div>
                <button class="btn-modal-close" onclick="closeBadgesModal()">✕</button>
            </div>
            <div class="modal-dialog-body">
                <div class="badges-modal-grid">
                    ${badgesListHtml}
                </div>
            </div>
            <div class="modal-dialog-footer">
                <button class="btn-modal-done" onclick="closeBadgesModal()">${t.modalClose}</button>
            </div>
        </div>
    `;

    modal.style.display = "flex";
}

function closeBadgesModal() {
    const modal = document.getElementById("badgesModalOverlay");
    if (modal) modal.style.display = "none";
}

// ==================== RASMNI KATTALASHTIRISH (FULLSCREEN IMAGE ZOOM MODAL) ====================
function openImageZoom(imgSrc, titleText) {
    const overlay = document.getElementById("imageZoomOverlay");
    const imgEl = document.getElementById("imageZoomImg");
    const titleEl = document.getElementById("imageZoomTitle");

    if (!overlay || !imgEl) return;

    imgEl.src = imgSrc;
    if (titleEl && titleText) {
        titleEl.textContent = titleText;
    }
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeImageZoom() {
    const overlay = document.getElementById("imageZoomOverlay");
    if (overlay) {
        overlay.style.display = "none";
    }
    document.body.style.overflow = "";
}

