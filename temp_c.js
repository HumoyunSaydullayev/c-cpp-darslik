/**
 * PROGRAMMING I (C & C++) - W3SCHOOLS USLUBIDAGI TO'LIQ KURS BAZASI
 * Kimyo International University in Tashkent (KIUT)
 * Muallif: Humoyun Saydullayev
 * 15 ta to'liq semestr moduli
 */

const PROGRAMMING_COURSE = [
    {
        "id": "module_01",
        "num": 1,
        "title": {
            "uz": "1. Sanoq sistemalari & Kompyuter asoslari",
            "en": "1. Number Systems & Computer Basics",
            "ru": "1. Системы счисления и основы ЭВМ"
        },
        "shortTitle": {
            "uz": "1. Sanoq sistemalari",
            "en": "1. Number Systems",
            "ru": "1. Системы счисления"
        },
        "icon": "🔢",
        "subtopics": [
            {
                "id": "sub_1_1",
                "title": {
                    "uz": "Pozitsion sanoq sistemalari (10, 2, 8, 16-lik)",
                    "en": "Positional Number Systems (Dec, Bin, Oct, Hex)",
                    "ru": "Позиционные системы счисления (10, 2, 8, 16-ричные)"
                },
                "desc": {
                    "uz": "Kompyuter xotirasidagi barcha ma'lumotlar ikkilik (0 va 1) ko'rinishida saqlanadi. Dasturchi o'nlik (10), ikkilik (2), sakkizlik (8) va o'n oltilik (16) tizimlarda sonlar qanday ifodalanishi hamda ularning formatlarini bilishi shart.",
                    "en": "All data in computer memory is stored in binary (0 and 1). Developers must understand decimal, binary, octal, and hexadecimal representations.",
                    "ru": "Все данные в памяти компьютера хранятся в двоичном виде (0 и 1). Программист должен понимать форматы десятичной, двоичной, восьмеричной и 16-ричной систем."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Kompyuter mikrosxemalaridagi tranzistorlar faqat 2 ta holatni taniydi: tok bor (1) yoki tok yo'q (0). Xotira manzillari (masalan, 0x7ffd5a9c) va ranglar (masalan, #FFFFFF) 16-lik (Hex) tizimida beriladi, chunki u 1 baytni atigi 2 ta belgi bilan ixcham ifodalaydi.",
                    "en": "Why is it needed? Hardware operates on binary states (on/off). Hexadecimal compactly represents bytes and memory addresses.",
                    "ru": "Зачем это нужно? Железо понимает лишь 0 и 1. Шестнадцатеричная система используется для адресов памяти и цветов."
                },
                "examples": [
                    {
                        "name": "1-Misol: Sanoq sistemalarida sonlarni e'lon qilish",
                        "desc": "C va C++ da o'nlik, sakkizlik (0 prefiksi) va 16-lik (0x prefiksi) sonlarni e'lon qilish va chop etish.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int onlik = 42;      // 10-lik sanoq sistemasi\n    int sakkizlik = 052; // 8-lik: boshiga '0' qo'yiladi (5*8 + 2 = 42)\n    int onOltilik = 0x2A;// 16-lik: boshiga '0x' qo'yiladi (2*16 + 10 = 42)\n\n    printf(\"10-likda (%%d): %d\\n\", onlik);\n    printf(\"8-likda  (%%o): %o\\n\", sakkizlik);\n    printf(\"16-likda (%%X): %X\\n\", onOltilik);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n\nint main() {\n    int onlik = 42;\n    int sakkizlik = 052;\n    int onOltilik = 0x2A;\n\n    std::cout << \"10-likda: \" << std::dec << onlik << \"\\n\";\n    std::cout << \"8-likda:  \" << std::oct << sakkizlik << \"\\n\";\n    std::cout << \"16-likda: \" << std::hex << onOltilik << \"\\n\";\n\n    return 0;\n}",
                        "explanation": [
                            "`int onlik = 42;` — Kundalik hayotimizdagi oddiy 10-lik son.",
                            "`int sakkizlik = 052;` — Diqqat qiling: Sonning boshiga '0' qo'yilsa, kompilyator uni 8-lik deb tushunadi (5*8 + 2 = 42)!",
                            "`int onOltilik = 0x2A;` — '0x' prefiksi 16-lik (Hex) son ekanini bildiradi (A=10, 2*16 + 10 = 42).",
                            "`printf(\"%X\", onOltilik);` — 16-lik sonni katta harflar bilan chiqarish formati.",
                            "`std::hex` — C++ da keyingi chiqadigan sonlarni 16-likka o'tkazuvchi oqim manipulyatori."
                        ],
                        "terminalOutput": "10-likda (%d): 42\n8-likda  (%o): 52\n16-likda (%X): 2A"
                    },
                    {
                        "name": "2-Misol: Xotira hajmi va baytlarni aniqlash (sizeof)",
                        "desc": "Har bir toifaning operativ xotirada (RAM) necha bayt va necha bit egallashini ko'rish.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int son = 100;\n    char belgi = 'Z';\n\n    printf(\"int hajmi:  %zu bayt (%zu bit)\\n\", sizeof(son), sizeof(son) * 8);\n    printf(\"char hajmi: %zu bayt (%zu bit)\\n\", sizeof(belgi), sizeof(belgi) * 8);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n\nint main() {\n    int son = 100;\n    char belgi = 'Z';\n\n    std::cout << \"int hajmi:  \" << sizeof(son) << \" bayt (\" << sizeof(son) * 8 << \" bit)\\n\";\n    std::cout << \"char hajmi: \" << sizeof(belgi) << \" bayt (\" << sizeof(belgi) * 8 << \" bit)\\n\";\n\n    return 0;\n}",
                        "explanation": [
                            "`sizeof(son)` — O'zgaruvchi xotirada necha bayt joy olganini qaytaradi.",
                            "1 bayt = 8 bit. Shuning uchun `sizeof(int) * 8 = 32 bit` bo'ladi."
                        ],
                        "terminalOutput": "int hajmi:  4 bayt (32 bit)\nchar hajmi: 1 bayt (8 bit)"
                    }
                ],
                "pitfalls": [
                    "Katta xato: son boshiga bexosdan '0' yozish (masalan `int x = 09;`). 8-lik tizimda 9 raqami yo'q, shuning uchun kompilyator xatolik beradi!",
                    "16-lik tizimda `0x2a` va `0x2A` bir xil qiymatga (42) teng."
                ],
                "theory": {
                    "formula": "N = a_n*B^n + ... + a_1*B^1 + a_0*B^0 (B = asos)",
                    "points": [
                        "Ikkilik (Binary): Asosi 2. Raqamlar: 0 va 1.",
                        "Sakkizlik (Octal): Asosi 8. Raqamlar: 0..7.",
                        "O'nlik (Decimal): Asosi 10. Raqamlar: 0..9.",
                        "O'n oltilik (Hexadecimal): Asosi 16. Raqamlar: 0..9 va A..F (10..15)."
                    ]
                }
            },
            {
                "id": "sub_1_2",
                "title": {
                    "uz": "Konvertatsiya algoritmlari (10-likdan 2-likka va teskarisi)",
                    "en": "Conversion Algorithms (Dec to Bin & Bin to Dec)",
                    "ru": "Алгоритмы конвертации (Из 10 в 2 и обратно)"
                },
                "desc": {
                    "uz": "O'nlik sonni ikkilik tizimga o'tkazish uchun uni 2 ga bo'lib qoldiqlarni teskari tartibda yoziladi. Ikkilikdan o'nlikka o'tishda esa 2 ning darajalari yig'indisi hisoblanadi.",
                    "en": "Convert decimal to binary by repeatedly dividing by 2 and collecting remainders.",
                    "ru": "Перевод из 10 в 2 делением на 2 и записью остатков в обратном порядке."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Tarmoq maskalari (IP subnetting), shifrlash va bitlar darajasidagi optimallashtirish uchun konvertatsiya zarur.",
                    "en": "Crucial for network subnet masks and bitwise algorithms.",
                    "ru": "Необходимо для сетевых масок (IP) и битовых операций."
                },
                "examples": [
                    {
                        "name": "1-Misol: Sikl yordamida ikkilik ko'rinishga o'tkazish",
                        "desc": "Sonni 2 ga bo'lib qoldiqlarni yig'ish dasturi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int son = 13;\n    int qoldiqlar[32];\n    int i = 0;\n\n    printf(\"O'nlik son: %d\\n\", son);\n\n    while (son > 0) {\n        qoldiqlar[i] = son % 2; // 2 ga bo'lgandagi qoldiq\n        son = son / 2;          // Butun qismini olish\n        i++;\n    }\n\n    printf(\"Ikkilik ko'rinishi: \");\n    for (int j = i - 1; j >= 0; j--) {\n        printf(\"%d\", qoldiqlar[j]);\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <bitset>\n\nint main() {\n    int son = 13;\n    std::bitset<8> bin(son);\n\n    std::cout << \"O'nlik son: \" << son << \"\\n\";\n    std::cout << \"Ikkilik (8-bit): \" << bin << \"\\n\";\n\n    return 0;\n}",
                        "explanation": [
                            "`son % 2` — Sonni 2 ga bo'lgandagi qoldiq (0 yoki 1).",
                            "`son = son / 2` — Sonni 2 ga bo'lib kichraytirish.",
                            "Teskari tartibda chop etish: Birinchi olingan qoldiq oxirgi bit bo'lgani sababli, sikl `i - 1` dan 0 gacha teskari yuradi."
                        ],
                        "terminalOutput": "O'nlik son: 13\nIkkilik ko'rinishi: 1101"
                    }
                ],
                "pitfalls": [
                    "0 soni kiritilganda sikl ishlamay qolmasligi uchun `if (son == 0)` holatini alohida tekshirish lozim."
                ],
                "theory": {
                    "formula": "13 / 2 = 6 (qoldiq 1) -> 6/2 = 3 (0) -> 3/2 = 1 (1) -> 1/2 = 0 (1) ==> 1101_2",
                    "points": [
                        "1101_2 = 1*2^3 + 1*2^2 + 0*2^1 + 1*2^0 = 8 + 4 + 0 + 1 = 13_10."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_02",
        "num": 2,
        "title": {
            "uz": "2. Sanoq sistemalarida amallar & ASCII",
            "en": "2. Binary Arithmetic & ASCII Table",
            "ru": "2. Двоичная арифметика и таблица ASCII"
        },
        "shortTitle": {
            "uz": "2. Ikkilik & ASCII",
            "en": "2. Binary & ASCII",
            "ru": "2. Арифметика и ASCII"
        },
        "icon": "🔤",
        "subtopics": [
            {
                "id": "sub_2_1",
                "title": {
                    "uz": "Ikkilik arifmetika va To'ldiruvchi kod (Two's Complement)",
                    "en": "Binary Addition & Two's Complement",
                    "ru": "Двоичное сложение и дополнительный код"
                },
                "desc": {
                    "uz": "Kompyuter protsessorida alohida ayirish sxemasi yo'q! Ayirish amali manfiy sonni qo'shish orqali bajariladi: A - B = A + (-B). Buning uchun Two's Complement (To'ldiruvchi kod) ishlatiladi.",
                    "en": "CPUs subtract via addition of negative numbers using Two's Complement.",
                    "ru": "Процессор вычитает через сложение с отрицательным числом (дополнительный код)."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Protsessorni arzon va o'ta tezkor qilish uchun bitta qo'shuvchi sxema (Adder) har ikkala amalni ham bajaradi.",
                    "en": "One adder circuit executes both addition and subtraction.",
                    "ru": "Один сумматор делает и сложение, и вычитание."
                },
                "examples": [
                    {
                        "name": "1-Misol: Two's complement orqali manfiy sonni hosil qilish",
                        "desc": "Bit inkor (~a) va unga 1 qo'shish formulasi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    signed char a = 5;      // 00000101_2\n    signed char manfiy = -5;// Two's complement: ~5 + 1\n\n    printf(\"a ning qiymati:  %d\\n\", a);\n    printf(\"-a ning qiymati: %d\\n\", manfiy);\n    printf(\"Formula (~a + 1): %d\\n\", (~a) + 1);\n\n    // Qo'shish orqali ayirish: 10 - 5 = 10 + (-5) = 5\n    int natija = 10 + manfiy;\n    printf(\"10 + (-5) natijasi: %d\\n\", natija);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <bitset>\n\nint main() {\n    int8_t musbat = 5;\n    int8_t manfiy = -5;\n\n    std::cout << \"+5 ikkilikda: \" << std::bitset<8>(musbat) << \"\\n\";\n    std::cout << \"-5 ikkilikda: \" << std::bitset<8>(manfiy) << \"\\n\";\n\n    return 0;\n}",
                        "explanation": [
                            "`~a` — Bitwise NOT operatori barcha 0 larni 1 ga, 1 larni 0 ga aylantiradi.",
                            "`~a + 1` — Natijaga 1 qo'shilsa, Two's complement manfiy son hosil bo'ladi.",
                            "Eng yuqori bit (MSB) 1 bo'lsa, son manfiy hisoblanadi."
                        ],
                        "terminalOutput": "a ning qiymati:  5\n-a ning qiymati: -5\nFormula (~a + 1): -5\n10 + (-5) natijasi: 5"
                    }
                ],
                "pitfalls": [
                    "Signed va Unsigned aralashtirish xatosi: `-1 > 0U` ifodasi C da TRUE chiqadi, chunki `-1` unsigned bo'lib 4294967295 ga aylanadi!"
                ],
                "theory": {
                    "formula": "-X = ~X + 1 (Bitwise NOT + 1)",
                    "points": [
                        "Ikkilik qo'shish qoidalari: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (0 yozilib, 1 dilda)."
                    ]
                }
            },
            {
                "id": "sub_2_2",
                "title": {
                    "uz": "ASCII jadvali va belgilar ustida amallar",
                    "en": "ASCII Table & Character Operations",
                    "ru": "Таблица ASCII и операции над символами"
                },
                "desc": {
                    "uz": "Kompyuter xotirasida harflar mavjud emas, faqat sonlar bor. 'A' harfi 65 soni, 'a' harfi esa 97 soni sifatida saqlanadi. ASCII jadvali 0 dan 127 gacha bo'lgan 128 ta asosiy belgini standartlashtiradi.",
                    "en": "Characters are stored as numeric ASCII codes (0..127). 'A' is 65, 'a' is 97.",
                    "ru": "Символы хранятся в виде кодов ASCII (0..127). 'A' — это 65, а 'a' — 97."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Katta harfni kichik qilish (`'a' - 32`), raqamli belgini haqiqiy songa aylantirish (`'7' - '0' = 7`) va matnlarni saralash to'g'ridan-to'g'ri ASCII kodlariga asoslanadi.",
                    "en": "Crucial for case conversion, string sorting, and converting char digits to integers.",
                    "ru": "Используется для смены регистра, сортировки строк и перевода '7' в число 7."
                },
                "hasAsciiImage": true,
                "examples": [
                    {
                        "name": "1-Misol: Belgining kodi va katta-kichik harfga o'tkazish",
                        "desc": "'A' harfini kichik 'a' ga va teskarisiga o'tkazish.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    char katta = 'A';\n    printf(\"Belgi: %c | ASCII kodi: %d | Hex: 0x%X\\n\", katta, katta, katta);\n\n    // Kichik harfga aylantirish (+32)\n    char kichik = katta + 32;\n    printf(\"Kichik harf: %c (kod: %d)\\n\", kichik, kichik);\n\n    // Belgidan sonni ajratib olish\n    char raqamChar = '9';\n    int haqiqiySon = raqamChar - '0'; // 57 - 48 = 9\n    printf(\"Belgi '%c' haqiqiy songa aylandi: %d (x2 = %d)\\n\", \n           raqamChar, haqiqiySon, haqiqiySon * 2);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n\nint main() {\n    char ch = 'K';\n    std::cout << \"Belgi: \" << ch << \", ASCII: \" << int(ch) << \"\\n\";\n\n    // Kichik harfga o'tkazish\n    char kichik = ch + 32;\n    std::cout << \"Kichik: \" << kichik << \"\\n\";\n\n    return 0;\n}",
                        "explanation": [
                            "`'A'` harfining ASCII kodi — 65.",
                            "`'a'` harfining ASCII kodi — 97. Ularning farqi aynan 32 ga teng!",
                            "`'9' - '0'` — '0' belgisi 48 ga teng bo'lgani uchun, 57 - 48 = 9 haqiqiy butun soniga aylanadi."
                        ],
                        "terminalOutput": "Belgi: A | ASCII kodi: 65 | Hex: 0x41\nKichik harf: a (kod: 97)\nBelgi '9' haqiqiy songa aylandi: 9 (x2 = 18)"
                    },
                    {
                        "name": "2-Misol: Butun alifboni siklda chop etish",
                        "desc": "'A' dan 'Z' gacha bo'lgan barcha harflarni bir qatorda chiqarish.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    printf(\"Katta lotin harflari:\\n\");\n    for (char c = 'A'; c <= 'Z'; c++) {\n        printf(\"%c \", c);\n    }\n    printf(\"\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n\nint main() {\n    std::cout << \"Katta lotin harflari:\\n\";\n    for (char c = 'A'; c <= 'Z'; c++) {\n        std::cout << c << \" \";\n    }\n    std::cout << \"\\n\";\n    return 0;\n}",
                        "explanation": [
                            "`char` toifasi aslida 1 baytli butun son bo'lgani sababli, `for (char c = 'A'; c <= 'Z'; c++)` orqali 65 dan 90 gacha birma-bir oshirib boriladi."
                        ],
                        "terminalOutput": "Katta lotin harflari:\nA B C D E F G H I J K L M N O P Q R S T U V W X Y Z"
                    }
                ],
                "pitfalls": [
                    "`'0'` belgisi 0 soniga teng emas! Uning kodi 48 ga teng.",
                    "O'zbek alifbosidagi 'o'' va 'g'' harflari ASCII ga kirmaydi, ular UTF-8 da 2 bayt egallaydi."
                ],
                "theory": {
                    "formula": "'A'=65, 'Z'=90 | 'a'=97, 'z'=122 | '0'=48, '9'=57 | ' '=32",
                    "points": [
                        "0..31: Boshqaruv belgilari (Enter, Backspace, Tab).",
                        "32..126: Chop etiladigan grafik belgilar."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_03",
        "num": 3,
        "title": {
            "uz": "3. Algoritmlar & Blok-sxemalar",
            "en": "3. Algorithms & Flowcharts",
            "ru": "3. Алгоритмы и блок-схемы"
        },
        "shortTitle": {
            "uz": "3. Algoritmlar",
            "en": "3. Algorithms",
            "ru": "3. Алгоритмы"
        },
        "icon": "📐",
        "subtopics": [
            {
                "id": "sub_3_1",
                "title": {
                    "uz": "Algoritm turlari: Chiziqli, Tarmoqlanuvchi va Takrorlanuvchi (Blok-sxemalar bilan)",
                    "en": "Algorithm Types: Linear, Branching & Loop (Flowcharts)",
                    "ru": "Типы алгоритмов: Линейные, Разветвляющиеся и Циклические"
                },
                "desc": {
                    "uz": "Strukturali dasturlash qoidasiga ko'ra, har qanday dasturni 3 ta asosiy algoritmik strukturadan qurish mumkin: Chiziqli (ketma-ket), Tarmoqlanuvchi (shartli) va Takrorlanuvchi (siklik). Har birining GOST 19.701-90 standarti bo'yicha blok-sxema chizmasi va C/C++ kodi quyida keltirilgan.",
                    "en": "All algorithms consist of three fundamental structures: Linear, Branching, and Cyclic. Each structure has a standardized flowchart and implementation.",
                    "ru": "Любой алгоритм строится из трех базовых структур: линейной, разветвляющейся и циклической."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Kod yozishdan oldin blok-sxema chizish dasturchiga jarayon mantiqini to'liq ko'z oldiga keltirish, chegaraviy holatlardagi xatolarni oldindan ko'rish va murakkab algoritmlarni oson loyihalash imkonini beradi.",
                    "en": "Flowcharts allow programmers to visualize logic, anticipate edge cases, and design robust architectures before coding.",
                    "ru": "Блок-схемы позволяют визуализировать логику и избежать логических ошибок до написания кода."
                },
                "examples": [
                    {
                        "name": "1-Misol: Chiziqli algoritm — To'g'ri to'rtburchak yuzi va perimetrini hisoblash",
                        "desc": "Ketma-ket birin-ketin bajariluvchi amallar: Tomonlar kiritiladi, formula bo'yicha yuza hamda perimetr hisoblanadi, so'ng natija chop etiladi.",
                        "diagram": "flowchart-linear.svg",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    // 1. Kiritish: To'rtburchak tomonlari (sm)\n    double a = 5.0;\n    double b = 8.0;\n\n    // 2. Hisoblash (Chiziqli ketma-ketlik)\n    double yuza = a * b;              // S = a * b\n    double perimetr = 2.0 * (a + b);  // P = 2 * (a + b)\n\n    // 3. Chiqarish\n    printf(\"=== TO'G'RI TO'RTBURCHAK (CHIZIQLI ALGORITM) ===\\n\");\n    printf(\"Tomonlar: a = %.1f sm, b = %.1f sm\\n\", a, b);\n    printf(\"Yuzasi    (S = a * b):     %.2f sm^2\\n\", yuza);\n    printf(\"Perimetri (P = 2*(a+b)):  %.2f sm\\n\", perimetr);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 5.0, b = 8.0;\n\n    double yuza = a * b;\n    double perimetr = 2.0 * (a + b);\n\n    cout << \"=== TO'G'RI TO'RTBURCHAK (CHIZIQLI ALGORITM) ===\" << endl;\n    cout << \"Tomonlar: a = \" << a << \" sm, b = \" << b << \" sm\" << endl;\n    cout << \"Yuzasi:     \" << yuza << \" sm^2\" << endl;\n    cout << \"Perimetri:  \" << perimetr << \" sm\" << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Blok-sxemada ko'rib turganingizdek, jarayon to'g'ri chiziq bo'ylab harakatlanadi.",
                            "`a` va `b` kiritiladi, `S = a * b` va `P = 2*(a+b)` hisoblanadi, so'ngra ekranga chiqariladi.",
                            "Hech qanday shart yoki ortga qaytish yo'q — bu sof <strong>Chiziqli algoritm</strong>."
                        ],
                        "terminalOutput": "=== TO'G'RI TO'RTBURCHAK (CHIZIQLI ALGORITM) ===\nTomonlar: a = 5.0 sm, b = 8.0 sm\nYuzasi    (S = a * b):     40.00 sm^2\nPerimetri (P = 2*(a+b)):  26.00 sm"
                    },
                    {
                        "name": "2-Misol: Tarmoqlanuvchi algoritm — Ikki sonning kattasini (Maximum) topish",
                        "desc": "Shart tekshiriladi (a > b ?): Agar rost bo'lsa Ha tarmog'iga o'tib max = a o'zlashtiriladi, aks holda Yo'q tarmog'iga o'tib max = b o'zlashtiriladi.",
                        "diagram": "flowchart-branching.svg",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a = 25;\n    int b = 40;\n    int max;\n\n    // Tarmoqlanish: Romb sharti (a > b)\n    if (a > b) {\n        max = a; // Ha tarmog'i\n    } else {\n        max = b; // Yo'q tarmog'i\n    }\n\n    printf(\"=== IKKI SONNING KATTASI (TARMOQLANUVCHI ALGORITM) ===\\n\");\n    printf(\"Kiritilgan sonlar: a = %d, b = %d\\n\", a, b);\n    printf(\"Natija (Maximum): %d\\n\", max);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 25, b = 40;\n    int max;\n\n    if (a > b) {\n        max = a;\n    } else {\n        max = b;\n    }\n\n    cout << \"=== IKKI SONNING KATTASI (TARMOQLANUVCHI ALGORITM) ===\" << endl;\n    cout << \"Sonlar: a = \" << a << \", b = \" << b << endl;\n    cout << \"Maximum: \" << max << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Blok-sxemada Romb shakli shartni tekshiradi (`a > b`).",
                            "`25 > 40` sharti yolg'on (0) bo'lgani uchun boshqaruv `Yo'q` tarmog'iga o'tib `max = b` (40) ni oladi.",
                            "Ikkala tarmoq ham oxirida birlashib natijani chiqaradi va dastur tugaydi."
                        ],
                        "terminalOutput": "=== IKKI SONNING KATTASI (TARMOQLANUVCHI ALGORITM) ===\nKiritilgan sonlar: a = 25, b = 40\nNatija (Maximum): 40"
                    },
                    {
                        "name": "3-Misol: Takrorlanuvchi (Siklik) algoritm — 1 dan N gacha sonlar yig'indisini hisoblash",
                        "desc": "Preshartli sikl: i <= N sharti rost ekan, sikl tanasi (S = S + i, i = i + 1) qayta-qayta takrorlanadi. Shart buzilganda sikldan chiqib natija ko'rsatiladi.",
                        "diagram": "flowchart-loop.svg",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int N = 10;\n    int S = 0;   // Yig'indi akkumulyatori\n    int i = 1;   // Sikl hisoblagichi (qadam)\n\n    // Siklik algoritm: Preshartli sikl\n    while (i <= N) {\n        S = S + i; // Yig'indiga qo'shish\n        i = i + 1; // Qadamni 1 ga oshirish\n    }\n\n    printf(\"=== 1 DAN N GACHA YIG'INDI (SIKLIK ALGORITM) ===\\n\");\n    printf(\"Chegara N = %d\\n\", N);\n    printf(\"1 + 2 + 3 + ... + %d = %d\\n\", N, S);\n    printf(\"Sikl jami %d marta takrorlandi (iteratsiya).\\n\", N);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int N = 10;\n    int S = 0;\n    int i = 1;\n\n    while (i <= N) {\n        S += i;\n        i++;\n    }\n\n    cout << \"=== 1 DAN N GACHA YIG'INDI (SIKLIK ALGORITM) ===\" << endl;\n    cout << \"Chegara N = \" << N << endl;\n    cout << \"1 + ... + \" << N << \" = \" << S << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Boshlang'ich parametrlar: `S = 0` va `i = 1` o'rnatiladi.",
                            "Rombda `i <= 10` tekshiriladi: 1-qadamda rost (Ha), `S = 0 + 1 = 1`, `i = 2` bo'ladi va strelka yana shartga qaytadi.",
                            "Bu jarayon `i = 11` bo'lguncha 10 marta takrorlanadi. 11 <= 10 yolg'on bo'lgach, `Yo'q` tarmog'i orqali sikldan chiqadi va yig'indi (55) chop etiladi."
                        ],
                        "terminalOutput": "=== 1 DAN N GACHA YIG'INDI (SIKLIK ALGORITM) ===\nChegara N = 10\n1 + 2 + 3 + ... + 10 = 55\nSikl jami 10 marta takrorlandi (iteratsiya)."
                    }
                ],
                "pitfalls": [
                    "Algoritm chekli bo'lishi shart — abadiy davom etadigan sikl (infinite loop) xatodir."
                ],
                "theory": {
                    "formula": "Algoritm xossalari: Diskretlilik, Tushunarlilik, Aniqlik, Ommaviylik, Natijaviylik.",
                    "points": [
                        "Oval: Boshlanishi va Tugashi.",
                        "Parallelogramm: Kiritish / Chiqarish.",
                        "To'g'ri to'rtburchak: Hisoblash amallari.",
                        "Romb: Shart tekshiruvi."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: GOST 19.701-90 standarti bo'yicha blok-sxemalarning asosiy geometrik shakllari",
                            "desc": "Dasturlashda blok-sxema — bu algoritmni grafik shakllar va yo'naltiruvchi chiziqlar yordamida tasvirlash vositasi.",
                            "headers": [
                                "Geometrik shakl",
                                "Blok nomi",
                                "Vazifasi",
                                "Misol"
                            ],
                            "rows": [
                                [
                                    "<code>Oval (Ellips)</code>",
                                    "Boshlanish / Tugash",
                                    "Algoritmning kirish va chiqish nuqtasini belgilaydi",
                                    "Boshlanish, Tamom"
                                ],
                                [
                                    "<code>Parallelogramm</code>",
                                    "Kiritish / Chiqarish",
                                    "Klaviaturadan ma'lumot kiritish yoki ekranga natija chiqarish",
                                    "Kiritish: a, b; Chiqarish: S"
                                ],
                                [
                                    "<code>To'g'ri to'rtburchak</code>",
                                    "Jarayon (Hisoblash)",
                                    "Matematik formulalar va o'zgaruvchilar qiymatini o'zgartirish",
                                    "S = a * b, i = i + 1"
                                ],
                                [
                                    "<code>Romb</code>",
                                    "Shart (Qaror qabul qilish)",
                                    "Mantiqiy shartni tekshirish (Ha / Yo'q shoxlariga ajraladi)",
                                    "a > b ?, i <= N ?"
                                ],
                                [
                                    "<code>Olti burchak</code>",
                                    "Modifikatsiya (Sikl sarlavhasi)",
                                    "Parametrli for siklining boshlanishi va o'zgarish qadami",
                                    "i = 1 dan N gacha qadam 1"
                                ],
                                [
                                    "<code>Strelkalar (Chiziqlar)</code>",
                                    "Boshqaruv oqimi",
                                    "Amallarning qaysi tartibda bajarilish yo'nalishini ko'rsatadi",
                                    "Yuqoridan pastga, chapdan o'ngga"
                                ]
                            ]
                        },
                        {
                            "title": "2-Jadval: 3 ta asosiy algoritmik strukturaning qiyosiy taqqoslovi",
                            "desc": "Barcha zamonaviy dasturlar mana shu uchta konstruksiyaning o'zaro kombinatsiyasidan tashkil topadi.",
                            "headers": [
                                "Struktura turi",
                                "Bajarilish qoidasi",
                                "Shart tekshiruvi",
                                "C va C++ dagi ifodasi"
                            ],
                            "rows": [
                                [
                                    "<strong>1. Chiziqli</strong>",
                                    "Barcha amallar yuqoridan pastga qat'iy ketma-ket, birin-ketin bajariladi",
                                    "Yo'q (hech qanday shartsiz)",
                                    "Ketma-ket kelgan operatorlar"
                                ],
                                [
                                    "<strong>2. Tarmoqlanuvchi</strong>",
                                    "Shartga qarab faqat bitta tarmoq tanlanadi (to'liq yoki to'liqsiz)",
                                    "Mavjud (Romb shakli orqali)",
                                    "<code>if</code>, <code>else if</code>, <code>else</code>, <code>switch</code>"
                                ],
                                [
                                    "<strong>3. Takrorlanuvchi (Siklik)</strong>",
                                    "Bir xil amallar bloki (sikl tanasi) shart bajarilguncha qayta-qayta takrorlanadi",
                                    "Mavjud (sikl boshi yoki oxirida)",
                                    "<code>for</code>, <code>while</code>, <code>do-while</code>"
                                ]
                            ]
                        }
                    ]
                }
            }
        ]
    },
    {
        "id": "module_04",
        "num": 4,
        "title": {
            "uz": "4. Dasturlashga kirish: Sintaksis, Nuqta-vergul va Kutubxonalar",
            "en": "4. Intro to Programming: Syntax, Semicolons & Headers",
            "ru": "4. Введение: Синтаксис, точка с запятой и библиотеки"
        },
        "shortTitle": {
            "uz": "4. C & C++ Kirish",
            "en": "4. Intro C/C++",
            "ru": "4. Введение C/C++"
        },
        "icon": "💻",
        "subtopics": [
            {
                "id": "sub_4_1",
                "title": {
                    "uz": "Dastur sintaksisi, Nuqta-vergul (;), Kutubxonalar (#include) va main()",
                    "en": "Program Syntax, Semicolons (;), Headers (#include) & main()",
                    "ru": "Синтаксис, точка с запятой (;), библиотеки и main()"
                },
                "desc": {
                    "uz": "C va C++ dasturlarining har bir qatori qat'iy qoidalarga bo'ysunadi. Kutubxona nima uchun ulanadi? Nuqta-vergul nima uchun shart? Operatsion tizim nega aynan main() funksiyasini qidiradi? Barcha savollarga amaliy javoblar.",
                    "en": "Syntax fundamentals: why headers are required, why semicolons terminate statements, and how the main() entry point functions.",
                    "ru": "Основы синтаксиса: зачем подключать библиотеки (#include), роль точки с запятой (;) и функции main()."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? 1) Nuqta-vergul (;) — kompyuterga 'bu buyruq tugadi, keyingisiga o't' degan signal. U tushib qolsa, kompilyator ikkita buyruqni bir-biriga qo'shib yuborib 'expected ; before...' xatosini beradi. 2) Kutubxona (#include) — tayyor buyruqlar lug'ati. <stdio.h> bo'lmasa kompyuter 'printf nima o'zi?' deb hayron qoladi.",
                    "en": "Why is it needed? Semicolons tell the compiler statement boundaries. Header files provide declarations for I/O operations like printf and cout.",
                    "ru": "Зачем это нужно? Точка с запятой разделяет команды. Без библиотек компилятор не знает команды printf и cout."
                },
                "examples": [
                    {
                        "name": "1-Misol: Dastur anatomiyasi — Nuqta-vergul va Kutubxona ishlashi",
                        "desc": "Eng sodda 'Salom Dunyo' dasturida har bir belgi va so'zning vazifasi.",
                        "codeC": "#include <stdio.h> // 1. Kutubxona: printf buyrug'ini olib keladi\n\nint main() {        // 2. Kirish eshigi: dastur shu yerdan boshlanadi\n    // 3. Ekranga chiqarish buyrug'i:\n    printf(\"Salom, KIUT talabalari!\\n\"); // Har bir buyruq oxirida ';' shart!\n\n    int yil = 2026;                       // O'zgaruvchi e'lon qilindi va ';' qo'yildi\n    printf(\"Joriy o'quv yili: %d\\n\", yil);\n\n    return 0;       // 4. Operatsion tizimga muvaffaqiyatli tugaganini bildirish\n}                   // 5. main blokining yopilishi",
                        "codeCpp": "#include <iostream> // 1. Kutubxona: cout va cin uchun\nusing namespace std; // 2. Nomlar fazosi: har safar std:: yozmaslik uchun\n\nint main() {         // 3. Kirish eshigi\n    cout << \"Salom, KIUT talabalari!\" << endl; // ';' unutilmasligi shart!\n\n    int yil = 2026;\n    cout << \"Joriy o'quv yili: \" << yil << endl;\n\n    return 0;        // 4. Muvaffaqiyatli yakun\n}",
                        "explanation": [
                            "`#include <stdio.h>` (C) yoki `<iostream>` (C++) — Kompyuterga `printf` yoki `cout` funksiyalarining tayyor lug'atini ulaydi. Buni yozmasangiz, kompilyator `undefined reference to printf` xatosini beradi.",
                            "`int main()` — Operatsion tizim dasturni ishga tushirganida birinchi bo'lib qidiradigan eshigi. Kod aynan shu yerdan o'qila boshlaydi.",
                            "`{` va `}` — Figurali qavslar kod blokining (scope) boshi va oxirini belgilaydi.",
                            "Nuqta-vergul (`;`) — Dasturlash tilidagi nuqta. Har bir alohida buyruq oxiriga qo'yiladi.",
                            "`\\n` yoki `endl` — Matnni yangi qatorga tushiradi.",
                            "`return 0;` — Operatsion tizimga 'Dastur xatosiz va to'liq bajarildi' deb 0 kodini qaytaradi."
                        ],
                        "terminalOutput": "Salom, KIUT talabalari!\nJoriy o'quv yili: 2026"
                    },
                    {
                        "name": "2-Misol: Maxsus formatlovchi belgilar (Escape Sequences)",
                        "desc": "Yangi qator (\\n), tabulyatsiya (\\t), qo'shtirnoq (\\\") va teskari slesh (\\\\).",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    printf(\"Ism:\\t\\tHumoyun\\n\");\n    printf(\"Universitet:\\tKIUT\\n\");\n    printf(\"Kitob nomi:\\t\\\"Dasturlash I (C)\\\"\\n\");\n    printf(\"Fayl yo'li:\\tC:\\\\KIUT\\\\code.c\\n\");\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Ism:\\t\\tHumoyun\" << endl;\n    cout << \"Universitet:\\tKIUT\" << endl;\n    cout << \"Kitob nomi:\\t\\\"Dasturlash I (C++)\\\"\" << endl;\n    cout << \"Fayl yo'li:\\tC:\\\\KIUT\\\\code.cpp\" << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`\\n` — Newline (yangi qatorga o'tish).",
                            "`\\t` — Tabulyatsiya (matnni jadval kabi 4-8 probel surib beradi).",
                            "`\\\"` — Matn ichida qo'shtirnoq belgisining o'zini chop etish.",
                            "`\\\\` — Matn ichida teskari slesh belgisini chop etish."
                        ],
                        "terminalOutput": "Ism:\t\tHumoyun\nUniversitet:\tKIUT\nKitob nomi:\t\"Dasturlash I (C)\"\nFayl yo'li:\tC:\\KIUT\\code.c"
                    }
                ],
                "pitfalls": [
                    "Nuqta-vergul xatosi: `#include` yoki `main()` dan keyin nuqta-vergul qo'yilmaydi! Masalan `int main();` yozilsa, dastur ishlamaydi.",
                    "Nuqta-vergulni unutish: Buyruq oxirida ';' qolib ketsa, kompilyator keyingi qatorni ko'rsatib xatolik berishi mumkin."
                ],
                "theory": {
                    "formula": "Manba (.c/.cpp) -> Preprocessor (#include) -> Compiler -> Linker -> Executable (.exe)",
                    "points": [
                        "stdio.h: Standard Input Output Header.",
                        "iostream: Input Output Stream."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: Maxsus formatlovchi belgilar (Escape Sequences)",
                            "desc": "Matn ichida yangi qatorga o'tish, tabulyatsiya yoki maxsus belgilarni ekranga chiqarish vositalari.",
                            "headers": [
                                "Escape Belgi",
                                "Nomi / Tavsifi",
                                "Misol sintaksis",
                                "Ekranda ko'rinishi"
                            ],
                            "rows": [
                                [
                                    "<code>\\n</code>",
                                    "Yangi qator (New Line)",
                                    "<code>printf(\"Salom\\nDunyo\");</code>",
                                    "Salom va keyingi qatorda Dunyo"
                                ],
                                [
                                    "<code>\\t</code>",
                                    "Gorizontal Tabulyatsiya (Tab - 4 yoki 8 bo'sh joy)",
                                    "<code>printf(\"A\\tB\\tC\");</code>",
                                    "A    B    C"
                                ],
                                [
                                    "<code>\\\\</code>",
                                    "Teskari slesh belgisining o'zi (Backslash)",
                                    "<code>printf(\"C:\\\\fayllar\");</code>",
                                    "C:\\fayllar"
                                ],
                                [
                                    "<code>\\\"</code>",
                                    "Qo'shtirnoq belgisini matnda chiqarish",
                                    "<code>printf(\"Kitob \\\"O'tkan kunlar\\\"\");</code>",
                                    "Kitob \"O'tkan kunlar\""
                                ],
                                [
                                    "<code>\\0</code>",
                                    "Satr tugash belgisi (Null-terminator)",
                                    "<code>char satr[] = \"A\\0B\";</code>",
                                    "Faqat A ko'rinadi (satr tugaydi)"
                                ],
                                [
                                    "<code>\\a</code>",
                                    "Ogohlantirish signali (Beep ovozi)",
                                    "<code>printf(\"\\a\");</code>",
                                    "Tizim qisqa ovoz chiqaradi"
                                ],
                                [
                                    "<code>\\r</code>",
                                    "Karetkani satr boshiga qaytarish",
                                    "<code>printf(\"Yuklanmoqda...\\rBajarildi\");</code>",
                                    "Bajarilmoqda ustiga yozadi"
                                ]
                            ]
                        },
                        {
                            "title": "2-Jadval: Konsolga chiqarish format spetsifikatorlari (Format Specifiers)",
                            "desc": "printf va scanf funksiyalarida har bir toifadagi qiymatni to'g'ri o'qish va chop etish belgisi.",
                            "headers": [
                                "Spetsifikator",
                                "Ma'lumot toifasi",
                                "Tavsifi",
                                "Misol"
                            ],
                            "rows": [
                                [
                                    "<code>%d</code> yoki <code>%i</code>",
                                    "<code>int</code>",
                                    "O'nlik butun son",
                                    "<code>printf(\"%d\", 42);</code> ➔ 42"
                                ],
                                [
                                    "<code>%f</code>",
                                    "<code>float</code>",
                                    "Haqiqiy (kasr) son (6 xona aniqlikda)",
                                    "<code>printf(\"%.2f\", 3.1415);</code> ➔ 3.14"
                                ],
                                [
                                    "<code>%lf</code>",
                                    "<code>double</code>",
                                    "Ikki karra aniqlikdagi haqiqiy son",
                                    "<code>printf(\"%.4lf\", 2.71828);</code> ➔ 2.7183"
                                ],
                                [
                                    "<code>%c</code>",
                                    "<code>char</code>",
                                    "Yakka belgi (bitta harf yoki belgi)",
                                    "<code>printf(\"%c\", 'A');</code> ➔ A"
                                ],
                                [
                                    "<code>%s</code>",
                                    "<code>char[]</code> / satr",
                                    "Belgilar massivi (matn)",
                                    "<code>printf(\"%s\", \"KIUT\");</code> ➔ KIUT"
                                ],
                                [
                                    "<code>%p</code>",
                                    "Ko'rsatkich (Pointer)",
                                    "Operativ xotira (RAM) manzili (Hex)",
                                    "<code>printf(\"%p\", &son);</code> ➔ 0x7ffd5a9c"
                                ],
                                [
                                    "<code>%x</code> / <code>%X</code>",
                                    "<code>unsigned int</code>",
                                    "O'n oltilik sanoq sistemasi (Hex)",
                                    "<code>printf(\"%x\", 255);</code> ➔ ff"
                                ],
                                [
                                    "<code>%o</code>",
                                    "<code>unsigned int</code>",
                                    "Sakkizlik sanoq sistemasi (Octal)",
                                    "<code>printf(\"%o\", 64);</code> ➔ 100"
                                ]
                            ]
                        }
                    ]
                }
            },
            {
                "id": "sub_4_2",
                "title": {
                    "uz": "Kiritish amallari: scanf va cin, manzil belgisi (&)",
                    "en": "Input Operations: scanf & cin, Address-of (&)",
                    "ru": "Ввод данных: scanf и cin, знак адреса (&)"
                },
                "desc": {
                    "uz": "Foydalanuvchi bilan muloqot: klaviaturadan sonlar va belgilarni o'qish. C tilida `scanf` da nega `&` belgisi shart, C++ dagi `cin >>` dan qanday farq qiladi?",
                    "en": "Interactive keyboard input. Why C requires & (address-of) in scanf and how C++ cin streamlines input.",
                    "ru": "Интерактивный ввод. Зачем нужен знак & в scanf и потоковый ввод cin в C++."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Foydalanuvchi klaviaturada son kiritganda, `scanf` o'sha sonni xotiradagi o'zgaruvchi manziliga borib yozishi kerak. Agar `&` qo'yilmasa, dastur begona manzilga yozishga urinib darhol qulaydi (Segmentation Fault)!",
                    "en": "Why is it needed? scanf needs the exact memory address (&) to store input values. Forgetting & crashes the program.",
                    "ru": "Зачем это нужно? scanf требует точный адрес переменной для сохранения введенного числа."
                },
                "examples": [
                    {
                        "name": "1-Misol: Ikkita sonni kiritib yig'indisini hisoblash",
                        "desc": "Klaviaturadan ikkita sonni o'qib, ularni qo'shish.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int son1, son2;\n\n    printf(\"Ikkita butun son kiriting (masalan 15 va 25):\\n\");\n    // scanf da o'zgaruvchi oldiga & belgisi qo'yiladi!\n    scanf(\"%d %d\", &son1, &son2);\n\n    int yigindi = son1 + son2;\n    printf(\"Natija: %d + %d = %d\\n\", son1, son2, yigindi);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int son1, son2;\n\n    cout << \"Ikkita butun son kiriting (masalan 15 va 25):\" << endl;\n    cin >> son1 >> son2; // & belgisi shart emas, toifa avtomatik olinadi\n\n    int yigindi = son1 + son2;\n    cout << \"Natija: \" << son1 << \" + \" << son2 << \" = \" << yigindi << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`scanf(\"%d %d\", &son1, &son2);` — `%d` butun son kutadi, `&son1` esa o'sha sonni aynan `son1` ning xotira manziliga borib yozishini bildiradi.",
                            "`cin >> son1 >> son2;` — C++ da oqim operatori xotira manzillarini o'zi boshqaradi, `&` qo'yish talab qilinmaydi."
                        ],
                        "terminalOutput": "Ikkita butun son kiriting (masalan 15 va 25):\n15 25\nNatija: 15 + 25 = 40"
                    }
                ],
                "pitfalls": [
                    "Oddiy sonli o'zgaruvchilarda `scanf(\"%d\", son1);` deb yozish — `&` unutilganligi sababli dasturni 'Crash' qiladi.",
                    "Satr massivlarida esa `&` qo'yilmaydi: `scanf(\"%s\", ism);`, chunki massiv nomi o'zi xotira manzilidir."
                ],
                "theory": {
                    "formula": "scanf(\"%format\", &variable); vs std::cin >> variable;",
                    "points": [
                        "%d (int), %f (float), %lf (double), %c (char), %s (string)."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_05",
        "num": 5,
        "title": {
            "uz": "5. Ma'lumot turlari & O'zgaruvchilar",
            "en": "5. Data Types & Variables",
            "ru": "5. Типы данных и переменные"
        },
        "shortTitle": {
            "uz": "5. Ma'lumot turlari",
            "en": "5. Data Types",
            "ru": "5. Типы данных"
        },
        "icon": "📦",
        "subtopics": [
            {
                "id": "sub_5_1",
                "title": {
                    "uz": "Primitiv turlar, xotira hajmlari va Konstantalar",
                    "en": "Primitive Types, Memory Sizes & Constants",
                    "ru": "Примитивные типы, размеры памяти и константы"
                },
                "desc": {
                    "uz": "O'zgaruvchi — qiymat saqlash uchun operativ xotiradan (RAM) ajratilgan nomli maydon. C/C++ da toifalar: int, float, double, char, bool.",
                    "en": "Variables are named memory locations. Core types: int, float, double, char, bool.",
                    "ru": "Переменные — именованные области памяти: int, float, double, char, bool."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? To'g'ri toifani tanlash xotirani tejaydi va hisoblashda kasr qismning yo'qolib ketishining oldini oladi.",
                    "en": "Prevents memory bloat and calculation truncation bugs.",
                    "ru": "Экономит ОЗУ и предотвращает потерю точности."
                },
                "examples": [
                    {
                        "name": "1-Misol: Barcha asosiy toifalar bilan ishlash",
                        "desc": "int, double, char, bool va const e'lon qilish.",
                        "codeC": "#include <stdio.h>\n#include <stdbool.h> // bool toifasi uchun\n\nint main() {\n    int yosh = 19;\n    double ortachaBaho = 4.85;\n    char guruh = 'A';\n    bool stipendiya = true;\n\n    const double PI = 3.14159; // O'zgarmas son\n\n    printf(\"Yosh: %d\\n\", yosh);\n    printf(\"O'rtacha baho: %.2f\\n\", ortachaBaho);\n    printf(\"Guruh: %c\\n\", guruh);\n    printf(\"Stipendiya: %s\\n\", stipendiya ? \"Bor\" : \"Yo'q\");\n    printf(\"PI o'zgarmasi: %.5f\\n\", PI);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int yosh = 19;\n    double ortachaBaho = 4.85;\n    char guruh = 'A';\n    bool stipendiya = true;\n\n    const double PI = 3.14159;\n\n    cout << \"Yosh: \" << yosh << endl;\n    cout << \"O'rtacha baho: \" << ortachaBaho << endl;\n    cout << \"Guruh: \" << guruh << endl;\n    cout << \"Stipendiya: \" << (stipendiya ? \"Bor\" : \"Yo'q\") << endl;\n    cout << \"PI o'zgarmasi: \" << PI << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`int` — 4 baytli butun son (-2 milliarddan +2 milliardgacha).",
                            "`double` — 8 baytli yuqori aniqlikdagi kasr son.",
                            "`const` — O'zgarmas qiymat, uni dastur davomida o'zgartirib bo'lmaydi."
                        ],
                        "terminalOutput": "Yosh: 19\nO'rtacha baho: 4.85\nGuruh: A\nStipendiya: Bor\nPI o'zgarmasi: 3.14159"
                    },
                    {
                        "name": "2-Misol: Toifalarni o'zgartirish (Type Casting)",
                        "desc": "Butun sonli bo'linishda kasr qismni saqlab qolish.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int umumiyBall = 19;\n    int fanlarSoni = 4;\n\n    // Xato usul: 19 / 4 = 4 bo'lib qoladi!\n    double xatoOrtacha = umumiyBall / fanlarSoni;\n\n    // To'g'ri usul: (double) bilan casting qilish\n    double togriOrtacha = (double)umumiyBall / fanlarSoni;\n\n    printf(\"Xato o'rtacha:  %.2f\\n\", xatoOrtacha);\n    printf(\"To'g'ri o'rtacha: %.2f\\n\", togriOrtacha);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int umumiyBall = 19;\n    int fanlarSoni = 4;\n\n    double togriOrtacha = static_cast<double>(umumiyBall) / fanlarSoni;\n    cout << \"To'g'ri o'rtacha: \" << togriOrtacha << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Ikkita butun son (`int / int`) bo'linganda kasr qism tashlab yuboriladi!",
                            "`(double)umumiyBall` ifodasi sonni vaqtincha kasrga aylantiradi va 4.75 natijasini beradi."
                        ],
                        "terminalOutput": "Xato o'rtacha:  4.00\nTo'g'ri o'rtacha: 4.75"
                    }
                ],
                "pitfalls": [
                    "Eng mashhur talaba xatosi: `double res = 5 / 2;` yozish. Natija 2.0 chiqadi, 2.5 emas!"
                ],
                "theory": {
                    "formula": "char: 1 bayt, int: 4 bayt, float: 4 bayt, double: 8 bayt.",
                    "points": [
                        "Signed: Musbat va manfiy sonlar.",
                        "Unsigned: Faqat musbat sonlar (diapazon 2 barobar kattaroq)."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: C va C++ Asosiy ma'lumot turlari (Primitive Data Types)",
                            "desc": "Xotira o'lchami kompyuter arxitekturasi va tizimiga (32/64-bit) bog'liq.",
                            "headers": [
                                "Toifa (Type)",
                                "Xotira hajmi",
                                "Diapazoni (Qiymat chegarasi)",
                                "Format",
                                "Tavsifi"
                            ],
                            "rows": [
                                [
                                    "<code>char</code>",
                                    "1 bayt (8 bit)",
                                    "-128 dan 127 gacha (yoki 0..255)",
                                    "<code>%c</code>",
                                    "Yakka belgi yoki kichik butun son"
                                ],
                                [
                                    "<code>short int</code>",
                                    "2 bayt (16 bit)",
                                    "-32,768 dan 32,767 gacha",
                                    "<code>%hd</code>",
                                    "Kichikroq butun sonlar"
                                ],
                                [
                                    "<code>int</code>",
                                    "4 bayt (32 bit)",
                                    "-2,147,483,648 dan 2,147,483,647 gacha",
                                    "<code>%d</code>",
                                    "Standart butun sonlar toifasi"
                                ],
                                [
                                    "<code>long long</code>",
                                    "8 bayt (64 bit)",
                                    "&plusmn;9.22 &times; 10<sup>18</sup> gacha",
                                    "<code>%lld</code>",
                                    "Juda katta butun sonlar"
                                ],
                                [
                                    "<code>float</code>",
                                    "4 bayt (32 bit)",
                                    "~7 ta belgi aniqlikdagi kasr son",
                                    "<code>%f</code>",
                                    "Oddiy haqiqiy sonlar"
                                ],
                                [
                                    "<code>double</code>",
                                    "8 bayt (64 bit)",
                                    "~15-17 ta belgi aniqlikdagi kasr son",
                                    "<code>%lf</code>",
                                    "Yuqori aniqlikdagi haqiqiy sonlar"
                                ],
                                [
                                    "<code>bool</code>",
                                    "1 bayt (8 bit)",
                                    "true (1) yoki false (0)",
                                    "<code>%d</code>",
                                    "Mantiqiy toifa (C da stdbool.h)"
                                ]
                            ]
                        }
                    ]
                }
            }
        ]
    },
    {
        "id": "module_06",
        "num": 6,
        "title": {
            "uz": "6. Amal operatorlari & Matematik/Trigonometrik funksiyalar",
            "en": "6. Operators & Math/Trigonometric Functions",
            "ru": "6. Операторы и математические/тригонометрические функции"
        },
        "shortTitle": {
            "uz": "6. Amal operatorlari & Math",
            "en": "6. Operators & Math",
            "ru": "6. Операторы и Math"
        },
        "icon": "⚡",
        "subtopics": [
            {
                "id": "sub_6_1",
                "title": {
                    "uz": "Arifmetik, Solishtirish, Mantiqiy va Inkrement operatorlar",
                    "en": "Arithmetic, Relational, Logical & Increment",
                    "ru": "Арифметические, логические и инкремент"
                },
                "desc": {
                    "uz": "Hisob-kitoblar va shartlarni tekshirish vositalari: +, -, *, /, % (qoldiq), ==, !=, <, >, && (va), || (yoki), ! (inkor), hamda ternary (? :).",
                    "en": "Core computational operators: arithmetic, modulo (%), relational, logical, and ternary (? :).",
                    "ru": "Операторы вычислений: арифметика, остаток (%), логика и тернарный оператор."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Masalan, `son % 2` orqali juft-toqlikni, `a > b ? a : b` orqali esa 1 qatorda kattasini topish mumkin.",
                    "en": "Essential for conditional evaluation and fast decision-making logic.",
                    "ru": "Фундамент алгоритмов и принятия решений в коде."
                },
                "examples": [
                    {
                        "name": "1-Misol: Qoldiq (%) va Inkrement (++a va a++) farqi",
                        "desc": "Postfiks va prefiks inkrement amallari hamda ternary operatori.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a = 5;\n\n    printf(\"Boshlang'ich a: %d\\n\", a);\n    printf(\"Postfiks (a++):  %d (avval ishlatadi, keyin oshiradi)\\n\", a++);\n    printf(\"Hozirgi a:       %d\\n\", a);\n    printf(\"Prefiks (++a):   %d (avval oshiradi, keyin ishlatadi)\\n\", ++a);\n\n    // Qoldiq amali\n    int son = 17;\n    printf(\"\\n17 %% 5 = %d (qoldiq)\\n\", son % 5);\n\n    // Ternary operator\n    int yosh = 20;\n    printf(\"Holat: %s\\n\", (yosh >= 18) ? \"Katta yoshli\" : \"Kichik yoshli\");\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 5;\n    cout << \"Postfiks: \" << a++ << \", hozir: \" << a << endl;\n    cout << \"Prefiks:  \" << ++a << endl;\n\n    int yosh = 20;\n    cout << \"Holat: \" << ((yosh >= 18) ? \"Katta yoshli\" : \"Kichik yoshli\") << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`a++` — avval `a` ning eski qiymatini chiqaradi, keyin 1 qo'shadi.",
                            "`++a` — avval qiymatni 1 ga oshiradi, keyin yangi qiymatni chiqaradi.",
                            "`(shart) ? ifoda1 : ifoda2` — agar shart rost bo'lsa ifoda1, aks holda ifoda2 ni tanlaydi."
                        ],
                        "terminalOutput": "Boshlang'ich a: 5\nPostfiks (a++):  5 (avval ishlatadi, keyin oshiradi)\nHozirgi a:       6\nPrefiks (++a):   7 (avval oshiradi, keyin ishlatadi)\n\n17 % 5 = 2 (qoldiq)\nHolat: Katta yoshli"
                    }
                ],
                "pitfalls": [
                    "Tenglikni tekshirish `==` o'rniga adashib `=` yozilsa, o'zgaruvchi qiymati o'zgarib ketadi!",
                    "Nolga bo'lish (`x / 0` yoki `x % 0`) dasturni birdaniga qulatadi."
                ],
                "theory": {
                    "formula": "Operator prioriteti: () -> ++/-- -> */% -> +/- -> <,<=,>,>= -> ==,!= -> && -> || -> ?: -> =",
                    "points": [
                        "Short-circuit: A && B da agar A yolg'on bo'lsa, B hisoblab o'tirilmaydi."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: Arifmetik amallar jadvali (Arifmetik operatorlar)",
                            "desc": "Izoh: Butun sonlarni bo'lganda natija butun son chiqadi (9 / 5 = 1). Haqiqiy natija kerak bo'lsa, maxrajga nuqta qo'yiladi (9 / 5.0 = 1.8). Qoldiq amali (%) faqat butun sonlar ustida bajariladi.",
                            "headers": [
                                "Operator",
                                "Vazifasi",
                                "Misol",
                                "Izoh / Natija"
                            ],
                            "rows": [
                                [
                                    "<code>+</code>",
                                    "Qo'shish (Addition)",
                                    "<code>a + b</code>",
                                    "<code>5 + 3 = 8</code>"
                                ],
                                [
                                    "<code>-</code>",
                                    "Ayirish (Subtraction)",
                                    "<code>a - b</code>",
                                    "<code>5 - 3 = 2</code>"
                                ],
                                [
                                    "<code>*</code>",
                                    "Ko'paytirish (Multiplication)",
                                    "<code>a * b</code>",
                                    "<code>5 * 3 = 15</code>"
                                ],
                                [
                                    "<code>/</code>",
                                    "Bo'lish (Division)",
                                    "<code>a / b</code>",
                                    "Butun: <code>9 / 5 = 1</code><br>Haqiqiy: <code>9 / 5.0 = 1.8</code>"
                                ],
                                [
                                    "<code>%</code>",
                                    "Qoldiq olish (Modulus)",
                                    "<code>a % b</code>",
                                    "<code>9 % 5 = 4</code>, <code>9 % 2 = 1</code>, <code>100 % 25 = 0</code>"
                                ]
                            ]
                        },
                        {
                            "title": "2-Jadval: Solishtirish (Taqqoslash) amallari jadvali",
                            "desc": "Ushbu operatorlar ikki qiymatni o'zaro taqqoslab, natijada doimo mantiqiy true (1) yoki false (0) qaytaradi.",
                            "headers": [
                                "Operator",
                                "Ma'nosi (Tavsifi)",
                                "Sintaksis misol",
                                "Qaytaradigan natijasi"
                            ],
                            "rows": [
                                [
                                    "<code>==</code>",
                                    "Tengmi? (Equal)",
                                    "<code>5 == 5</code>",
                                    "<code>1 (true)</code>"
                                ],
                                [
                                    "<code>!=</code>",
                                    "Teng emasmi? (Not equal)",
                                    "<code>5 != 3</code>",
                                    "<code>1 (true)</code>"
                                ],
                                [
                                    "<code>&gt;</code>",
                                    "Kattami? (Greater than)",
                                    "<code>7 &gt; 12</code>",
                                    "<code>0 (false)</code>"
                                ],
                                [
                                    "<code>&lt;</code>",
                                    "Kichikmi? (Less than)",
                                    "<code>4 &lt; 9</code>",
                                    "<code>1 (true)</code>"
                                ],
                                [
                                    "<code>&gt;=</code>",
                                    "Katta yoki tengmi?",
                                    "<code>5 &gt;= 5</code>",
                                    "<code>1 (true)</code>"
                                ],
                                [
                                    "<code>&lt;=</code>",
                                    "Kichik yoki tengmi?",
                                    "<code>6 &lt;= 3</code>",
                                    "<code>0 (false)</code>"
                                ]
                            ]
                        },
                        {
                            "title": "3-Jadval: Mantiqiy operatorlar va Haqiqiylik jadvali (Truth Table)",
                            "desc": "Mantiqiy operatorlar bir nechta shartlarni birlashtiradi yoki ularning qiymatini inkor qiladi.",
                            "headers": [
                                "Operator",
                                "Nomi",
                                "Tavsifi",
                                "Haqiqiylik qoidasi (Truth Table)"
                            ],
                            "rows": [
                                [
                                    "<code>&amp;&amp;</code>",
                                    "AND (Mantiqiy VA)",
                                    "Ikkala shart ham rost bo'lsa — true (1)",
                                    "<code>1 &amp;&amp; 1 ➔ 1</code><br><code>1 &amp;&amp; 0 ➔ 0</code><br><code>0 &amp;&amp; 0 ➔ 0</code>"
                                ],
                                [
                                    "<code>||</code>",
                                    "OR (Mantiqiy YOKI)",
                                    "Kamida bitta shart rost bo'lsa — true (1)",
                                    "<code>1 || 1 ➔ 1</code><br><code>1 || 0 ➔ 1</code><br><code>0 || 0 ➔ 0</code>"
                                ],
                                [
                                    "<code>!</code>",
                                    "NOT (Mantiqiy INKOR)",
                                    "Qiymatni teskarisiga o'giradi (0 ➔ 1, 1 ➔ 0)",
                                    "<code>!1 ➔ 0 (false)</code><br><code>!0 ➔ 1 (true)</code>"
                                ]
                            ]
                        },
                        {
                            "title": "4-Jadval: O'zlashtirish amallari jadvali (Assignment Operators)",
                            "desc": "O'zgaruvchiga yangi qiymat berish yoki joriy qiymat ustida tezkor amal bajarib o'zlashtirish.",
                            "headers": [
                                "Operator",
                                "Misol",
                                "Ekvivalent kengaytmasi",
                                "Natija (agar x = 5 bo'lsa)"
                            ],
                            "rows": [
                                [
                                    "<code>=</code>",
                                    "<code>x = 5</code>",
                                    "<code>x = 5</code>",
                                    "<code>x = 5</code>"
                                ],
                                [
                                    "<code>+=</code>",
                                    "<code>x += 3</code>",
                                    "<code>x = x + 3</code>",
                                    "<code>x = 8</code>"
                                ],
                                [
                                    "<code>-=</code>",
                                    "<code>x -= 2</code>",
                                    "<code>x = x - 2</code>",
                                    "<code>x = 3</code>"
                                ],
                                [
                                    "<code>*=</code>",
                                    "<code>x *= 4</code>",
                                    "<code>x = x * 4</code>",
                                    "<code>x = 20</code>"
                                ],
                                [
                                    "<code>/=</code>",
                                    "<code>x /= 2</code>",
                                    "<code>x = x / 2</code>",
                                    "<code>x = 2</code> (butun bo'lish)"
                                ],
                                [
                                    "<code>%=</code>",
                                    "<code>x %= 3</code>",
                                    "<code>x = x % 3</code>",
                                    "<code>x = 2</code> (qoldiq)"
                                ]
                            ]
                        },
                        {
                            "title": "5-Jadval: Inkrement va Dekrement qoidalari (++ va --)",
                            "desc": "Qisqa qoida: Oldin kelsa (prefix) — avval o'zgaradi, keyin ishlatiladi. Keyin kelsa (postfix) — avval ishlatiladi, keyin o'zgaradi.",
                            "headers": [
                                "Operator",
                                "Shakli",
                                "Nomi",
                                "Ishlash mexanizmi",
                                "Misol"
                            ],
                            "rows": [
                                [
                                    "<code>++</code>",
                                    "<code>++x</code>",
                                    "Prefix inkrement",
                                    "Avval x ning qiymati 1 ga oshadi, keyin yangi qiymat ishlatiladi",
                                    "<code>int b = ++a;</code> ➔ a ham, b ham 1 ga oshadi"
                                ],
                                [
                                    "<code>++</code>",
                                    "<code>x++</code>",
                                    "Postfix inkrement",
                                    "Avval x ning eski qiymati ishlatiladi, keyin qiymati 1 ga oshadi",
                                    "<code>int b = a++;</code> ➔ b ga eski qiymat o'tadi, a oshadi"
                                ],
                                [
                                    "<code>--</code>",
                                    "<code>--x</code>",
                                    "Prefix dekrement",
                                    "Avval x ning qiymati 1 ga kamayadi, keyin yangi qiymat ishlatiladi",
                                    "<code>int b = --a;</code> ➔ a ham, b ham 1 ga kamayadi"
                                ],
                                [
                                    "<code>--</code>",
                                    "<code>x--</code>",
                                    "Postfix dekrement",
                                    "Avval x ning eski qiymati ishlatiladi, keyin qiymati 1 ga kamayadi",
                                    "<code>int b = a--;</code> ➔ b ga eski qiymat o'tadi, a kamayadi"
                                ]
                            ]
                        }
                    ]
                }
            },
            {
                "id": "sub_6_2",
                "title": {
                    "uz": "Matematik va Trigonometrik funksiyalar (math.h / <cmath>)",
                    "en": "Math & Trigonometric Functions (math.h / <cmath>)",
                    "ru": "Математические и тригонометрические функции"
                },
                "desc": {
                    "uz": "Ildiz chiqarish (`sqrt`), daraja (`pow`), modul (`fabs`), yaxlitlash (`ceil`, `floor`, `round`), hamda trigonometrik funksiyalar: `sin`, `cos`, `tan`. Dasturlashda trigonometriya radianda hisoblanishini va gradusdan radianga o'tkazish qoidalarini o'rganamiz.",
                    "en": "Standard math: sqrt, pow, fabs, round, and trigonometry: sin, cos, tan with radian conversions.",
                    "ru": "Математика и тригонометрия: sqrt, pow, fabs, sin, cos, tan и перевод градусов в радианы."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Kompyuter o'yinlarida obyektning burchak ostida harakatlanishi (masalan, to'p otish trayektoriyasi), Pifagor teoremasi bo'yicha masofa topish, muhandislik va fizika hisob-kitoblari trigonometriksiz ishlamaydi.",
                    "en": "Essential for game physics (projectiles, angles), geometry, and engineering simulations.",
                    "ru": "Критично для физики игр (траектории, углы), геометрии и инженерных расчетов."
                },
                "examples": [
                    {
                        "name": "1-Misol: Daraja, Ildiz, Modul, Qoldiq, Yaxlitlash va Min/Max",
                        "desc": "pow, sqrt, cbrt, hypot, fabs, abs, fmod, remainder, ceil, floor, round, trunc, fmin, fmax funksiyalarining to'liq qo'llanilishi.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>   // abs() uchun\n#include <math.h>\n\nint main() {\n    // daraja va ildiz\n    printf(\"pow(2,3)       = %.0f\\n\", pow(2, 3));     // 8\n    printf(\"sqrt(9)        = %.0f\\n\", sqrt(9));       // 3\n    printf(\"cbrt(27)       = %.0f\\n\", cbrt(27));      // 3\n    printf(\"hypot(3,4)     = %.0f\\n\", hypot(3, 4));   // 5\n\n    // modul va qoldiq\n    printf(\"fabs(-7.5)     = %.1f\\n\", fabs(-7.5));    // 7.5\n    printf(\"abs(-7)        = %d\\n\", abs(-7));         // 7\n    printf(\"fmod(9,5)      = %.1f\\n\", fmod(9, 5));    // 4.0\n    printf(\"fmod(9.5,2)    = %.1f\\n\", fmod(9.5, 2));  // 1.5\n    printf(\"remainder(9,5) = %.1f\\n\", remainder(9, 5)); // -1.0\n\n    // yaxlitlash\n    printf(\"ceil(2.1)      = %.0f\\n\", ceil(2.1));     // 3\n    printf(\"floor(2.9)     = %.0f\\n\", floor(2.9));    // 2\n    printf(\"round(2.5)     = %.0f\\n\", round(2.5));    // 3\n    printf(\"trunc(2.9)     = %.0f\\n\", trunc(2.9));    // 2\n\n    // minimum / maksimum\n    printf(\"fmin(3,8)      = %.0f\\n\", fmin(3, 8));    // 3\n    printf(\"fmax(3,8)      = %.0f\\n\", fmax(3, 8));    // 8\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <cstdlib>\n#include <cmath>\nusing namespace std;\n\nint main() {\n    cout << \"pow(2,3)       = \" << pow(2, 3) << endl;\n    cout << \"sqrt(9)        = \" << sqrt(9) << endl;\n    cout << \"cbrt(27)       = \" << cbrt(27) << endl;\n    cout << \"hypot(3,4)     = \" << hypot(3, 4) << endl;\n\n    cout << \"fabs(-7.5)     = \" << fabs(-7.5) << endl;\n    cout << \"abs(-7)        = \" << abs(-7) << endl;\n    cout << \"fmod(9.5,2)    = \" << fmod(9.5, 2) << endl;\n\n    cout << \"ceil(2.1)      = \" << ceil(2.1) << endl;\n    cout << \"floor(2.9)     = \" << floor(2.9) << endl;\n    cout << \"round(2.5)     = \" << round(2.5) << endl;\n    cout << \"trunc(2.9)     = \" << trunc(2.9) << endl;\n\n    cout << \"fmin(3,8)      = \" << fmin(3, 8) << endl;\n    cout << \"fmax(3,8)      = \" << fmax(3, 8) << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`pow(2, 3)` — 2 ning 3-darajasi (2 * 2 * 2 = 8).",
                            "`hypot(3, 4)` — Pifagor teoremasi bo'yicha gipotenuza: sqrt(3^2 + 4^2) = 5.",
                            "`fabs(-7.5)` — Haqiqiy sonning moduli (| -7.5 | = 7.5).",
                            "`fmod(9.5, 2)` — Haqiqiy sonlar bo'linmasining qoldig'i (9.5 = 2*4 + 1.5).",
                            "`ceil` har doim yuqoriga, `floor` pastga, `round` esa 0.5 dan boshlab yaqin butunga yaxlitlaydi."
                        ],
                        "terminalOutput": "pow(2,3)       = 8\nsqrt(9)        = 3\ncbrt(27)       = 3\nhypot(3,4)     = 5\nfabs(-7.5)     = 7.5\nabs(-7)        = 7\nfmod(9,5)      = 4.0\nfmod(9.5,2)    = 1.5\nremainder(9,5) = -1.0\nceil(2.1)      = 3\nfloor(2.9)     = 2\nround(2.5)     = 3\ntrunc(2.9)     = 2\nfmin(3,8)      = 3\nfmax(3,8)      = 8"
                    },
                    {
                        "name": "2-Misol: Trigonometrik, Giperbolik, Eksponent va Logarifm",
                        "desc": "sin, cos, tan, asin, acos, atan, atan2, sinh, cosh, tanh, exp, log, log10, log2 funksiyalari.",
                        "codeC": "#include <stdio.h>\n#include <math.h>\n#define PI 3.14159265358979\n\nint main() {\n    // trigonometrik (radianlarda)\n    printf(\"sin(pi/2)   = %.4f\\n\", sin(PI / 2));    // 1.0000\n    printf(\"cos(0)      = %.4f\\n\", cos(0));         // 1.0000\n    printf(\"tan(pi/4)   = %.4f\\n\", tan(PI / 4));    // 1.0000\n    printf(\"asin(1)     = %.4f\\n\", asin(1));        // 1.5708\n    printf(\"acos(0)     = %.4f\\n\", acos(0));        // 1.5708\n    printf(\"atan(1)     = %.4f\\n\", atan(1));        // 0.7854\n    printf(\"atan2(2,3)  = %.4f\\n\", atan2(2, 3));    // 0.5880\n\n    // giperbolik\n    printf(\"sinh(1)     = %.4f\\n\", sinh(1));        // 1.1752\n    printf(\"cosh(1)     = %.4f\\n\", cosh(1));        // 1.5431\n    printf(\"tanh(1)     = %.4f\\n\", tanh(1));        // 0.7616\n    printf(\"asinh(1)    = %.4f\\n\", asinh(1));       // 0.8814\n    printf(\"acosh(2)    = %.4f\\n\", acosh(2));       // 1.3170\n    printf(\"atanh(0.5)  = %.4f\\n\", atanh(0.5));     // 0.5493\n\n    // eksponent va logarifm\n    printf(\"exp(1)      = %.4f\\n\", exp(1));         // 2.7183\n    printf(\"log(10)     = %.4f\\n\", log(10));        // 2.3026\n    printf(\"log10(1000) = %.4f\\n\", log10(1000));    // 3.0000\n    printf(\"log2(8)     = %.4f\\n\", log2(8));        // 3.0000\n    printf(\"expm1(1)    = %.4f\\n\", expm1(1));       // 1.7183\n    printf(\"log1p(1)    = %.4f\\n\", log1p(1));       // 0.6931\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\n#include <cmath>\nusing namespace std;\n\nconst double PI = 3.14159265358979;\n\nint main() {\n    cout << fixed << setprecision(4);\n\n    cout << \"sin(pi/2)   = \" << sin(PI / 2) << endl;\n    cout << \"cos(0)      = \" << cos(0) << endl;\n    cout << \"tan(pi/4)   = \" << tan(PI / 4) << endl;\n    cout << \"asin(1)     = \" << asin(1) << endl;\n    cout << \"atan2(2,3)  = \" << atan2(2, 3) << endl;\n\n    cout << \"sinh(1)     = \" << sinh(1) << endl;\n    cout << \"cosh(1)     = \" << cosh(1) << endl;\n\n    cout << \"exp(1)      = \" << exp(1) << endl;\n    cout << \"log(10)     = \" << log(10) << endl;\n    cout << \"log10(1000) = \" << log10(1000) << endl;\n    cout << \"log2(8)     = \" << log2(8) << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Barcha trigonometrik funksiyalar burchakni RADIANDA qabul qiladi. `PI / 2` radianda 90 gradus degani, `sin(90°) = 1.0`.",
                            "`exp(1)` — matematik o'zgarmas `e = 2.71828...` qiymatini beradi.",
                            "`log(x)` — natural logarifm ln(x). O'nlik logarifm uchun `log10(x)`, ikkilik uchun `log2(x)` ishlatiladi."
                        ],
                        "terminalOutput": "sin(pi/2)   = 1.0000\ncos(0)      = 1.0000\ntan(pi/4)   = 1.0000\nasin(1)     = 1.5708\nacos(0)     = 1.5708\natan(1)     = 0.7854\natan2(2,3)  = 0.5880\nsinh(1)     = 1.1752\ncosh(1)     = 1.5431\ntanh(1)     = 0.7616\nasinh(1)    = 0.8814\nacosh(2)    = 1.3170\natanh(0.5)  = 0.5493\nexp(1)      = 2.7183\nlog(10)     = 2.3026\nlog10(1000) = 3.0000\nlog2(8)     = 3.0000\nexpm1(1)    = 1.7183\nlog1p(1)    = 0.6931"
                    },
                    {
                        "name": "3-Misol: Maxsus tekshiruvlar va Belgini boshqarish",
                        "desc": "isnan, isinf, isfinite, copysign, signbit tekshiruvlari.",
                        "codeC": "#include <stdio.h>\n#include <math.h>\n\nint main() {\n    double nan_son = NAN;\n    double cheksiz = INFINITY;\n    double oddiy = 12.5;\n\n    // maxsus tekshiruvlar (0 yoki nolmas)\n    printf(\"isnan(NAN)        : %d\\n\", isnan(nan_son) != 0);    // 1\n    printf(\"isnan(12.5)       : %d\\n\", isnan(oddiy) != 0);      // 0\n    printf(\"isinf(INFINITY)   : %d\\n\", isinf(cheksiz) != 0);    // 1\n    printf(\"isfinite(12.5)    : %d\\n\", isfinite(oddiy) != 0);   // 1\n    printf(\"isfinite(INFINITY): %d\\n\", isfinite(cheksiz) != 0); // 0\n\n    // belgini boshqarish\n    printf(\"copysign(5, -1) = %.1f\\n\", copysign(5, -1));   // -5.0\n    printf(\"copysign(-5, 1) = %.1f\\n\", copysign(-5, 1));   // 5.0\n    printf(\"signbit(-3.2)   : %d\\n\", signbit(-3.2) != 0);  // 1\n    printf(\"signbit(3.2)    : %d\\n\", signbit(3.2) != 0);   // 0\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint main() {\n    double nan_son = NAN;\n    double cheksiz = INFINITY;\n    double oddiy = 12.5;\n\n    cout << \"isnan(NAN)        : \" << (isnan(nan_son) != 0) << endl;\n    cout << \"isnan(12.5)       : \" << (isnan(oddiy) != 0) << endl;\n    cout << \"isinf(INFINITY)   : \" << (isinf(cheksiz) != 0) << endl;\n    cout << \"isfinite(12.5)    : \" << (isfinite(oddiy) != 0) << endl;\n\n    cout << \"copysign(5, -1) = \" << copysign(5, -1) << endl;\n    cout << \"signbit(-3.2)   : \" << (signbit(-3.2) != 0) << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`NAN` (Not a Number) — 0/0 yoki sqrt(-1) kabi noaniq matematik amallar natijasi. `isnan(x)` sonning NaN ekanligini aniqlaydi.",
                            "`INFINITY` — Nolga bo'lish kabi amallar natijasidagi cheksizlik. `isinf(x)` cheksizlikni tekshiradi.",
                            "`copysign(x, y)` — x ning son qiymatiga y ning musbat/manfiy ishorasini biriktirib beradi.",
                            "`signbit(x)` — Son manfiy bo'lsa 1, musbat bo'lsa 0 qaytaradi."
                        ],
                        "terminalOutput": "isnan(NAN)        : 1\nisnan(12.5)       : 0\nisinf(INFINITY)   : 1\nisfinite(12.5)    : 1\nisfinite(INFINITY): 0\ncopysign(5, -1) = -5.0\ncopysign(-5, 1) = 5.0\nsignbit(-3.2)   : 1\nsignbit(3.2)    : 0"
                    }
                ],
                "pitfalls": [
                    "Eng asosiy xato: `sin(30)` deb to'g'ridan-to'g'ri yozish! Har doim burchakni `rad = gradus * PI / 180.0` orqali radianga aylantirish shart.",
                    "Linuxda GCC orqali kompilyatsiya qilganda matematik kutubxona bayrog'ini qo'shish kerak bo'lishi mumkin: `gcc program.c -lm`."
                ],
                "theory": {
                    "formula": "radian = gradus * M_PI / 180.0; sin^2(x) + cos^2(x) = 1",
                    "points": [
                        "sin, cos, tan: Trigonometrik funksiyalar.",
                        "asin, acos, atan: Teskari trigonometrik (arksinus, arkkosinus) funksiyalari.",
                        "hypot(x, y): sqrt(x*x + y*y) ni hisoblovchi qulay standart funksiya."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: Trigonometrik funksiyalar (radianlarda! math.h / <cmath>)",
                            "desc": "DIQQAT: C va C++ da barcha trigonometrik funksiyalar burchakni RADIANDA qabul qiladi! Burchakni radianga o'tkazish formulasi: rad = gradus * M_PI / 180.0",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol chaqirish",
                                "Natijasi"
                            ],
                            "rows": [
                                [
                                    "<code>sin(x)</code>",
                                    "Sinus (x burchak radianda)",
                                    "<code>sin(PI / 2)</code>",
                                    "<code>1.0000</code>"
                                ],
                                [
                                    "<code>cos(x)</code>",
                                    "Kosinus (x burchak radianda)",
                                    "<code>cos(0)</code>",
                                    "<code>1.0000</code>"
                                ],
                                [
                                    "<code>tan(x)</code>",
                                    "Tangens (x burchak radianda)",
                                    "<code>tan(PI / 4)</code>",
                                    "<code>1.0000</code>"
                                ],
                                [
                                    "<code>asin(x)</code>",
                                    "Arksinus ([-1, 1] oraliqda)",
                                    "<code>asin(1)</code>",
                                    "<code>1.5708 (&pi;/2)</code>"
                                ],
                                [
                                    "<code>acos(x)</code>",
                                    "Arkkosinus ([-1, 1] oraliqda)",
                                    "<code>acos(0)</code>",
                                    "<code>1.5708 (&pi;/2)</code>"
                                ],
                                [
                                    "<code>atan(x)</code>",
                                    "Arktangens (-&infin;, +&infin;)",
                                    "<code>atan(1)</code>",
                                    "<code>0.7854 (&pi;/4)</code>"
                                ],
                                [
                                    "<code>atan2(y, x)</code>",
                                    "Arktangens (y/x nisbati orqali chorakni ham aniqlaydi)",
                                    "<code>atan2(2, 3)</code>",
                                    "<code>0.5880</code>"
                                ]
                            ]
                        },
                        {
                            "title": "2-Jadval: Giperbolik funksiyalar (sinh, cosh, tanh)",
                            "desc": "Fizika, to'lqinlar harakati, zanjir chizig'i va muhandislik hisoblarida keng qo'llaniladi.",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol chaqirish",
                                "Natijasi"
                            ],
                            "rows": [
                                [
                                    "<code>sinh(x)</code>",
                                    "Giperbolik sinus: (e^x - e^-x) / 2",
                                    "<code>sinh(1)</code>",
                                    "<code>1.1752</code>"
                                ],
                                [
                                    "<code>cosh(x)</code>",
                                    "Giperbolik kosinus: (e^x + e^-x) / 2",
                                    "<code>cosh(1)</code>",
                                    "<code>1.5431</code>"
                                ],
                                [
                                    "<code>tanh(x)</code>",
                                    "Giperbolik tangens: sinh(x) / cosh(x)",
                                    "<code>tanh(1)</code>",
                                    "<code>0.7616</code>"
                                ],
                                [
                                    "<code>asinh(x)</code>",
                                    "Teskari giperbolik sinus",
                                    "<code>asinh(1)</code>",
                                    "<code>0.8814</code>"
                                ],
                                [
                                    "<code>acosh(x)</code>",
                                    "Teskari giperbolik kosinus (x &ge; 1)",
                                    "<code>acosh(2)</code>",
                                    "<code>1.3170</code>"
                                ],
                                [
                                    "<code>atanh(x)</code>",
                                    "Teskari giperbolik tangens (|x| &lt; 1)",
                                    "<code>atanh(0.5)</code>",
                                    "<code>0.5493</code>"
                                ]
                            ]
                        },
                        {
                            "title": "3-Jadval: Eksponent va Logarifm funksiyalari (exp, log, log10, log2)",
                            "desc": "Eksponensial o'sish, radioaktiv parchalanish, moliya va algoritmlar murakkabligini tahlil qilish.",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol chaqirish",
                                "Natijasi"
                            ],
                            "rows": [
                                [
                                    "<code>exp(x)</code>",
                                    "Eksponent (e sonining x-darajasi, e^x)",
                                    "<code>exp(1)</code>",
                                    "<code>2.7183</code>"
                                ],
                                [
                                    "<code>log(x)</code>",
                                    "Natural logarifm (ln x, asosi e = 2.71828)",
                                    "<code>log(10)</code>",
                                    "<code>2.3026</code>"
                                ],
                                [
                                    "<code>log10(x)</code>",
                                    "O'nlik logarifm (log10 x)",
                                    "<code>log10(1000)</code>",
                                    "<code>3.0000</code>"
                                ],
                                [
                                    "<code>log2(x)</code>",
                                    "Ikkilik logarifm (log2 x)",
                                    "<code>log2(8)</code>",
                                    "<code>3.0000</code>"
                                ],
                                [
                                    "<code>expm1(x)</code>",
                                    "e^x - 1 (juda kichik x larda yuqori aniqlikda)",
                                    "<code>expm1(1)</code>",
                                    "<code>1.7183</code>"
                                ],
                                [
                                    "<code>log1p(x)</code>",
                                    "ln(1 + x) (nolga yaqin x larda aniq hisob)",
                                    "<code>log1p(1)</code>",
                                    "<code>0.6931</code>"
                                ]
                            ]
                        },
                        {
                            "title": "4-Jadval: Daraja, Ildiz, Modul va Qoldiq funksiyalari",
                            "desc": "Asosiy algebraik operatsiyalar uchun qulay standart funksiyalar to'plami.",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol chaqirish",
                                "Natijasi"
                            ],
                            "rows": [
                                [
                                    "<code>pow(a, b)</code>",
                                    "a ning b-darajasi (a^b)",
                                    "<code>pow(2, 3)</code>",
                                    "<code>8.0</code>"
                                ],
                                [
                                    "<code>sqrt(x)</code>",
                                    "Kvadrat ildiz (&radic;x, x &ge; 0)",
                                    "<code>sqrt(9)</code>",
                                    "<code>3.0</code>"
                                ],
                                [
                                    "<code>cbrt(x)</code>",
                                    "Kub ildiz (&#8731;x)",
                                    "<code>cbrt(27)</code>",
                                    "<code>3.0</code>"
                                ],
                                [
                                    "<code>hypot(x, y)</code>",
                                    "To'g'ri burchakli uchburchak gipotenuzasi: &radic;(x&sup2; + y&sup2;)",
                                    "<code>hypot(3, 4)</code>",
                                    "<code>5.0</code>"
                                ],
                                [
                                    "<code>fabs(x)</code>",
                                    "Haqiqiy (float/double) son moduli (|x|)",
                                    "<code>fabs(-7.5)</code>",
                                    "<code>7.5</code>"
                                ],
                                [
                                    "<code>abs(x)</code>",
                                    "Butun (int) son moduli (|x|, &lt;stdlib.h&gt;)",
                                    "<code>abs(-7)</code>",
                                    "<code>7</code>"
                                ],
                                [
                                    "<code>fmod(x, y)</code>",
                                    "Haqiqiy sonlar bo'linmasi qoldig'i (float/double)",
                                    "<code>fmod(9.5, 2)</code>",
                                    "<code>1.5</code>"
                                ],
                                [
                                    "<code>remainder(x, y)</code>",
                                    "IEEE standart qoldig'i (eng yaqin butunga nisbatan)",
                                    "<code>remainder(9, 5)</code>",
                                    "<code>-1.0</code>"
                                ]
                            ]
                        },
                        {
                            "title": "5-Jadval: Yaxlitlash (Rounding) va Min/Max funksiyalari",
                            "desc": "Kasr sonlarni butun songa keltirish va ikki sondan eng kattasi yoki kichigini tanlash.",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol chaqirish",
                                "Natijasi"
                            ],
                            "rows": [
                                [
                                    "<code>ceil(x)</code>",
                                    "Shiftga qarab (yuqoriga, katta butunga) yaxlitlash",
                                    "<code>ceil(2.1)</code>",
                                    "<code>3.0</code>"
                                ],
                                [
                                    "<code>floor(x)</code>",
                                    "Polga qarab (pastga, kichik butunga) yaxlitlash",
                                    "<code>floor(2.9)</code>",
                                    "<code>2.0</code>"
                                ],
                                [
                                    "<code>round(x)</code>",
                                    "Eng yaqin butun songa yaxlitlash (0.5 dan boshlab tepaga)",
                                    "<code>round(2.5)</code>",
                                    "<code>3.0</code>"
                                ],
                                [
                                    "<code>trunc(x)</code>",
                                    "Kasr qismini shunchaki kesib tashlash (nolga qarab)",
                                    "<code>trunc(2.9)</code>",
                                    "<code>2.0</code>"
                                ],
                                [
                                    "<code>fmin(a, b)</code>",
                                    "Ikkita sondan kichigini topish",
                                    "<code>fmin(3, 8)</code>",
                                    "<code>3.0</code>"
                                ],
                                [
                                    "<code>fmax(a, b)</code>",
                                    "Ikkita sondan kattasini topish",
                                    "<code>fmax(3, 8)</code>",
                                    "<code>8.0</code>"
                                ]
                            ]
                        },
                        {
                            "title": "6-Jadval: Maxsus tekshiruvlar va Belgini boshqarish",
                            "desc": "Nolga bo'lish (INFINITY), noto'g'ri amal (NAN - Not a Number) va son ishorasini boshqarish.",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol chaqirish",
                                "Natijasi"
                            ],
                            "rows": [
                                [
                                    "<code>isnan(x)</code>",
                                    "Son emasligini (NaN) tekshiradi (0 yoki 1)",
                                    "<code>isnan(NAN)</code>",
                                    "<code>1 (rost)</code>"
                                ],
                                [
                                    "<code>isinf(x)</code>",
                                    "Cheksizlikka tengligini (&infin;) tekshiradi",
                                    "<code>isinf(INFINITY)</code>",
                                    "<code>1 (rost)</code>"
                                ],
                                [
                                    "<code>isfinite(x)</code>",
                                    "Chekli (normal) sonligini tekshiradi",
                                    "<code>isfinite(12.5)</code>",
                                    "<code>1 (rost)</code>"
                                ],
                                [
                                    "<code>copysign(x, y)</code>",
                                    "x ning moduliga y ning ishorasini biriktiradi",
                                    "<code>copysign(5, -1)</code>",
                                    "<code>-5.0</code>"
                                ],
                                [
                                    "<code>signbit(x)</code>",
                                    "Sonning manfiy ekanligini (ishora bitini) tekshiradi",
                                    "<code>signbit(-3.2)</code>",
                                    "<code>1 (rost)</code>"
                                ]
                            ]
                        }
                    ]
                }
            }
        ]
    },
    {
        "id": "module_07",
        "num": 7,
        "title": {
            "uz": "7. Shart operatorlari (if, switch)",
            "en": "7. Conditionals (if, switch)",
            "ru": "7. Условные операторы (if, switch)"
        },
        "shortTitle": {
            "uz": "7. Shart operatorlari",
            "en": "7. Conditionals",
            "ru": "7. Условия"
        },
        "icon": "🔀",
        "subtopics": [
            {
                "id": "sub_7_1",
                "title": {
                    "uz": "Tarmoqlanish: if, else if, else va Ichma-ich (Nested If) shartlari",
                    "en": "Branching: if, else if, else & Nested If Statements",
                    "ru": "Ветвление: if, else if, else и Вложенные (Nested) условия"
                },
                "desc": {
                    "uz": "Shart operatorlari dasturning bajarilish yo'nalishini ma'lum mantiqiy mezonlarga asosan o'zgartiradi. Agar bir nechta shartlar ketma-ket yoki ichma-ich tekshirilishi kerak bo'lsa, 'else if' va 'Nested if' (ichma-ich if) konstruksiyalaridan foydalaniladi.",
                    "en": "Conditional structures direct code execution. Nested ifs evaluate hierarchical sub-conditions within outer blocks.",
                    "ru": "Условные операторы управляют потоком выполнения. Вложенные if позволяют проверять иерархические условия."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Real dunyoda qarorlar ko'pincha bosqichma-bosqich tekshiriladi. Masalan, bankomatda avval 'Karta to'g'rimi?' tekshiriladi, FAQAT to'g'ri bo'lsagina ichki 'PIN-kod to'g'rimi?' shartiga o'tiladi. Agar karta noto'g'ri bo'lsa, PIN-kodni tekshirib o'tirishning hojati yo'q. Bu aynan Ichma-ich (Nested) if mantiqidir.",
                    "en": "Real systems require multi-level validation: first verify account existence, then verify password. That is nested if logic.",
                    "ru": "Реальные системы проверяют условия поэтапно: сначала логин, затем пароль."
                },
                "examples": [
                    {
                        "name": "1-Misol: if - else if - else (Talaba reyting bahosini aniqlash)",
                        "desc": "Talaba to'plagan balli asosida 'A', 'B', 'C', 'D' yoki 'F' baholarini chiqaruvchi ko'p tarmoqli tekshiruv.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int ball = 85;\n\n    printf(\"Talabaning to'plagan bali: %d\\n\", ball);\n\n    // Ko'p tarmoqli shart zanjiri\n    if (ball >= 90) {\n        printf(\"Baho: A (A'lo)\\n\");\n    } else if (ball >= 80) {\n        printf(\"Baho: B (Yaxshi)\\n\");\n    } else if (ball >= 70) {\n        printf(\"Baho: C (Qoniqarli)\\n\");\n    } else if (ball >= 60) {\n        printf(\"Baho: D (Yetarli)\\n\");\n    } else {\n        printf(\"Baho: F (Qoniqarsiz - Yiqildi)\\n\");\n    }\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int ball = 85;\n\n    cout << \"Talaba bali: \" << ball << endl;\n\n    if (ball >= 90) {\n        cout << \"Baho: A (A'lo)\" << endl;\n    } else if (ball >= 80) {\n        cout << \"Baho: B (Yaxshi)\" << endl;\n    } else if (ball >= 70) {\n        cout << \"Baho: C (Qoniqarli)\" << endl;\n    } else if (ball >= 60) {\n        cout << \"Baho: D (Yetarli)\" << endl;\n    } else {\n        cout << \"Baho: F (Qoniqarsiz)\" << endl;\n    }\n\n    return 0;\n}",
                        "explanation": [
                            "Shartlar yuqoridan pastga qarab tekshiriladi.",
                            "85 soni `ball >= 90` da yolg'on, ammo `ball >= 80` da rost bo'lgani uchun darhol 'B (Yaxshi)' bajariladi va qolgan barcha `else if` lar tashlab ketiladi."
                        ],
                        "terminalOutput": "Talabaning to'plagan bali: 85\nBaho: B (Yaxshi)"
                    },
                    {
                        "name": "2-Misol: Ichma-ich (Nested If) — Foydalanuvchi va Parol autentifikatsiyasi",
                        "desc": "Bosqichma-bosqich tekshiruv: Tashqi if loginni tekshiradi, AGAR to'g'ri bo'lsa ichki if ga kirib parolni tekshiradi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int user_id = 101;  // Tizimdagi ID\n    int parol = 5577;   // Tizimdagi PIN-kod\n\n    int kiritilgan_id = 101;\n    int kiritilgan_parol = 5577;\n\n    printf(\"=== SHAXSIY KABINETGA KIRISH (NESTED IF) ===\\n\");\n\n    // 1-bosqich: Tashqi if (ID tekshiruvi)\n    if (kiritilgan_id == user_id) {\n        printf(\"[1-bosqich]: Foydalanuvchi ID topildi!\\n\");\n\n        // 2-bosqich: Ichki if (Nested If - Parol tekshiruvi)\n        if (kiritilgan_parol == parol) {\n            printf(\"[2-bosqich]: Parol to'g'ri! Tizimga xush kelibsiz!\\n\");\n        } else {\n            printf(\"[Xatolik]: Parol noto'g'ri kiritildi!\\n\");\n        }\n\n    } else {\n        // ID topilmasa, ichki if ga umuman kirmaydi!\n        printf(\"[Xatolik]: Bunday ID ga ega foydalanuvchi mavjud emas!\\n\");\n    }\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int user_id = 101;\n    int parol = 5577;\n\n    int kiritilgan_id = 101;\n    int kiritilgan_parol = 5577;\n\n    cout << \"=== SHAXSIY KABINETGA KIRISH (NESTED IF) ===\" << endl;\n\n    // Tashqi if\n    if (kiritilgan_id == user_id) {\n        cout << \"[1-bosqich]: ID topildi!\" << endl;\n\n        // Ichki (Nested) if\n        if (kiritilgan_parol == parol) {\n            cout << \"[2-bosqich]: Parol to'g'ri! Xush kelibsiz!\" << endl;\n        } else {\n            cout << \"[Xatolik]: Parol noto'g'ri!\" << endl;\n        }\n    } else {\n        cout << \"[Xatolik]: Foydalanuvchi topilmadi!\" << endl;\n    }\n\n    return 0;\n}",
                        "explanation": [
                            "<strong>Tashqi if</strong>: `kiritilgan_id == user_id` tekshiriladi. Agar noto'g'ri bo'lsa, 'Foydalanuvchi topilmadi' deyiladi va ichki parol tekshiruviga o'tib o'tirmaydi.",
                            "<strong>Ichki if</strong>: Faqat ID to'g'ri bo'lgan holatdagina ishga tushadi va parolni tekshiradi.",
                            "Bu tizim resurslarini tejaydi va xavfsizlik logikasini to'g'ri tashkil etadi."
                        ],
                        "terminalOutput": "=== SHAXSIY KABINETGA KIRISH (NESTED IF) ===\n[1-bosqich]: Foydalanuvchi ID topildi!\n[2-bosqich]: Parol to'g'ri! Tizimga xush kelibsiz!"
                    },
                    {
                        "name": "3-Misol: Ichma-ich (Nested If) orqali 3 ta sondan eng kattasini topish",
                        "desc": "Uchta sondan kattasini topishning klassik algoritmi: ikkita son solishtiriladi va g'olib chiqqan son uchinchi son bilan ichki if da bellashadi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a = 42;\n    int b = 88;\n    int c = 63;\n    int eng_katta;\n\n    printf(\"Uchta son berilgan: a = %d, b = %d, c = %d\\n\", a, b, c);\n\n    // Ichma-ich if orqali solishtirish daraxti\n    if (a >= b) {\n        // Agar a >= b bo'lsa, a bilan c solishtiriladi\n        if (a >= c) {\n            eng_katta = a;\n        } else {\n            eng_katta = c;\n        }\n    } else {\n        // Agar b > a bo'lsa, b bilan c solishtiriladi\n        if (b >= c) {\n            eng_katta = b;\n        } else {\n            eng_katta = c;\n        }\n    }\n\n    printf(\"Natija: Eng katta son = %d\\n\", eng_katta);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 42, b = 88, c = 63;\n    int eng_katta;\n\n    if (a >= b) {\n        if (a >= c) eng_katta = a;\n        else eng_katta = c;\n    } else {\n        if (b >= c) eng_katta = b;\n        else eng_katta = c;\n    }\n\n    cout << \"Sonlar: \" << a << \", \" << b << \", \" << c << endl;\n    cout << \"Eng kattasi: \" << eng_katta << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Avval `a >= b` tekshiriladi (`42 >= 88` ➔ FALSE).",
                            "Dastur darhol `else` tarmog'iga o'tadi va ichki `if (b >= c)` tekshiruviga kiradi (`88 >= 63` ➔ TRUE).",
                            "Natijada `eng_katta = b` ya'ni 88 aniqlanadi. Jami atigi 2 ta solishtirish bilan javob topildi."
                        ],
                        "terminalOutput": "Uchta son berilgan: a = 42, b = 88, c = 63\nNatija: Eng katta son = 88"
                    }
                ],
                "pitfalls": [
                    "Dangling Else xatosi: Agar `{ }` figurali qavslar qo'yilmasa, `else` adashib tashqi if ga emas, o'zidan oldingi ichki if ga birikib qoladi!",
                    "Tenglik tekshiruvida `if (x == 5)` o'rniga bitta `=` yozib `if (x = 5)` deb yuborish — bu shartni doimo ROST (1) qilib qo'yadi va x o'zgarib ketadi.",
                    "Nested if larni haddan tashqari ko'p (5-6 qavat) ichma-ich qilib yuborish 'Spaghetti code' ga olib keladi. Buni mantiqiy `&&` orqali soddalashtirish lozim."
                ],
                "theory": {
                    "formula": "if (shart1) { ... } else if (shart2) { ... } else { ... }",
                    "points": [
                        "Har doim eng qat'iy shartni birinchi yozish tavsiya etiladi."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: Shart operatorlarining asosiy sintaktik shakllari",
                            "desc": "Dasturchi masala murakkabligiga qarab mos shart konstruktsiyasini tanlaydi.",
                            "headers": [
                                "Shakli",
                                "Sintaksis shabloni",
                                "Tavsifi va qo'llanish o'rni"
                            ],
                            "rows": [
                                [
                                    "<strong>1. Oddiy if</strong>",
                                    "<code>if (shart) { ... }</code>",
                                    "Faqat shart rost bo'lganda amal bajariladi, aks holda o'tib ketiladi"
                                ],
                                [
                                    "<strong>2. if - else</strong>",
                                    "<code>if (shart) { ... } else { ... }</code>",
                                    "Ikkita muqobil yo'l: rost bo'lsa if bloki, yolg'on bo'lsa else bloki bajariladi"
                                ],
                                [
                                    "<strong>3. if - else if - else</strong>",
                                    "<code>if (sh1) { ... } else if (sh2) { ... } else { ... }</code>",
                                    "Bir nechta shartlarni ketma-ket tekshirish (masalan: baho reytinglari)"
                                ],
                                [
                                    "<strong>4. Nested if (Ichma-ich)</strong>",
                                    "<code>if (sh1) { if (sh2) { ... } }</code>",
                                    "Tashqi shart rost bo'lsagina, ichidagi ikkinchi shart tekshiriladi"
                                ]
                            ]
                        },
                        {
                            "title": "2-Jadval: Ichma-ich (Nested) if qoidalari va 'Dangling Else' muammosi",
                            "desc": "Ichma-ich if yozishda eng ko'p uchraydigan noaniqliklar va ularning yechimi.",
                            "headers": [
                                "Qoida / Muammo",
                                "Mohiyati",
                                "Tavsiya va Yechim"
                            ],
                            "rows": [
                                [
                                    "<strong>Bog'liqlik sharti</strong>",
                                    "Ichki if hech qachon o'z-o'zidan ishlamaydi; faqat tashqi if TRUE bersagina navbat ichki if ga keladi",
                                    "Keraksiz hisob-kitoblarni tejash uchun qulay"
                                ],
                                [
                                    "<strong>Dangling Else muammosi</strong>",
                                    "C/C++ da har qanday 'else' o'zidan oldingi eng yaqin va ochiq turgan 'if' ga avtomatik birikadi",
                                    "Buning oldini olish uchun har doim jingalak qavslar <code>{ }</code> qo'llang!"
                                ],
                                [
                                    "<strong>Chuqurlik darajasi</strong>",
                                    "Ichma-ich if 3-4 qavatdan oshib ketsa, kodni o'qish qiyinlashadi",
                                    "Murakkab ifodalarda mantiqiy <code>&&</code> (AND) yoki alohida funksiyalarga bo'ling"
                                ]
                            ]
                        }
                    ]
                }
            },
            {
                "id": "sub_7_2",
                "title": {
                    "uz": "switch-case-default tanlash operatori",
                    "en": "switch-case-default Statement",
                    "ru": "Оператор выбора switch-case-default"
                },
                "desc": {
                    "uz": "Bir o'zgaruvchining aniq butun sonli yoki belgili qiymatiga qarab variantlardan birini tezkor tanlash.",
                    "en": "Multi-branch statement optimized for integer/char constants.",
                    "ru": "Оператор множественного выбора для целочисленных констант."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? 10 ta `else if` yozish o'rniga `switch` kodni juda tartibli qiladi va kompilyator uni sakrash jadvali orqali tezkor bajaradi.",
                    "en": "Clean code structure optimized into jump tables.",
                    "ru": "Оптимизация множественных веток через таблицы переходов."
                },
                "examples": [
                    {
                        "name": "1-Misol: Oddiy kalkulyator",
                        "desc": "Amal belgisiga qarab (+, -, *, /) hisoblash.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    char amal = '*';\n    double a = 12.0, b = 4.0;\n\n    printf(\"%.1f %c %.1f\\n\", a, amal, b);\n\n    switch (amal) {\n        case '+':\n            printf(\"Natija: %.2f\\n\", a + b);\n            break;\n        case '-':\n            printf(\"Natija: %.2f\\n\", a - b);\n            break;\n        case '*':\n            printf(\"Natija: %.2f\\n\", a * b);\n            break;\n        case '/':\n            printf(\"Natija: %.2f\\n\", a / b);\n            break;\n        default:\n            printf(\"Noma'lum amal!\\n\");\n            break;\n    }\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    char amal = '*';\n    double a = 12.0, b = 4.0;\n\n    switch (amal) {\n        case '+': cout << a + b << endl; break;\n        case '-': cout << a - b << endl; break;\n        case '*': cout << a * b << endl; break;\n        case '/': cout << a / b << endl; break;\n        default:  cout << \"Xato!\" << endl; break;\n    }\n    return 0;\n}",
                        "explanation": [
                            "`case '*'` bloki mos kelganda ko'paytirish bajariladi.",
                            "`break` — switch tanasidan zudlik bilan chiqish buyrug'i.",
                            "`default` — Agar kiritilgan qiymat birorta case ga mos kelmasa ishga tushadigan zaxira blok."
                        ],
                        "terminalOutput": "12.0 * 4.0\nNatija: 48.00"
                    }
                ],
                "pitfalls": [
                    "`break` unutilsa, keyingi barcha case lar ham avtomatik ishlab ketadi (Fallthrough xatosi)!",
                    "`switch` faqat butun sonlar va belgilar bilan ishlaydi, `double` yoki satrlar bilan ishlamaydi."
                ],
                "theory": {
                    "formula": "switch (int_expr) { case 1: ... break; default: ... }",
                    "points": [
                        "break bo'lmasa, keyingi case lar ham ketma-ket bajariladi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_08",
        "num": 8,
        "title": {
            "uz": "8. Sikl operatorlari (for, while, do-while)",
            "en": "8. Loops (for, while, do-while)",
            "ru": "8. Циклы (for, while, do-while)"
        },
        "shortTitle": {
            "uz": "8. Sikllar",
            "en": "8. Loops",
            "ru": "8. Циклы"
        },
        "icon": "🔁",
        "subtopics": [
            {
                "id": "sub_8_1",
                "title": {
                    "uz": "for sikli va takrorlanishlar",
                    "en": "for Loop and Iterations",
                    "ru": "Цикл for и итерации"
                },
                "desc": {
                    "uz": "Takrorlanishlar soni oldindan ma'lum bo'lganda `for` sikli eng qulay vositadir.",
                    "en": "Best used when iteration count is predetermined.",
                    "ru": "Идеален, когда число повторений известно заранее."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? 1 dan 100 gacha sonlar yig'indisini hisoblash yoki massiv elementlarini birma-bir ko'rib chiqish sikllarsiz imkonsiz.",
                    "en": "Core building block for traversing arrays and computing sequences.",
                    "ru": "Основа для обхода массивов и вычисления сумм."
                },
                "examples": [
                    {
                        "name": "1-Misol: 1 dan N gacha sonlar yig'indisi va Faktorial",
                        "desc": "1 dan 5 gacha ko'paytma (5!) va yig'indi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int n = 5;\n    long long faktorial = 1;\n    int yigindi = 0;\n\n    for (int i = 1; i <= n; i++) {\n        yigindi += i;\n        faktorial *= i;\n    }\n\n    printf(\"1 dan %d gacha yig'indi: %d\\n\", n, yigindi);\n    printf(\"%d! (Faktorial): %lld\\n\", n, faktorial);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 5;\n    long long f = 1;\n    for (int i = 1; i <= n; i++) f *= i;\n    cout << \"5! = \" << f << endl;\n    return 0;\n}",
                        "explanation": [
                            "`int i = 1` — Boshlang'ich qiymat.",
                            "`i <= n` — Sikl davom etish sharti.",
                            "`i++` — Har qadamda 1 ga oshirish."
                        ],
                        "terminalOutput": "1 dan 5 gacha yig'indi: 15\n5! (Faktorial): 120"
                    }
                ],
                "pitfalls": [
                    "`for (int i=0; i<10; i++);` — Sikl qavsidan keyin bexosdan nuqta-vergul qo'yilsa, sikl tanasi bo'sh bajariladi!"
                ],
                "theory": {
                    "formula": "for (init; cond; step) { body; }",
                    "points": [
                        "Init 1 marta bajariladi -> Shart tekshiriladi -> Tana bajariladi -> Step bajariladi."
                    ]
                }
            },
            {
                "id": "sub_8_2",
                "title": {
                    "uz": "while va do-while sikllari",
                    "en": "while & do-while Loops",
                    "ru": "Циклы while и do-while"
                },
                "desc": {
                    "uz": "Takrorlanishlar soni noma'lum bo'lib, biror shart bajarilgunicha davom etishda ishlatiladi.",
                    "en": "`while` tests condition before loop; `do-while` guarantees at least one execution.",
                    "ru": "`while` проверяет условие до входа; `do-while` выполняется хотя бы 1 раз."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Masalan, sonning raqamlari yig'indisini topishda son necha xonali bo'lishidan qat'i nazar oxirgi raqamni ajratib borish.",
                    "en": "Indispensable for digit extraction and input validation.",
                    "ru": "Применяется для разложения чисел и проверки ввода."
                },
                "examples": [
                    {
                        "name": "1-Misol: Sonning raqamlari yig'indisini topish",
                        "desc": "8492 sonining raqamlari yig'indisi (8 + 4 + 9 + 2 = 23).",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int son = 8492;\n    int asl = son;\n    int yigindi = 0;\n\n    while (son > 0) {\n        int raqam = son % 10; // Oxirgi raqamni olish\n        yigindi += raqam;\n        son = son / 10;       // Oxirgi raqamni o'chirish\n    }\n\n    printf(\"%d soni raqamlari yig'indisi: %d\\n\", asl, yigindi);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int son = 8492, sum = 0;\n    while (son > 0) {\n        sum += son % 10;\n        son /= 10;\n    }\n    cout << \"Yig'indi: \" << sum << endl;\n    return 0;\n}",
                        "explanation": [
                            "`son % 10` — sonning oxirgi xonasidagi raqamni ajratadi.",
                            "`son = son / 10` — oxirgi raqamni qirqib tashlaydi. Son 0 bo'lganda sikl tugaydi."
                        ],
                        "terminalOutput": "8492 soni raqamlari yig'indisi: 23"
                    }
                ],
                "pitfalls": [
                    "Qadam o'zgarishi (`son /= 10` yoki `i++`) unutilsa, sikl cheksiz aylanib dastur qotadi."
                ],
                "theory": {
                    "formula": "while (shart) { ... } vs do { ... } while (shart);",
                    "points": [
                        "do-while oxiridagi ';' belgisi majburiydir."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_09",
        "num": 9,
        "title": {
            "uz": "9. Siklni boshqarish (break, continue)",
            "en": "9. Loop Control (break, continue)",
            "ru": "9. Управление циклами (break, continue)"
        },
        "shortTitle": {
            "uz": "9. Siklni boshqarish",
            "en": "9. Loop Control",
            "ru": "9. Управление циклами"
        },
        "icon": "🛑",
        "subtopics": [
            {
                "id": "sub_9_1",
                "title": {
                    "uz": "break va continue operatorlari",
                    "en": "break & continue Statements",
                    "ru": "Операторы break и continue"
                },
                "desc": {
                    "uz": "`break` siklni muddatidan oldin butunlay to'xtatadi. `continue` esa faqat joriy iteratsiyani o'tkazib yuboradi.",
                    "en": "`break` exits loop immediately; `continue` skips to next iteration.",
                    "ru": "`break` прерывает цикл; `continue` переходит к следующей итерации."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Qidirilayotgan son topilganda sikldan darhol chiqish minglab keraksiz tekshiruvlarni tejaydi.",
                    "en": "Stops search loops early upon finding targets, saving CPU time.",
                    "ru": "Экономит ресурсы процессора при быстром поиске."
                },
                "examples": [
                    {
                        "name": "1-Misol: Qidiruvda break va filtrlashda continue",
                        "desc": "Massivdan son topish va faqat toq sonlarni chiqarish.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int sonlar[] = {10, 25, 42, 59, 88};\n\n    // break bilan qidirish\n    for (int i = 0; i < 5; i++) {\n        if (sonlar[i] == 42) {\n            printf(\"42 soni %d-indeksda topildi! (Sikldan chiqildi)\\n\", i);\n            break; // Qolganlarini tekshirib o'tirmaymiz\n        }\n    }\n\n    // continue bilan faqat toq sonlarni chiqarish\n    printf(\"Faqat toq sonlar: \");\n    for (int i = 0; i < 5; i++) {\n        if (sonlar[i] % 2 == 0) {\n            continue; // Juft bo'lsa o'tkazib yubor\n        }\n        printf(\"%d \", sonlar[i]);\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 10; i++) {\n        if (i % 2 == 0) continue;\n        cout << i << \" \";\n    }\n    cout << endl;\n    return 0;\n}",
                        "explanation": [
                            "`break` — siklni to'xtatadi va sikldan keyingi qatordan davom etadi.",
                            "`continue` — pastdagi kodlarni tashlab, siklning keyingi qadamiga sakraydi."
                        ],
                        "terminalOutput": "42 soni 2-indeksda topildi! (Sikldan chiqildi)\nFaqat toq sonlar: 25 59"
                    }
                ],
                "pitfalls": [
                    "Ichma-ich sikllarda `break` faqat ichki siklni to'xtatadi, tashqi sikl davom etadi."
                ],
                "theory": {
                    "formula": "break: exit(loop); continue: next_iteration();",
                    "points": [
                        "goto operatori kodni tartibsiz qilgani sababli zamonaviy dasturlashda tavsiya etilmaydi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_10",
        "num": 10,
        "title": {
            "uz": "10. Bir o'lchamli massivlar (1D Arrays)",
            "en": "10. One-Dimensional Arrays",
            "ru": "10. Одномерные массивы"
        },
        "shortTitle": {
            "uz": "10. Massivlar (1D)",
            "en": "10. 1D Arrays",
            "ru": "10. Массивы (1D)"
        },
        "icon": "📊",
        "subtopics": [
            {
                "id": "sub_10_1",
                "title": {
                    "uz": "Massiv tushunchasi, Indekslash va Min/Max topish",
                    "en": "Array Concepts, Indexing & Min/Max",
                    "ru": "Концепция массивов, индексация и поиск Min/Max"
                },
                "desc": {
                    "uz": "Massiv — bir xil turdagi elementlarning xotirada ketma-ket joylashgan to'plami. Indekslar har doim 0 dan boshlanadi.",
                    "en": "Homogeneous sequence of items stored contiguously in memory with 0-based indexing.",
                    "ru": "Непрерывный блок памяти с элементами одного типа и индексом от 0."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? 100 ta talabaning bahosini 100 ta alohida o'zgaruvchi o'rniga bitta `arr[100]` massivida saqlash mumkin.",
                    "en": "Stores collections of related values under a single identifier.",
                    "ru": "Позволяет хранить списки данных под одним именем."
                },
                "examples": [
                    {
                        "name": "1-Misol: Massiv yaratish, Min, Max va O'rtacha qiymat",
                        "desc": "Massiv elementlarini tahlil qilish.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int sonlar[5] = {34, 12, 89, 5, 70};\n    int n = 5;\n\n    int min = sonlar[0];\n    int max = sonlar[0];\n    int sum = 0;\n\n    for (int i = 0; i < n; i++) {\n        if (sonlar[i] < min) min = sonlar[i];\n        if (sonlar[i] > max) max = sonlar[i];\n        sum += sonlar[i];\n    }\n\n    printf(\"Eng kichik (Min): %d\\n\", min);\n    printf(\"Eng katta  (Max): %d\\n\", max);\n    printf(\"O'rtacha qiymat:  %.2f\\n\", (double)sum / n);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[] = {34, 12, 89, 5, 70};\n    int minVal = arr[0], maxVal = arr[0];\n    for (int x : arr) {\n        if (x < minVal) minVal = x;\n        if (x > maxVal) maxVal = x;\n    }\n    cout << \"Min: \" << minVal << \", Max: \" << maxVal << endl;\n    return 0;\n}",
                        "explanation": [
                            "`sonlar[0]` — Birinchi element.",
                            "`sonlar[4]` — 5 ta elementli massivning oxirgi elementi.",
                            "Min va Max qidirishda boshlang'ich qiymat sifatida birinchi element (`sonlar[0]`) olinadi."
                        ],
                        "terminalOutput": "Eng kichik (Min): 5\nEng katta  (Max): 89\nO'rtacha qiymat:  42.00"
                    }
                ],
                "pitfalls": [
                    "Array Index Out of Bounds: `arr[5]` 5 ta elementli massivda mavjud emas (chunki indekslar 0..4)! Unga murojaat qilish xotirani buzadi."
                ],
                "theory": {
                    "formula": "Manzil(arr[i]) = Bosh_Manzil + i * sizeof(Toifa)",
                    "points": [
                        "Ixtiyoriy elementga murojaat O(1) vaqt oladi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_11",
        "num": 11,
        "title": {
            "uz": "11. Ko'p o'lchamli massivlar (Matritsalar)",
            "en": "11. Multidimensional Arrays (Matrices)",
            "ru": "11. Многомерные массивы (Матрицы)"
        },
        "shortTitle": {
            "uz": "11. Matritsalar (2D)",
            "en": "11. 2D Arrays",
            "ru": "11. Матрицы (2D)"
        },
        "icon": "🧮",
        "subtopics": [
            {
                "id": "sub_11_1",
                "title": {
                    "uz": "2D massivlar, Satr va Ustunlar, Diagonallar",
                    "en": "2D Arrays, Rows & Columns, Diagonals",
                    "ru": "2D массивы, строки, столбцы и диагонали"
                },
                "desc": {
                    "uz": "Ikki o'lchamli massiv (matritsa) — satrlar va ustunlardan iborat jadval. Kvadrat matritsada bosh diagonal (`i == j`) va yordamchi diagonal (`i + j == n - 1`) mavjud.",
                    "en": "Grids of rows and columns. Main diagonal: `i == j`, Anti-diagonal: `i + j == n - 1`.",
                    "ru": "Таблицы из строк и столбцов. Главная диагональ: `i == j`."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Shaxmat taxtasi, tasvirlar (har bir piksel matritsa katagi) va grafik o'yinlar matritsalar asosida quriladi.",
                    "en": "Core data structure for game boards, computer graphics, and image pixels.",
                    "ru": "Основа для игровых полей, пикселей фото и графики."
                },
                "examples": [
                    {
                        "name": "1-Misol: 3x3 Matritsa va Diagonallar yig'indisi",
                        "desc": "Bosh va yordamchi diagonallarni hisoblash.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int mat[3][3] = {\n        {1, 2, 3},\n        {4, 5, 6},\n        {7, 8, 9}\n    };\n\n    printf(\"=== MATRITSA ===\\n\");\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) {\n            printf(\"%3d \", mat[i][j]);\n        }\n        printf(\"\\n\");\n    }\n\n    int boshDiagonal = 0;\n    int yordamchiDiagonal = 0;\n\n    for (int i = 0; i < 3; i++) {\n        boshDiagonal += mat[i][i];             // i == j (1 + 5 + 9)\n        yordamchiDiagonal += mat[i][3 - 1 - i];// (3 + 5 + 7)\n    }\n\n    printf(\"\\nBosh diagonal yig'indisi:      %d\\n\", boshDiagonal);\n    printf(\"Yordamchi diagonal yig'indisi: %d\\n\", yordamchiDiagonal);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int mat[3][3] = {{1,2,3},{4,5,6},{7,8,9}};\n    int bosh = 0;\n    for (int i = 0; i < 3; i++) bosh += mat[i][i];\n    cout << \"Bosh diagonal: \" << bosh << endl;\n    return 0;\n}",
                        "explanation": [
                            "`mat[i][j]` — i-chi satr, j-chi ustundagi element.",
                            "`mat[i][i]` — indekslari teng bo'lgan bosh diagonal elementlari."
                        ],
                        "terminalOutput": "=== MATRITSA ===\n  1   2   3 \n  4   5   6 \n  7   8   9 \n\nBosh diagonal yig'indisi:      15\nYordamchi diagonal yig'indisi: 15"
                    }
                ],
                "pitfalls": [
                    "Massiv xotirada satrlar bo'yicha ketma-ket joylashadi. `mat[i][j]` tartibida yurish `mat[j][i]` ga qaraganda kesh tufayli tezroq ishlaydi."
                ],
                "theory": {
                    "formula": "Kvadrat matritsada: Bosh diagonal (i == j), Yordamchi (i + j == N - 1)",
                    "points": [
                        "Row-major order: birinchi qator to'liq tugagach, ikkinchi qator boshlanadi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_12",
        "num": 12,
        "title": {
            "uz": "12. Ko'rsatkichlar (Pointers)",
            "en": "12. Pointers & Memory",
            "ru": "12. Указатели и адреса памяти"
        },
        "shortTitle": {
            "uz": "12. Ko'rsatkichlar",
            "en": "12. Pointers",
            "ru": "12. Указатели"
        },
        "icon": "🎯",
        "subtopics": [
            {
                "id": "sub_12_1",
                "title": {
                    "uz": "Ko'rsatkich asoslari: * va & operatorlari, Dereferencing",
                    "en": "Pointer Basics: * & & Operators, Dereferencing",
                    "ru": "Основы указателей: операторы * и &, разыменование"
                },
                "desc": {
                    "uz": "Ko'rsatkich — boshqa o'zgaruvchining operativ xotiradagi manzilini saqlovchi o'zgaruvchidir. `&` manzilni oladi, `*` manzil orqali qiymatga kiradi.",
                    "en": "A pointer stores memory addresses. `&` retrieves addresses; `*` accesses the value at that address.",
                    "ru": "Указатель хранит адрес в памяти. `&` берет адрес, `*` разыменовывает его."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Katta hajmdagi ma'lumotlarni nusxalamasdan funksiyalarga uzatish, dinamik xotira ajratish va bog'langan ro'yxatlar (Linked Lists) ko'rsatkichlarsiz ishlamaydi.",
                    "en": "Zero-copy efficiency, dynamic memory allocation, and data structures.",
                    "ru": "Передача данных без копирования, динамическая память и списки."
                },
                "examples": [
                    {
                        "name": "1-Misol: O'zgaruvchi manzili va ko'rsatkich orqali qiymatni o'zgartirish",
                        "desc": "*ptr = 99 orqali x ning asl qiymatini o'zgartirish.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int x = 42;\n    int *ptr = &x; // ptr x ning xotira manzilini saqlaydi\n\n    printf(\"x ning qiymati:        %d\\n\", x);\n    printf(\"x ning manzili (&x):    %p\\n\", (void*)&x);\n    printf(\"ptr saqlagan manzil:   %p\\n\", (void*)ptr);\n    printf(\"ptr orqali qiymat (*ptr): %d\\n\", *ptr);\n\n    // Ko'rsatkich orqali qiymatni o'zgartiramiz!\n    *ptr = 99;\n    printf(\"\\n*ptr = 99 qilingandan so'ng:\\n\");\n    printf(\"x ning yangi qiymati:   %d\\n\", x);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 42;\n    int* ptr = &x;\n\n    cout << \"x: \" << x << endl;\n    cout << \"Manzili: \" << ptr << endl;\n    *ptr = 99;\n    cout << \"Yangi x: \" << x << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`&x` — x o'zgaruvchisining operativ xotiradagi manzili (masalan `0x7ffd5a9c`).",
                            "`int *ptr = &x;` — ptr ko'rsatkichi shu manzilni saqlab qoladi.",
                            "`*ptr = 99;` — ptr ko'rsatib turgan manzilga borib, 42 o'rniga 99 yozadi."
                        ],
                        "terminalOutput": "x ning qiymati:        42\nx ning manzili (&x):    0x7ffd5a9c\nptr saqlagan manzil:   0x7ffd5a9c\nptr orqali qiymat (*ptr): 42\n\n*ptr = 99 qilingandan so'ng:\nx ning yangi qiymati:   99"
                    }
                ],
                "pitfalls": [
                    "Initsializatsiya qilinmagan ko'rsatkich (`int *p; *p = 5;`) Wild Pointer deyiladi va dasturni buzadi. Doimo `NULL` yoki `nullptr` qilib e'lon qiling!"
                ],
                "theory": {
                    "formula": "p = &x; *p == x;",
                    "points": [
                        "64-bitli tizimlarda har qanday ko'rsatkich 8 bayt hajmga ega."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_13",
        "num": 13,
        "title": {
            "uz": "13. Funksiyalar (Functions)",
            "en": "13. Functions & Modularity",
            "ru": "13. Функции и модульность"
        },
        "shortTitle": {
            "uz": "13. Funksiyalar",
            "en": "13. Functions",
            "ru": "13. Функции"
        },
        "icon": "🧩",
        "subtopics": [
            {
                "id": "sub_13_1",
                "title": {
                    "uz": "Funksiya tushunchasi, e'lon qilish, parametrlar va prototiplar",
                    "en": "Function Declaration, Parameters & Prototypes",
                    "ru": "Объявление функций, параметры и прототипы"
                },
                "desc": {
                    "uz": "Funksiya — ma'lum bir vazifani bajarishga mo'ljallangan va qayta-qayta chaqirilishi mumkin bo'lgan mustaqil kod bloki.",
                    "en": "Reusable, self-contained subprograms that accept inputs and return outputs.",
                    "ru": "Переиспользуемый блок кода для решения конкретной задачи."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? DRY (Don't Repeat Yourself) qoidasi — bir xil kodni qayta-qayta yozmaslik va dasturni qismlarga ajratish uchun.",
                    "en": "Eliminates repetitive code and structures complex programs.",
                    "ru": "Исключает дублирование кода и структурирует проект."
                },
                "examples": [
                    {
                        "name": "1-Misol: Sonning darajasini hisoblovchi funksiya",
                        "desc": "Parametr qabul qiluvchi va qiymat qaytaruvchi funksiya.",
                        "codeC": "#include <stdio.h>\n\n// Funksiya prototipi\nint kvadrat(int x);\nvoid salomlash(char ism[]);\n\nint main() {\n    salomlash(\"Ali\");\n\n    int son = 6;\n    printf(\"%d ning kvadrati: %d\\n\", son, kvadrat(son));\n\n    return 0;\n}\n\n// Funksiya tanasi\nint kvadrat(int x) {\n    return x * x;\n}\n\nvoid salomlash(char ism[]) {\n    printf(\"Salom, %s! KIUT ga xush kelibsiz!\\n\", ism);\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint kvadrat(int x) {\n    return x * x;\n}\n\nint main() {\n    cout << \"6 ning kvadrati: \" << kvadrat(6) << endl;\n    return 0;\n}",
                        "explanation": [
                            "`int kvadrat(int x)` — Butun son qabul qiladi va butun son qaytaradi.",
                            "`void salomlash(...)` — Hech qanday qiymat qaytarmaydi (faqat amal bajaradi)."
                        ],
                        "terminalOutput": "Salom, Ali! KIUT ga xush kelibsiz!\n6 ning kvadrati: 36"
                    }
                ],
                "pitfalls": [
                    "Lokal o'zgaruvchilar faqat o'z funksiyasi ichida yashaydi. Funksiya tugashi bilan ular xotiradan o'chiriladi."
                ],
                "theory": {
                    "formula": "qaytish_turi funksiya_nomi(parametrlar) { return natija; }",
                    "points": [
                        "void: Hech qanday qiymat qaytarmaydigan funksiyalar turi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_14",
        "num": 14,
        "title": {
            "uz": "14. Argumentlar uzatish & Rekursiya",
            "en": "14. Pass by Value/Ref & Recursion",
            "ru": "14. Передача аргументов и рекурсия"
        },
        "shortTitle": {
            "uz": "14. Argumentlar & Rekursiya",
            "en": "14. Params & Recursion",
            "ru": "14. Аргументы и рекурсия"
        },
        "icon": "🔄",
        "subtopics": [
            {
                "id": "sub_14_1",
                "title": {
                    "uz": "Qiymat (Value), Ko'rsatkich (*) va Havola (&) orqali uzatish",
                    "en": "Pass by Value, Pointer (*) and Reference (&)",
                    "ru": "По значению, через указатель (*) и ссылку (&)"
                },
                "desc": {
                    "uz": "Funksiyaga parametr uzatishning 3 usuli: Qiymat orqali (nusxalanadi), Ko'rsatkich orqali (manzil uzatiladi) va Havola (C++ Reference) orqali.",
                    "en": "Pass by Value creates copies; Pass by Pointer and Reference modify caller data.",
                    "ru": "По значению копирует; по указателю и ссылке изменяет оригинал."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Masalan, `swap(a, b)` funksiyasida ikkita o'zgaruvchi qiymatini almashtirish uchun asl xotiraga murojaat shart.",
                    "en": "Allows modifying external variables and passing heavy structures efficiently.",
                    "ru": "Необходимо для функции swap и быстрой передачи структур."
                },
                "examples": [
                    {
                        "name": "1-Misol: Ikkita son qiymatini almashtirish (Swap)",
                        "desc": "Qiymat orqali (ishlamaydi) va Ko'rsatkich orqali (ishlaydi).",
                        "codeC": "#include <stdio.h>\n\n// To'g'ri usul: Ko'rsatkichlar orqali manzilga murojaat\nvoid swap(int *a, int *b) {\n    int vaqtincha = *a;\n    *a = *b;\n    *b = vaqtincha;\n}\n\nint main() {\n    int x = 10, y = 20;\n\n    printf(\"Oldin: x = %d, y = %d\\n\", x, y);\n    swap(&x, &y); // Manzillarini uzatamiz\n    printf(\"Keyin: x = %d, y = %d (Muvaffaqiyatli almashdi!)\\n\", x, y);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\n// C++ da Havola (Reference &) orqali - Eng qulay usul!\nvoid swap(int &a, int &b) {\n    int t = a;\n    a = b;\n    b = t;\n}\n\nint main() {\n    int x = 10, y = 20;\n    swap(x, y); // Yulduzcha ham, & ham shart emas\n    cout << \"x: \" << x << \", y: \" << y << endl;\n    return 0;\n}",
                        "explanation": [
                            "`swap(&x, &y)` — x va y ning manzillari uzatiladi.",
                            "`*a = *b` — Ko'rsatkich orqali to'g'ridan-to'g'ri asl x va y joylashgan xotiradagi qiymatlar o'rni almashtiriladi."
                        ],
                        "terminalOutput": "Oldin: x = 10, y = 20\nKeyin: x = 20, y = 10 (Muvaffaqiyatli almashdi!)"
                    }
                ],
                "pitfalls": [
                    "Lokal o'zgaruvchining manzilini funksiyadan qaytarish Dangling Pointer xatosini keltirib chiqaradi."
                ],
                "theory": {
                    "formula": "Pass by Value: fn(x); Pass by Pointer: fn(&x); Pass by Ref: fn(x);",
                    "points": [
                        "C tilida faqat Value va Pointer bor. Reference (&) faqat C++ da mavjud."
                    ]
                }
            },
            {
                "id": "sub_14_2",
                "title": {
                    "uz": "Rekursiya: Bazaviy to'xtash sharti va Qadam",
                    "en": "Recursion: Base Case & Step",
                    "ru": "Рекурсия: базовый случай и шаг"
                },
                "desc": {
                    "uz": "Rekursiya — funksiyaning o'zini-o'zi chaqirishi. Har qanday rekursiya ikkita qismdan iborat: Bazaviy shart (to'xtash) va Rekursiv qadam.",
                    "en": "A function invoking itself. Requires a Base Case to stop and a Recursive Step.",
                    "ru": "Функция вызывает саму себя. Требует базового условия выхода."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Daraxtlarni aylanib chiqish (BST), QuickSort, MergeSort va Xanoy minoralari rekursiya orqali juda oson yechiladi.",
                    "en": "Simplifies tree traversals, QuickSort, and divide-and-conquer algorithms.",
                    "ru": "Упрощает обход деревьев и алгоритмы разделяй-и-властвуй."
                },
                "examples": [
                    {
                        "name": "1-Misol: Rekursiv Faktorial va Fibonachchi",
                        "desc": "n! va Fibonachchi ketma-ketligi.",
                        "codeC": "#include <stdio.h>\n\nlong long faktorial(int n) {\n    if (n <= 1) return 1;          // Bazaviy to'xtash sharti\n    return n * faktorial(n - 1);  // Rekursiv qadam\n}\n\nint main() {\n    printf(\"5! = %lld\\n\", faktorial(5));\n    printf(\"6! = %lld\\n\", faktorial(6));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nlong long faktorial(int n) {\n    if (n <= 1) return 1;\n    return n * faktorial(n - 1);\n}\n\nint main() {\n    cout << \"5! = \" << faktorial(5) << endl;\n    return 0;\n}",
                        "explanation": [
                            "`faktorial(5)` chaqirilganda: `5 * faktorial(4)` -> `4 * faktorial(3)` -> `3 * faktorial(2)` -> `2 * faktorial(1)` = 1 ga boradi va orqaga qaytib 120 ni hisoblaydi."
                        ],
                        "terminalOutput": "5! = 120\n6! = 720"
                    }
                ],
                "pitfalls": [
                    "Bazaviy to'xtash sharti unutilsa, Stack Overflow xatosi yuz beradi."
                ],
                "theory": {
                    "formula": "F(n) = n * F(n-1), F(0) = 1",
                    "points": [
                        "Har bir rekursiv chaqiruv chaqiruvlar stekida (Call Stack) qo'shimcha joy egallaydi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_15",
        "num": 15,
        "title": {
            "uz": "15. ASCII Satrlar & Stringlar",
            "en": "15. C-Strings & C++ std::string",
            "ru": "15. Строки в C и std::string в C++"
        },
        "shortTitle": {
            "uz": "15. Satrlar (Strings)",
            "en": "15. Strings",
            "ru": "15. Строки"
        },
        "icon": "📜",
        "subtopics": [
            {
                "id": "sub_15_1",
                "title": {
                    "uz": "C-satrlar (char[] va '\\0') hamda string.h kutubxonasi",
                    "en": "C-Strings (char[] & '\\0') and string.h",
                    "ru": "C-строки (char[] и '\\0') и библиотека string.h"
                },
                "desc": {
                    "uz": "C tilida satrlar alohida toifa emas, balki oxiri nol belgisi (`'\\0'` - null terminator) bilan tugaydigan belgilar massividir (`char[]`). `string.h` kutubxonasida `strlen`, `strcpy`, `strcmp`, `strcat` mavjud.",
                    "en": "In C, strings are null-terminated char arrays (`char[]` ending with `'\\0'`).",
                    "ru": "В C строки — это массивы символов с нулевым окончанием (`'\\0'`)."
                },
                "whyNeeded": {
                    "uz": "Nima uchun kerak? Foydalanuvchi ismlari, parollar va barcha matnli ma'lumotlar satr ko'rinishida saqlanadi.",
                    "en": "Crucial for usernames, file paths, and general text processing.",
                    "ru": "Необходимо для обработки текста, паролей и путей к файлам."
                },
                "examples": [
                    {
                        "name": "1-Misol: C tilida satr amallari (strlen, strcpy, strcat, strcmp)",
                        "desc": "Satr uzunligi, nusxalash, birlashtirish va solishtirish.",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char satr1[50] = \"Kimyo\";\n    char satr2[50] = \" University\";\n    char nusxa[50];\n\n    // 1. Uzunlik (strlen)\n    printf(\"Uzunligi: %zu ta belgi\\n\", strlen(satr1));\n\n    // 2. Birlashtirish (strcat)\n    strcat(satr1, satr2);\n    printf(\"Birlashtirilgan: %s\\n\", satr1);\n\n    // 3. Nusxalash (strcpy)\n    strcpy(nusxa, satr1);\n    printf(\"Nusxa: %s\\n\", nusxa);\n\n    // 4. Taqqoslash (strcmp)\n    if (strcmp(\"olma\", \"anor\") > 0) {\n        printf(\"'olma' alifboda 'anor' dan keyin keladi.\\n\");\n    }\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s1 = \"Kimyo\";\n    string s2 = \" University\";\n\n    string toliq = s1 + s2; // '+' orqali birlashtirish\n    cout << \"Birlashtirilgan: \" << toliq << endl;\n    cout << \"Uzunligi: \" << toliq.length() << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`'\\0'` — Satr tugaganini bildiruvchi belgi (ASCII kodi 0).",
                            "`strlen` — '\\0' gacha bo'lgan belgilar sonini sanaydi.",
                            "`strcat` — Ikkinchi satrni birinchi satrning oxiriga ulaydi."
                        ],
                        "terminalOutput": "Uzunligi: 5 ta belgi\nBirlashtirilgan: Kimyo University\nNusxa: Kimyo University\n'olma' alifboda 'anor' dan keyin keladi."
                    },
                    {
                        "name": "2-Misol: Polindrom so'zlarni tekshirish",
                        "desc": "So'z o'ngdan ham, chapdan ham bir xil o'qilishi (masalan, 'kiyik').",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n#include <stdbool.h>\n\nbool polindrommi(const char *s) {\n    int chap = 0;\n    int ong = strlen(s) - 1;\n\n    while (chap < ong) {\n        if (s[chap] != s[ong]) return false;\n        chap++;\n        ong--;\n    }\n    return true;\n}\n\nint main() {\n    printf(\"'kiyik' polindrommi? %s\\n\", polindrommi(\"kiyik\") ? \"HA\" : \"YO'Q\");\n    printf(\"'dastur' polindrommi? %s\\n\", polindrommi(\"dastur\") ? \"HA\" : \"YO'Q\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nbool polindrom(string s) {\n    int i = 0, j = s.length() - 1;\n    while (i < j) {\n        if (s[i++] != s[j--]) return false;\n    }\n    return true;\n}\n\nint main() {\n    cout << \"'kiyik': \" << (polindrom(\"kiyik\") ? \"HA\" : \"YO'Q\") << endl;\n    return 0;\n}",
                        "explanation": [
                            "Ikki ko'rsatkich (Two pointers) usulida birinchi va oxirgi harflar markazga tomon tekshirib boriladi."
                        ],
                        "terminalOutput": "'kiyik' polindrommi? HA\n'dastur' polindrommi? YO'Q"
                    }
                ],
                "pitfalls": [
                    "Null terminator ('\\0') qo'yilmasa, `printf` xotiradagi barcha boshqa axlat belgilarni ham chiqarib yuboradi."
                ],
                "theory": {
                    "formula": "char s[6] = \"Salom\"; // ['S','a','l','o','m','\\0']",
                    "points": [
                        "C++ da `std::string` xotirani dinamik kengaytirgani sababli xavfsizroqdir."
                    ]
                }
            }
        ]
    }
];

module.exports = { COURSE_MODULES, THEORY_POINTS_I18N, PITFALLS_I18N };