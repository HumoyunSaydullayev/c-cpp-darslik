const fs = require('fs');
const path = require('path');

const { levels_1_5 } = require('./levels_1_5.js');
const { levels_6_10 } = require('./levels_6_10.js');
const { levels_11_15 } = require('./levels_11_15.js');
const { level_16 } = require('./level_16.js');

// Read EXERCISES_DATA from current quiz-data.js
const currentQuizFile = fs.readFileSync(path.join(__dirname, 'quiz-data.js'), 'utf8');
const exercisesStart = currentQuizFile.indexOf('const EXERCISES_DATA = {');
const quizArenaStart = currentQuizFile.indexOf('const QUIZ_ARENA_DATA = {');
if (exercisesStart === -1 || quizArenaStart === -1) {
  console.error("Could not locate EXERCISES_DATA boundaries");
  process.exit(1);
}
const exercisesDataStr = currentQuizFile.substring(exercisesStart, quizArenaStart).trim() + '\n\n';

const allLevels = [...levels_1_5, ...levels_6_10, ...levels_11_15, level_16];

console.log("Total levels combined (including Final Exam):", allLevels.length);

const headerComment = `/**
 * PROGRAMMING I (C & C++) - W3SCHOOLS USLUBIDAGI MASHQLAR VA QUIZ ARENA MA'LUMOTLAR BAZASI
 * Kimyo International University in Tashkent (KIUT)
 * Muallif: Humoyun Saydullayev
 * 
 * 1. EXERCISES_DATA: 22 ta mavzu bo'yicha W3Schools uslubidagi mashqlar (Fill-in, Predict, Multiple Choice)
 * 2. QUIZ_ARENA_DATA: 16 ta bosqich (15 ta modul + 16-bosqich Yakuniy Imtihon) bo'yicha 3 ta alohida yo'nalish:
 *    - C tili (C99): Har bir bosqichda 10 tadan savol
 *    - C++ tili (C++20): Har bir bosqichda 10 tadan savol
 *    - C & C++ Kombinatsiyasi (Taqqoslash): Har bir bosqichda 10 tadan savol
 *    Jami: 16 bosqich x 30 savol = 480 ta to'liq savollar to'plami!
 */

`;

const badgesAndRanksCode = `    // ==================== O'YIN YUTUQLARI (BADGES & ACHIEVEMENTS) ====================
    badges: [
        {
            id: "badge_first_blood",
            title: "Ilk Qadam",
            desc: "Birinçi savolga töğri javob berdingiz!",
            icon: "🎯",
            check: (stats) => stats.correctCount >= 1
        },
        {
            id: "badge_streak_3",
            title: "Olovli Iştiyoq",
            desc: "Ketma-ket 3 ta savolga töğri javob berildi!",
            icon: "🔥",
            check: (stats) => stats.maxStreak >= 3
        },
        {
            id: "badge_streak_7",
            title: "Töxtatib Bölmas",
            desc: "Ketma-ket 7 ta töğri javob beriş zanjiri!",
            icon: "⚡",
            check: (stats) => stats.maxStreak >= 7
        },
        {
            id: "badge_level_3",
            title: "Algoritmik Zako",
            desc: "Dastlabki 3 ta modulni muvaffaqiyatli yakunladingiz!",
            icon: "🧠",
            check: (stats) => (stats.unlockedLevels || []).includes(4)
        },
        {
            id: "badge_pointer_master",
            title: "Xotira Hakiri",
            desc: "12-modul (Körsatkiçlar) sinovidan ötdingiz!",
            icon: "🎯",
            check: (stats) => (stats.unlockedLevels || []).includes(13)
        },
        {
            id: "badge_halfway",
            title: "Yarim Yöl",
            desc: "8 ta modul darajasini zabt etdingiz!",
            icon: "⛰️",
            check: (stats) => (stats.unlockedLevels || []).length >= 8
        },
        {
            id: "badge_xp_500",
            title: "C++ Ustasi",
            desc: "500 dan ortiq umumiy tajriba bali (XP) töplandi!",
            icon: "👑",
            check: (stats) => stats.xp >= 500
        },
        {
            id: "badge_perfectionist",
            title: "100% Mukammallik",
            desc: "Biror bosqiçni bitta ham xatosiz (10/10) yakunladingiz!",
            icon: "⭐",
            check: (stats) => stats.hasPerfectLevel === true
        },
        {
            id: "badge_final_exam_champ",
            title: "🎓 Imtihon Ğolibi",
            desc: "16-bosqiç (Yakuniy Imtihon) sinovidan muvaffaqiyatli ötdingiz!",
            icon: "🎓",
            check: (stats) => (stats.unlockedLevels || []).includes(16) || !!(stats.levelScores && stats.levelScores[16])
        }
    ],

    // ==================== TALABANING DARAJALARI (RANKS) ====================
    ranks: [
        { minXp: 0, title: "C++ Boşlovçi (Novice)", icon: "🟢", color: "#10b981" },
        { minXp: 100, title: "C++ Şogird (Apprentice)", icon: "🔵", color: "#3b82f6" },
        { minXp: 250, title: "C++ Dasturçi (Coder)", icon: "🟣", color: "#8b5cf6" },
        { minXp: 450, title: "C++ Tajribali (Specialist)", icon: "🟡", color: "#f59e0b" },
        { minXp: 700, title: "C++ Muhandis (Engineer)", icon: "🟠", color: "#f97316" },
        { minXp: 1000, title: "C++ Guru / Master", icon: "👑", color: "#ec4899" }
    ]`;

const quizArenaDataStr = `const QUIZ_ARENA_DATA = {
    // 3 ta yo'nalish (Track)
    tracks: {
        c: { id: "c", title: "C tili (C99)", badge: "C", badgeClass: "c-badge", subtitle: "Faqat C tili qoidalari va standartlari" },
        cpp: { id: "cpp", title: "C++ tili (C++20)", badge: "C++", badgeClass: "cpp-badge", subtitle: "Faqat C++ tili xususiyatlari va oqimlari" },
        dual: { id: "dual", title: "C va C++ Kombinatsiyasi", badge: "VS", badgeClass: "dual-badge", subtitle: "Taqqoslaş, farqlar va birgalikdagi integratsiya" }
    },

    levels: ${JSON.stringify(allLevels, null, 4)},

${badgesAndRanksCode}
};
`;

const finalFileContent = headerComment + exercisesDataStr + quizArenaDataStr;

fs.writeFileSync(path.join(__dirname, 'quiz-data.js'), finalFileContent, 'utf8');
console.log("quiz-data.js successfully built! Total bytes:", finalFileContent.length);
