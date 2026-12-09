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
            "uz": "1. Sanoq sistemalari & Kompyuter asoslari"
        },
        "shortTitle": {
            "uz": "1. Sanoq sistemalari"
        },
        "icon": "🔢",
        "subtopics": [
            {
                "id": "sub_1_1",
                "title": {
                    "uz": "Pozitsion sanoq sistemalari (10, 2, 8, 16-lik)"
                },
                "desc": {
                    "uz": "Kompyuter xotirasidagi barça ma'lumotlar ikkilik (0 va 1) körinişida saqlanadi. Dasturçi önlik (10), ikkilik (2), sakkizlik (8) va ön oltilik (16) tizimlarda sonlar qanday ifodalanişi hamda ularning formatlarini bilişi şart."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Kompyuter mikrosxemalaridagi tranzistorlar faqat 2 ta holatni taniydi: tok bor (1) yoki tok yöq (0). Xotira manzillari (masalan, 0x7ffd5a9c) va ranglar (masalan, #FFFFFF) 16-lik (Hex) tizimida beriladi, çunki u 1 baytni atigi 2 ta belgi bilan ixçam ifodalaydi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Sanoq sistemalarida sonlarni e'lon qiliş",
                        "desc": "C va C++ da önlik, sakkizlik (0 prefiksi) va 16-lik (0x prefiksi) sonlarni e'lon qiliş va çop etiş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int onlik = 42;      // 10-lik sanoq sistemasi\n    int sakkizlik = 052; // 8-lik: boşiga '0' qöyiladi (5*8 + 2 = 42)\n    int onOltilik = 0x2A;// 16-lik: boşiga '0x' qöyiladi (2*16 + 10 = 42)\n\n    printf(\"10-likda (%%d): %d\\n\", onlik);\n    printf(\"8-likda  (%%o): %o\\n\", sakkizlik);\n    printf(\"16-likda (%%X): %X\\n\", onOltilik);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n\nint main() {\n    int onlik = 42;\n    int sakkizlik = 052;\n    int onOltilik = 0x2A;\n\n    std::cout << \"10-likda: \" << std::dec << onlik << \"\\n\";\n    std::cout << \"8-likda:  \" << std::oct << sakkizlik << \"\\n\";\n    std::cout << \"16-likda: \" << std::hex << onOltilik << \"\\n\";\n\n    return 0;\n}",
                        "explanation": [
                            "`int onlik = 42;` — Kundalik hayotimizdagi oddiy 10-lik son.",
                            "`int sakkizlik = 052;` — Diqqat qiling: Sonning boşiga '0' qöyilsa, kompilyator uni 8-lik deb tuşunadi (5*8 + 2 = 42)!",
                            "`int onOltilik = 0x2A;` — '0x' prefiksi 16-lik (Hex) son ekanini bildiradi (A=10, 2*16 + 10 = 42).",
                            "`printf(\"%X\", onOltilik);` — 16-lik sonni katta harflar bilan çiqariş formati.",
                            "`std::hex` — C++ da keyingi çiqadigan sonlarni 16-likka ötkazuvçi oqim manipulyatori."
                        ],
                        "terminalOutput": "10-likda (%d): 42\n8-likda  (%o): 52\n16-likda (%X): 2A",
                        "terminalOutputCpp": "10-likda: 42\n8-likda:  52\n16-likda: 2a"
                    },
                    {
                        "name": "2-Misol: Xotira hajmi va baytlarni aniqlaş (sizeof)",
                        "desc": "Har bir toifaning operativ xotirada (RAM) neça bayt va neça bit egallaşini köriş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int son = 100;\n    char belgi = 'Z';\n\n    printf(\"int hajmi:  %zu bayt (%zu bit)\\n\", sizeof(son), sizeof(son) * 8);\n    printf(\"char hajmi: %zu bayt (%zu bit)\\n\", sizeof(belgi), sizeof(belgi) * 8);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n\nint main() {\n    int son = 100;\n    char belgi = 'Z';\n\n    std::cout << \"int hajmi:  \" << sizeof(son) << \" bayt (\" << sizeof(son) * 8 << \" bit)\\n\";\n    std::cout << \"char hajmi: \" << sizeof(belgi) << \" bayt (\" << sizeof(belgi) * 8 << \" bit)\\n\";\n\n    return 0;\n}",
                        "explanation": [
                            "`sizeof(son)` — Özgaruvçi xotirada neça bayt joy olganini qaytaradi.",
                            "1 bayt = 8 bit. Şuning uçun `sizeof(int) * 8 = 32 bit` böladi."
                        ],
                        "terminalOutput": "int hajmi:  4 bayt (32 bit)\nchar hajmi: 1 bayt (8 bit)"
                    },
                    {
                        "name": "3-Misol: Bitta sonni tört xil sistemada çiqariş",
                        "desc": "255 sonini 10, 8 va 16-lik körinişda ekranga çiqaramiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int n = 255;\n    printf(\"10-lik: %d\\n\", n);\n    printf(\"8-lik:  %o\\n\", n);\n    printf(\"16-lik: %x\\n\", n);\n    printf(\"16-lik: %X (prefiks bilan: %#X)\\n\", n, n);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 255;\n    cout << \"10-lik: \" << dec << n << endl;\n    cout << \"8-lik:  \" << oct << n << endl;\n    cout << \"16-lik: \" << hex << n << endl;\n    cout << \"16-lik: \" << uppercase << showbase << n << endl;\n    return 0;\n}",
                        "explanation": [
                            "Xotirada son bitta: faqat ikkilik körinişda saqlanadi. Format belgisi uni qanday körsatişni belgilaydi.",
                            "`%d` — önlik, `%o` — sakkizlik, `%x` va `%X` — önoltilik (kiçik yoki katta harflarda).",
                            "`#` bayroği prefiks qöşadi: 16-lik uçun `0X`, 8-lik uçun `0`.",
                            "C++ da `oct`, `hex`, `dec` manipulyatorlari keyingi barça sonlarga ta'sir qiladi, tokiça boşqasi berilmaguniça."
                        ],
                        "terminalOutput": "10-lik: 255\n8-lik:  377\n16-lik: ff\n16-lik: FF (prefiks bilan: 0XFF)",
                        "terminalOutputCpp": "10-lik: 255\n8-lik:  377\n16-lik: ff\n16-lik: 0XFF"
                    },
                    {
                        "name": "4-Misol: Har bir xonaning vazni (pozitsion tizim)",
                        "desc": "4728 sonini xonalarga ajratib, qiymatini qayta yiğamiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int son = 4728;\n    int vazn = 1000, yigindi = 0;\n\n    while (vazn > 0) {\n        int raqam = (son / vazn) % 10;\n        printf(\"%d * %d = %d\\n\", raqam, vazn, raqam * vazn);\n        yigindi += raqam * vazn;\n        vazn /= 10;\n    }\n    printf(\"Yiğindi: %d\\n\", yigindi);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int son = 4728, yigindi = 0;\n    for (int vazn = 1000; vazn > 0; vazn /= 10) {\n        int raqam = (son / vazn) % 10;\n        cout << raqam << \" * \" << vazn << \" = \" << raqam * vazn << endl;\n        yigindi += raqam * vazn;\n    }\n    cout << \"Yiğindi: \" << yigindi << endl;\n    return 0;\n}",
                        "explanation": [
                            "Pozitsion sistemada raqamning qiymati u turgan öringa boğliq: 4 raqami bu yerda 4000 ni bildiradi.",
                            "`son / vazn` keraksiz ong xonalarni kesib taşlaydi (butun bölişda kasr yöqoladi).",
                            "`% 10` esa qolgan sonning eng oxirgi raqamini ajratadi.",
                            "Har aylanişda vazn 10 marta kiçrayadi: 1000, 100, 10, 1."
                        ],
                        "terminalOutput": "4 * 1000 = 4000\n7 * 100 = 700\n2 * 10 = 20\n8 * 1 = 8\nYiğindi: 4728"
                    }
                ],
                "pitfalls": [
                    "Katta xato: son boşiga bexosdan '0' yoziş (masalan `int x = 09;`). 8-lik tizimda 9 raqami yöq, şuning uçun kompilyator xatolik beradi!",
                    "16-lik tizimda `0x2a` va `0x2A` bir xil qiymatga (42) teng."
                ],
                "theory": {
                    "formula": "N = a_n*B^n + ... + a_1*B^1 + a_0*B^0 (B = asos)",
                    "points": [
                        "Ikkilik (Binary): Asosi 2. Raqamlar: 0 va 1.",
                        "Sakkizlik (Octal): Asosi 8. Raqamlar: 0..7.",
                        "Önlik (Decimal): Asosi 10. Raqamlar: 0..9.",
                        "Ön oltilik (Hexadecimal): Asosi 16. Raqamlar: 0..9 va A..F (10..15)."
                    ]
                }
            },
            {
                "id": "sub_1_2",
                "title": {
                    "uz": "Konvertatsiya algoritmlari (10-likdan 2-likka va teskarisi)"
                },
                "desc": {
                    "uz": "Önlik sonni ikkilik tizimga ötkaziş uçun uni 2 ga bölib qoldiqlarni teskari tartibda yoziladi. Ikkilikdan önlikka ötişda esa 2 ning darajalari yiğindisi hisoblanadi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Tarmoq maskalari (IP subnetting), şifrlaş va bitlar darajasidagi optimallaştiriş uçun konvertatsiya zarur."
                },
                "examples": [
                    {
                        "name": "1-Misol: Sikl yordamida ikkilik körinişga ötkaziş",
                        "desc": "Sonni 2 ga bölib qoldiqlarni yiğiş dasturi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int son = 13;\n    int qoldiqlar[32];\n    int i = 0;\n\n    printf(\"Önlik son: %d\\n\", son);\n\n    while (son > 0) {\n        qoldiqlar[i] = son % 2; // 2 ga bölgandagi qoldiq\n        son = son / 2;          // Butun qismini oliş\n        i++;\n    }\n\n    printf(\"Ikkilik körinişi: \");\n    for (int j = i - 1; j >= 0; j--) {\n        printf(\"%d\", qoldiqlar[j]);\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <bitset>\n\nint main() {\n    int son = 13;\n    std::bitset<8> bin(son);\n\n    std::cout << \"Önlik son: \" << son << \"\\n\";\n    std::cout << \"Ikkilik (8-bit): \" << bin << \"\\n\";\n\n    return 0;\n}",
                        "explanation": [
                            "`son % 2` — Sonni 2 ga bölgandagi qoldiq (0 yoki 1).",
                            "`son = son / 2` — Sonni 2 ga bölib kiçraytiriş.",
                            "Teskari tartibda çop etiş: Birinçi olingan qoldiq oxirgi bit bölgani sababli, sikl `i - 1` dan 0 gaça teskari yuradi.",
                            "Natijani tekşiriş: 1·8 + 1·4 + 0·2 + 1·1 = 13.",
                            "Qoldiqlar massivga teskari tartibda tuşadi, şuning uçun oxiridan oqiladi."
                        ],
                        "terminalOutput": "Önlik son: 13\nIkkilik körinişi: 1101",
                        "terminalOutputCpp": "Önlik son: 13\nIkkilik (8-bit): 00001101"
                    },
                    {
                        "name": "2-Misol: 10-likdan 2-, 8- va 16-likka universal funksiya",
                        "desc": "Bitta funksiya istalgan asos (2..16) uçun işlaydi.",
                        "codeC": "#include <stdio.h>\n\nvoid otkaz(int n, int asos) {\n    char belgilar[] = \"0123456789ABCDEF\";\n    char natija[40];\n    int k = 0;\n\n    do {\n        natija[k++] = belgilar[n % asos];\n        n /= asos;\n    } while (n > 0);\n\n    while (k > 0) putchar(natija[--k]);\n    putchar('\\n');\n}\n\nint main() {\n    printf(\"156 (2):  \"); otkaz(156, 2);\n    printf(\"156 (8):  \"); otkaz(156, 8);\n    printf(\"156 (16): \"); otkaz(156, 16);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nstring otkaz(int n, int asos) {\n    const string belgilar = \"0123456789ABCDEF\";\n    string natija;\n    do {\n        natija = belgilar[n % asos] + natija;\n        n /= asos;\n    } while (n > 0);\n    return natija;\n}\n\nint main() {\n    cout << \"156 (2):  \" << otkaz(156, 2) << endl;\n    cout << \"156 (8):  \" << otkaz(156, 8) << endl;\n    cout << \"156 (16): \" << otkaz(156, 16) << endl;\n    return 0;\n}",
                        "explanation": [
                            "Algoritm: sonni asosga bölamiz, qoldiqni yozamiz, bölinmani yana bölamiz — son 0 bölguniça.",
                            "`belgilar[n % asos]` qoldiqni mos belgiga aylantiradi (10 → A, 15 → F).",
                            "Qoldiqlar teskari tartibda hosil böladi, şuning uçun C da massivni oxiridan çop etamiz.",
                            "C++ da yangi belgini satr boşiga qöşamiz, natija darrov töğri tartibda böladi.",
                            "`do-while` işlatilgani sababli `n = 0` bölsa ham \"0\" çiqadi."
                        ],
                        "terminalOutput": "156 (2):  10011100\n156 (8):  234\n156 (16): 9C"
                    },
                    {
                        "name": "3-Misol: 2-likdan 10-likka ötkaziş (Gorner usuli)",
                        "desc": "\"101101\" satrini önlik songa aylantiramiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    char ikkilik[] = \"101101\";\n    int natija = 0;\n\n    for (int i = 0; ikkilik[i] != '\\0'; i++) {\n        natija = natija * 2 + (ikkilik[i] - '0');\n        printf(\"'%c' dan keyin: %d\\n\", ikkilik[i], natija);\n    }\n    printf(\"%s (2) = %d (10)\\n\", ikkilik, natija);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string ikkilik = \"101101\";\n    int natija = 0;\n    for (char c : ikkilik) {\n        natija = natija * 2 + (c - '0');\n        cout << \"'\" << c << \"' dan keyin: \" << natija << endl;\n    }\n    cout << ikkilik << \" (2) = \" << natija << \" (10)\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "Har yangi bit oldingi natijani 2 ga köpaytirib, özini qöşadi. Darajaga kötariş kerak emas.",
                            "`ikkilik[i] - '0'` belgini songa aylantiradi: '1' - '0' = 49 - 48 = 1.",
                            "Sikl satr oxiridagi `\\0` belgisida töxtaydi.",
                            "Tekşiriş: 32 + 8 + 4 + 1 = 45."
                        ],
                        "terminalOutput": "'1' dan keyin: 1\n'0' dan keyin: 2\n'1' dan keyin: 5\n'1' dan keyin: 11\n'0' dan keyin: 22\n'1' dan keyin: 45\n101101 (2) = 45 (10)"
                    },
                    {
                        "name": "4-Misol: Sondagi 1-bitlarni sanaş",
                        "desc": "Bit amallari yordamida sonning ikkilik körinişida neçta birlik borligini topamiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    unsigned int n = 181; // 10110101\n    unsigned int x = n;\n    int soni = 0;\n\n    while (x > 0) {\n        soni += x & 1;\n        x >>= 1;\n    }\n    printf(\"%u sonida %d ta birlik bit bor\\n\", n, soni);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <bitset>\nusing namespace std;\n\nint main() {\n    unsigned int n = 181;\n    bitset<8> b(n);\n    cout << n << \" = \" << b << endl;\n    cout << \"Birlik bitlar: \" << b.count() << endl;\n    return 0;\n}",
                        "explanation": [
                            "`x & 1` eng öngdagi bitni beradi: 1 yoki 0.",
                            "`x >>= 1` barça bitlarni bir xona öngga suradi, bu 2 ga bölişga teng.",
                            "`unsigned` tipi işlatiladi, çunki manfiy sonlarda öngga suriş boşqaça işlaydi.",
                            "C++ ning `bitset` klassi bitlarni körsatiş va sanaşni (`count()`) tayyor beradi."
                        ],
                        "terminalOutput": "181 sonida 5 ta birlik bit bor",
                        "terminalOutputCpp": "181 = 10110101\nBirlik bitlar: 5"
                    }
                ],
                "pitfalls": [
                    "0 soni kiritilganda sikl işlamay qolmasligi uçun `if (son == 0)` holatini alohida tekşiriş lozim.",
                    "Qoldiqlarni yozilgan tartibda qoldiriş — eng köp uçraydigan xato: natija teskari tartibda öqilişi kerak (13 → 1011 emas, 1101)."
                ],
                "theory": {
                    "formula": "13 / 2 = 6 (qoldiq 1) -> 6/2 = 3 (0) -> 3/2 = 1 (1) -> 1/2 = 0 (1) ==> 1101_2",
                    "points": [
                        "1101_2 = 1*2^3 + 1*2^2 + 0*2^1 + 1*2^0 = 8 + 4 + 0 + 1 = 13_10.",
                        "Önlikdan istalgan B asosga: sonni B ga ketma-ket bölib, qoldiqlarni teskari tartibda (pastdan yuqoriga) yozamiz.",
                        "Ikkilikdan 16-likka: bitlarni öngdan 4 tadan guruhlab, har bir guruhni bitta hex raqamga almaştiramiz: 1010 1111₂ = AF₁₆.",
                        "Ikkilikdan 8-likka: bitlarni öngdan 3 tadan guruhlaymiz: 101 101₂ = 55₈.",
                        "Kasr qismni ikkilikka ötkaziş uçun u 2 ga ketma-ket köpaytiriladi va butun qismlar yoziladi: 0.625 = 0.101₂."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_02",
        "num": 2,
        "title": {
            "uz": "2. Sanoq sistemalarida amallar & ASCII"
        },
        "shortTitle": {
            "uz": "2. Ikkilik & ASCII"
        },
        "icon": "🔤",
        "subtopics": [
            {
                "id": "sub_2_1",
                "title": {
                    "uz": "Ikkilik arifmetika va Töldiruvçi kod (Two's Complement)"
                },
                "desc": {
                    "uz": "Kompyuter protsessorida alohida ayiriş sxemasi yöq! Ayiriş amali manfiy sonni qöşiş orqali bajariladi: A - B = A + (-B). Buning uçun Two's Complement (Töldiruvçi kod) işlatiladi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Protsessorni arzon va öta tezkor qiliş uçun bitta qöşuvçi sxema (Adder) har ikkala amalni ham bajaradi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Two's complement orqali manfiy sonni hosil qiliş",
                        "desc": "Bit inkor (~a) va unga 1 qöşiş formulasi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    signed char a = 5;      // 00000101_2\n    signed char manfiy = -5;// Two's complement: ~5 + 1\n\n    printf(\"a ning qiymati:  %d\\n\", a);\n    printf(\"-a ning qiymati: %d\\n\", manfiy);\n    printf(\"Formula (~a + 1): %d\\n\", (~a) + 1);\n\n    // Qöşiş orqali ayiriş: 10 - 5 = 10 + (-5) = 5\n    int natija = 10 + manfiy;\n    printf(\"10 + (-5) natijasi: %d\\n\", natija);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <bitset>\n#include <cstdint>\n\nint main() {\n    int8_t musbat = 5;\n    int8_t manfiy = -5;\n\n    std::cout << \"+5 ikkilikda: \" << std::bitset<8>(musbat) << \"\\n\";\n    std::cout << \"-5 ikkilikda: \" << std::bitset<8>(manfiy) << \"\\n\";\n\n    return 0;\n}",
                        "explanation": [
                            "`~a` — Bitwise NOT operatori barça 0 larni 1 ga, 1 larni 0 ga aylantiradi.",
                            "`~a + 1` — Natijaga 1 qöşilsa, Two's complement manfiy son hosil böladi.",
                            "Eng yuqori bit (MSB) 1 bölsa, son manfiy hisoblanadi."
                        ],
                        "terminalOutput": "a ning qiymati:  5\n-a ning qiymati: -5\nFormula (~a + 1): -5\n10 + (-5) natijasi: 5",
                        "terminalOutputCpp": "+5 ikkilikda: 00000101\n-5 ikkilikda: 11111011"
                    },
                    {
                        "name": "2-Misol: Ikkilik qöşiş va köçiriş (carry)",
                        "desc": "Ikki sonni faqat bit amallari bilan qöşamiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    unsigned int a = 11, b = 6;\n    unsigned int x = a, y = b;\n\n    while (y != 0) {\n        unsigned int kochirish = (x & y) << 1;\n        x = x ^ y;\n        y = kochirish;\n        printf(\"yiğindi = %u, köçiriş = %u\\n\", x, y);\n    }\n    printf(\"%u + %u = %u\\n\", a, b, x);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    unsigned int a = 11, b = 6, x = a, y = b;\n    while (y != 0) {\n        unsigned int kochirish = (x & y) << 1;\n        x ^= y;\n        y = kochirish;\n        cout << \"yiğindi = \" << x << \", köçiriş = \" << y << endl;\n    }\n    cout << a << \" + \" << b << \" = \" << x << endl;\n    return 0;\n}",
                        "explanation": [
                            "`^` (XOR) bitlarni köçirişsiz qöşadi: 1+0=1, 1+1=0.",
                            "`x & y` ikkala bit ham 1 bölgan örinlarni topadi, aynan şu yerda köçiriş paydo böladi.",
                            "`<< 1` köçirişni keyingi (çapdagi) xonaga ötkazadi.",
                            "Köçiriş qolmaguniça takrorlaymiz. Protsessordagi summator ham şu mantiqda işlaydi."
                        ],
                        "terminalOutput": "yiğindi = 13, köçiriş = 4\nyiğindi = 9, köçiriş = 8\nyiğindi = 1, köçiriş = 16\nyiğindi = 17, köçiriş = 0\n11 + 6 = 17"
                    },
                    {
                        "name": "3-Misol: Toşib ketiş (overflow) hodisasi",
                        "desc": "8 bitli turlarda çegaradan çiqqanda nima bölişini köramiz.",
                        "codeC": "#include <stdio.h>\n#include <limits.h>\n\nint main() {\n    unsigned char u = 255;\n    u = u + 1;\n    printf(\"unsigned char: 255 + 1 = %d\\n\", u);\n\n    u = 0;\n    u = u - 1;\n    printf(\"unsigned char: 0 - 1 = %d\\n\", u);\n\n    printf(\"int diapazoni: %d .. %d\\n\", INT_MIN, INT_MAX);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <limits>\nusing namespace std;\n\nint main() {\n    unsigned char u = 255;\n    u = u + 1;\n    cout << \"unsigned char: 255 + 1 = \" << (int)u << endl;\n    u = 0;\n    u = u - 1;\n    cout << \"unsigned char: 0 - 1 = \" << (int)u << endl;\n    cout << \"int diapazoni: \" << numeric_limits<int>::min()\n         << \" .. \" << numeric_limits<int>::max() << endl;\n    return 0;\n}",
                        "explanation": [
                            "`unsigned char` faqat 0..255 oraliğini saqlaydi (8 bit).",
                            "255 + 1 = 256 ni 9 bitsiz yozib bölmaydi, ortiqça bit taşlab yuboriladi va 0 qoladi.",
                            "Işorasiz turlarda bu xulq aniq belgilangan. Işorali `int` toşib ketişi esa aniqlanmagan xulq (undefined behavior).",
                            "C++ da `(int)u` kerak, aks holda `cout` uni belgi sifatida çiqaradi."
                        ],
                        "terminalOutput": "unsigned char: 255 + 1 = 0\nunsigned char: 0 - 1 = 255\nint diapazoni: -2147483648 .. 2147483647"
                    },
                    {
                        "name": "4-Misol: Manfiy sonning bitlarini körsatiş",
                        "desc": "-18 soni xotirada qanday turişini bitma-bit çiqaramiz.",
                        "codeC": "#include <stdio.h>\n\nvoid bitlar(signed char x) {\n    for (int i = 7; i >= 0; i--)\n        printf(\"%d\", (x >> i) & 1);\n}\n\nint main() {\n    printf(\" 18 = \"); bitlar(18);  printf(\"\\n\");\n    printf(\"~18 = \"); bitlar(~18); printf(\"\\n\");\n    printf(\"-18 = \"); bitlar(-18); printf(\"\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <bitset>\nusing namespace std;\n\nint main() {\n    cout << \" 18 = \" << bitset<8>(18) << endl;\n    cout << \"~18 = \" << bitset<8>(~18) << endl;\n    cout << \"-18 = \" << bitset<8>(-18) << endl;\n    return 0;\n}",
                        "explanation": [
                            "1-qadam: musbat 18 ning ikkilik körinişi.",
                            "2-qadam: `~` hamma bitlarni teskarisiga almaştiradi (teskari kod).",
                            "3-qadam: teskari kodga 1 qöşilsa töldiruvçi kod, ya'ni -18 hosil böladi.",
                            "`(x >> i) & 1` i-bitni ajratib oladi. Çap tomondagi birinçi bit — işora biti."
                        ],
                        "terminalOutput": " 18 = 00010010\n~18 = 11101101\n-18 = 11101110"
                    }
                ],
                "pitfalls": [
                    "Signed va Unsigned aralaştiriş xatosi: `-1 > 0U` ifodasi C da TRUE çiqadi, çunki `-1` unsigned bölib 4294967295 ga aylanadi!",
                    "Işorali (signed) butun son toşib ketişi (masalan `INT_MAX + 1`) — noaniq xatti-harakat (UB). Işorasiz turlarda esa natija 2ⁿ ga qoldiq bölib aylanadi."
                ],
                "theory": {
                    "formula": "-X = ~X + 1 (Bitwise NOT + 1)",
                    "points": [
                        "Ikkilik qöşiş qoidalari: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (0 yozilib, 1 dilda).",
                        "Töldiruvçi kod (Two's Complement): manfiy son = barça bitlarni teskari qiliş (`~`) + 1. Eng katta bit (MSB) — işora biti: 0 musbat, 1 manfiy.",
                        "8 bitli işorali tur diapazoni: −128 … 127; işorasiz (`unsigned`): 0 … 255. n bit uçun: −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1.",
                        "Ayiriş qöşiş orqali bajariladi: A − B = A + (−B). Şuning uçun protsessorga alohida ayiriş sxemasi kerak emas.",
                        "Bitli operatorlar: `&` (VA), `|` (YOKI), `^` (XOR), `~` (inkor), `<<` va `>>` (siljitiş). `x << 1` — 2 ga köpaytiriş, `x >> 1` — 2 ga böliş."
                    ]
                }
            },
            {
                "id": "sub_2_2",
                "title": {
                    "uz": "ASCII jadvali va belgilar ustida amallar"
                },
                "desc": {
                    "uz": "Kompyuter xotirasida harflar mavjud emas, faqat sonlar bor. 'A' harfi 65 soni, 'a' harfi esa 97 soni sifatida saqlanadi. ASCII jadvali 0 dan 127 gaça bölgan 128 ta asosiy belgini standartlaştiradi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Katta harfni kiçik qiliş (`'a' - 32`), raqamli belgini haqiqiy songa aylantiriş (`'7' - '0' = 7`) va matnlarni saralaş töğridan-töğri ASCII kodlariga asoslanadi."
                },
                "hasAsciiImage": true,
                "examples": [
                    {
                        "name": "1-Misol: Belgining kodi va katta-kiçik harfga ötkaziş",
                        "desc": "'A' harfini kiçik 'a' ga va teskarisiga ötkaziş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    char katta = 'A';\n    printf(\"Belgi: %c | ASCII kodi: %d | Hex: 0x%X\\n\", katta, katta, katta);\n\n    // Kiçik harfga aylantiriş (+32)\n    char kichik = katta + 32;\n    printf(\"Kiçik harf: %c (kod: %d)\\n\", kichik, kichik);\n\n    // Belgidan sonni ajratib oliş\n    char raqamChar = '9';\n    int haqiqiySon = raqamChar - '0'; // 57 - 48 = 9\n    printf(\"Belgi '%c' haqiqiy songa aylandi: %d (x2 = %d)\\n\", \n           raqamChar, haqiqiySon, haqiqiySon * 2);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n\nint main() {\n    char ch = 'K';\n    std::cout << \"Belgi: \" << ch << \", ASCII: \" << int(ch) << \"\\n\";\n\n    // Kiçik harfga ötkaziş\n    char kichik = ch + 32;\n    std::cout << \"Kiçik: \" << kichik << \"\\n\";\n\n    return 0;\n}",
                        "explanation": [
                            "`'A'` harfining ASCII kodi — 65.",
                            "`'a'` harfining ASCII kodi — 97. Ularning farqi aynan 32 ga teng!",
                            "`'9' - '0'` — '0' belgisi 48 ga teng bölgani uçun, 57 - 48 = 9 haqiqiy butun soniga aylanadi."
                        ],
                        "terminalOutput": "Belgi: A | ASCII kodi: 65 | Hex: 0x41\nKiçik harf: a (kod: 97)\nBelgi '9' haqiqiy songa aylandi: 9 (x2 = 18)",
                        "terminalOutputCpp": "Belgi: K, ASCII: 75\nKiçik: k"
                    },
                    {
                        "name": "2-Misol: Butun alifboni siklda çop etiş",
                        "desc": "'A' dan 'Z' gaça bölgan barça harflarni bir qatorda çiqariş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    printf(\"Katta lotin harflari:\\n\");\n    for (char c = 'A'; c <= 'Z'; c++) {\n        printf(\"%c \", c);\n    }\n    printf(\"\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n\nint main() {\n    std::cout << \"Katta lotin harflari:\\n\";\n    for (char c = 'A'; c <= 'Z'; c++) {\n        std::cout << c << \" \";\n    }\n    std::cout << \"\\n\";\n    return 0;\n}",
                        "explanation": [
                            "`char` toifasi aslida 1 baytli butun son bölgani sababli, `for (char c = 'A'; c <= 'Z'; c++)` orqali 65 dan 90 gaça birma-bir oşirib boriladi."
                        ],
                        "terminalOutput": "Katta lotin harflari:\nA B C D E F G H I J K L M N O P Q R S T U V W X Y Z"
                    },
                    {
                        "name": "3-Misol: Satrdagi belgilarni turlarga ajratiş",
                        "desc": "Harf, raqam va boşqa belgilar sonini ASCII oraliqlari orqali sanaymiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    char matn[] = \"KIUT 2026: C++ & C!\";\n    int harf = 0, raqam = 0, boshqa = 0;\n\n    for (int i = 0; matn[i]; i++) {\n        char c = matn[i];\n        if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')) harf++;\n        else if (c >= '0' && c <= '9') raqam++;\n        else boshqa++;\n    }\n    printf(\"Harflar: %d\\nRaqamlar: %d\\nBoşqa: %d\\n\", harf, raqam, boshqa);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string matn = \"KIUT 2026: C++ & C!\";\n    int harf = 0, raqam = 0, boshqa = 0;\n    for (unsigned char c : matn) {\n        if (isalpha(c)) harf++;\n        else if (isdigit(c)) raqam++;\n        else boshqa++;\n    }\n    cout << \"Harflar: \" << harf << \"\\nRaqamlar: \" << raqam\n         << \"\\nBoşqa: \" << boshqa << endl;\n    return 0;\n}",
                        "explanation": [
                            "ASCII jadvalida katta harflar (65..90), kiçik harflar (97..122) va raqamlar (48..57) ketma-ket joylaşgan.",
                            "`matn[i]` şarti `\\0` ga yetganda yolğon böladi va sikl töxtaydi.",
                            "Probel, `:`, `+`, `&`, `!` belgilari \"boşqa\" guruhiga tuşadi.",
                            "`<cctype>` dagi `isalpha` va `isdigit` şu tekşiruvlarni tayyor bajaradi."
                        ],
                        "terminalOutput": "Harflar: 6\nRaqamlar: 4\nBoşqa: 9"
                    },
                    {
                        "name": "4-Misol: Sezar şifri",
                        "desc": "Har bir harfni 3 pozitsiya surib matnni şifrlaymiz va qayta oçamiz.",
                        "codeC": "#include <stdio.h>\n\nvoid sur(char s[], int k) {\n    for (int i = 0; s[i]; i++) {\n        if (s[i] >= 'a' && s[i] <= 'z')\n            s[i] = 'a' + (s[i] - 'a' + k) % 26;\n        else if (s[i] >= 'A' && s[i] <= 'Z')\n            s[i] = 'A' + (s[i] - 'A' + k) % 26;\n    }\n}\n\nint main() {\n    char s[] = \"Hello, Zebra!\";\n    sur(s, 3);\n    printf(\"Şifrlangan: %s\\n\", s);\n    sur(s, 26 - 3);\n    printf(\"Oçilgan:    %s\\n\", s);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nvoid sur(string &s, int k) {\n    for (char &c : s) {\n        if (c >= 'a' && c <= 'z') c = 'a' + (c - 'a' + k) % 26;\n        else if (c >= 'A' && c <= 'Z') c = 'A' + (c - 'A' + k) % 26;\n    }\n}\n\nint main() {\n    string s = \"Hello, Zebra!\";\n    sur(s, 3);\n    cout << \"Şifrlangan: \" << s << endl;\n    sur(s, 23);\n    cout << \"Oçilgan:    \" << s << endl;\n    return 0;\n}",
                        "explanation": [
                            "`s[i] - 'a'` harfning alifbodagi tartib raqamini (0..25) beradi.",
                            "`% 26` z dan keyin yana a ga qaytişni ta'minlaydi.",
                            "Vergul, probel va `!` özgarmaydi, çunki heç bir şartga tuşmaydi.",
                            "23 ga suriş 3 ga orqaga surişga teng, çunki 3 + 23 = 26."
                        ],
                        "terminalOutput": "Şifrlangan: Khoor, Cheud!\nOçilgan:    Hello, Zebra!"
                    }
                ],
                "pitfalls": [
                    "`'0'` belgisi 0 soniga teng emas! Uning kodi 48 ga teng.",
                    "Yangi alifbodagi ö, ğ, ş, ç harflari ASCII ga kirmaydi: UTF-8 da har biri 2 bayt egallaydi, şuning uçun `strlen(\"öş\")` 4 ga teng."
                ],
                "theory": {
                    "formula": "'A'=65, 'Z'=90 | 'a'=97, 'z'=122 | '0'=48, '9'=57 | ' '=32",
                    "points": [
                        "0..31: Boşqaruv belgilari (Enter, Backspace, Tab).",
                        "32..126: Çop etiladigan grafik belgilar.",
                        "Harf va raqam belgilari ketma-ket joylaşgan: `'B' == 'A' + 1`, `'5' == '0' + 5`. Şuning uçun belgilar ustida arifmetika qiliş mumkin.",
                        "Katta va kiçik harf orasidagi farq 32: `c + 32` — kiçik harf, `c - 32` — katta harf. Xavfsizroq usul: `toupper(c)` va `tolower(c)` (`<ctype.h>`).",
                        "`printf(\"%c\", 65)` — A çiqaradi, `printf(\"%d\", 'A')` — 65 çiqaradi: belgi va son bitta qiymatning ikki körinişi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_03",
        "num": 3,
        "title": {
            "uz": "3. Algoritmlar & Blok-sxemalar"
        },
        "shortTitle": {
            "uz": "3. Algoritmlar"
        },
        "icon": "📐",
        "subtopics": [
            {
                "id": "sub_3_1",
                "title": {
                    "uz": "Algoritm turlari: Çiziqli, Tarmoqlanuvçi va Takrorlanuvçi (Blok-sxemalar bilan)"
                },
                "desc": {
                    "uz": "Strukturali dasturlaş qoidasiga köra, har qanday dasturni 3 ta asosiy algoritmik strukturadan quriş mumkin: Çiziqli (ketma-ket), Tarmoqlanuvçi (şartli) va Takrorlanuvçi (siklik). Har birining GOST 19.701-90 standarti böyiça blok-sxema çizmasi va C/C++ kodi quyida keltirilgan."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Kod yozişdan oldin blok-sxema çiziş dasturçiga jarayon mantiqini töliq köz oldiga keltiriş, çegaraviy holatlardagi xatolarni oldindan köriş va murakkab algoritmlarni oson loyihalaş imkonini beradi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Çiziqli algoritm — Töğri törtburçak yuzi va perimetrini hisoblaş",
                        "desc": "Ketma-ket birin-ketin bajariluvçi amallar: Tomonlar kiritiladi, formula böyiça yuza hamda perimetr hisoblanadi, söng natija çop etiladi.",
                        "diagram": "flowchart-linear.svg",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    // 1. Kiritiş: Törtburçak tomonlari (sm)\n    double a = 5.0;\n    double b = 8.0;\n\n    // 2. Hisoblaş (Çiziqli ketma-ketlik)\n    double yuza = a * b;              // S = a * b\n    double perimetr = 2.0 * (a + b);  // P = 2 * (a + b)\n\n    // 3. Çiqariş\n    printf(\"=== TÖĞRI TÖRTBURÇAK (ÇIZIQLI ALGORITM) ===\\n\");\n    printf(\"Tomonlar: a = %.1f sm, b = %.1f sm\\n\", a, b);\n    printf(\"Yuzasi    (S = a * b):     %.2f sm^2\\n\", yuza);\n    printf(\"Perimetri (P = 2*(a+b)):  %.2f sm\\n\", perimetr);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 5.0, b = 8.0;\n\n    double yuza = a * b;\n    double perimetr = 2.0 * (a + b);\n\n    cout << \"=== TÖĞRI TÖRTBURÇAK (ÇIZIQLI ALGORITM) ===\" << endl;\n    cout << \"Tomonlar: a = \" << a << \" sm, b = \" << b << \" sm\" << endl;\n    cout << \"Yuzasi:     \" << yuza << \" sm^2\" << endl;\n    cout << \"Perimetri:  \" << perimetr << \" sm\" << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Blok-sxemada körib turganingizdek, jarayon töğri çiziq böylab harakatlanadi.",
                            "`a` va `b` kiritiladi, `S = a * b` va `P = 2*(a+b)` hisoblanadi, söngra ekranga çiqariladi.",
                            "Heç qanday şart yoki ortga qaytiş yöq — bu sof <strong>Çiziqli algoritm</strong>."
                        ],
                        "terminalOutput": "=== TÖĞRI TÖRTBURÇAK (ÇIZIQLI ALGORITM) ===\nTomonlar: a = 5.0 sm, b = 8.0 sm\nYuzasi    (S = a * b):     40.00 sm^2\nPerimetri (P = 2*(a+b)):  26.00 sm",
                        "terminalOutputCpp": "=== TÖĞRI TÖRTBURÇAK (ÇIZIQLI ALGORITM) ===\nTomonlar: a = 5 sm, b = 8 sm\nYuzasi:     40 sm^2\nPerimetri:  26 sm"
                    },
                    {
                        "name": "2-Misol: Tarmoqlanuvçi algoritm — Ikki sonning kattasini (Maximum) topiş",
                        "desc": "Şart tekşiriladi (a > b ?): Agar rost bölsa Ha tarmoğiga ötib max = a özlaştiriladi, aks holda Yöq tarmoğiga ötib max = b özlaştiriladi.",
                        "diagram": "flowchart-branching.svg",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a = 25;\n    int b = 40;\n    int max;\n\n    // Tarmoqlaniş: Romb şarti (a > b)\n    if (a > b) {\n        max = a; // Ha tarmoği\n    } else {\n        max = b; // Yöq tarmoği\n    }\n\n    printf(\"=== IKKI SONNING KATTASI (TARMOQLANUVÇI ALGORITM) ===\\n\");\n    printf(\"Kiritilgan sonlar: a = %d, b = %d\\n\", a, b);\n    printf(\"Natija (Maximum): %d\\n\", max);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 25, b = 40;\n    int max;\n\n    if (a > b) {\n        max = a;\n    } else {\n        max = b;\n    }\n\n    cout << \"=== IKKI SONNING KATTASI (TARMOQLANUVÇI ALGORITM) ===\" << endl;\n    cout << \"Sonlar: a = \" << a << \", b = \" << b << endl;\n    cout << \"Maximum: \" << max << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Blok-sxemada Romb şakli şartni tekşiradi (`a > b`).",
                            "`25 > 40` şarti yolğon (0) bölgani uçun boşqaruv `Yöq` tarmoğiga ötib `max = b` (40) ni oladi.",
                            "Ikkala tarmoq ham oxirida birlaşib natijani çiqaradi va dastur tugaydi."
                        ],
                        "terminalOutput": "=== IKKI SONNING KATTASI (TARMOQLANUVÇI ALGORITM) ===\nKiritilgan sonlar: a = 25, b = 40\nNatija (Maximum): 40",
                        "terminalOutputCpp": "=== IKKI SONNING KATTASI (TARMOQLANUVÇI ALGORITM) ===\nSonlar: a = 25, b = 40\nMaximum: 40"
                    },
                    {
                        "name": "3-Misol: Takrorlanuvçi (Siklik) algoritm — 1 dan N gaça sonlar yiğindisini hisoblaş",
                        "desc": "Preşartli sikl: i <= N şarti rost ekan, sikl tanasi (S = S + i, i = i + 1) qayta-qayta takrorlanadi. Şart buzilganda sikldan çiqib natija körsatiladi.",
                        "diagram": "flowchart-loop.svg",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int N = 10;\n    int S = 0;   // Yiğindi akkumulyatori\n    int i = 1;   // Sikl hisoblagiçi (qadam)\n\n    // Siklik algoritm: Preşartli sikl\n    while (i <= N) {\n        S = S + i; // Yiğindiga qöşiş\n        i = i + 1; // Qadamni 1 ga oşiriş\n    }\n\n    printf(\"=== 1 DAN N GAÇA YIĞINDI (SIKLIK ALGORITM) ===\\n\");\n    printf(\"Çegara N = %d\\n\", N);\n    printf(\"1 + 2 + 3 + ... + %d = %d\\n\", N, S);\n    printf(\"Sikl jami %d marta takrorlandi (iteratsiya).\\n\", N);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int N = 10;\n    int S = 0;\n    int i = 1;\n\n    while (i <= N) {\n        S += i;\n        i++;\n    }\n\n    cout << \"=== 1 DAN N GAÇA YIĞINDI (SIKLIK ALGORITM) ===\" << endl;\n    cout << \"Çegara N = \" << N << endl;\n    cout << \"1 + ... + \" << N << \" = \" << S << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Boşlanğiç parametrlar: `S = 0` va `i = 1` örnatiladi.",
                            "Rombda `i <= 10` tekşiriladi: 1-qadamda rost (Ha), `S = 0 + 1 = 1`, `i = 2` böladi va strelka yana şartga qaytadi.",
                            "Bu jarayon `i = 11` bölgunça 10 marta takrorlanadi. 11 <= 10 yolğon bölgaç, `Yöq` tarmoği orqali sikldan çiqadi va yiğindi (55) çop etiladi."
                        ],
                        "terminalOutput": "=== 1 DAN N GAÇA YIĞINDI (SIKLIK ALGORITM) ===\nÇegara N = 10\n1 + 2 + 3 + ... + 10 = 55\nSikl jami 10 marta takrorlandi (iteratsiya).",
                        "terminalOutputCpp": "=== 1 DAN N GAÇA YIĞINDI (SIKLIK ALGORITM) ===\nÇegara N = 10\n1 + ... + 10 = 55"
                    },
                    {
                        "name": "4-Misol: Evklid algoritmi (EKUB)",
                        "desc": "Takrorlanuvçi algoritm: ikki sonning eng katta umumiy böluvçisi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a = 84, b = 36;\n\n    while (b != 0) {\n        printf(\"a = %d, b = %d, qoldiq = %d\\n\", a, b, a % b);\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    printf(\"EKUB = %d\\n\", a);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 84, b = 36;\n    while (b != 0) {\n        cout << \"a = \" << a << \", b = \" << b << \", qoldiq = \" << a % b << endl;\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    cout << \"EKUB = \" << a << endl;\n    return 0;\n}",
                        "explanation": [
                            "Qoida: EKUB(a, b) = EKUB(b, a % b).",
                            "Blok-sxemada bu romb (şart `b != 0`) va unga qaytuvçi strelkali sikl.",
                            "`r` yordamçi özgaruvçisi eski qiymat yöqolib qolmasligi uçun kerak.",
                            "b nolga teng bölganda a ning özi javob."
                        ],
                        "terminalOutput": "a = 84, b = 36, qoldiq = 12\na = 36, b = 12, qoldiq = 0\nEKUB = 12"
                    }
                ],
                "pitfalls": [
                    "Algoritm çekli bölişi şart — abadiy davom etadigan sikl (infinite loop) xatodir."
                ],
                "theory": {
                    "formula": "Algoritm xossalari: Diskretlilik, Tuşunarlilik, Aniqlik, Ommaviylik, Natijaviylik.",
                    "points": [
                        "Oval: Boşlanişi va Tugaşi.",
                        "Parallelogramm: Kiritiş / Çiqariş.",
                        "Töğri törtburçak: Hisoblaş amallari.",
                        "Romb: Şart tekşiruvi."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: GOST 19.701-90 standarti böyiça blok-sxemalarning asosiy geometrik şakllari",
                            "desc": "Dasturlaşda blok-sxema — bu algoritmni grafik şakllar va yönaltiruvçi çiziqlar yordamida tasvirlaş vositasi.",
                            "headers": [
                                "Geometrik şakl",
                                "Blok nomi",
                                "Vazifasi",
                                "Misol"
                            ],
                            "rows": [
                                [
                                    "<code>Oval (Ellips)</code>",
                                    "Boşlaniş / Tugaş",
                                    "Algoritmning kiriş va çiqiş nuqtasini belgilaydi",
                                    "Boşlaniş, Tamom"
                                ],
                                [
                                    "<code>Parallelogramm</code>",
                                    "Kiritiş / Çiqariş",
                                    "Klaviaturadan ma'lumot kiritiş yoki ekranga natija çiqariş",
                                    "Kiritiş: a, b; Çiqariş: S"
                                ],
                                [
                                    "<code>Töğri törtburçak</code>",
                                    "Jarayon (Hisoblaş)",
                                    "Matematik formulalar va özgaruvçilar qiymatini özgartiriş",
                                    "S = a * b, i = i + 1"
                                ],
                                [
                                    "<code>Romb</code>",
                                    "Şart (Qaror qabul qiliş)",
                                    "Mantiqiy şartni tekşiriş (Ha / Yöq şoxlariga ajraladi)",
                                    "a > b ?, i <= N ?"
                                ],
                                [
                                    "<code>Olti burchak</code>",
                                    "Modifikatsiya (Sikl sarlavhasi)",
                                    "Parametrli for siklining boşlanişi va özgariş qadami",
                                    "i = 1 dan N gaça qadam 1"
                                ],
                                [
                                    "<code>Strelkalar (Çiziqlar)</code>",
                                    "Boşqaruv oqimi",
                                    "Amallarning qaysi tartibda bajariliş yönalişini körsatadi",
                                    "Yuqoridan pastga, çapdan öngga"
                                ]
                            ]
                        },
                        {
                            "title": "2-Jadval: 3 ta asosiy algoritmik strukturaning qiyosiy taqqoslovi",
                            "desc": "Barça zamonaviy dasturlar mana şu uçta konstruksiyaning özaro kombinatsiyasidan taşkil topadi.",
                            "headers": [
                                "Struktura turi",
                                "Bajariliş qoidasi",
                                "Şart tekşiruvi",
                                "C va C++ dagi ifodasi"
                            ],
                            "rows": [
                                [
                                    "<strong>1. Çiziqli</strong>",
                                    "Barça amallar yuqoridan pastga qat'iy ketma-ket, birin-ketin bajariladi",
                                    "Yöq (heç qanday şartsiz)",
                                    "Ketma-ket kelgan operatorlar"
                                ],
                                [
                                    "<strong>2. Tarmoqlanuvçi</strong>",
                                    "Şartga qarab faqat bitta tarmoq tanlanadi (töliq yoki töliqsiz)",
                                    "Mavjud (Romb şakli orqali)",
                                    "<code>if</code>, <code>else if</code>, <code>else</code>, <code>switch</code>"
                                ],
                                [
                                    "<strong>3. Takrorlanuvçi (Siklik)</strong>",
                                    "Bir xil amallar bloki (sikl tanasi) şart bajarilgunça qayta-qayta takrorlanadi",
                                    "Mavjud (sikl boşi yoki oxirida)",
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
            "uz": "4. Dasturlaşga kiriş: Sintaksis, Nuqta-vergul va Kutubxonalar"
        },
        "shortTitle": {
            "uz": "4. C & C++ Kiriş"
        },
        "icon": "💻",
        "subtopics": [
            {
                "id": "sub_4_1",
                "title": {
                    "uz": "Dastur sintaksisi, Nuqta-vergul (;), Kutubxonalar (#include) va main()"
                },
                "desc": {
                    "uz": "C va C++ dasturlarining har bir qatori qat'iy qoidalarga böysunadi. Kutubxona nima uçun ulanadi? Nuqta-vergul nima uçun şart? Operatsion tizim nega aynan main() funksiyasini qidiradi? Barça savollarga amaliy javoblar."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? 1) Nuqta-vergul (;) — kompyuterga 'bu buyruq tugadi, keyingisiga öt' degan signal. U tuşib qolsa, kompilyator ikkita buyruqni bir-biriga qöşib yuborib 'expected ; before...' xatosini beradi. 2) Kutubxona (#include) — tayyor buyruqlar luğati. <stdio.h> bölmasa kompyuter 'printf nima özi?' deb hayron qoladi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Dastur anatomiyasi — Nuqta-vergul va Kutubxona işlaşi",
                        "desc": "Eng sodda 'Salom Dunyo' dasturida har bir belgi va sözning vazifasi.",
                        "codeC": "#include <stdio.h> // 1. Kutubxona: printf buyruğini olib keladi\n\nint main() {        // 2. Kiriş eşigi: dastur şu yerdan boşlanadi\n    // 3. Ekranga çiqariş buyruği:\n    printf(\"Salom, KIUT talabalari!\\n\"); // Har bir buyruq oxirida ';' şart!\n\n    int yil = 2026;                       // Özgaruvçi e'lon qilindi va ';' qöyildi\n    printf(\"Joriy öquv yili: %d\\n\", yil);\n\n    return 0;       // 4. Operatsion tizimga muvaffaqiyatli tugaganini bildiriş\n}                   // 5. main blokining yopilişi",
                        "codeCpp": "#include <iostream> // 1. Kutubxona: cout va cin uçun\nusing namespace std; // 2. Nomlar fazosi: har safar std:: yozmaslik uçun\n\nint main() {         // 3. Kiriş eşigi\n    cout << \"Salom, KIUT talabalari!\" << endl; // ';' unutilmasligi şart!\n\n    int yil = 2026;\n    cout << \"Joriy öquv yili: \" << yil << endl;\n\n    return 0;        // 4. Muvaffaqiyatli yakun\n}",
                        "explanation": [
                            "`#include <stdio.h>` (C) yoki `<iostream>` (C++) — Kompyuterga `printf` yoki `cout` funksiyalarining tayyor luğatini ulaydi. Buni yozmasangiz, kompilyator `undefined reference to printf` xatosini beradi.",
                            "`int main()` — Operatsion tizim dasturni işga tuşirganida birinçi bölib qidiradigan eşigi. Kod aynan şu yerdan öqila boşlaydi.",
                            "`{` va `}` — Figurali qavslar kod blokining (scope) boşi va oxirini belgilaydi.",
                            "Nuqta-vergul (`;`) — Dasturlaş tilidagi nuqta. Har bir alohida buyruq oxiriga qöyiladi.",
                            "`\\n` yoki `endl` — Matnni yangi qatorga tuşiradi.",
                            "`return 0;` — Operatsion tizimga 'Dastur xatosiz va töliq bajarildi' deb 0 kodini qaytaradi."
                        ],
                        "terminalOutput": "Salom, KIUT talabalari!\nJoriy öquv yili: 2026"
                    },
                    {
                        "name": "2-Misol: Maxsus formatlovçi belgilar (Escape Sequences)",
                        "desc": "Yangi qator (\\n), tabulyatsiya (\\t), qöştirnoq (\\\") va teskari sleş (\\\\).",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    printf(\"Ism:\\t\\tHumoyun\\n\");\n    printf(\"Universitet:\\tKIUT\\n\");\n    printf(\"Kitob nomi:\\t\\\"Dasturlaş I (C)\\\"\\n\");\n    printf(\"Fayl yöli:\\tC:\\\\KIUT\\\\code.c\\n\");\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Ism:\\t\\tHumoyun\" << endl;\n    cout << \"Universitet:\\tKIUT\" << endl;\n    cout << \"Kitob nomi:\\t\\\"Dasturlaş I (C++)\\\"\" << endl;\n    cout << \"Fayl yöli:\\tC:\\\\KIUT\\\\code.cpp\" << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`\\n` — Newline (yangi qatorga ötiş).",
                            "`\\t` — Tabulyatsiya (matnni jadval kabi 4-8 probel surib beradi).",
                            "`\\\"` — Matn içida qöştirnoq belgisining özini çop etiş.",
                            "`\\\\` — Matn içida teskari sleş belgisini çop etiş."
                        ],
                        "terminalOutput": "Ism:\t\tHumoyun\nUniversitet:\tKIUT\nKitob nomi:\t\"Dasturlaş I (C)\"\nFayl yöli:\tC:\\KIUT\\code.c",
                        "terminalOutputCpp": "Ism:\t\tHumoyun\nUniversitet:\tKIUT\nKitob nomi:\t\"Dasturlaş I (C++)\"\nFayl yöli:\tC:\\KIUT\\code.cpp"
                    },
                    {
                        "name": "3-Misol: Funksiyalarga bölingan birinçi dastur va izohlar",
                        "desc": "Dastur tuzilişi: izoh, prototip, main va funksiya.",
                        "codeC": "#include <stdio.h>\n\n/* Prototip: funksiya haqida oldindan xabar */\nvoid chiziq(void);\n\nint main(void) {\n    chiziq();\n    printf(\"   Programming I\\n\");\n    chiziq();\n    return 0;   // 0 - dastur muvaffaqiyatli tugadi\n}\n\nvoid chiziq(void) {\n    printf(\"====================\\n\");\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\n// Prototip\nvoid chiziq();\n\nint main() {\n    chiziq();\n    cout << \"   Programming I\" << endl;\n    chiziq();\n    return 0;\n}\n\nvoid chiziq() {\n    cout << \"====================\" << endl;\n}",
                        "explanation": [
                            "`#include` — preprotsessor buyruği, oxirida `;` qöyilmaydi.",
                            "Prototip kompilyatorga funksiya keyinroq yozilişini bildiradi.",
                            "Dastur har doim `main` dan boşlanadi, boşqa funksiyalar faqat çaqirilganda işlaydi.",
                            "`//` bir qatorli, `/* ... */` köp qatorli izoh. Kompilyator ularni taşlab yuboradi."
                        ],
                        "terminalOutput": "====================\n   Programming I\n===================="
                    },
                    {
                        "name": "4-Misol: printf format kengligi va jadval çiqariş",
                        "desc": "Natijani tekis ustunlar körinişida formatlaymiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    printf(\"%-8s|%5s|%8s\\n\", \"Nomi\", \"Soni\", \"Narxi\");\n    printf(\"%-8s|%5d|%8.2f\\n\", \"Daftar\", 12, 3500.5);\n    printf(\"%-8s|%5d|%8.2f\\n\", \"Ruçka\", 7, 1200.0);\n    printf(\"%05d\\n\", 42);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    cout << left << setw(8) << \"Nomi\" << \"|\" << right << setw(5) << \"Soni\"\n         << \"|\" << setw(8) << \"Narxi\" << endl;\n    cout << fixed << setprecision(2);\n    cout << left << setw(8) << \"Daftar\" << \"|\" << right << setw(5) << 12\n         << \"|\" << setw(8) << 3500.5 << endl;\n    cout << left << setw(8) << \"Ruçka\" << \"|\" << right << setw(5) << 7\n         << \"|\" << setw(8) << 1200.0 << endl;\n    cout << setfill('0') << setw(5) << 42 << endl;\n    return 0;\n}",
                        "explanation": [
                            "`%5d` — kamida 5 ta örin ajratadi va öngga tekislaydi.",
                            "`%-8s` dagi `-` çapga tekislaydi.",
                            "`%8.2f` — umumiy kenglik 8, nuqtadan keyin 2 ta raqam.",
                            "`%05d` böş örinlarni nol bilan töldiradi.",
                            "C++ da şu işni `<iomanip>` dagi `setw`, `setprecision`, `setfill` bajaradi."
                        ],
                        "terminalOutput": "Nomi    | Soni|   Narxi\nDaftar  |   12| 3500.50\nRuçka  |    7| 1200.00\n00042"
                    }
                ],
                "pitfalls": [
                    "Nuqta-vergul xatosi: `#include` yoki `main()` dan keyin nuqta-vergul qöyilmaydi! Masalan `int main();` yozilsa, dastur işlamaydi.",
                    "Nuqta-vergulni unutiş: Buyruq oxirida ';' qolib ketsa, kompilyator keyingi qatorni körsatib xatolik berişi mumkin."
                ],
                "theory": {
                    "formula": "Manba (.c/.cpp) -> Preprocessor (#include) -> Compiler -> Linker -> Executable (.exe)",
                    "points": [
                        "stdio.h: Standard Input Output Header.",
                        "iostream: Input Output Stream.",
                        "Har bir C/C++ dasturi `main()` funksiyasidan boşlab bajariladi. Dasturda faqat bitta `main` bölişi mumkin.",
                        "Figurali qavslar `{ }` blokni (funksiya tanasi, sikl, şart) çegaralaydi; har bir oçilgan qavs yopilişi şart.",
                        "Izohlar: `// bir qatorli` va `/* köp qatorli */`. Kompilyator ularni e'tiborsiz qoldiradi.",
                        "C va C++ katta-kiçik harfni farqlaydi: `Main` yoki `PRINTF` — boşqa nomlar, ular xato beradi."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: Maxsus formatlovçi belgilar (Escape Sequences)",
                            "desc": "Matn içida yangi qatorga ötiş, tabulyatsiya yoki maxsus belgilarni ekranga çiqariş vositalari.",
                            "headers": [
                                "Escape Belgi",
                                "Nomi / Tavsifi",
                                "Misol sintaksis",
                                "Ekranda körinişi"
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
                                    "Gorizontal Tabulyatsiya (Tab - 4 yoki 8 böş joy)",
                                    "<code>printf(\"A\\tB\\tC\");</code>",
                                    "A    B    C"
                                ],
                                [
                                    "<code>\\\\</code>",
                                    "Teskari sleş belgisining özi (Backslash)",
                                    "<code>printf(\"C:\\\\fayllar\");</code>",
                                    "C:\\fayllar"
                                ],
                                [
                                    "<code>\\\"</code>",
                                    "Qöştirnoq belgisini matnda çiqariş",
                                    "<code>printf(\"Kitob \\\"O'tkan kunlar\\\"\");</code>",
                                    "Kitob \"O'tkan kunlar\""
                                ],
                                [
                                    "<code>\\0</code>",
                                    "Satr tugaş belgisi (Null-terminator)",
                                    "<code>char satr[] = \"A\\0B\";</code>",
                                    "Faqat A körinadi (satr tugaydi)"
                                ],
                                [
                                    "<code>\\a</code>",
                                    "Ogohlantiriş signali (Beep ovozi)",
                                    "<code>printf(\"\\a\");</code>",
                                    "Tizim qisqa ovoz çiqaradi"
                                ],
                                [
                                    "<code>\\r</code>",
                                    "Karetkani satr boşiga qaytariş",
                                    "<code>printf(\"Yuklanmoqda...\\rBajarildi\");</code>",
                                    "Bajarilmoqda ustiga yozadi"
                                ]
                            ]
                        },
                        {
                            "title": "2-Jadval: Konsolga çiqariş format spetsifikatorlari (Format Specifiers)",
                            "desc": "printf va scanf funksiyalarida har bir toifadagi qiymatni töğri öqiş va çop etiş belgisi.",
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
                                    "Önlik butun son",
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
                                    "Körsatkiç (Pointer)",
                                    "Operativ xotira (RAM) manzili (Hex)",
                                    "<code>printf(\"%p\", &son);</code> ➔ 0x7ffd5a9c"
                                ],
                                [
                                    "<code>%x</code> / <code>%X</code>",
                                    "<code>unsigned int</code>",
                                    "Ön oltilik sanoq sistemasi (Hex)",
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
                    "uz": "Kiritiş amallari: scanf va cin, manzil belgisi (&)"
                },
                "desc": {
                    "uz": "Foydalanuvçi bilan muloqot: klaviaturadan sonlar va belgilarni öqiş. C tilida `scanf` da nega `&` belgisi şart, C++ dagi `cin >>` dan qanday farq qiladi?"
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Foydalanuvçi klaviaturada son kiritganda, `scanf` öşa sonni xotiradagi özgaruvçi manziliga borib yozişi kerak. Agar `&` qöyilmasa, dastur begona manzilga yozişga urinib darhol qulaydi (Segmentation Fault)!"
                },
                "examples": [
                    {
                        "name": "1-Misol: Ikkita sonni kiritib yiğindisini hisoblaş",
                        "desc": "Klaviaturadan ikkita sonni öqib, ularni qöşiş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int son1, son2;\n\n    printf(\"Ikkita butun son kiriting (masalan 15 va 25):\\n\");\n    // scanf da özgaruvçi oldiga & belgisi qöyiladi!\n    scanf(\"%d %d\", &son1, &son2);\n\n    int yigindi = son1 + son2;\n    printf(\"Natija: %d + %d = %d\\n\", son1, son2, yigindi);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int son1, son2;\n\n    cout << \"Ikkita butun son kiriting (masalan 15 va 25):\" << endl;\n    cin >> son1 >> son2; // & belgisi şart emas, toifa avtomatik olinadi\n\n    int yigindi = son1 + son2;\n    cout << \"Natija: \" << son1 << \" + \" << son2 << \" = \" << yigindi << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`scanf(\"%d %d\", &son1, &son2);` — `%d` butun son kutadi, `&son1` esa öşa sonni aynan `son1` ning xotira manziliga borib yozişini bildiradi.",
                            "`cin >> son1 >> son2;` — C++ da oqim operatori xotira manzillarini özi boşqaradi, `&` qöyiş talab qilinmaydi."
                        ],
                        "terminalOutput": "Ikkita butun son kiriting (masalan 15 va 25):\nNatija: 15 + 25 = 40",
                        "stdin": "15 25"
                    },
                    {
                        "name": "2-Misol: Doira yuzi: haqiqiy son kiritiş",
                        "desc": "scanf da `%lf`, C++ da cin bilan double oqiymiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    double r;\n    printf(\"Radiusni kiriting:\\n\");\n    if (scanf(\"%lf\", &r) != 1 || r < 0) {\n        printf(\"Notöğri qiymat!\\n\");\n        return 1;\n    }\n    const double PI = 3.14159265;\n    printf(\"Yuza: %.2f\\n\", PI * r * r);\n    printf(\"Uzunlik: %.2f\\n\", 2 * PI * r);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    double r;\n    cout << \"Radiusni kiriting:\" << endl;\n    if (!(cin >> r) || r < 0) {\n        cout << \"Notöğri qiymat!\" << endl;\n        return 1;\n    }\n    const double PI = 3.14159265;\n    cout << fixed << setprecision(2);\n    cout << \"Yuza: \" << PI * r * r << endl;\n    cout << \"Uzunlik: \" << 2 * PI * r << endl;\n    return 0;\n}",
                        "explanation": [
                            "`double` oqiş uçun `scanf` da `%lf` şart (`printf` da `%f` yetarli).",
                            "`&r` — özgaruvçining manzili. `scanf` qiymatni aynan şu manzilga yozadi.",
                            "`scanf` muvaffaqiyatli oqilgan qiymatlar sonini qaytaradi, uni tekşiriş yaxşi odat.",
                            "Namuna uçun kiritilgan qiymat: 5."
                        ],
                        "terminalOutput": "Radiusni kiriting:\nYuza: 78.54\nUzunlik: 31.42",
                        "stdin": "5"
                    },
                    {
                        "name": "3-Misol: Belgi va söz kiritiş",
                        "desc": "Ism, yoş va guruh harfini oqiymiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    char ism[32];\n    int yosh;\n    char guruh;\n\n    scanf(\"%31s\", ism);\n    scanf(\"%d\", &yosh);\n    scanf(\" %c\", &guruh);\n\n    printf(\"Ism: %s\\nYoş: %d\\nGuruh: %c\\n\", ism, yosh, guruh);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string ism;\n    int yosh;\n    char guruh;\n\n    cin >> ism >> yosh >> guruh;\n\n    cout << \"Ism: \" << ism << \"\\nYoş: \" << yosh\n         << \"\\nGuruh: \" << guruh << endl;\n    return 0;\n}",
                        "explanation": [
                            "Massiv nomi özi manzil bölgani uçun `ism` oldiga `&` qöyilmaydi.",
                            "`%31s` bufer toşib ketişidan himoya qiladi: 31 belgi + `\\0`.",
                            "`\" %c\"` dagi probel oldingi Enter belgisini ötkazib yuboradi.",
                            "Namuna kiritiş: Aziza 19 B."
                        ],
                        "terminalOutput": "Ism: Aziza\nYoş: 19\nGuruh: B",
                        "stdin": "Aziza 19 B"
                    },
                    {
                        "name": "4-Misol: Sekundlarni soat:daqiqa:soniyaga ötkaziş",
                        "desc": "Kiritilgan butun sonni böliş va qoldiq bilan ajratamiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int jami;\n    scanf(\"%d\", &jami);\n\n    int soat = jami / 3600;\n    int daqiqa = (jami % 3600) / 60;\n    int soniya = jami % 60;\n\n    printf(\"%d soniya = %02d:%02d:%02d\\n\", jami, soat, daqiqa, soniya);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int jami;\n    cin >> jami;\n    int soat = jami / 3600;\n    int daqiqa = (jami % 3600) / 60;\n    int soniya = jami % 60;\n    cout << jami << \" soniya = \" << setfill('0')\n         << setw(2) << soat << \":\" << setw(2) << daqiqa << \":\"\n         << setw(2) << soniya << endl;\n    return 0;\n}",
                        "explanation": [
                            "Bir soatda 3600 soniya bor, butun böliş töliq soatlarni beradi.",
                            "`jami % 3600` soatlardan ortib qolgan soniyalar.",
                            "`%02d` bir xonali sonni 05 körinişida çiqaradi.",
                            "Namuna kiritiş: 7384."
                        ],
                        "terminalOutput": "7384 soniya = 02:03:04",
                        "stdin": "7384"
                    }
                ],
                "pitfalls": [
                    "Oddiy sonli özgaruvçilarda `scanf(\"%d\", son1);` deb yoziş — `&` unutilganligi sababli dasturni 'Crash' qiladi.",
                    "Satr massivlarida esa `&` qöyilmaydi: `scanf(\"%s\", ism);`, çunki massiv nomi özi xotira manzilidir.",
                    "`scanf(\"%d\")` dan keyin `scanf(\"%c\")` işlatilsa, buferda qolgan Enter (`\\n`) belgisi öqiladi. Yeçim: `scanf(\" %c\", &c);` — format boşida probel."
                ],
                "theory": {
                    "formula": "scanf(\"%format\", &variable); vs std::cin >> variable;",
                    "points": [
                        "%d (int), %f (float), %lf (double), %c (char), %s (string).",
                        "`scanf` bir nechta qiymatni birdaniga öqiy oladi: `scanf(\"%d %d\", &a, &b);`. C++ da: `cin >> a >> b;`.",
                        "`scanf(\"%s\")` va `cin >> s` faqat birinçi probelgaça öqiydi. Butun qatorni öqiş uçun C da `fgets(s, size, stdin)`, C++ da `getline(cin, s)` işlatiladi.",
                        "`scanf` muvaffaqiyatli öqilgan qiymatlar sonini qaytaradi — uni tekşirib, notöğri kiritişni aniqlaş mumkin."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_05",
        "num": 5,
        "title": {
            "uz": "5. Ma'lumot turlari & Özgaruvçilar"
        },
        "shortTitle": {
            "uz": "5. Ma'lumot turlari"
        },
        "icon": "📦",
        "subtopics": [
            {
                "id": "sub_5_1",
                "title": {
                    "uz": "Primitiv turlar, xotira hajmlari va Konstantalar"
                },
                "desc": {
                    "uz": "Özgaruvçi — qiymat saqlaş uçun operativ xotiradan (RAM) ajratilgan nomli maydon. C/C++ da toifalar: int, float, double, char, bool."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Töğri toifani tanlaş xotirani tejaydi va hisoblaşda kasr qismning yöqolib ketişining oldini oladi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Barça asosiy toifalar bilan işlaş",
                        "desc": "int, double, char, bool va const e'lon qiliş.",
                        "codeC": "#include <stdio.h>\n#include <stdbool.h> // bool toifasi uçun\n\nint main() {\n    int yosh = 19;\n    double ortachaBaho = 4.85;\n    char guruh = 'A';\n    bool stipendiya = true;\n\n    const double PI = 3.14159; // Özgarmas son\n\n    printf(\"Yoş: %d\\n\", yosh);\n    printf(\"Örtaça baho: %.2f\\n\", ortachaBaho);\n    printf(\"Guruh: %c\\n\", guruh);\n    printf(\"Stipendiya: %s\\n\", stipendiya ? \"Bor\" : \"Yöq\");\n    printf(\"PI özgarmasi: %.5f\\n\", PI);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int yosh = 19;\n    double ortachaBaho = 4.85;\n    char guruh = 'A';\n    bool stipendiya = true;\n\n    const double PI = 3.14159;\n\n    cout << \"Yoş: \" << yosh << endl;\n    cout << \"Örtaça baho: \" << ortachaBaho << endl;\n    cout << \"Guruh: \" << guruh << endl;\n    cout << \"Stipendiya: \" << (stipendiya ? \"Bor\" : \"Yöq\") << endl;\n    cout << \"PI özgarmasi: \" << PI << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`int` — 4 baytli butun son (-2 milliarddan +2 milliardgaça).",
                            "`double` — 8 baytli yuqori aniqlikdagi kasr son.",
                            "`const` — Özgarmas qiymat, uni dastur davomida özgartirib bölmaydi."
                        ],
                        "terminalOutput": "Yoş: 19\nÖrtaça baho: 4.85\nGuruh: A\nStipendiya: Bor\nPI özgarmasi: 3.14159"
                    },
                    {
                        "name": "2-Misol: Toifalarni özgartiriş (Type Casting)",
                        "desc": "Butun sonli bölinişda kasr qismni saqlab qoliş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int umumiyBall = 19;\n    int fanlarSoni = 4;\n\n    // Xato usul: 19 / 4 = 4 bölib qoladi!\n    double xatoOrtacha = umumiyBall / fanlarSoni;\n\n    // Töğri usul: (double) bilan casting qiliş\n    double togriOrtacha = (double)umumiyBall / fanlarSoni;\n\n    printf(\"Xato örtaça:  %.2f\\n\", xatoOrtacha);\n    printf(\"Töğri örtaça: %.2f\\n\", togriOrtacha);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int umumiyBall = 19;\n    int fanlarSoni = 4;\n\n    double togriOrtacha = static_cast<double>(umumiyBall) / fanlarSoni;\n    cout << \"Töğri örtaça: \" << togriOrtacha << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Ikkita butun son (`int / int`) bölinganda kasr qism taşlab yuboriladi!",
                            "`(double)umumiyBall` ifodasi sonni vaqtinça kasrga aylantiradi va 4.75 natijasini beradi."
                        ],
                        "terminalOutput": "Xato örtaça:  4.00\nTöğri örtaça: 4.75",
                        "terminalOutputCpp": "Töğri örtaça: 4.75"
                    },
                    {
                        "name": "3-Misol: Turlarning hajmi va çegaralari",
                        "desc": "sizeof va limits.h yordamida turlarni örganamiz.",
                        "codeC": "#include <stdio.h>\n#include <limits.h>\n\nint main() {\n    printf(\"char:      %d bayt, %d .. %d\\n\", (int)sizeof(char), SCHAR_MIN, SCHAR_MAX);\n    printf(\"short:     %d bayt, %d .. %d\\n\", (int)sizeof(short), SHRT_MIN, SHRT_MAX);\n    printf(\"int:       %d bayt, %d .. %d\\n\", (int)sizeof(int), INT_MIN, INT_MAX);\n    printf(\"long long: %d bayt\\n\", (int)sizeof(long long));\n    printf(\"double:    %d bayt\\n\", (int)sizeof(double));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <climits>\nusing namespace std;\n\nint main() {\n    cout << \"char:      \" << sizeof(char) << \" bayt, \" << SCHAR_MIN << \" .. \" << SCHAR_MAX << endl;\n    cout << \"short:     \" << sizeof(short) << \" bayt, \" << SHRT_MIN << \" .. \" << SHRT_MAX << endl;\n    cout << \"int:       \" << sizeof(int) << \" bayt, \" << INT_MIN << \" .. \" << INT_MAX << endl;\n    cout << \"long long: \" << sizeof(long long) << \" bayt\" << endl;\n    cout << \"double:    \" << sizeof(double) << \" bayt\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "`sizeof` tur yoki özgaruvçi egallaydigan baytlar sonini qaytaradi.",
                            "n bitli işorali tur diapazoni: -2^(n-1) .. 2^(n-1)-1.",
                            "Hajmlar platformaga boğliq bölişi mumkin, şu sabab ularni yodlaş örniga `sizeof` bilan tekşiriş kerak.",
                            "`(int)` ga ötkaziş `%d` formatiga mos bölişi uçun."
                        ],
                        "terminalOutput": "char:      1 bayt, -128 .. 127\nshort:     2 bayt, -32768 .. 32767\nint:       4 bayt, -2147483648 .. 2147483647\nlong long: 8 bayt\ndouble:    8 bayt"
                    },
                    {
                        "name": "4-Misol: float aniqligi va soliştiriş",
                        "desc": "0.1 + 0.2 nega aynan 0.3 emas?",
                        "codeC": "#include <stdio.h>\n#include <math.h>\n\nint main() {\n    double x = 0.1 + 0.2;\n    printf(\"x = %.17f\\n\", x);\n    printf(\"x == 0.3 ? %s\\n\", x == 0.3 ? \"ha\" : \"yöq\");\n    printf(\"fabs(x - 0.3) < 1e-9 ? %s\\n\", fabs(x - 0.3) < 1e-9 ? \"ha\" : \"yöq\");\n\n    float f = 16777216.0f;\n    f = f + 1.0f;\n    printf(\"float: %.1f\\n\", f);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\n#include <cmath>\nusing namespace std;\n\nint main() {\n    double x = 0.1 + 0.2;\n    cout << \"x = \" << fixed << setprecision(17) << x << endl;\n    cout << \"x == 0.3 ? \" << (x == 0.3 ? \"ha\" : \"yöq\") << endl;\n    cout << \"fabs(x - 0.3) < 1e-9 ? \" << (fabs(x - 0.3) < 1e-9 ? \"ha\" : \"yöq\") << endl;\n    float f = 16777216.0f;\n    f = f + 1.0f;\n    cout << \"float: \" << setprecision(1) << f << endl;\n    return 0;\n}",
                        "explanation": [
                            "0.1 va 0.2 ikkilik sanoqda çeksiz kasr, şu sabab ular taxminiy saqlanadi.",
                            "Haqiqiy sonlarni `==` bilan soliştirmang, farqni kiçik aniqlik (epsilon) bilan tekşiring.",
                            "`float` da atigi 24 bit mantissa bor: 16777217 ni saqlab bölmaydi.",
                            "Pul hisoblarida köpinça butun son (tiyinlarda) işlatiladi."
                        ],
                        "terminalOutput": "x = 0.30000000000000004\nx == 0.3 ? yöq\nfabs(x - 0.3) < 1e-9 ? ha\nfloat: 16777216.0"
                    }
                ],
                "pitfalls": [
                    "Eng maşhur talaba xatosi: `double res = 5 / 2;` yoziş. Natija 2.0 çiqadi, 2.5 emas!",
                    "Qiymat berilmagan lokal özgaruvçi (`int x; printf(\"%d\", x);`) tasodifiy «axlat» qiymatga ega. Har doim boşlanğiç qiymat bering."
                ],
                "theory": {
                    "formula": "char: 1 bayt, int: 4 bayt, float: 4 bayt, double: 8 bayt.",
                    "points": [
                        "Signed: Musbat va manfiy sonlar.",
                        "Unsigned: Faqat musbat sonlar (diapazon 2 barobar kattaroq).",
                        "`float` taxminan 6–7 xona, `double` 15–16 xona aniqlik beradi. Hisob-kitoblarda odatda `double` tanlanadi.",
                        "`sizeof(tur)` turning baytlardagi hajmini beradi. Hajmlar platformaga boğliq, faqat `sizeof(char) == 1` kafolatlangan.",
                        "Konstantalar: `const double PI = 3.14;` (turi bor, tavsiya etiladi) yoki `#define PI 3.14` (preprotsessor almaştiriş, turi yöq).",
                        "Özgaruvçi nomi harf yoki `_` bilan boşlanadi, raqam bilan boşlanmaydi. Kalit sözlar (`int`, `for`, `return` ...) nom bölolmaydi."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: C va C++ Asosiy ma'lumot turlari (Primitive Data Types)",
                            "desc": "Xotira ölçami kompyuter arxitekturasi va tizimiga (32/64-bit) boğliq.",
                            "headers": [
                                "Toifa (Type)",
                                "Xotira hajmi",
                                "Diapazoni (Qiymat çegarasi)",
                                "Format",
                                "Tavsifi"
                            ],
                            "rows": [
                                [
                                    "<code>char</code>",
                                    "1 bayt (8 bit)",
                                    "-128 dan 127 gaça (yoki 0..255)",
                                    "<code>%c</code>",
                                    "Yakka belgi yoki kiçik butun son"
                                ],
                                [
                                    "<code>short int</code>",
                                    "2 bayt (16 bit)",
                                    "-32,768 dan 32,767 gaça",
                                    "<code>%hd</code>",
                                    "Kiçikroq butun sonlar"
                                ],
                                [
                                    "<code>int</code>",
                                    "4 bayt (32 bit)",
                                    "-2,147,483,648 dan 2,147,483,647 gaça",
                                    "<code>%d</code>",
                                    "Standart butun sonlar toifasi"
                                ],
                                [
                                    "<code>long long</code>",
                                    "8 bayt (64 bit)",
                                    "&plusmn;9.22 &times; 10<sup>18</sup> gaça",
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
            "uz": "6. Amal operatorlari & Matematik/Trigonometrik funksiyalar"
        },
        "shortTitle": {
            "uz": "6. Amal operatorlari & Math"
        },
        "icon": "⚡",
        "subtopics": [
            {
                "id": "sub_6_1",
                "title": {
                    "uz": "Arifmetik, Soliştiriş, Mantiqiy va Inkrement operatorlar"
                },
                "desc": {
                    "uz": "Hisob-kitoblar va şartlarni tekşiriş vositalari: +, -, *, /, % (qoldiq), ==, !=, <, >, && (va), || (yoki), ! (inkor), hamda ternary (? :)."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Masalan, `son % 2` orqali juft-toqlikni, `a > b ? a : b` orqali esa 1 qatorda kattasini topiş mumkin."
                },
                "examples": [
                    {
                        "name": "1-Misol: Qoldiq (%) va Inkrement (++a va a++) farqi",
                        "desc": "Postfiks va prefiks inkrement amallari hamda ternary operatori.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a = 5;\n\n    printf(\"Boşlanğiç a: %d\\n\", a);\n    printf(\"Postfiks (a++):  %d (avval işlatadi, keyin oşiradi)\\n\", a++);\n    printf(\"Hozirgi a:       %d\\n\", a);\n    printf(\"Prefiks (++a):   %d (avval oşiradi, keyin işlatadi)\\n\", ++a);\n\n    // Qoldiq amali\n    int son = 17;\n    printf(\"\\n17 %% 5 = %d (qoldiq)\\n\", son % 5);\n\n    // Ternary operator\n    int yosh = 20;\n    printf(\"Holat: %s\\n\", (yosh >= 18) ? \"Katta yoşli\" : \"Kiçik yoşli\");\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 5;\n    cout << \"Postfiks: \" << a++;\n    cout << \", hozir: \" << a << endl;\n    cout << \"Prefiks:  \" << ++a << endl;\n\n    int yosh = 20;\n    cout << \"Holat: \" << ((yosh >= 18) ? \"Katta yoşli\" : \"Kiçik yoşli\") << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`a++` — avval `a` ning eski qiymatini çiqaradi, keyin 1 qöşadi.",
                            "`++a` — avval qiymatni 1 ga oşiradi, keyin yangi qiymatni çiqaradi.",
                            "`(şart) ? ifoda1 : ifoda2` — agar şart rost bölsa ifoda1, aks holda ifoda2 ni tanlaydi."
                        ],
                        "terminalOutput": "Boşlanğiç a: 5\nPostfiks (a++):  5 (avval işlatadi, keyin oşiradi)\nHozirgi a:       6\nPrefiks (++a):   7 (avval oşiradi, keyin işlatadi)\n\n17 % 5 = 2 (qoldiq)\nHolat: Katta yoşli",
                        "terminalOutputCpp": "Postfiks: 5, hozir: 6\nPrefiks:  7\nHolat: Katta yoşli"
                    },
                    {
                        "name": "2-Misol: Mantiqiy operatorlar va qisqa hisoblaş",
                        "desc": "&&, || operatorlari öng tomonni qaçon hisoblamasligini köramiz.",
                        "codeC": "#include <stdio.h>\n\nint tekshir(const char *nom, int qiymat) {\n    printf(\"  %s çaqirildi\\n\", nom);\n    return qiymat;\n}\n\nint main() {\n    printf(\"0 && ...\\n\");\n    int a = tekshir(\"A\", 0) && tekshir(\"B\", 1);\n    printf(\"1 || ...\\n\");\n    int b = tekshir(\"C\", 1) || tekshir(\"D\", 0);\n    printf(\"a = %d, b = %d, !a = %d\\n\", a, b, !a);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nbool tekshir(const char *nom, bool qiymat) {\n    cout << \"  \" << nom << \" çaqirildi\" << endl;\n    return qiymat;\n}\n\nint main() {\n    cout << \"0 && ...\" << endl;\n    bool a = tekshir(\"A\", false) && tekshir(\"B\", true);\n    cout << \"1 || ...\" << endl;\n    bool b = tekshir(\"C\", true) || tekshir(\"D\", false);\n    cout << \"a = \" << a << \", b = \" << b << \", !a = \" << !a << endl;\n    return 0;\n}",
                        "explanation": [
                            "`&&` da çap tomon yolğon bölsa, natija ma'lum — öng tomon bajarilmaydi.",
                            "`||` da çap tomon rost bölsa, öng tomon bajarilmaydi.",
                            "Natijada B va D heç qaçon çaqirilmaydi.",
                            "Bu xossa himoya uçun işlatiladi: `if (n != 0 && 100 / n > 5)`."
                        ],
                        "terminalOutput": "0 && ...\n  A çaqirildi\n1 || ...\n  C çaqirildi\na = 0, b = 1, !a = 1"
                    },
                    {
                        "name": "3-Misol: Operatorlar ustuvorligi va qisqa özlaştiriş",
                        "desc": "Amallar qaysi tartibda bajarilişini tekşiramiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    printf(\"2 + 3 * 4   = %d\\n\", 2 + 3 * 4);\n    printf(\"(2 + 3) * 4 = %d\\n\", (2 + 3) * 4);\n    printf(\"7 / 2       = %d\\n\", 7 / 2);\n    printf(\"7 / 2.0     = %.1f\\n\", 7 / 2.0);\n    printf(\"-7 %% 3      = %d\\n\", -7 % 3);\n\n    int x = 10;\n    x += 5;  printf(\"x += 5 -> %d\\n\", x);\n    x *= 2;  printf(\"x *= 2 -> %d\\n\", x);\n    x /= 4;  printf(\"x /= 4 -> %d\\n\", x);\n    x %= 4;  printf(\"x %%= 4 -> %d\\n\", x);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    cout << \"2 + 3 * 4   = \" << 2 + 3 * 4 << endl;\n    cout << \"(2 + 3) * 4 = \" << (2 + 3) * 4 << endl;\n    cout << \"7 / 2       = \" << 7 / 2 << endl;\n    cout << \"7 / 2.0     = \" << fixed << setprecision(1) << 7 / 2.0 << endl;\n    cout << \"-7 % 3      = \" << -7 % 3 << endl;\n    int x = 10;\n    x += 5;  cout << \"x += 5 -> \" << x << endl;\n    x *= 2;  cout << \"x *= 2 -> \" << x << endl;\n    x /= 4;  cout << \"x /= 4 -> \" << x << endl;\n    x %= 4;  cout << \"x %= 4 -> \" << x << endl;\n    return 0;\n}",
                        "explanation": [
                            "Köpaytiriş va böliş qöşiş-ayirişdan oldin bajariladi, qavs tartibni özgartiradi.",
                            "Ikkala operand butun bölsa, natija ham butun: 7 / 2 = 3.",
                            "Qoldiq işorasi bölinuvçiniki bilan bir xil: -7 % 3 = -1.",
                            "`x += 5` — `x = x + 5` ning qisqa yozilişi.",
                            "`printf` da `%` belgisini çiqariş uçun `%%` yoziladi."
                        ],
                        "terminalOutput": "2 + 3 * 4   = 14\n(2 + 3) * 4 = 20\n7 / 2       = 3\n7 / 2.0     = 3.5\n-7 % 3      = -1\nx += 5 -> 15\nx *= 2 -> 30\nx /= 4 -> 7\nx %= 4 -> 3"
                    },
                    {
                        "name": "4-Misol: Ternar operator ?:",
                        "desc": "Qisqa şart bilan maksimum, modul va juft-toqlikni topamiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a = -15, b = 8;\n    int max = (a > b) ? a : b;\n    int modul = (a < 0) ? -a : a;\n\n    printf(\"max = %d\\n\", max);\n    printf(\"|a| = %d\\n\", modul);\n    printf(\"b %s son\\n\", (b % 2 == 0) ? \"juft\" : \"toq\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = -15, b = 8;\n    int mx = (a > b) ? a : b;\n    int modul = (a < 0) ? -a : a;\n    cout << \"max = \" << mx << endl;\n    cout << \"|a| = \" << modul << endl;\n    cout << \"b \" << (b % 2 == 0 ? \"juft\" : \"toq\") << \" son\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "Sintaksis: `shart ? rost_bolsa : yolgon_bolsa`.",
                            "Bu operator qiymat qaytaradi, şuning uçun özlaştirişning öng tomonida yoziladi.",
                            "Oddiy tanlaşlarda `if-else` dan qisqa. Murakkab holatlarda `if` oqilişi osonroq.",
                            "C++ da `max` nomi standart funksiya bilan toqnaşmasligi uçun `mx` işlatildi."
                        ],
                        "terminalOutput": "max = 8\n|a| = 15\nb juft son"
                    }
                ],
                "pitfalls": [
                    "Tenglikni tekşiriş `==` örniga adaşib `=` yozilsa, özgaruvçi qiymati özgarib ketadi!",
                    "Nolga böliş (`x / 0` yoki `x % 0`) dasturni birdaniga qulatadi."
                ],
                "theory": {
                    "formula": "Operator prioriteti: () -> ++/-- -> */% -> +/- -> <,<=,>,>= -> ==,!= -> && -> || -> ?: -> =",
                    "points": [
                        "Short-circuit: A && B da agar A yolğon bölsa, B hisoblab ötirilmaydi.",
                        "Butun sonlarni bölişda kasr qism taşlanadi: `7 / 2 == 3`. Haqiqiy natija uçun operandlardan biri haqiqiy bölişi kerak: `7.0 / 2 == 3.5`.",
                        "`%` (qoldiq) faqat butun sonlar uçun: `17 % 5 == 2`. Juftlikni tekşiriş: `n % 2 == 0`.",
                        "Prefiks `++x` avval oşiradi, keyin qiymatni beradi; postfiks `x++` avval eski qiymatni beradi, keyin oşiradi.",
                        "Qisqa örnatiş: `x += 5` — bu `x = x + 5` degani. `-=`, `*=`, `/=`, `%=` ham şunday işlaydi.",
                        "C da mantiqiy natija butun son: rost = 1, yolğon = 0. Şartda noldan farqli har qanday qiymat rost hisoblanadi."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: Arifmetik amallar jadvali (Arifmetik operatorlar)",
                            "desc": "Izoh: Butun sonlarni bölganda natija butun son çiqadi (9 / 5 = 1). Haqiqiy natija kerak bölsa, maxrajga nuqta qöyiladi (9 / 5.0 = 1.8). Qoldiq amali (%) faqat butun sonlar ustida bajariladi.",
                            "headers": [
                                "Operator",
                                "Vazifasi",
                                "Misol",
                                "Izoh / Natija"
                            ],
                            "rows": [
                                [
                                    "<code>+</code>",
                                    "Qöşiş (Addition)",
                                    "<code>a + b</code>",
                                    "<code>5 + 3 = 8</code>"
                                ],
                                [
                                    "<code>-</code>",
                                    "Ayiriş (Subtraction)",
                                    "<code>a - b</code>",
                                    "<code>5 - 3 = 2</code>"
                                ],
                                [
                                    "<code>*</code>",
                                    "Köpaytiriş (Multiplication)",
                                    "<code>a * b</code>",
                                    "<code>5 * 3 = 15</code>"
                                ],
                                [
                                    "<code>/</code>",
                                    "Böliş (Division)",
                                    "<code>a / b</code>",
                                    "Butun: <code>9 / 5 = 1</code><br>Haqiqiy: <code>9 / 5.0 = 1.8</code>"
                                ],
                                [
                                    "<code>%</code>",
                                    "Qoldiq oliş (Modulus)",
                                    "<code>a % b</code>",
                                    "<code>9 % 5 = 4</code>, <code>9 % 2 = 1</code>, <code>100 % 25 = 0</code>"
                                ]
                            ]
                        },
                        {
                            "title": "2-Jadval: Soliştiriş (Taqqoslaş) amallari jadvali",
                            "desc": "Uşbu operatorlar ikki qiymatni özaro taqqoslab, natijada doimo mantiqiy true (1) yoki false (0) qaytaradi.",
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
                                    "Kiçikmi? (Less than)",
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
                                    "Kiçik yoki tengmi?",
                                    "<code>6 &lt;= 3</code>",
                                    "<code>0 (false)</code>"
                                ]
                            ]
                        },
                        {
                            "title": "3-Jadval: Mantiqiy operatorlar va Haqiqiylik jadvali (Truth Table)",
                            "desc": "Mantiqiy operatorlar bir neçta şartlarni birlaştiradi yoki ularning qiymatini inkor qiladi.",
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
                                    "Ikkala şart ham rost bölsa — true (1)",
                                    "<code>1 &amp;&amp; 1 ➔ 1</code><br><code>1 &amp;&amp; 0 ➔ 0</code><br><code>0 &amp;&amp; 0 ➔ 0</code>"
                                ],
                                [
                                    "<code>||</code>",
                                    "OR (Mantiqiy YOKI)",
                                    "Kamida bitta şart rost bölsa — true (1)",
                                    "<code>1 || 1 ➔ 1</code><br><code>1 || 0 ➔ 1</code><br><code>0 || 0 ➔ 0</code>"
                                ],
                                [
                                    "<code>!</code>",
                                    "NOT (Mantiqiy INKOR)",
                                    "Qiymatni teskarisiga ögiradi (0 ➔ 1, 1 ➔ 0)",
                                    "<code>!1 ➔ 0 (false)</code><br><code>!0 ➔ 1 (true)</code>"
                                ]
                            ]
                        },
                        {
                            "title": "4-Jadval: Özlaştiriş amallari jadvali (Assignment Operators)",
                            "desc": "Özgaruvçiga yangi qiymat beriş yoki joriy qiymat ustida tezkor amal bajarib özlaştiriş.",
                            "headers": [
                                "Operator",
                                "Misol",
                                "Ekvivalent kengaytmasi",
                                "Natija (agar x = 5 bölsa)"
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
                                    "<code>x = 2</code> (butun böliş)"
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
                            "desc": "Qisqa qoida: Oldin kelsa (prefix) — avval özgaradi, keyin işlatiladi. Keyin kelsa (postfix) — avval işlatiladi, keyin özgaradi.",
                            "headers": [
                                "Operator",
                                "Şakli",
                                "Nomi",
                                "Işlaş mexanizmi",
                                "Misol"
                            ],
                            "rows": [
                                [
                                    "<code>++</code>",
                                    "<code>++x</code>",
                                    "Prefix inkrement",
                                    "Avval x ning qiymati 1 ga oşadi, keyin yangi qiymat işlatiladi",
                                    "<code>int b = ++a;</code> ➔ a ham, b ham 1 ga oşadi"
                                ],
                                [
                                    "<code>++</code>",
                                    "<code>x++</code>",
                                    "Postfix inkrement",
                                    "Avval x ning eski qiymati işlatiladi, keyin qiymati 1 ga oşadi",
                                    "<code>int b = a++;</code> ➔ b ga eski qiymat ötadi, a oşadi"
                                ],
                                [
                                    "<code>--</code>",
                                    "<code>--x</code>",
                                    "Prefix dekrement",
                                    "Avval x ning qiymati 1 ga kamayadi, keyin yangi qiymat işlatiladi",
                                    "<code>int b = --a;</code> ➔ a ham, b ham 1 ga kamayadi"
                                ],
                                [
                                    "<code>--</code>",
                                    "<code>x--</code>",
                                    "Postfix dekrement",
                                    "Avval x ning eski qiymati işlatiladi, keyin qiymati 1 ga kamayadi",
                                    "<code>int b = a--;</code> ➔ b ga eski qiymat ötadi, a kamayadi"
                                ]
                            ]
                        }
                    ]
                }
            },
            {
                "id": "sub_6_2",
                "title": {
                    "uz": "Matematik va Trigonometrik funksiyalar (math.h / <cmath>)"
                },
                "desc": {
                    "uz": "Ildiz çiqariş (`sqrt`), daraja (`pow`), modul (`fabs`), yaxlitlaş (`ceil`, `floor`, `round`), hamda trigonometrik funksiyalar: `sin`, `cos`, `tan`. Dasturlaşda trigonometriya radianda hisoblanişini va gradusdan radianga ötkaziş qoidalarini örganamiz."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Kompyuter öyinlarida obyektning burçak ostida harakatlanişi (masalan, töp otiş trayektoriyasi), Pifagor teoremasi böyiça masofa topiş, muhandislik va fizika hisob-kitoblari trigonometriksiz işlamaydi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Daraja, Ildiz, Modul, Qoldiq, Yaxlitlaş va Min/Max",
                        "desc": "pow, sqrt, cbrt, hypot, fabs, abs, fmod, remainder, ceil, floor, round, trunc, fmin, fmax funksiyalarining töliq qöllanilişi.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>   // abs() uçun\n#include <math.h>\n\nint main() {\n    // daraja va ildiz\n    printf(\"pow(2,3)       = %.0f\\n\", pow(2, 3));     // 8\n    printf(\"sqrt(9)        = %.0f\\n\", sqrt(9));       // 3\n    printf(\"cbrt(27)       = %.0f\\n\", cbrt(27));      // 3\n    printf(\"hypot(3,4)     = %.0f\\n\", hypot(3, 4));   // 5\n\n    // modul va qoldiq\n    printf(\"fabs(-7.5)     = %.1f\\n\", fabs(-7.5));    // 7.5\n    printf(\"abs(-7)        = %d\\n\", abs(-7));         // 7\n    printf(\"fmod(9,5)      = %.1f\\n\", fmod(9, 5));    // 4.0\n    printf(\"fmod(9.5,2)    = %.1f\\n\", fmod(9.5, 2));  // 1.5\n    printf(\"remainder(9,5) = %.1f\\n\", remainder(9, 5)); // -1.0\n\n    // yaxlitlaş\n    printf(\"ceil(2.1)      = %.0f\\n\", ceil(2.1));     // 3\n    printf(\"floor(2.9)     = %.0f\\n\", floor(2.9));    // 2\n    printf(\"round(2.5)     = %.0f\\n\", round(2.5));    // 3\n    printf(\"trunc(2.9)     = %.0f\\n\", trunc(2.9));    // 2\n\n    // minimum / maksimum\n    printf(\"fmin(3,8)      = %.0f\\n\", fmin(3, 8));    // 3\n    printf(\"fmax(3,8)      = %.0f\\n\", fmax(3, 8));    // 8\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <cstdlib>\n#include <cmath>\nusing namespace std;\n\nint main() {\n    cout << \"pow(2,3)       = \" << pow(2, 3) << endl;\n    cout << \"sqrt(9)        = \" << sqrt(9) << endl;\n    cout << \"cbrt(27)       = \" << cbrt(27) << endl;\n    cout << \"hypot(3,4)     = \" << hypot(3, 4) << endl;\n\n    cout << \"fabs(-7.5)     = \" << fabs(-7.5) << endl;\n    cout << \"abs(-7)        = \" << abs(-7) << endl;\n    cout << \"fmod(9.5,2)    = \" << fmod(9.5, 2) << endl;\n\n    cout << \"ceil(2.1)      = \" << ceil(2.1) << endl;\n    cout << \"floor(2.9)     = \" << floor(2.9) << endl;\n    cout << \"round(2.5)     = \" << round(2.5) << endl;\n    cout << \"trunc(2.9)     = \" << trunc(2.9) << endl;\n\n    cout << \"fmin(3,8)      = \" << fmin(3, 8) << endl;\n    cout << \"fmax(3,8)      = \" << fmax(3, 8) << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`pow(2, 3)` — 2 ning 3-darajasi (2 * 2 * 2 = 8).",
                            "`hypot(3, 4)` — Pifagor teoremasi böyiça gipotenuza: sqrt(3^2 + 4^2) = 5.",
                            "`fabs(-7.5)` — Haqiqiy sonning moduli (| -7.5 | = 7.5).",
                            "`fmod(9.5, 2)` — Haqiqiy sonlar bölinmasining qoldiği (9.5 = 2*4 + 1.5).",
                            "`ceil` har doim yuqoriga, `floor` pastga, `round` esa 0.5 dan boşlab yaqin butunga yaxlitlaydi."
                        ],
                        "terminalOutput": "pow(2,3)       = 8\nsqrt(9)        = 3\ncbrt(27)       = 3\nhypot(3,4)     = 5\nfabs(-7.5)     = 7.5\nabs(-7)        = 7\nfmod(9,5)      = 4.0\nfmod(9.5,2)    = 1.5\nremainder(9,5) = -1.0\nceil(2.1)      = 3\nfloor(2.9)     = 2\nround(2.5)     = 3\ntrunc(2.9)     = 2\nfmin(3,8)      = 3\nfmax(3,8)      = 8",
                        "terminalOutputCpp": "pow(2,3)       = 8\nsqrt(9)        = 3\ncbrt(27)       = 3\nhypot(3,4)     = 5\nfabs(-7.5)     = 7.5\nabs(-7)        = 7\nfmod(9.5,2)    = 1.5\nceil(2.1)      = 3\nfloor(2.9)     = 2\nround(2.5)     = 3\ntrunc(2.9)     = 2\nfmin(3,8)      = 3\nfmax(3,8)      = 8"
                    },
                    {
                        "name": "2-Misol: Trigonometrik, Giperbolik, Eksponent va Logarifm",
                        "desc": "sin, cos, tan, asin, acos, atan, atan2, sinh, cosh, tanh, exp, log, log10, log2 funksiyalari.",
                        "codeC": "#include <stdio.h>\n#include <math.h>\n#define PI 3.14159265358979\n\nint main() {\n    // trigonometrik (radianlarda)\n    printf(\"sin(pi/2)   = %.4f\\n\", sin(PI / 2));    // 1.0000\n    printf(\"cos(0)      = %.4f\\n\", cos(0));         // 1.0000\n    printf(\"tan(pi/4)   = %.4f\\n\", tan(PI / 4));    // 1.0000\n    printf(\"asin(1)     = %.4f\\n\", asin(1));        // 1.5708\n    printf(\"acos(0)     = %.4f\\n\", acos(0));        // 1.5708\n    printf(\"atan(1)     = %.4f\\n\", atan(1));        // 0.7854\n    printf(\"atan2(2,3)  = %.4f\\n\", atan2(2, 3));    // 0.5880\n\n    // giperbolik\n    printf(\"sinh(1)     = %.4f\\n\", sinh(1));        // 1.1752\n    printf(\"cosh(1)     = %.4f\\n\", cosh(1));        // 1.5431\n    printf(\"tanh(1)     = %.4f\\n\", tanh(1));        // 0.7616\n    printf(\"asinh(1)    = %.4f\\n\", asinh(1));       // 0.8814\n    printf(\"acoş(2)    = %.4f\\n\", acosh(2));       // 1.3170\n    printf(\"atanh(0.5)  = %.4f\\n\", atanh(0.5));     // 0.5493\n\n    // eksponent va logarifm\n    printf(\"exp(1)      = %.4f\\n\", exp(1));         // 2.7183\n    printf(\"log(10)     = %.4f\\n\", log(10));        // 2.3026\n    printf(\"log10(1000) = %.4f\\n\", log10(1000));    // 3.0000\n    printf(\"log2(8)     = %.4f\\n\", log2(8));        // 3.0000\n    printf(\"expm1(1)    = %.4f\\n\", expm1(1));       // 1.7183\n    printf(\"log1p(1)    = %.4f\\n\", log1p(1));       // 0.6931\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\n#include <cmath>\nusing namespace std;\n\nconst double PI = 3.14159265358979;\n\nint main() {\n    cout << fixed << setprecision(4);\n\n    cout << \"sin(pi/2)   = \" << sin(PI / 2) << endl;\n    cout << \"cos(0)      = \" << cos(0) << endl;\n    cout << \"tan(pi/4)   = \" << tan(PI / 4) << endl;\n    cout << \"asin(1)     = \" << asin(1) << endl;\n    cout << \"atan2(2,3)  = \" << atan2(2, 3) << endl;\n\n    cout << \"sinh(1)     = \" << sinh(1) << endl;\n    cout << \"cosh(1)     = \" << cosh(1) << endl;\n\n    cout << \"exp(1)      = \" << exp(1) << endl;\n    cout << \"log(10)     = \" << log(10) << endl;\n    cout << \"log10(1000) = \" << log10(1000) << endl;\n    cout << \"log2(8)     = \" << log2(8) << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Barça trigonometrik funksiyalar burçakni RADIANDA qabul qiladi. `PI / 2` radianda 90 gradus degani, `sin(90°) = 1.0`.",
                            "`exp(1)` — matematik özgarmas `e = 2.71828...` qiymatini beradi.",
                            "`log(x)` — natural logarifm ln(x). Önlik logarifm uçun `log10(x)`, ikkilik uçun `log2(x)` işlatiladi.",
                            "Trigonometrik funksiyalar burçakni gradusda emas, radianda qabul qiladi: rad = gradus · π / 180."
                        ],
                        "terminalOutput": "sin(pi/2)   = 1.0000\ncos(0)      = 1.0000\ntan(pi/4)   = 1.0000\nasin(1)     = 1.5708\nacos(0)     = 1.5708\natan(1)     = 0.7854\natan2(2,3)  = 0.5880\nsinh(1)     = 1.1752\ncosh(1)     = 1.5431\ntanh(1)     = 0.7616\nasinh(1)    = 0.8814\nacoş(2)    = 1.3170\natanh(0.5)  = 0.5493\nexp(1)      = 2.7183\nlog(10)     = 2.3026\nlog10(1000) = 3.0000\nlog2(8)     = 3.0000\nexpm1(1)    = 1.7183\nlog1p(1)    = 0.6931",
                        "terminalOutputCpp": "sin(pi/2)   = 1.0000\ncos(0)      = 1.0000\ntan(pi/4)   = 1.0000\nasin(1)     = 1.5708\natan2(2,3)  = 0.5880\nsinh(1)     = 1.1752\ncosh(1)     = 1.5431\nexp(1)      = 2.7183\nlog(10)     = 2.3026\nlog10(1000) = 3.0000\nlog2(8)     = 3.0000"
                    },
                    {
                        "name": "3-Misol: Maxsus tekşiruvlar va Belgini boşqariş",
                        "desc": "isnan, isinf, isfinite, copysign, signbit tekşiruvlari.",
                        "codeC": "#include <stdio.h>\n#include <math.h>\n\nint main() {\n    double nan_son = NAN;\n    double cheksiz = INFINITY;\n    double oddiy = 12.5;\n\n    // maxsus tekşiruvlar (0 yoki nolmas)\n    printf(\"isnan(NAN)        : %d\\n\", isnan(nan_son) != 0);    // 1\n    printf(\"isnan(12.5)       : %d\\n\", isnan(oddiy) != 0);      // 0\n    printf(\"isinf(INFINITY)   : %d\\n\", isinf(cheksiz) != 0);    // 1\n    printf(\"isfinite(12.5)    : %d\\n\", isfinite(oddiy) != 0);   // 1\n    printf(\"isfinite(INFINITY): %d\\n\", isfinite(cheksiz) != 0); // 0\n\n    // belgini boşqariş\n    printf(\"copysign(5, -1) = %.1f\\n\", copysign(5, -1));   // -5.0\n    printf(\"copysign(-5, 1) = %.1f\\n\", copysign(-5, 1));   // 5.0\n    printf(\"signbit(-3.2)   : %d\\n\", signbit(-3.2) != 0);  // 1\n    printf(\"signbit(3.2)    : %d\\n\", signbit(3.2) != 0);   // 0\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint main() {\n    double nan_son = NAN;\n    double cheksiz = INFINITY;\n    double oddiy = 12.5;\n\n    cout << \"isnan(NAN)        : \" << (isnan(nan_son) != 0) << endl;\n    cout << \"isnan(12.5)       : \" << (isnan(oddiy) != 0) << endl;\n    cout << \"isinf(INFINITY)   : \" << (isinf(cheksiz) != 0) << endl;\n    cout << \"isfinite(12.5)    : \" << (isfinite(oddiy) != 0) << endl;\n\n    cout << \"copysign(5, -1) = \" << copysign(5, -1) << endl;\n    cout << \"signbit(-3.2)   : \" << (signbit(-3.2) != 0) << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`NAN` (Not a Number) — 0/0 yoki sqrt(-1) kabi noaniq matematik amallar natijasi. `isnan(x)` sonning NaN ekanligini aniqlaydi.",
                            "`INFINITY` — Nolga böliş kabi amallar natijasidagi çeksizlik. `isinf(x)` çeksizlikni tekşiradi.",
                            "`copysign(x, y)` — x ning son qiymatiga y ning musbat/manfiy işorasini biriktirib beradi.",
                            "`signbit(x)` — Son manfiy bölsa 1, musbat bölsa 0 qaytaradi."
                        ],
                        "terminalOutput": "isnan(NAN)        : 1\nisnan(12.5)       : 0\nisinf(INFINITY)   : 1\nisfinite(12.5)    : 1\nisfinite(INFINITY): 0\ncopysign(5, -1) = -5.0\ncopysign(-5, 1) = 5.0\nsignbit(-3.2)   : 1\nsignbit(3.2)    : 0",
                        "terminalOutputCpp": "isnan(NAN)        : 1\nisnan(12.5)       : 0\nisinf(INFINITY)   : 1\nisfinite(12.5)    : 1\ncopysign(5, -1) = -5\nsignbit(-3.2)   : 1"
                    },
                    {
                        "name": "4-Misol: Ikki nuqta orasidagi masofa va uçburçak yuzi",
                        "desc": "sqrt, pow va Geron formulasi.",
                        "codeC": "#include <stdio.h>\n#include <math.h>\n\ndouble masofa(double x1, double y1, double x2, double y2) {\n    return sqrt(pow(x2 - x1, 2) + pow(y2 - y1, 2));\n}\n\nint main() {\n    double a = masofa(0, 0, 4, 0);\n    double b = masofa(4, 0, 4, 3);\n    double c = masofa(4, 3, 0, 0);\n    double p = (a + b + c) / 2;\n    double S = sqrt(p * (p - a) * (p - b) * (p - c));\n\n    printf(\"Tomonlar: %.1f %.1f %.1f\\n\", a, b, c);\n    printf(\"Perimetr: %.1f\\n\", a + b + c);\n    printf(\"Yuza: %.1f\\n\", S);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\n#include <cmath>\nusing namespace std;\n\ndouble masofa(double x1, double y1, double x2, double y2) {\n    return hypot(x2 - x1, y2 - y1);\n}\n\nint main() {\n    double a = masofa(0, 0, 4, 0);\n    double b = masofa(4, 0, 4, 3);\n    double c = masofa(4, 3, 0, 0);\n    double p = (a + b + c) / 2;\n    double S = sqrt(p * (p - a) * (p - b) * (p - c));\n    cout << fixed << setprecision(1);\n    cout << \"Tomonlar: \" << a << \" \" << b << \" \" << c << endl;\n    cout << \"Perimetr: \" << a + b + c << endl;\n    cout << \"Yuza: \" << S << endl;\n    return 0;\n}",
                        "explanation": [
                            "Masofa formulasi — Pifagor teoremasining özi.",
                            "Geron formulasi uç tomoni ma'lum uçburçak yuzini beradi, p — yarim perimetr.",
                            "C++ dagi `hypot(dx, dy)` ildiz va kvadratlarni bitta funksiyada hisoblaydi.",
                            "Linux da `math.h` işlatilsa kompilyatsiyaga `-lm` qöşiladi."
                        ],
                        "terminalOutput": "Tomonlar: 4.0 3.0 5.0\nPerimetr: 12.0\nYuza: 6.0"
                    }
                ],
                "pitfalls": [
                    "Eng asosiy xato: `sin(30)` deb töğridan-töğri yoziş! Har doim burçakni `rad = gradus * PI / 180.0` orqali radianga aylantiriş şart.",
                    "Linuxda GCC orqali kompilyatsiya qilganda matematik kutubxona bayroğini qöşiş kerak bölişi mumkin: `gcc program.c -lm`."
                ],
                "theory": {
                    "formula": "radian = gradus * M_PI / 180.0; sin^2(x) + cos^2(x) = 1",
                    "points": [
                        "sin, cos, tan: Trigonometrik funksiyalar.",
                        "asin, acos, atan: Teskari trigonometrik (arksinus, arkkosinus) funksiyalari.",
                        "hypot(x, y): sqrt(x*x + y*y) ni hisoblovçi qulay standart funksiya.",
                        "`abs(x)` — butun son moduli (`<stdlib.h>`), `fabs(x)` — haqiqiy son moduli. `ceil` yuqoriga, `floor` pastga, `round` eng yaqin butunga yaxlitlaydi."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: Trigonometrik funksiyalar (radianlarda! math.h / <cmath>)",
                            "desc": "DIQQAT: C va C++ da barça trigonometrik funksiyalar burçakni RADIANDA qabul qiladi! Burçakni radianga ötkaziş formulasi: rad = gradus * M_PI / 180.0",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol çaqiriş",
                                "Natijasi"
                            ],
                            "rows": [
                                [
                                    "<code>sin(x)</code>",
                                    "Sinus (x burçak radianda)",
                                    "<code>sin(PI / 2)</code>",
                                    "<code>1.0000</code>"
                                ],
                                [
                                    "<code>cos(x)</code>",
                                    "Kosinus (x burçak radianda)",
                                    "<code>cos(0)</code>",
                                    "<code>1.0000</code>"
                                ],
                                [
                                    "<code>tan(x)</code>",
                                    "Tangens (x burçak radianda)",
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
                                    "Arktangens (y/x nisbati orqali çorakni ham aniqlaydi)",
                                    "<code>atan2(2, 3)</code>",
                                    "<code>0.5880</code>"
                                ]
                            ]
                        },
                        {
                            "title": "2-Jadval: Giperbolik funksiyalar (sinh, cosh, tanh)",
                            "desc": "Fizika, tölqinlar harakati, zanjir çiziği va muhandislik hisoblarida keng qöllaniladi.",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol çaqiriş",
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
                            "desc": "Eksponensial ösiş, radioaktiv parçalaniş, moliya va algoritmlar murakkabligini tahlil qiliş.",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol çaqiriş",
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
                                    "Önlik logarifm (log10 x)",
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
                                    "e^x - 1 (juda kiçik x larda yuqori aniqlikda)",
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
                            "desc": "Asosiy algebraik operatsiyalar uçun qulay standart funksiyalar töplami.",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol çaqiriş",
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
                                    "Töğri burçakli uçburçak gipotenuzasi: &radic;(x&sup2; + y&sup2;)",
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
                                    "Haqiqiy sonlar bölinmasi qoldiği (float/double)",
                                    "<code>fmod(9.5, 2)</code>",
                                    "<code>1.5</code>"
                                ],
                                [
                                    "<code>remainder(x, y)</code>",
                                    "IEEE standart qoldiği (eng yaqin butunga nisbatan)",
                                    "<code>remainder(9, 5)</code>",
                                    "<code>-1.0</code>"
                                ]
                            ]
                        },
                        {
                            "title": "5-Jadval: Yaxlitlaş (Rounding) va Min/Max funksiyalari",
                            "desc": "Kasr sonlarni butun songa keltiriş va ikki sondan eng kattasi yoki kiçigini tanlaş.",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol çaqiriş",
                                "Natijasi"
                            ],
                            "rows": [
                                [
                                    "<code>ceil(x)</code>",
                                    "Shiftga qarab (yuqoriga, katta butunga) yaxlitlaş",
                                    "<code>ceil(2.1)</code>",
                                    "<code>3.0</code>"
                                ],
                                [
                                    "<code>floor(x)</code>",
                                    "Polga qarab (pastga, kiçik butunga) yaxlitlaş",
                                    "<code>floor(2.9)</code>",
                                    "<code>2.0</code>"
                                ],
                                [
                                    "<code>round(x)</code>",
                                    "Eng yaqin butun songa yaxlitlaş (0.5 dan boşlab tepaga)",
                                    "<code>round(2.5)</code>",
                                    "<code>3.0</code>"
                                ],
                                [
                                    "<code>trunc(x)</code>",
                                    "Kasr qismini şunçaki kesib taşlaş (nolga qarab)",
                                    "<code>trunc(2.9)</code>",
                                    "<code>2.0</code>"
                                ],
                                [
                                    "<code>fmin(a, b)</code>",
                                    "Ikkita sondan kiçigini topiş",
                                    "<code>fmin(3, 8)</code>",
                                    "<code>3.0</code>"
                                ],
                                [
                                    "<code>fmax(a, b)</code>",
                                    "Ikkita sondan kattasini topiş",
                                    "<code>fmax(3, 8)</code>",
                                    "<code>8.0</code>"
                                ]
                            ]
                        },
                        {
                            "title": "6-Jadval: Maxsus tekşiruvlar va Belgini boşqariş",
                            "desc": "Nolga böliş (INFINITY), notöğri amal (NAN - Not a Number) va son işorasini boşqariş.",
                            "headers": [
                                "Funksiya",
                                "Tavsifi",
                                "Misol çaqiriş",
                                "Natijasi"
                            ],
                            "rows": [
                                [
                                    "<code>isnan(x)</code>",
                                    "Son emasligini (NaN) tekşiradi (0 yoki 1)",
                                    "<code>isnan(NAN)</code>",
                                    "<code>1 (rost)</code>"
                                ],
                                [
                                    "<code>isinf(x)</code>",
                                    "Çeksizlikka tengligini (&infin;) tekşiradi",
                                    "<code>isinf(INFINITY)</code>",
                                    "<code>1 (rost)</code>"
                                ],
                                [
                                    "<code>isfinite(x)</code>",
                                    "Çekli (normal) sonligini tekşiradi",
                                    "<code>isfinite(12.5)</code>",
                                    "<code>1 (rost)</code>"
                                ],
                                [
                                    "<code>copysign(x, y)</code>",
                                    "x ning moduliga y ning işorasini biriktiradi",
                                    "<code>copysign(5, -1)</code>",
                                    "<code>-5.0</code>"
                                ],
                                [
                                    "<code>signbit(x)</code>",
                                    "Sonning manfiy ekanligini (işora bitini) tekşiradi",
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
            "uz": "7. Şart operatorlari (if, switch)"
        },
        "shortTitle": {
            "uz": "7. Şart operatorlari"
        },
        "icon": "🔀",
        "subtopics": [
            {
                "id": "sub_7_1",
                "title": {
                    "uz": "Tarmoqlaniş: if, else if, else va Içma-iç (Nested If) şartlari"
                },
                "desc": {
                    "uz": "Şart operatorlari dasturning bajariliş yönalişini ma'lum mantiqiy mezonlarga asosan özgartiradi. Agar bir neçta şartlar ketma-ket yoki içma-iç tekşirilişi kerak bölsa, 'else if' va 'Nested if' (içma-iç if) konstruksiyalaridan foydalaniladi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Real dunyoda qarorlar köpinça bosqiçma-bosqiç tekşiriladi. Masalan, bankomatda avval 'Karta töğrimi?' tekşiriladi, FAQAT töğri bölsagina içki 'PIN-kod töğrimi?' şartiga ötiladi. Agar karta notöğri bölsa, PIN-kodni tekşirib ötirişning hojati yöq. Bu aynan Içma-iç (Nested) if mantiqidir."
                },
                "examples": [
                    {
                        "name": "1-Misol: if - else if - else (Talaba reyting bahosini aniqlaş)",
                        "desc": "Talaba töplagan balli asosida 'A', 'B', 'C', 'D' yoki 'F' baholarini çiqaruvçi köp tarmoqli tekşiruv.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int ball = 85;\n\n    printf(\"Talabaning töplagan bali: %d\\n\", ball);\n\n    // Köp tarmoqli şart zanjiri\n    if (ball >= 90) {\n        printf(\"Baho: A (A'lo)\\n\");\n    } else if (ball >= 80) {\n        printf(\"Baho: B (Yaxşi)\\n\");\n    } else if (ball >= 70) {\n        printf(\"Baho: C (Qoniqarli)\\n\");\n    } else if (ball >= 60) {\n        printf(\"Baho: D (Yetarli)\\n\");\n    } else {\n        printf(\"Baho: F (Qoniqarsiz - Yiqildi)\\n\");\n    }\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int ball = 85;\n\n    cout << \"Talaba bali: \" << ball << endl;\n\n    if (ball >= 90) {\n        cout << \"Baho: A (A'lo)\" << endl;\n    } else if (ball >= 80) {\n        cout << \"Baho: B (Yaxşi)\" << endl;\n    } else if (ball >= 70) {\n        cout << \"Baho: C (Qoniqarli)\" << endl;\n    } else if (ball >= 60) {\n        cout << \"Baho: D (Yetarli)\" << endl;\n    } else {\n        cout << \"Baho: F (Qoniqarsiz)\" << endl;\n    }\n\n    return 0;\n}",
                        "explanation": [
                            "Şartlar yuqoridan pastga qarab tekşiriladi.",
                            "85 soni `ball >= 90` da yolğon, ammo `ball >= 80` da rost bölgani uçun darhol 'B (Yaxşi)' bajariladi va qolgan barça `else if` lar taşlab ketiladi."
                        ],
                        "terminalOutput": "Talabaning töplagan bali: 85\nBaho: B (Yaxşi)",
                        "terminalOutputCpp": "Talaba bali: 85\nBaho: B (Yaxşi)"
                    },
                    {
                        "name": "2-Misol: Içma-iç (Nested If) — Foydalanuvçi va Parol autentifikatsiyasi",
                        "desc": "Bosqiçma-bosqiç tekşiruv: Taşqi if loginni tekşiradi, AGAR töğri bölsa içki if ga kirib parolni tekşiradi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int user_id = 101;  // Tizimdagi ID\n    int parol = 5577;   // Tizimdagi PIN-kod\n\n    int kiritilgan_id = 101;\n    int kiritilgan_parol = 5577;\n\n    printf(\"=== ŞAXSIY KABINETGA KIRIŞ (NESTED IF) ===\\n\");\n\n    // 1-bosqiç: Taşqi if (ID tekşiruvi)\n    if (kiritilgan_id == user_id) {\n        printf(\"[1-bosqiç]: Foydalanuvçi ID topildi!\\n\");\n\n        // 2-bosqiç: Içki if (Nested If - Parol tekşiruvi)\n        if (kiritilgan_parol == parol) {\n            printf(\"[2-bosqiç]: Parol töğri! Tizimga xuş kelibsiz!\\n\");\n        } else {\n            printf(\"[Xatolik]: Parol notöğri kiritildi!\\n\");\n        }\n\n    } else {\n        // ID topilmasa, içki if ga umuman kirmaydi!\n        printf(\"[Xatolik]: Bunday ID ga ega foydalanuvçi mavjud emas!\\n\");\n    }\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int user_id = 101;\n    int parol = 5577;\n\n    int kiritilgan_id = 101;\n    int kiritilgan_parol = 5577;\n\n    cout << \"=== ŞAXSIY KABINETGA KIRIŞ (NESTED IF) ===\" << endl;\n\n    // Taşqi if\n    if (kiritilgan_id == user_id) {\n        cout << \"[1-bosqiç]: ID topildi!\" << endl;\n\n        // Içki (Nested) if\n        if (kiritilgan_parol == parol) {\n            cout << \"[2-bosqiç]: Parol töğri! Xuş kelibsiz!\" << endl;\n        } else {\n            cout << \"[Xatolik]: Parol notöğri!\" << endl;\n        }\n    } else {\n        cout << \"[Xatolik]: Foydalanuvçi topilmadi!\" << endl;\n    }\n\n    return 0;\n}",
                        "explanation": [
                            "<strong>Taşqi if</strong>: `kiritilgan_id == user_id` tekşiriladi. Agar notöğri bölsa, 'Foydalanuvchi topilmadi' deyiladi va içki parol tekşiruviga ötib ötirmaydi.",
                            "<strong>Içki if</strong>: Faqat ID töğri bölgan holatdagina işga tuşadi va parolni tekşiradi.",
                            "Bu tizim resurslarini tejaydi va xavfsizlik logikasini töğri taşkil etadi."
                        ],
                        "terminalOutput": "=== ŞAXSIY KABINETGA KIRIŞ (NESTED IF) ===\n[1-bosqiç]: Foydalanuvçi ID topildi!\n[2-bosqiç]: Parol töğri! Tizimga xuş kelibsiz!",
                        "terminalOutputCpp": "=== ŞAXSIY KABINETGA KIRIŞ (NESTED IF) ===\n[1-bosqiç]: ID topildi!\n[2-bosqiç]: Parol töğri! Xuş kelibsiz!"
                    },
                    {
                        "name": "3-Misol: Içma-iç (Nested If) orqali 3 ta sondan eng kattasini topiş",
                        "desc": "Uçta sondan kattasini topişning klassik algoritmi: ikkita son soliştiriladi va ğolib çiqqan son uçinçi son bilan içki if da bellaşadi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a = 42;\n    int b = 88;\n    int c = 63;\n    int eng_katta;\n\n    printf(\"Uçta son berilgan: a = %d, b = %d, c = %d\\n\", a, b, c);\n\n    // Içma-iç if orqali soliştiriş daraxti\n    if (a >= b) {\n        // Agar a >= b bölsa, a bilan c soliştiriladi\n        if (a >= c) {\n            eng_katta = a;\n        } else {\n            eng_katta = c;\n        }\n    } else {\n        // Agar b > a bölsa, b bilan c soliştiriladi\n        if (b >= c) {\n            eng_katta = b;\n        } else {\n            eng_katta = c;\n        }\n    }\n\n    printf(\"Natija: Eng katta son = %d\\n\", eng_katta);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 42, b = 88, c = 63;\n    int eng_katta;\n\n    if (a >= b) {\n        if (a >= c) eng_katta = a;\n        else eng_katta = c;\n    } else {\n        if (b >= c) eng_katta = b;\n        else eng_katta = c;\n    }\n\n    cout << \"Sonlar: \" << a << \", \" << b << \", \" << c << endl;\n    cout << \"Eng kattasi: \" << eng_katta << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "Avval `a >= b` tekşiriladi (`42 >= 88` ➔ FALSE).",
                            "Dastur darhol `else` tarmoğiga ötadi va içki `if (b >= c)` tekşiruviga kiradi (`88 >= 63` ➔ TRUE).",
                            "Natijada `eng_katta = b` ya'ni 88 aniqlanadi. Jami atigi 2 ta soliştiriş bilan javob topildi."
                        ],
                        "terminalOutput": "Uçta son berilgan: a = 42, b = 88, c = 63\nNatija: Eng katta son = 88",
                        "terminalOutputCpp": "Sonlar: 42, 88, 63\nEng kattasi: 88"
                    },
                    {
                        "name": "4-Misol: Kabisa yilini aniqlaş",
                        "desc": "Mantiqiy operatorlar bilan bitta aniq şart.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int yillar[] = {1900, 2000, 2024, 2026};\n\n    for (int i = 0; i < 4; i++) {\n        int y = yillar[i];\n        if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0)\n            printf(\"%d - kabisa yili\\n\", y);\n        else\n            printf(\"%d - oddiy yil\\n\", y);\n    }\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int y : {1900, 2000, 2024, 2026}) {\n        bool kabisa = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;\n        cout << y << (kabisa ? \" - kabisa yili\" : \" - oddiy yil\") << endl;\n    }\n    return 0;\n}",
                        "explanation": [
                            "4 ga bölinadigan yil kabisa, lekin 100 ga bölinsa — emas.",
                            "Istisno: 400 ga bölinsa baribir kabisa (2000).",
                            "1900 100 ga bölinadi, 400 ga bölinmaydi — oddiy yil.",
                            "Qavslar `&&` va `||` tartibini aniq körsatadi."
                        ],
                        "terminalOutput": "1900 - oddiy yil\n2000 - kabisa yili\n2024 - kabisa yili\n2026 - oddiy yil"
                    }
                ],
                "pitfalls": [
                    "Dangling Else xatosi: Agar `{ }` figurali qavslar qöyilmasa, `else` adaşib taşqi if ga emas, özidan oldingi içki if ga birikib qoladi!",
                    "Tenglik tekşiruvida `if (x == 5)` örniga bitta `=` yozib `if (x = 5)` deb yuboriş — bu şartni doimo ROST (1) qilib qöyadi va x özgarib ketadi.",
                    "Nested if larni haddan taşqari köp (5-6 qavat) içma-iç qilib yuboriş 'Spaghetti code' ga olib keladi. Buni mantiqiy `&&` orqali soddalaştiriş lozim."
                ],
                "theory": {
                    "formula": "if (shart1) { ... } else if (shart2) { ... } else { ... }",
                    "points": [
                        "Har doim eng qat'iy şartni birinçi yoziş tavsiya etiladi.",
                        "`if` şarti rost (noldan farqli) bölsa blok bajariladi, aks holda `else` qismi (agar u bölsa) bajariladi.",
                        "`else if` zanjirida şartlar yuqoridan pastga tekşiriladi; birinçi rost şartning bloki bajariladi, qolganlari ötkazib yuboriladi.",
                        "Bir nechta şartni birlaştiriş: `&&` (va), `||` (yoki), `!` (inkor). Masalan: `if (yosh >= 18 && yosh <= 60)`.",
                        "Ternar operator — qisqa if-else: `max = (a > b) ? a : b;`.",
                        "Blokda bitta buyruq bölsa ham `{ }` qöyiş tavsiya etiladi — xatolar kamayadi."
                    ],
                    "tables": [
                        {
                            "title": "1-Jadval: Şart operatorlarining asosiy sintaktik şakllari",
                            "desc": "Dasturçi masala murakkabligiga qarab mos şart konstruktsiyasini tanlaydi.",
                            "headers": [
                                "Şakli",
                                "Sintaksis şabloni",
                                "Tavsifi va qöllaniş örni"
                            ],
                            "rows": [
                                [
                                    "<strong>1. Oddiy if</strong>",
                                    "<code>if (shart) { ... }</code>",
                                    "Faqat şart rost bölganda amal bajariladi, aks holda ötib ketiladi"
                                ],
                                [
                                    "<strong>2. if - else</strong>",
                                    "<code>if (shart) { ... } else { ... }</code>",
                                    "Ikkita muqobil yöl: rost bölsa if bloki, yolğon bölsa else bloki bajariladi"
                                ],
                                [
                                    "<strong>3. if - else if - else</strong>",
                                    "<code>if (sh1) { ... } else if (sh2) { ... } else { ... }</code>",
                                    "Bir neçta şartlarni ketma-ket tekşiriş (masalan: baho reytinglari)"
                                ],
                                [
                                    "<strong>4. Nested if (Içma-iç)</strong>",
                                    "<code>if (sh1) { if (sh2) { ... } }</code>",
                                    "Taşqi şart rost bölsagina, içidagi ikkinçi şart tekşiriladi"
                                ]
                            ]
                        },
                        {
                            "title": "2-Jadval: Içma-iç (Nested) if qoidalari va 'Dangling Else' muammosi",
                            "desc": "Içma-iç if yozişda eng köp uçraydigan noaniqliklar va ularning yeçimi.",
                            "headers": [
                                "Qoida / Muammo",
                                "Mohiyati",
                                "Tavsiya va Yeçim"
                            ],
                            "rows": [
                                [
                                    "<strong>Boğliqlik şarti</strong>",
                                    "Içki if heç qaçon öz-özidan işlamaydi; faqat taşqi if TRUE bersagina navbat içki if ga keladi",
                                    "Keraksiz hisob-kitoblarni tejaş uçun qulay"
                                ],
                                [
                                    "<strong>Dangling Else muammosi</strong>",
                                    "C/C++ da har qanday 'else' özidan oldingi eng yaqin va oçiq turgan 'if' ga avtomatik birikadi",
                                    "Buning oldini oliş uçun har doim jingalak qavslar <code>{ }</code> qöllang!"
                                ],
                                [
                                    "<strong>Çuqurlik darajasi</strong>",
                                    "Içma-iç if 3-4 qavatdan oşib ketsa, kodni öqiş qiyinlaşadi",
                                    "Murakkab ifodalarda mantiqiy <code>&&</code> (AND) yoki alohida funksiyalarga böling"
                                ]
                            ]
                        }
                    ]
                }
            },
            {
                "id": "sub_7_2",
                "title": {
                    "uz": "switch-case-default tanlaş operatori"
                },
                "desc": {
                    "uz": "Bir özgaruvçining aniq butun sonli yoki belgili qiymatiga qarab variantlardan birini tezkor tanlaş."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? 10 ta `else if` yoziş örniga `switch` kodni juda tartibli qiladi va kompilyator uni sakraş jadvali orqali tezkor bajaradi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Oddiy kalkulyator",
                        "desc": "Amal belgisiga qarab (+, -, *, /) hisoblaş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    char amal = '*';\n    double a = 12.0, b = 4.0;\n\n    printf(\"%.1f %c %.1f\\n\", a, amal, b);\n\n    switch (amal) {\n        case '+':\n            printf(\"Natija: %.2f\\n\", a + b);\n            break;\n        case '-':\n            printf(\"Natija: %.2f\\n\", a - b);\n            break;\n        case '*':\n            printf(\"Natija: %.2f\\n\", a * b);\n            break;\n        case '/':\n            printf(\"Natija: %.2f\\n\", a / b);\n            break;\n        default:\n            printf(\"Noma'lum amal!\\n\");\n            break;\n    }\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    char amal = '*';\n    double a = 12.0, b = 4.0;\n\n    switch (amal) {\n        case '+': cout << a + b << endl; break;\n        case '-': cout << a - b << endl; break;\n        case '*': cout << a * b << endl; break;\n        case '/': cout << a / b << endl; break;\n        default:  cout << \"Xato!\" << endl; break;\n    }\n    return 0;\n}",
                        "explanation": [
                            "`case '*'` bloki mos kelganda köpaytiriş bajariladi.",
                            "`break` — switch tanasidan zudlik bilan çiqiş buyruği.",
                            "`default` — Agar kiritilgan qiymat birorta case ga mos kelmasa işga tuşadigan zaxira blok."
                        ],
                        "terminalOutput": "12.0 * 4.0\nNatija: 48.00",
                        "terminalOutputCpp": "48"
                    },
                    {
                        "name": "2-Misol: switch: hafta kuni va fall-through",
                        "desc": "Bir nеçta case bitta amalni bajarişi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    for (int kun = 1; kun <= 8; kun++) {\n        printf(\"%d: \", kun);\n        switch (kun) {\n            case 1: case 2: case 3: case 4: case 5:\n                printf(\"Iş kuni\\n\");\n                break;\n            case 6: case 7:\n                printf(\"Dam oliş\\n\");\n                break;\n            default:\n                printf(\"Bunday kun yöq\\n\");\n        }\n    }\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int kun = 1; kun <= 8; kun++) {\n        cout << kun << \": \";\n        switch (kun) {\n            case 1: case 2: case 3: case 4: case 5:\n                cout << \"Iş kuni\" << endl;\n                break;\n            case 6: case 7:\n                cout << \"Dam oliş\" << endl;\n                break;\n            default:\n                cout << \"Bunday kun yöq\" << endl;\n        }\n    }\n    return 0;\n}",
                        "explanation": [
                            "`break` bölmagan `case` keyingisiga \"oqib ötadi\" (fall-through).",
                            "Bu xossa bir neçta qiymatga bitta javob beriş uçun qulay.",
                            "`default` heç bir `case` mos kelmaganda işlaydi.",
                            "`switch` faqat butun son va belgi turlari bilan işlaydi."
                        ],
                        "terminalOutput": "1: Iş kuni\n2: Iş kuni\n3: Iş kuni\n4: Iş kuni\n5: Iş kuni\n6: Dam oliş\n7: Dam oliş\n8: Bunday kun yöq"
                    },
                    {
                        "name": "3-Misol: switch bilan baho harfini izohlaş",
                        "desc": "char qiymati boyiça tanlaş.",
                        "codeC": "#include <stdio.h>\n\nvoid izoh(char baho) {\n    switch (baho) {\n        case 'A': case 'a': printf(\"%c: A'lo\\n\", baho); break;\n        case 'B': case 'b': printf(\"%c: Yaxşi\\n\", baho); break;\n        case 'C': case 'c': printf(\"%c: Qoniqarli\\n\", baho); break;\n        case 'F': case 'f': printf(\"%c: Qayta topşiriş\\n\", baho); break;\n        default:            printf(\"%c: Noma'lum belgi\\n\", baho);\n    }\n}\n\nint main() {\n    izoh('A');\n    izoh('b');\n    izoh('F');\n    izoh('Z');\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <cctype>\nusing namespace std;\n\nvoid izoh(char baho) {\n    cout << baho << \": \";\n    switch (toupper(baho)) {\n        case 'A': cout << \"A'lo\"; break;\n        case 'B': cout << \"Yaxşi\"; break;\n        case 'C': cout << \"Qoniqarli\"; break;\n        case 'F': cout << \"Qayta topşiriş\"; break;\n        default:  cout << \"Noma'lum belgi\";\n    }\n    cout << endl;\n}\n\nint main() {\n    for (char c : {'A', 'b', 'F', 'Z'}) izoh(c);\n    return 0;\n}",
                        "explanation": [
                            "Belgi ASCII kodi bölgani uçun `switch` da işlatsa böladi.",
                            "Katta va kiçik harfni ikkita `case` bilan qamrab oldik.",
                            "C++ variantida `toupper` avval harfni kattalaştiradi, `case` lar soni kamayadi.",
                            "Funksiyaga ajratiş kodni takrorlamaslik imkonini beradi."
                        ],
                        "terminalOutput": "A: A'lo\nb: Yaxşi\nF: Qayta topşiriş\nZ: Noma'lum belgi"
                    },
                    {
                        "name": "4-Misol: switch asosida menyu va balans",
                        "desc": "Amallar ketma-ketligini bajaruvçi oddiy bankomat modeli.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int amallar[] = {1, 2, 3, 1, 9};\n    int summa[]   = {0, 50000, 200000, 0, 0};\n    int balans = 100000;\n\n    for (int i = 0; i < 5; i++) {\n        switch (amallar[i]) {\n            case 1:\n                printf(\"Balans: %d\\n\", balans);\n                break;\n            case 2:\n                balans += summa[i];\n                printf(\"Kirim: +%d\\n\", summa[i]);\n                break;\n            case 3:\n                if (summa[i] > balans) printf(\"Mablağ yetarli emas\\n\");\n                else balans -= summa[i];\n                break;\n            default:\n                printf(\"Notöğri tanlov\\n\");\n        }\n    }\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int amallar[] = {1, 2, 3, 1, 9};\n    int summa[]   = {0, 50000, 200000, 0, 0};\n    int balans = 100000;\n\n    for (int i = 0; i < 5; i++) {\n        switch (amallar[i]) {\n            case 1: cout << \"Balans: \" << balans << endl; break;\n            case 2:\n                balans += summa[i];\n                cout << \"Kirim: +\" << summa[i] << endl;\n                break;\n            case 3:\n                if (summa[i] > balans) cout << \"Mablağ yetarli emas\" << endl;\n                else balans -= summa[i];\n                break;\n            default: cout << \"Notöğri tanlov\" << endl;\n        }\n    }\n    return 0;\n}",
                        "explanation": [
                            "`amallar` massivi foydalanuvçi tanlovlarini imitatsiya qiladi.",
                            "`switch` ning içida `if` yoziş mumkin.",
                            "200000 yeçib bölmaydi, çunki balans 150000 — himoya tekşiruvi işlaydi.",
                            "Haqiqiy dasturda tanlov `do-while` içida `scanf` bilan oqiladi."
                        ],
                        "terminalOutput": "Balans: 100000\nKirim: +50000\nMablağ yetarli emas\nBalans: 150000\nNotöğri tanlov"
                    }
                ],
                "pitfalls": [
                    "`break` unutilsa, keyingi barça case lar ham avtomatik işlab ketadi (Fallthrough xatosi)!",
                    "`switch` faqat butun sonlar va belgilar bilan işlaydi, `double` yoki satrlar bilan işlamaydi."
                ],
                "theory": {
                    "formula": "switch (int_expr) { case 1: ... break; default: ... }",
                    "points": [
                        "break bölmasa, keyingi case lar ham ketma-ket bajariladi.",
                        "`switch` ifoda qiymatini `case` konstantalari bilan soliştiradi va mos kelgan case dan boşlab bajaradi.",
                        "`case` qiymatlari butun konstanta bölişi kerak (`case 1:`, `case 'A':`); özgaruvçi yoki oraliq yozib bölmaydi.",
                        "Bir nechta case bitta kodni bajarişi uçun ular ketma-ket yoziladi: `case 'a': case 'A': ...`.",
                        "`default` — heç bir case mos kelmasa bajariladi; odatda oxirida yoziladi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_08",
        "num": 8,
        "title": {
            "uz": "8. Sikl operatorlari (for, while, do-while)"
        },
        "shortTitle": {
            "uz": "8. Sikllar"
        },
        "icon": "🔁",
        "subtopics": [
            {
                "id": "sub_8_1",
                "title": {
                    "uz": "for sikli va takrorlanişlar"
                },
                "desc": {
                    "uz": "Takrorlanişlar soni oldindan ma'lum bölganda `for` sikli eng qulay vositadir."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? 1 dan 100 gaça sonlar yiğindisini hisoblaş yoki massiv elementlarini birma-bir körib çiqiş sikllarsiz imkonsiz."
                },
                "examples": [
                    {
                        "name": "1-Misol: 1 dan N gaça sonlar yiğindisi va Faktorial",
                        "desc": "1 dan 5 gaça köpaytma (5!) va yiğindi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int n = 5;\n    long long faktorial = 1;\n    int yigindi = 0;\n\n    for (int i = 1; i <= n; i++) {\n        yigindi += i;\n        faktorial *= i;\n    }\n\n    printf(\"1 dan %d gaça yiğindi: %d\\n\", n, yigindi);\n    printf(\"%d! (Faktorial): %lld\\n\", n, faktorial);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 5;\n    long long f = 1;\n    for (int i = 1; i <= n; i++) f *= i;\n    cout << \"5! = \" << f << endl;\n    return 0;\n}",
                        "explanation": [
                            "`int i = 1` — Boşlanğiç qiymat.",
                            "`i <= n` — Sikl davom etiş şarti.",
                            "`i++` — Har qadamda 1 ga oşiriş.",
                            "Faktorial tez ösgani uçun `long long` tanlangan.",
                            "Yiğindi 0 dan, köpaytma 1 dan boşlanadi — aks holda köpaytma doim 0 bölardi."
                        ],
                        "terminalOutput": "1 dan 5 gaça yiğindi: 15\n5! (Faktorial): 120",
                        "terminalOutputCpp": "5! = 120"
                    },
                    {
                        "name": "2-Misol: Köpaytiriş jadvali (içma-iç for)",
                        "desc": "Taşqi sikl qatorlarni, içki sikl ustunlarni boşqaradi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        for (int j = 1; j <= 5; j++)\n            printf(\"%4d\", i * j);\n        printf(\"\\n\");\n    }\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        for (int j = 1; j <= 5; j++)\n            cout << setw(4) << i * j;\n        cout << endl;\n    }\n    return 0;\n}",
                        "explanation": [
                            "Taşqi siklning har bir qadamida içki sikl töliq 5 marta aylanadi.",
                            "Jami 5 × 5 = 25 ta son çiqadi, murakkablik O(n²).",
                            "`%4d` ustunlarni tekis qiladi.",
                            "Qator tugagaç `\\n` taşqi sikl içida, içki sikldan taşqarida turadi."
                        ],
                        "terminalOutput": "   1   2   3   4   5\n   2   4   6   8  10\n   3   6   9  12  15\n   4   8  12  16  20\n   5  10  15  20  25"
                    },
                    {
                        "name": "3-Misol: Yulduzçalardan piramida",
                        "desc": "Probel va yulduzçalar sonini qator raqamidan hisoblaymiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int n = 4;\n    for (int i = 1; i <= n; i++) {\n        for (int s = 0; s < n - i; s++) printf(\" \");\n        for (int y = 0; y < 2 * i - 1; y++) printf(\"*\");\n        printf(\"\\n\");\n    }\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n = 4;\n    for (int i = 1; i <= n; i++)\n        cout << string(n - i, ' ') << string(2 * i - 1, '*') << endl;\n    return 0;\n}",
                        "explanation": [
                            "i-qatorda `n - i` ta probel va `2*i - 1` ta yulduzça bor.",
                            "Bunday masalada avval jadval tuzing: qator → probel soni → yulduz soni.",
                            "C++ da `string(k, c)` k ta bir xil belgidan iborat satr yaratadi.",
                            "n ni özgartirib, piramida balandligini boşqarasiz."
                        ],
                        "terminalOutput": "   *\n  ***\n *****\n*******"
                    },
                    {
                        "name": "4-Misol: Tub sonlarni topiş",
                        "desc": "2 dan 50 gaça tub sonlar.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int soni = 0;\n    for (int n = 2; n <= 50; n++) {\n        int tub = 1;\n        for (int d = 2; d * d <= n; d++) {\n            if (n % d == 0) { tub = 0; break; }\n        }\n        if (tub) {\n            printf(\"%d \", n);\n            soni++;\n        }\n    }\n    printf(\"\\nJami: %d ta\\n\", soni);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int soni = 0;\n    for (int n = 2; n <= 50; n++) {\n        bool tub = true;\n        for (int d = 2; d * d <= n; d++)\n            if (n % d == 0) { tub = false; break; }\n        if (tub) { cout << n << \" \"; soni++; }\n    }\n    cout << \"\\nJami: \" << soni << \" ta\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "`tub` — bayroq özgaruvçi: avval rost deb faraz qilamiz.",
                            "Böluvçini faqat √n gaça qidiriş yetarli, şart `d * d <= n`.",
                            "Birinçi böluvçi topilişi bilan `break` içki siklni töxtatadi.",
                            "`break` faqat eng içki siklga ta'sir qiladi."
                        ],
                        "terminalOutput": "2 3 5 7 11 13 17 19 23 29 31 37 41 43 47\nJami: 15 ta"
                    }
                ],
                "pitfalls": [
                    "`for (int i=0; i<10; i++);` — Sikl qavsidan keyin bexosdan nuqta-vergul qöyilsa, sikl tanasi böş bajariladi!",
                    "Çegara xatosi (off-by-one): `i <= n` va `i < n` farqi bitta qöşimça takrorlaniş beradi. Massivlarda `i < n` işlatiladi."
                ],
                "theory": {
                    "formula": "for (init; cond; step) { body; }",
                    "points": [
                        "Init 1 marta bajariladi -> Şart tekşiriladi -> Tana bajariladi -> Step bajariladi.",
                        "`for` takrorlaniş soni oldindan ma'lum bölganda qulay: `for (int i = 0; i < n; i++)` — aynan n marta.",
                        "Qadam istalgança bölişi mumkin: `i += 2` (juft sonlar), `i--` (teskari sanaş), `i *= 2` (2 ning darajalari).",
                        "Sikl boşida e'lon qilingan `int i` faqat sikl içida körinadi (C99 va C++).",
                        "Içma-iç sikllarda içki sikl taşqi siklning har bir qadamida töliq aylanadi: jami n × m marta."
                    ]
                }
            },
            {
                "id": "sub_8_2",
                "title": {
                    "uz": "while va do-while sikllari"
                },
                "desc": {
                    "uz": "Takrorlanişlar soni noma'lum bölib, biror şart bajarilguniça davom etişda işlatiladi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Masalan, sonning raqamlari yiğindisini topişda son neça xonali bölişidan qat'i nazar oxirgi raqamni ajratib boriş."
                },
                "examples": [
                    {
                        "name": "1-Misol: Sonning raqamlari yiğindisini topiş",
                        "desc": "8492 sonining raqamlari yiğindisi (8 + 4 + 9 + 2 = 23).",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int son = 8492;\n    int asl = son;\n    int yigindi = 0;\n\n    while (son > 0) {\n        int raqam = son % 10; // Oxirgi raqamni oliş\n        yigindi += raqam;\n        son = son / 10;       // Oxirgi raqamni öçiriş\n    }\n\n    printf(\"%d soni raqamlari yiğindisi: %d\\n\", asl, yigindi);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int son = 8492, sum = 0;\n    while (son > 0) {\n        sum += son % 10;\n        son /= 10;\n    }\n    cout << \"Yiğindi: \" << sum << endl;\n    return 0;\n}",
                        "explanation": [
                            "`son % 10` — sonning oxirgi xonasidagi raqamni ajratadi.",
                            "`son = son / 10` — oxirgi raqamni qirqib taşlaydi. Son 0 bölganda sikl tugaydi.",
                            "Qadamlar: 8492 → 2, 849 → 9, 84 → 4, 8 → 8. Yiğindi 23."
                        ],
                        "terminalOutput": "8492 soni raqamlari yiğindisi: 23",
                        "terminalOutputCpp": "Yiğindi: 23"
                    },
                    {
                        "name": "2-Misol: Sonni teskari ağdariş va palindrom",
                        "desc": "while yordamida raqamlarni birma-bir olamiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int n = 12321;\n    int x = n, teskari = 0;\n\n    while (x > 0) {\n        teskari = teskari * 10 + x % 10;\n        x /= 10;\n    }\n    printf(\"Teskari: %d\\n\", teskari);\n    printf(\"%s\\n\", teskari == n ? \"Palindrom\" : \"Palindrom emas\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 12321, x = n, teskari = 0;\n    while (x > 0) {\n        teskari = teskari * 10 + x % 10;\n        x /= 10;\n    }\n    cout << \"Teskari: \" << teskari << endl;\n    cout << (teskari == n ? \"Palindrom\" : \"Palindrom emas\") << endl;\n    return 0;\n}",
                        "explanation": [
                            "`x % 10` oxirgi raqamni oladi, `x /= 10` uni öçiradi.",
                            "`teskari * 10 + raqam` yangi raqamni öng tomonga yopiştiradi.",
                            "Asl son `n` özgarmaydi, çunki nusxasi (`x`) bilan işladik.",
                            "Raqamlar soni oldindan noma'lum, şu sabab `while` mos."
                        ],
                        "terminalOutput": "Teskari: 12321\nPalindrom"
                    },
                    {
                        "name": "3-Misol: do-while bilan menyu",
                        "desc": "Tana kamida bir marta bajariladi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int tanlov;\n    do {\n        printf(\"1-Salom  2-Sana  0-Çiqiş\\n\");\n        if (scanf(\"%d\", &tanlov) != 1) break;\n        if (tanlov == 1) printf(\"Salom!\\n\");\n        else if (tanlov == 2) printf(\"2026-yil\\n\");\n    } while (tanlov != 0);\n    printf(\"Xayr!\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int tanlov;\n    do {\n        cout << \"1-Salom  2-Sana  0-Çiqiş\" << endl;\n        if (!(cin >> tanlov)) break;\n        if (tanlov == 1) cout << \"Salom!\" << endl;\n        else if (tanlov == 2) cout << \"2026-yil\" << endl;\n    } while (tanlov != 0);\n    cout << \"Xayr!\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "Menyu kamida bir marta körsatilişi kerak, `do-while` aynan şunday.",
                            "`while (...)` dan keyingi `;` majburiy.",
                            "Kiritiş xato bölsa `break` çeksiz sikldan saqlaydi.",
                            "Namuna kiritiş: 1, 2, 0."
                        ],
                        "terminalOutput": "1-Salom  2-Sana  0-Çiqiş\nSalom!\n1-Salom  2-Sana  0-Çiqiş\n2026-yil\n1-Salom  2-Sana  0-Çiqiş\nXayr!",
                        "stdin": "1\n2\n0"
                    },
                    {
                        "name": "4-Misol: Collatz ketma-ketligi",
                        "desc": "Qadamlar soni oldindan noma'lum sikl.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int n = 13, qadam = 0;\n\n    printf(\"%d\", n);\n    while (n != 1) {\n        n = (n % 2 == 0) ? n / 2 : 3 * n + 1;\n        printf(\" -> %d\", n);\n        qadam++;\n    }\n    printf(\"\\nQadamlar: %d\\n\", qadam);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 13, qadam = 0;\n    cout << n;\n    while (n != 1) {\n        n = (n % 2 == 0) ? n / 2 : 3 * n + 1;\n        cout << \" -> \" << n;\n        qadam++;\n    }\n    cout << \"\\nQadamlar: \" << qadam << endl;\n    return 0;\n}",
                        "explanation": [
                            "Juft son 2 ga bölinadi, toq son 3n + 1 ga almaşadi.",
                            "Neça marta aylanişi oldindan ma'lum emas — `while` uçun klassik holat.",
                            "Hisoblagiç `qadam` har aylanişda bittaga oşadi.",
                            "n = 1 bölganda şart yolğonga aylanadi."
                        ],
                        "terminalOutput": "13 -> 40 -> 20 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1\nQadamlar: 9"
                    }
                ],
                "pitfalls": [
                    "Qadam özgarişi (`son /= 10` yoki `i++`) unutilsa, sikl çeksiz aylanib dastur qotadi."
                ],
                "theory": {
                    "formula": "while (shart) { ... } vs do { ... } while (shart);",
                    "points": [
                        "do-while oxiridagi ';' belgisi majburiydir.",
                        "`while (şart)` — şart oldin tekşiriladi, tana 0 marta bajarilişi ham mumkin. Takrorlaniş soni noma'lum bölganda qulay (masalan, raqamlarni ajratiş).",
                        "`do { ... } while (şart);` — tana kamida bir marta bajariladi, şart oxirida tekşiriladi. Menyu va kiritişni tekşiriş uçun qulay.",
                        "Sikl tanasida şartga ta'sir qiluvçi özgaruvçi albatta özgarişi kerak, aks holda sikl çeksiz böladi.",
                        "`while (1)` yoki `for (;;)` — ataylab yozilgan çeksiz sikl; undan `break` orqali çiqiladi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_09",
        "num": 9,
        "title": {
            "uz": "9. Siklni boşqariş (break, continue)"
        },
        "shortTitle": {
            "uz": "9. Siklni boşqariş"
        },
        "icon": "🛑",
        "subtopics": [
            {
                "id": "sub_9_1",
                "title": {
                    "uz": "break va continue operatorlari"
                },
                "desc": {
                    "uz": "`break` siklni muddatidan oldin butunlay töxtatadi. `continue` esa faqat joriy iteratsiyani ötkazib yuboradi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Qidirilayotgan son topilganda sikldan darhol çiqiş minglab keraksiz tekşiruvlarni tejaydi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Qidiruvda break va filtrlaşda continue",
                        "desc": "Massivdan son topiş va faqat toq sonlarni çiqariş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int sonlar[] = {10, 25, 42, 59, 88};\n\n    // break bilan qidiriş\n    for (int i = 0; i < 5; i++) {\n        if (sonlar[i] == 42) {\n            printf(\"42 soni %d-indeksda topildi! (Sikldan çiqildi)\\n\", i);\n            break; // Qolganlarini tekşirib ötirmaymiz\n        }\n    }\n\n    // continue bilan faqat toq sonlarni çiqariş\n    printf(\"Faqat toq sonlar: \");\n    for (int i = 0; i < 5; i++) {\n        if (sonlar[i] % 2 == 0) {\n            continue; // Juft bölsa ötkazib yubor\n        }\n        printf(\"%d \", sonlar[i]);\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 10; i++) {\n        if (i % 2 == 0) continue;\n        cout << i << \" \";\n    }\n    cout << endl;\n    return 0;\n}",
                        "explanation": [
                            "`break` — siklni töxtatadi va sikldan keyingi qatordan davom etadi.",
                            "`continue` — pastdagi kodlarni taşlab, siklning keyingi qadamiga sakraydi.",
                            "`break` siklni butunlay tugatadi, `continue` esa faqat joriy qadamni."
                        ],
                        "terminalOutput": "42 soni 2-indeksda topildi! (Sikldan çiqildi)\nFaqat toq sonlar: 25 59",
                        "terminalOutputCpp": "1 3 5 7 9"
                    },
                    {
                        "name": "2-Misol: Manfiy qiymatda töxtaş (sentinel)",
                        "desc": "break bilan maxsus belgiga yetganda yiğişni tugatamiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a[] = {12, 7, 30, 5, -1, 100};\n    int yigindi = 0, soni = 0;\n\n    for (int i = 0; i < 6; i++) {\n        if (a[i] < 0) break;\n        yigindi += a[i];\n        soni++;\n    }\n    printf(\"%d ta son, yiğindi = %d\\n\", soni, yigindi);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int yigindi = 0, soni = 0;\n    for (int x : {12, 7, 30, 5, -1, 100}) {\n        if (x < 0) break;\n        yigindi += x;\n        soni++;\n    }\n    cout << soni << \" ta son, yiğindi = \" << yigindi << endl;\n    return 0;\n}",
                        "explanation": [
                            "-1 bu yerda \"ma'lumot tugadi\" belgisi (sentinel).",
                            "`break` siklni darhol tark etadi, 100 umuman körib çiqilmaydi.",
                            "`break` dan oldingi tekşiruv sababli -1 yiğindiga qöşilmaydi.",
                            "Yiğindi: 12 + 7 + 30 + 5 = 54."
                        ],
                        "terminalOutput": "4 ta son, yiğindi = 54"
                    },
                    {
                        "name": "3-Misol: continue bilan 3 ga karralilarni ötkazib yuboriş",
                        "desc": "Keraksiz qadamlarni tаşlab ketiş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int yigindi = 0;\n    for (int i = 1; i <= 20; i++) {\n        if (i % 3 == 0 || i % 5 == 0)\n            continue;\n        printf(\"%d \", i);\n        yigindi += i;\n    }\n    printf(\"\\nYiğindi: %d\\n\", yigindi);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int yigindi = 0;\n    for (int i = 1; i <= 20; i++) {\n        if (i % 3 == 0 || i % 5 == 0) continue;\n        cout << i << \" \";\n        yigindi += i;\n    }\n    cout << \"\\nYiğindi: \" << yigindi << endl;\n    return 0;\n}",
                        "explanation": [
                            "`continue` tananing qolgan qismini ötkazib, `i++` ga ötadi.",
                            "3 yoki 5 ga bölinadigan sonlar çiqarilmaydi.",
                            "`for` da `continue` qadam ifodasini ötkazib yubormaydi.",
                            "`while` da esa `continue` dan oldin hisoblagiçni oşirişni unutmang."
                        ],
                        "terminalOutput": "1 2 4 7 8 11 13 14 16 17 19\nYiğindi: 112"
                    },
                    {
                        "name": "4-Misol: Içma-iç sikldan çiqiş",
                        "desc": "Matritsadan element topilganda ikkala siklni töxtatamiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int m[3][3] = {{4, 8, 1}, {9, 23, 6}, {7, 2, 5}};\n    int izlangan = 23, topildi = 0;\n\n    for (int i = 0; i < 3 && !topildi; i++) {\n        for (int j = 0; j < 3; j++) {\n            if (m[i][j] == izlangan) {\n                printf(\"Topildi: qator %d, ustun %d\\n\", i, j);\n                topildi = 1;\n                break;\n            }\n        }\n    }\n    if (!topildi) printf(\"Topilmadi\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int m[3][3] = {{4, 8, 1}, {9, 23, 6}, {7, 2, 5}};\n    int izlangan = 23;\n    bool topildi = false;\n\n    for (int i = 0; i < 3 && !topildi; i++)\n        for (int j = 0; j < 3; j++)\n            if (m[i][j] == izlangan) {\n                cout << \"Topildi: qator \" << i << \", ustun \" << j << endl;\n                topildi = true;\n                break;\n            }\n    if (!topildi) cout << \"Topilmadi\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "`break` faqat içki siklni töxtatadi.",
                            "Taşqi siklni töxtatiş uçun uning şartiga `!topildi` qöşildi.",
                            "Indekslar 0 dan boşlanadi: 23 ikkinçi qatorning ikkinçi ustunida, ya'ni [1][1].",
                            "Muqobil yöl — qidiruvni funksiyaga ajratib, `return` qiliş."
                        ],
                        "terminalOutput": "Topildi: qator 1, ustun 1"
                    }
                ],
                "pitfalls": [
                    "Içma-iç sikllarda `break` faqat içki siklni töxtatadi, taşqi sikl davom etadi.",
                    "`while` siklida `continue` qadamdan (`i++`) oldin turgan bölsa, i özgarmaydi va sikl çeksiz böladi."
                ],
                "theory": {
                    "formula": "break: exit(loop); continue: next_iteration();",
                    "points": [
                        "goto operatori kodni tartibsiz qilgani sababli zamonaviy dasturlaşda tavsiya etilmaydi.",
                        "`break` — eng yaqin sikl yoki `switch` ni darhol töxtatadi; boşqaruv sikldan keyingi buyruqqa ötadi.",
                        "`continue` — joriy takrorlanişning qolgan qismini ötkazib, keyingisiga ötadi. `for` da undan keyin qadam (`i++`) baribir bajariladi.",
                        "Içma-iç sikldan butunlay çiqiş uçun bayroq özgaruvçi (`int topildi = 1;`) yoki funksiyadan `return` işlatiladi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_10",
        "num": 10,
        "title": {
            "uz": "10. Bir ölçamli massivlar (1D Arrays)"
        },
        "shortTitle": {
            "uz": "10. Massivlar (1D)"
        },
        "icon": "📊",
        "subtopics": [
            {
                "id": "sub_10_1",
                "title": {
                    "uz": "Massiv tuşunçasi, Indekslaş va Min/Max topiş"
                },
                "desc": {
                    "uz": "Massiv — bir xil turdagi elementlarning xotirada ketma-ket joylaşgan töplami. Indekslar har doim 0 dan boşlanadi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? 100 ta talabaning bahosini 100 ta alohida özgaruvçi örniga bitta `arr[100]` massivida saqlaş mumkin."
                },
                "examples": [
                    {
                        "name": "1-Misol: Massiv yaratiş, Min, Max va Örtaça qiymat",
                        "desc": "Massiv elementlarini tahlil qiliş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int sonlar[5] = {34, 12, 89, 5, 70};\n    int n = 5;\n\n    int min = sonlar[0];\n    int max = sonlar[0];\n    int sum = 0;\n\n    for (int i = 0; i < n; i++) {\n        if (sonlar[i] < min) min = sonlar[i];\n        if (sonlar[i] > max) max = sonlar[i];\n        sum += sonlar[i];\n    }\n\n    printf(\"Eng kiçik (Min): %d\\n\", min);\n    printf(\"Eng katta  (Max): %d\\n\", max);\n    printf(\"Örtaça qiymat:  %.2f\\n\", (double)sum / n);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[] = {34, 12, 89, 5, 70};\n    int minVal = arr[0], maxVal = arr[0];\n    for (int x : arr) {\n        if (x < minVal) minVal = x;\n        if (x > maxVal) maxVal = x;\n    }\n    cout << \"Min: \" << minVal << \", Max: \" << maxVal << endl;\n    return 0;\n}",
                        "explanation": [
                            "`sonlar[0]` — Birinçi element.",
                            "`sonlar[4]` — 5 ta elementli massivning oxirgi elementi.",
                            "Min va Max qidirişda boşlanğiç qiymat sifatida birinçi element (`sonlar[0]`) olinadi.",
                            "Min va max ni 0 bilan emas, birinçi element bilan boşlaş kerak.",
                            "Örtaça hisoblaşda butun bölişdan saqlaniş uçun haqiqiy turga ötkaziladi."
                        ],
                        "terminalOutput": "Eng kiçik (Min): 5\nEng katta  (Max): 89\nÖrtaça qiymat:  42.00",
                        "terminalOutputCpp": "Min: 5, Max: 89"
                    },
                    {
                        "name": "2-Misol: Massivni teskari ağdariş",
                        "desc": "Ikki indeks bir-biriga qarab yuradi.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 2, 3, 4, 5, 6};\n    int n = sizeof(a) / sizeof(a[0]);\n\n    for (int i = 0, j = n - 1; i < j; i++, j--) {\n        int t = a[i];\n        a[i] = a[j];\n        a[j] = t;\n    }\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <utility>\nusing namespace std;\n\nint main() {\n    int a[] = {1, 2, 3, 4, 5, 6};\n    int n = sizeof(a) / sizeof(a[0]);\n    for (int i = 0, j = n - 1; i < j; i++, j--)\n        swap(a[i], a[j]);\n    for (int x : a) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
                        "explanation": [
                            "`sizeof(a) / sizeof(a[0])` massivdagi elementlar sonini beradi.",
                            "`i` boşidan, `j` oxiridan harakatlanadi.",
                            "Qiymatlarni almaştiriş uçun vaqtinçalik özgaruvçi `t` kerak.",
                            "`i < j` şarti elementlar ikki marta almaşib qolmasligini ta'minlaydi."
                        ],
                        "terminalOutput": "6 5 4 3 2 1"
                    },
                    {
                        "name": "3-Misol: Çiziqli qidiruv va takrorlanişlar soni",
                        "desc": "Element indeksini va neça marta uçraganini topamiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a[] = {5, 9, 2, 9, 7, 9, 1};\n    int n = 7, x = 9;\n    int birinchi = -1, soni = 0;\n\n    for (int i = 0; i < n; i++) {\n        if (a[i] == x) {\n            if (birinchi == -1) birinchi = i;\n            soni++;\n        }\n    }\n    printf(\"%d birinçi marta %d-indeksda\\n\", x, birinchi);\n    printf(\"Jami %d marta uçradi\\n\", soni);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int a[] = {5, 9, 2, 9, 7, 9, 1};\n    int x = 9;\n    int *p = find(begin(a), end(a), x);\n    cout << x << \" birinçi marta \" << p - a << \"-indeksda\" << endl;\n    cout << \"Jami \" << count(begin(a), end(a), x) << \" marta uçradi\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "-1 qiymati \"hali topilmadi\" degan ma'noni bildiradi, çunki bunday indeks yöq.",
                            "Çiziqli qidiruv eng yomon holatda n ta element tekşiradi: O(n).",
                            "C++ `<algorithm>` dagi `find` va `count` tayyor yeçim beradi.",
                            "`p - a` körsatkiçlar ayirmasi indeksga teng."
                        ],
                        "terminalOutput": "9 birinçi marta 1-indeksda\nJami 3 marta uçradi"
                    },
                    {
                        "name": "4-Misol: Bubble sort bilan tartiblaş",
                        "desc": "Qöşni elementlarni soliştirib, kattasini oxirga suramiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a[] = {64, 34, 25, 12, 22};\n    int n = 5;\n\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                int t = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = t;\n            }\n        }\n        printf(\"%d-ötiş: \", i + 1);\n        for (int k = 0; k < n; k++) printf(\"%d \", a[k]);\n        printf(\"\\n\");\n    }\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <utility>\nusing namespace std;\n\nint main() {\n    int a[] = {64, 34, 25, 12, 22};\n    int n = 5;\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++)\n            if (a[j] > a[j + 1]) swap(a[j], a[j + 1]);\n        cout << i + 1 << \"-ötiş: \";\n        for (int x : a) cout << x << \" \";\n        cout << endl;\n    }\n    return 0;\n}",
                        "explanation": [
                            "Har ötişdan keyin eng katta element öz joyiga \"suzib çiqadi\".",
                            "Şu sabab içki sikl çegarasi `n - 1 - i`.",
                            "Har ötiş natijasini çop etib, algoritmni kuzatiş mumkin.",
                            "Murakkablik O(n²), katta massivlar uçun `sort` yoki `qsort` işlatiladi."
                        ],
                        "terminalOutput": "1-ötiş: 34 25 12 22 64\n2-ötiş: 25 12 22 34 64\n3-ötiş: 12 22 25 34 64\n4-ötiş: 12 22 25 34 64"
                    }
                ],
                "pitfalls": [
                    "Array Index Out of Bounds: `arr[5]` 5 ta elementli massivda mavjud emas (çunki indekslar 0..4)! Unga murojaat qiliş xotirani buzadi.",
                    "Massivni boşqa massivga `b = a;` deb nusxalab bölmaydi — elementlarni sikl orqali (yoki `memcpy`) köçiriş kerak."
                ],
                "theory": {
                    "formula": "Manzil(arr[i]) = Bosh_Manzil + i * sizeof(Toifa)",
                    "points": [
                        "Ixtiyoriy elementga murojaat O(1) vaqt oladi.",
                        "Massiv — bir xil turdagi elementlarning xotirada ketma-ket joylaşgan ketma-ketligi: `int a[5];`.",
                        "Indekslar 0 dan boşlanadi: birinçi element `a[0]`, oxirgisi `a[n - 1]`.",
                        "E'londa qiymat beriş: `int a[5] = {1, 2, 3};` — qolgan elementlar 0 böladi. `int a[] = {4, 5, 6};` — ölçamni kompilyator özi aniqlaydi.",
                        "Elementlar soni: `sizeof(a) / sizeof(a[0])` (faqat massiv e'lon qilingan joyda işlaydi).",
                        "Min/Max topişda boşlanğiç qiymat sifatida 0 emas, `a[0]` olinadi — şunda manfiy sonlar uçun ham töğri işlaydi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_11",
        "num": 11,
        "title": {
            "uz": "11. Köp ölçamli massivlar (Matritsalar)"
        },
        "shortTitle": {
            "uz": "11. Matritsalar (2D)"
        },
        "icon": "🧮",
        "subtopics": [
            {
                "id": "sub_11_1",
                "title": {
                    "uz": "2D massivlar, Satr va Ustunlar, Diagonallar"
                },
                "desc": {
                    "uz": "Ikki ölçamli massiv (matritsa) — satrlar va ustunlardan iborat jadval. Kvadrat matritsada boş diagonal (`i == j`) va yordamçi diagonal (`i + j == n - 1`) mavjud."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Şaxmat taxtasi, tasvirlar (har bir piksel matritsa katagi) va grafik öyinlar matritsalar asosida quriladi."
                },
                "examples": [
                    {
                        "name": "1-Misol: 3x3 Matritsa va Diagonallar yiğindisi",
                        "desc": "Boş va yordamçi diagonallarni hisoblaş.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int mat[3][3] = {\n        {1, 2, 3},\n        {4, 5, 6},\n        {7, 8, 9}\n    };\n\n    printf(\"=== MATRITSA ===\\n\");\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) {\n            printf(\"%3d \", mat[i][j]);\n        }\n        printf(\"\\n\");\n    }\n\n    int boshDiagonal = 0;\n    int yordamchiDiagonal = 0;\n\n    for (int i = 0; i < 3; i++) {\n        boshDiagonal += mat[i][i];             // i == j (1 + 5 + 9)\n        yordamchiDiagonal += mat[i][3 - 1 - i];// (3 + 5 + 7)\n    }\n\n    printf(\"\\nBoş diagonal yiğindisi:      %d\\n\", boshDiagonal);\n    printf(\"Yordamçi diagonal yiğindisi: %d\\n\", yordamchiDiagonal);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int mat[3][3] = {{1,2,3},{4,5,6},{7,8,9}};\n    int bosh = 0;\n    for (int i = 0; i < 3; i++) bosh += mat[i][i];\n    cout << \"Boş diagonal: \" << bosh << endl;\n    return 0;\n}",
                        "explanation": [
                            "`mat[i][j]` — i-çi satr, j-çi ustundagi element.",
                            "`mat[i][i]` — indekslari teng bölgan boş diagonal elementlari.",
                            "Boş diagonalda `i == j`, yordamçi diagonalda `i + j == n - 1`."
                        ],
                        "terminalOutput": "=== MATRITSA ===\n  1   2   3\n  4   5   6\n  7   8   9\n\nBoş diagonal yiğindisi:      15\nYordamçi diagonal yiğindisi: 15",
                        "terminalOutputCpp": "Boş diagonal: 15"
                    },
                    {
                        "name": "2-Misol: Satr va ustun yiğindilari",
                        "desc": "Talabalar baholari jadvali.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int b[3][4] = {{5, 4, 3, 5}, {4, 4, 5, 5}, {3, 5, 4, 4}};\n\n    for (int i = 0; i < 3; i++) {\n        int s = 0;\n        for (int j = 0; j < 4; j++) s += b[i][j];\n        printf(\"%d-talaba örtaça: %.2f\\n\", i + 1, s / 4.0);\n    }\n    for (int j = 0; j < 4; j++) {\n        int s = 0;\n        for (int i = 0; i < 3; i++) s += b[i][j];\n        printf(\"%d-fan yiğindi: %d\\n\", j + 1, s);\n    }\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int b[3][4] = {{5, 4, 3, 5}, {4, 4, 5, 5}, {3, 5, 4, 4}};\n    cout << fixed << setprecision(2);\n    for (int i = 0; i < 3; i++) {\n        int s = 0;\n        for (int j = 0; j < 4; j++) s += b[i][j];\n        cout << i + 1 << \"-talaba örtaça: \" << s / 4.0 << endl;\n    }\n    for (int j = 0; j < 4; j++) {\n        int s = 0;\n        for (int i = 0; i < 3; i++) s += b[i][j];\n        cout << j + 1 << \"-fan yiğindi: \" << s << endl;\n    }\n    return 0;\n}",
                        "explanation": [
                            "`b[i][j]`: i — qator (talaba), j — ustun (fan).",
                            "Qator yiğindisi uçun taşqi sikl i boyiça, ustun uçun j boyiça yuradi.",
                            "Yiğindi `s` har yangi qatorda nolga qaytariladi.",
                            "`s / 4.0` haqiqiy bölişni ta'minlaydi."
                        ],
                        "terminalOutput": "1-talaba örtaça: 4.25\n2-talaba örtaça: 4.50\n3-talaba örtaça: 4.00\n1-fan yiğindi: 12\n2-fan yiğindi: 13\n3-fan yiğindi: 12\n4-fan yiğindi: 14"
                    },
                    {
                        "name": "3-Misol: Matritsani transponirlaş",
                        "desc": "Qatorlarni ustunlarga aylantiramiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int t[3][2];\n\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 3; j++)\n            t[j][i] = a[i][j];\n\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 2; j++) printf(\"%3d\", t[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int t[3][2];\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 3; j++)\n            t[j][i] = a[i][j];\n    for (auto &qator : t) {\n        for (int x : qator) cout << setw(3) << x;\n        cout << endl;\n    }\n    return 0;\n}",
                        "explanation": [
                            "2×3 matritsa transponirlangaç 3×2 böladi.",
                            "Asosiy qoida: `t[j][i] = a[i][j]` — indekslar örni almaşadi.",
                            "C++ da qator ustida yuriş uçun `auto &qator` (havola) kerak.",
                            "Natija massivi alohida e'lon qilinadi, çunki ölçamlar boşqa."
                        ],
                        "terminalOutput": "  1  4\n  2  5\n  3  6"
                    },
                    {
                        "name": "4-Misol: Matritsalarni köpaytiriş",
                        "desc": "2×2 matritsalar köpaytmasi — uçta içma-iç sikl.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a[2][2] = {{1, 2}, {3, 4}};\n    int b[2][2] = {{5, 6}, {7, 8}};\n    int c[2][2] = {{0}};\n\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 2; j++)\n            for (int k = 0; k < 2; k++)\n                c[i][j] += a[i][k] * b[k][j];\n\n    for (int i = 0; i < 2; i++)\n        printf(\"%d %d\\n\", c[i][0], c[i][1]);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[2][2] = {{1, 2}, {3, 4}};\n    int b[2][2] = {{5, 6}, {7, 8}};\n    int c[2][2] = {};\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 2; j++)\n            for (int k = 0; k < 2; k++)\n                c[i][j] += a[i][k] * b[k][j];\n    for (auto &q : c) cout << q[0] << \" \" << q[1] << endl;\n    return 0;\n}",
                        "explanation": [
                            "`c[i][j]` — a ning i-qatori va b ning j-ustuni skalyar köpaytmasi.",
                            "Masalan c[0][0] = 1·5 + 2·7 = 19.",
                            "`{{0}}` massivni nollar bilan boşlaydi, aks holda tasodifiy qiymatlarga qöşiladi.",
                            "Köpaytiriş uçun birinçi matritsa ustunlari soni ikkinçisining qatorlari soniga teng bölişi kerak."
                        ],
                        "terminalOutput": "19 22\n43 50"
                    }
                ],
                "pitfalls": [
                    "Massiv xotirada satrlar böyiça ketma-ket joylaşadi. `mat[i][j]` tartibida yuriş `mat[j][i]` ga qaraganda keş tufayli tezroq işlaydi.",
                    "Satr va ustun indekslarini almaştirib yuboriş (`m[j][i]`) — kvadrat bölmagan matritsada çegaradan çiqib ketişga olib keladi."
                ],
                "theory": {
                    "formula": "Kvadrat matritsada: Boş diagonal (i == j), Yordamçi diagonal (i + j == N - 1)",
                    "points": [
                        "Row-major order: birinçi qator töliq tugagaç, ikkinçi qator boşlanadi.",
                        "2D massiv — satr va ustunlardan iborat jadval: `int m[3][4];` — 3 satr, 4 ustun. Element: `m[satr][ustun]`.",
                        "Matritsani aylanib çiqiş uçun içma-iç sikl işlatiladi: taşqi sikl satrlar (i), içki sikl ustunlar (j) böyiça.",
                        "Boş diagonal: `i == j`; yordamçi diagonal: `i + j == n - 1`; diagonaldan yuqori: `i < j`, pastda: `i > j`.",
                        "Funksiyaga 2D massiv uzatilganda ustunlar soni körsatilişi şart: `void f(int m[][4], int n)`."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_12",
        "num": 12,
        "title": {
            "uz": "12. Körsatkiçlar (Pointers)"
        },
        "shortTitle": {
            "uz": "12. Körsatkiçlar"
        },
        "icon": "🎯",
        "subtopics": [
            {
                "id": "sub_12_1",
                "title": {
                    "uz": "Körsatkiç asoslari: * va & operatorlari, Dereferencing"
                },
                "desc": {
                    "uz": "Körsatkiç — boşqa özgaruvçining operativ xotiradagi manzilini saqlovçi özgaruvçidir. `&` manzilni oladi, `*` manzil orqali qiymatga kiradi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Katta hajmdagi ma'lumotlarni nusxalamasdan funksiyalarga uzatiş, dinamik xotira ajratiş va boğlangan röyxatlar (Linked Lists) körsatkiçlarsiz işlamaydi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Özgaruvçi manzili va körsatkiç orqali qiymatni özgartiriş",
                        "desc": "*ptr = 99 orqali x ning asl qiymatini özgartiriş. Eslatma: manzil (masalan 0x7ffd5a9c) har işga tuşirişda boşqaça çiqadi — bu normal hol.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int x = 42;\n    int *ptr = &x; // ptr x ning xotira manzilini saqlaydi\n\n    printf(\"x ning qiymati:        %d\\n\", x);\n    printf(\"x ning manzili (&x):    %p\\n\", (void*)&x);\n    printf(\"ptr saqlagan manzil:   %p\\n\", (void*)ptr);\n    printf(\"ptr orqali qiymat (*ptr): %d\\n\", *ptr);\n\n    // Körsatkiç orqali qiymatni özgartiramiz!\n    *ptr = 99;\n    printf(\"\\n*ptr = 99 qilingandan söng:\\n\");\n    printf(\"x ning yangi qiymati:   %d\\n\", x);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 42;\n    int* ptr = &x;\n\n    cout << \"x: \" << x << endl;\n    cout << \"Manzili: \" << ptr << endl;\n    *ptr = 99;\n    cout << \"Yangi x: \" << x << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`&x` — x özgaruvçisining operativ xotiradagi manzili (masalan `0x7ffd5a9c`).",
                            "`int *ptr = &x;` — ptr körsatkiçi şu manzilni saqlab qoladi.",
                            "`*ptr = 99;` — ptr körsatib turgan manzilga borib, 42 örniga 99 yozadi.",
                            "`&x` — manzil oliş, `*ptr` — manzildagi qiymatga murojaat.",
                            "Manzil qiymati har işga tuşirişda boşqa böladi, bu normal holat."
                        ],
                        "terminalOutput": "x ning qiymati:        42\nx ning manzili (&x):    0x7ffd5a9c\nptr saqlagan manzil:   0x7ffd5a9c\nptr orqali qiymat (*ptr): 42\n\n*ptr = 99 qilingandan söng:\nx ning yangi qiymati:   99",
                        "terminalOutputCpp": "x: 42\nManzili: 0x7ffd5a9c\nYangi x: 99"
                    },
                    {
                        "name": "2-Misol: Körsatkiç arifmetikasi va massiv",
                        "desc": "Massiv elementlarini indekssiz aylanib çiqamiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    int a[] = {10, 20, 30, 40};\n    int *p = a;\n\n    printf(\"*p       = %d\\n\", *p);\n    printf(\"*(p + 2) = %d\\n\", *(p + 2));\n\n    for (int *q = a; q < a + 4; q++)\n        printf(\"%d \", *q);\n    printf(\"\\n\");\n\n    printf(\"Oraliq: %d element\\n\", (int)((a + 3) - a));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[] = {10, 20, 30, 40};\n    int *p = a;\n    cout << \"*p       = \" << *p << endl;\n    cout << \"*(p + 2) = \" << *(p + 2) << endl;\n    for (int *q = a; q < a + 4; q++) cout << *q << \" \";\n    cout << endl;\n    cout << \"Oraliq: \" << (a + 3) - a << \" element\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "Massiv nomi ifodada birinçi element manziliga aylanadi.",
                            "`p + 2` baytlarda emas, elementlarda hisoblanadi (2 × sizeof(int) bayt).",
                            "`a[i]` va `*(a + i)` bir xil ma'noni bildiradi.",
                            "Ikki körsatkiç ayirmasi ular orasidagi elementlar soni."
                        ],
                        "terminalOutput": "*p       = 10\n*(p + 2) = 30\n10 20 30 40\nOraliq: 3 element"
                    },
                    {
                        "name": "3-Misol: Dinamik xotira: malloc/free va new/delete",
                        "desc": "Ölçami dastur işlayotganda aniqlanadigan massiv.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n = 5;\n    int *a = (int *)malloc(n * sizeof(int));\n    if (a == NULL) return 1;\n\n    for (int i = 0; i < n; i++) a[i] = (i + 1) * (i + 1);\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n\n    free(a);\n    a = NULL;\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 5;\n    int *a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = (i + 1) * (i + 1);\n    for (int i = 0; i < n; i++) cout << a[i] << \" \";\n    cout << endl;\n    delete[] a;\n    a = nullptr;\n    return 0;\n}",
                        "explanation": [
                            "`malloc` heap dan kerakli baytlarni ajratadi va manzilini qaytaradi.",
                            "Xotira ajratilmasa `NULL` qaytadi, uni tekşiriş şart.",
                            "Har bir `malloc` ga bitta `free`, har bir `new[]` ga bitta `delete[]`.",
                            "Boşatilgaç körsatkiçni `NULL`/`nullptr` qiliş xato murojaatdan saqlaydi.",
                            "Zamonaviy C++ da köpinça `std::vector` işlatiladi."
                        ],
                        "terminalOutput": "1 4 9 16 25"
                    },
                    {
                        "name": "4-Misol: Körsatkiçga körsatkiç (**)",
                        "desc": "Funksiya içida körsatkiçning özini özgartiriş.",
                        "codeC": "#include <stdio.h>\n\nvoid kattasini_tanla(int **natija, int *x, int *y) {\n    *natija = (*x > *y) ? x : y;\n}\n\nint main() {\n    int a = 14, b = 91;\n    int *p = NULL;\n\n    kattasini_tanla(&p, &a, &b);\n    printf(\"*p = %d\\n\", *p);\n\n    *p += 9;\n    printf(\"a = %d, b = %d\\n\", a, b);\n\n    int **pp = &p;\n    printf(\"**pp = %d\\n\", **pp);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nvoid kattasini_tanla(int **natija, int *x, int *y) {\n    *natija = (*x > *y) ? x : y;\n}\n\nint main() {\n    int a = 14, b = 91;\n    int *p = nullptr;\n    kattasini_tanla(&p, &a, &b);\n    cout << \"*p = \" << *p << endl;\n    *p += 9;\n    cout << \"a = \" << a << \", b = \" << b << endl;\n    int **pp = &p;\n    cout << \"**pp = \" << **pp << endl;\n    return 0;\n}",
                        "explanation": [
                            "`p` ni funksiya içida özgartiriş uçun uning manzili (`int **`) uzatiladi.",
                            "`*natija` — bu `main` dagi `p` ning özi.",
                            "`*p += 9` b ni özgartiradi, çunki p endi b ga qaraydi.",
                            "`**pp` ikki marta dereferens: pp → p → b."
                        ],
                        "terminalOutput": "*p = 91\na = 14, b = 100\n**pp = 100"
                    }
                ],
                "pitfalls": [
                    "Initsializatsiya qilinmagan körsatkiç (`int *p; *p = 5;`) Wild Pointer deyiladi va dasturni buzadi. Doimo `NULL` yoki `nullptr` qilib e'lon qiling!"
                ],
                "theory": {
                    "formula": "p = &x; *p == x;",
                    "points": [
                        "64-bitli tizimlarda har qanday körsatkiç 8 bayt hajmga ega.",
                        "Körsatkiç — boşqa özgaruvçining xotiradagi manzilini saqlovçi özgaruvçi: `int *p;`.",
                        "`&x` — x ning manzili; `*p` — p körsatayotgan manzildagi qiymat (dereferens).",
                        "Körsatkiç turi u körsatadigan ma'lumot turiga mos bölişi kerak: `int*` — int ga, `char*` — char ga.",
                        "Körsatkiç arifmetikasi: `p + 1` keyingi elementga ötadi (manzil `sizeof(*p)` baytga oşadi). Massiv nomi — birinçi elementga körsatkiç.",
                        "Böş körsatkiç: C da `NULL`, C++ da `nullptr`. Dereferens qilişdan oldin tekşiring: `if (p != NULL)`."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_13",
        "num": 13,
        "title": {
            "uz": "13. Funksiyalar (Functions)"
        },
        "shortTitle": {
            "uz": "13. Funksiyalar"
        },
        "icon": "🧩",
        "subtopics": [
            {
                "id": "sub_13_1",
                "title": {
                    "uz": "Funksiya tuşunçasi, e'lon qiliş, parametrlar va prototiplar"
                },
                "desc": {
                    "uz": "Funksiya — ma'lum bir vazifani bajarişga möljallangan va qayta-qayta çaqirilişi mumkin bölgan mustaqil kod bloki."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? DRY (Don't Repeat Yourself) qoidasi — bir xil kodni qayta-qayta yozmaslik va dasturni qismlarga ajratiş uçun."
                },
                "examples": [
                    {
                        "name": "1-Misol: Sonning darajasini hisoblovçi funksiya",
                        "desc": "Parametr qabul qiluvçi va qiymat qaytaruvçi funksiya.",
                        "codeC": "#include <stdio.h>\n\n// Funksiya prototipi\nint kvadrat(int x);\nvoid salomlash(char ism[]);\n\nint main() {\n    salomlash(\"Ali\");\n\n    int son = 6;\n    printf(\"%d ning kvadrati: %d\\n\", son, kvadrat(son));\n\n    return 0;\n}\n\n// Funksiya tanasi\nint kvadrat(int x) {\n    return x * x;\n}\n\nvoid salomlash(char ism[]) {\n    printf(\"Salom, %s! KIUT ga xuş kelibsiz!\\n\", ism);\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint kvadrat(int x) {\n    return x * x;\n}\n\nint main() {\n    cout << \"6 ning kvadrati: \" << kvadrat(6) << endl;\n    return 0;\n}",
                        "explanation": [
                            "`int kvadrat(int x)` — Butun son qabul qiladi va butun son qaytaradi.",
                            "`void salomlash(...)` — Heç qanday qiymat qaytarmaydi (faqat amal bajaradi).",
                            "Parametr — funksiya e'lonidagi nom, argument — çaqirişda beriladigan qiymat."
                        ],
                        "terminalOutput": "Salom, Ali! KIUT ga xuş kelibsiz!\n6 ning kvadrati: 36",
                        "terminalOutputCpp": "6 ning kvadrati: 36"
                    },
                    {
                        "name": "2-Misol: Prototip va bir neçta funksiya",
                        "desc": "Tub son tekşiruvi alohida funksiyada.",
                        "codeC": "#include <stdio.h>\n\nint tubmi(int n);\n\nint main() {\n    for (int i = 1; i <= 30; i++)\n        if (tubmi(i)) printf(\"%d \", i);\n    printf(\"\\n\");\n    return 0;\n}\n\nint tubmi(int n) {\n    if (n < 2) return 0;\n    for (int d = 2; d * d <= n; d++)\n        if (n % d == 0) return 0;\n    return 1;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nbool tubmi(int n);\n\nint main() {\n    for (int i = 1; i <= 30; i++)\n        if (tubmi(i)) cout << i << \" \";\n    cout << endl;\n    return 0;\n}\n\nbool tubmi(int n) {\n    if (n < 2) return false;\n    for (int d = 2; d * d <= n; d++)\n        if (n % d == 0) return false;\n    return true;\n}",
                        "explanation": [
                            "Prototip turi, nomi va parametrlarini bildiradi, tanasi keyin yoziladi.",
                            "`return` funksiyani darhol tugatadi — `break` va bayroq kerak emas.",
                            "1 tub son emas, şu sabab `n < 2` alohida tekşiriladi.",
                            "Funksiya bitta işni bajarsa, uni sinaş va qayta işlatiş oson."
                        ],
                        "terminalOutput": "2 3 5 7 11 13 17 19 23 29"
                    },
                    {
                        "name": "3-Misol: Massivni funksiyaga uzatiş",
                        "desc": "Ölçam alohida parametr sifatida beriladi.",
                        "codeC": "#include <stdio.h>\n\ndouble ortacha(const int a[], int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++) s += a[i];\n    return (double)s / n;\n}\n\nvoid ikkilantir(int a[], int n) {\n    for (int i = 0; i < n; i++) a[i] *= 2;\n}\n\nint main() {\n    int a[] = {3, 8, 4, 10};\n    printf(\"Örtaça: %.2f\\n\", ortacha(a, 4));\n    ikkilantir(a, 4);\n    printf(\"Yangi örtaça: %.2f\\n\", ortacha(a, 4));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\n#include <vector>\nusing namespace std;\n\ndouble ortacha(const vector<int> &a) {\n    int s = 0;\n    for (int x : a) s += x;\n    return (double)s / a.size();\n}\n\nvoid ikkilantir(vector<int> &a) {\n    for (int &x : a) x *= 2;\n}\n\nint main() {\n    vector<int> a = {3, 8, 4, 10};\n    cout << fixed << setprecision(2);\n    cout << \"Örtaça: \" << ortacha(a) << endl;\n    ikkilantir(a);\n    cout << \"Yangi örtaça: \" << ortacha(a) << endl;\n    return 0;\n}",
                        "explanation": [
                            "C da massiv funksiyaga körsatkiç sifatida ötadi, şu sabab ölçami alohida beriladi.",
                            "Funksiya içidagi özgarişlar asl massivga ta'sir qiladi.",
                            "`const` funksiya massivni özgartirmasligini kafolatlaydi.",
                            "C++ da `vector` ölçamini özi biladi, `&` esa nusxa olinişining oldini oladi."
                        ],
                        "terminalOutput": "Örtaça: 6.25\nYangi örtaça: 12.50"
                    },
                    {
                        "name": "4-Misol: Funksiyani funksiyadan çaqiriş: kombinatsiya",
                        "desc": "C(n, k) ni faktorial orqali hisoblaymiz.",
                        "codeC": "#include <stdio.h>\n\nlong long faktorial(int n) {\n    long long f = 1;\n    for (int i = 2; i <= n; i++) f *= i;\n    return f;\n}\n\nlong long C(int n, int k) {\n    return faktorial(n) / (faktorial(k) * faktorial(n - k));\n}\n\nint main() {\n    printf(\"C(5,2) = %lld\\n\", C(5, 2));\n    printf(\"C(10,3) = %lld\\n\", C(10, 3));\n    printf(\"C(15,5) = %lld\\n\", C(15, 5));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nlong long faktorial(int n) {\n    long long f = 1;\n    for (int i = 2; i <= n; i++) f *= i;\n    return f;\n}\n\nlong long C(int n, int k) {\n    return faktorial(n) / (faktorial(k) * faktorial(n - k));\n}\n\nint main() {\n    cout << \"C(5,2) = \" << C(5, 2) << endl;\n    cout << \"C(10,3) = \" << C(10, 3) << endl;\n    cout << \"C(15,5) = \" << C(15, 5) << endl;\n    return 0;\n}",
                        "explanation": [
                            "`C` funksiyasi `faktorial` ni uç marta çaqiradi.",
                            "C(n, k) = n! / (k! · (n-k)!).",
                            "`long long` kerak, çunki faktorial tez ösadi.",
                            "20! dan keyin `long long` ham toşadi — bu yeçimning çegarasi."
                        ],
                        "terminalOutput": "C(5,2) = 10\nC(10,3) = 120\nC(15,5) = 3003"
                    }
                ],
                "pitfalls": [
                    "Lokal özgaruvçilar faqat öz funksiyasi içida yaşaydi. Funksiya tugaşi bilan ular xotiradan öçiriladi.",
                    "Qiymat qaytarişi kerak bölgan funksiyada `return` unutilsa, natija noaniq (axlat) qiymat böladi."
                ],
                "theory": {
                    "formula": "qaytish_turi funksiya_nomi(parametrlar) { return natija; }",
                    "points": [
                        "void: Heç qanday qiymat qaytarmaydigan funksiyalar turi.",
                        "Funksiya — nomlangan, qayta işlatiladigan kod bloki. Tuzilişi: qaytiş turi, nomi, parametrlar va tanasi.",
                        "`return` funksiyani tugatadi va natijani çaqirgan joyga qaytaradi.",
                        "Prototip (e'lon) — `int kv(int a);` — funksiya `main` dan keyin yozilsa, uni oldindan tanitiş uçun kerak.",
                        "Parametr — funksiya ta'rifidagi özgaruvçi; argument — çaqiruvda berilgan haqiqiy qiymat.",
                        "C++ da bir xil nomli, lekin parametrlari farqli funksiyalar yoziş mumkin (overloading); C da bu mumkin emas."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_14",
        "num": 14,
        "title": {
            "uz": "14. Argumentlar uzatiş & Rekursiya"
        },
        "shortTitle": {
            "uz": "14. Argumentlar & Rekursiya"
        },
        "icon": "🔄",
        "subtopics": [
            {
                "id": "sub_14_1",
                "title": {
                    "uz": "Qiymat (Value), Körsatkiç (*) va Havola (&) orqali uzatiş"
                },
                "desc": {
                    "uz": "Funksiyaga parametr uzatişning 3 usuli: Qiymat orqali (nusxalanadi), Körsatkiç orqali (manzil uzatiladi) va Havola (C++ Reference) orqali."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Masalan, `swap(a, b)` funksiyasida ikkita özgaruvçi qiymatini almaştiriş uçun asl xotiraga murojaat şart."
                },
                "examples": [
                    {
                        "name": "1-Misol: Ikkita son qiymatini almaştiriş (Swap)",
                        "desc": "Qiymat orqali (işlamaydi) va Körsatkiç orqali (işlaydi).",
                        "codeC": "#include <stdio.h>\n\n// Töğri usul: Körsatkiçlar orqali manzilga murojaat\nvoid swap(int *a, int *b) {\n    int vaqtincha = *a;\n    *a = *b;\n    *b = vaqtincha;\n}\n\nint main() {\n    int x = 10, y = 20;\n\n    printf(\"Oldin: x = %d, y = %d\\n\", x, y);\n    swap(&x, &y); // Manzillarini uzatamiz\n    printf(\"Keyin: x = %d, y = %d (Muvaffaqiyatli almaşdi!)\\n\", x, y);\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\n// C++ da Havola (Reference &) orqali - Eng qulay usul!\nvoid swap(int &a, int &b) {\n    int t = a;\n    a = b;\n    b = t;\n}\n\nint main() {\n    int x = 10, y = 20;\n    swap(x, y); // Yulduzça ham, & ham şart emas\n    cout << \"x: \" << x << \", y: \" << y << endl;\n    return 0;\n}",
                        "explanation": [
                            "`swap(&x, &y)` — x va y ning manzillari uzatiladi.",
                            "`*a = *b` — Körsatkiç orqali töğridan-töğri asl x va y joylaşgan xotiradagi qiymatlar örni almaştiriladi.",
                            "Qiymat boyiça uzatilsa almaşiş faqat funksiya içida qolardi."
                        ],
                        "terminalOutput": "Oldin: x = 10, y = 20\nKeyin: x = 20, y = 10 (Muvaffaqiyatli almaşdi!)",
                        "terminalOutputCpp": "x: 20, y: 10"
                    },
                    {
                        "name": "2-Misol: Value va pointer farqi",
                        "desc": "Nusxa özgaradimi yoki asl qiymat?",
                        "codeC": "#include <stdio.h>\n\nvoid qiymat(int x)   { x += 100; }\nvoid manzil(int *x)  { *x += 100; }\n\nint main() {\n    int n = 5;\n    qiymat(n);\n    printf(\"qiymat böyiça: %d\\n\", n);\n    manzil(&n);\n    printf(\"manzil böyiça: %d\\n\", n);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nvoid qiymat(int x)  { x += 100; }\nvoid havola(int &x) { x += 100; }\n\nint main() {\n    int n = 5;\n    qiymat(n);\n    cout << \"qiymat böyiça: \" << n << endl;\n    havola(n);\n    cout << \"manzil böyiça: \" << n << endl;\n    return 0;\n}",
                        "explanation": [
                            "Qiymat boyiça uzatilganda funksiya nusxa bilan işlaydi, `n` özgarmaydi.",
                            "Manzil berilsa, `*x` orqali asl özgaruvçiga yoziladi.",
                            "C++ havolasi (`int &x`) buni `*` va `&` siz bajaradi.",
                            "Katta obyektlarni `const &` bilan uzatiş ortiqça nusxadan qutqaradi."
                        ],
                        "terminalOutput": "qiymat böyiça: 5\nmanzil böyiça: 105"
                    },
                    {
                        "name": "3-Misol: Funksiyadan bir neçta natija qaytariş",
                        "desc": "Min va max ni bir yöla topamiz.",
                        "codeC": "#include <stdio.h>\n\nvoid minmax(const int a[], int n, int *min, int *max) {\n    *min = *max = a[0];\n    for (int i = 1; i < n; i++) {\n        if (a[i] < *min) *min = a[i];\n        if (a[i] > *max) *max = a[i];\n    }\n}\n\nint main() {\n    int a[] = {27, 3, 91, 15, 44};\n    int mn, mx;\n    minmax(a, 5, &mn, &mx);\n    printf(\"min = %d, max = %d\\n\", mn, mx);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nvoid minmax(const int a[], int n, int &mn, int &mx) {\n    mn = mx = a[0];\n    for (int i = 1; i < n; i++) {\n        if (a[i] < mn) mn = a[i];\n        if (a[i] > mx) mx = a[i];\n    }\n}\n\nint main() {\n    int a[] = {27, 3, 91, 15, 44};\n    int mn, mx;\n    minmax(a, 5, mn, mx);\n    cout << \"min = \" << mn << \", max = \" << mx << endl;\n    return 0;\n}",
                        "explanation": [
                            "`return` faqat bitta qiymat qaytaradi, qolganlari parametr orqali beriladi.",
                            "C da natija yoziladigan özgaruvçilar manzili uzatiladi.",
                            "Boşlanğiç qiymat sifatida birinçi element olinadi, 0 emas.",
                            "Bunday parametrlar \"çiquvçi parametr\" deb ataladi."
                        ],
                        "terminalOutput": "min = 3, max = 91"
                    },
                    {
                        "name": "4-Misol: Standart argument va funksiya yuklaş",
                        "desc": "C++ imkoniyatlari va C dagi muqobili.",
                        "codeC": "#include <stdio.h>\n\nint yuza_kvadrat(int a)       { return a * a; }\nint yuza_tortburchak(int a, int b) { return a * b; }\n\nint main() {\n    printf(\"Kvadrat: %d\\n\", yuza_kvadrat(4));\n    printf(\"Törtburçak: %d\\n\", yuza_tortburchak(4, 6));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint yuza(int a)        { return a * a; }\nint yuza(int a, int b) { return a * b; }\n\nvoid salom(const char *ism = \"Talaba\") {\n    cout << \"Salom, \" << ism << \"!\" << endl;\n}\n\nint main() {\n    cout << \"Kvadrat: \" << yuza(4) << endl;\n    cout << \"Törtburçak: \" << yuza(4, 6) << endl;\n    salom();\n    salom(\"Aziz\");\n    return 0;\n}",
                        "explanation": [
                            "C da har bir funksiya nomi yagona bölişi kerak.",
                            "C++ da parametrlar soni yoki turi farq qilsa, bir xil nom mumkin (overloading).",
                            "Standart argument berilmagan holatda işlatiladi: `salom()`.",
                            "Kompilyator qaysi variantni çaqirişni argumentlarga qarab tanlaydi."
                        ],
                        "terminalOutput": "Kvadrat: 16\nTörtburçak: 24",
                        "terminalOutputCpp": "Kvadrat: 16\nTörtburçak: 24\nSalom, Talaba!\nSalom, Aziz!"
                    }
                ],
                "pitfalls": [
                    "Lokal özgaruvçining manzilini funksiyadan qaytariş Dangling Pointer xatosini keltirib çiqaradi."
                ],
                "theory": {
                    "formula": "Pass by Value: fn(x); Pass by Pointer: fn(&x); Pass by Ref: fn(x);",
                    "points": [
                        "C tilida faqat Value va Pointer bor. Reference (&) faqat C++ da mavjud.",
                        "Qiymat orqali (by value): funksiya argumentning nusxasini oladi — asl özgaruvçi özgarmaydi.",
                        "Körsatkiç orqali (by pointer): `void f(int *p)` va `f(&x)` — funksiya manzil orqali asl özgaruvçini özgartira oladi.",
                        "Havola orqali (by reference, faqat C++): `void f(int &r)` va `f(x)` — r asl x ning ikkinçi nomi.",
                        "Katta obyektlarni nusxalamaslik uçun `const` havola işlatiladi: `void print(const string &s)`.",
                        "Massiv funksiyaga doim birinçi elementining manzili sifatida uzatiladi, şuning uçun ölçamni alohida parametr bilan beriş kerak."
                    ]
                }
            },
            {
                "id": "sub_14_2",
                "title": {
                    "uz": "Rekursiya: Bazaviy töxtaş şarti va Qadam"
                },
                "desc": {
                    "uz": "Rekursiya — funksiyaning özini-özi çaqirişi. Har qanday rekursiya ikkita qismdan iborat: Bazaviy şart (töxtaş) va Rekursiv qadam."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Daraxtlarni aylanib çiqiş (BST), QuickSort, MergeSort va Xanoy minoralari rekursiya orqali juda oson yeçiladi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Rekursiv Faktorial va Fibonaççi",
                        "desc": "n! va Fibonaççi ketma-ketligi.",
                        "codeC": "#include <stdio.h>\n\nlong long faktorial(int n) {\n    if (n <= 1) return 1;          // Bazaviy töxtaş şarti\n    return n * faktorial(n - 1);  // Rekursiv qadam\n}\n\nint main() {\n    printf(\"5! = %lld\\n\", faktorial(5));\n    printf(\"6! = %lld\\n\", faktorial(6));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nlong long faktorial(int n) {\n    if (n <= 1) return 1;\n    return n * faktorial(n - 1);\n}\n\nint main() {\n    cout << \"5! = \" << faktorial(5) << endl;\n    return 0;\n}",
                        "explanation": [
                            "`faktorial(5)` çaqirilganda: `5 * faktorial(4)` -> `4 * faktorial(3)` -> `3 * faktorial(2)` -> `2 * faktorial(1)` = 1 ga boradi va orqaga qaytib 120 ni hisoblaydi.",
                            "Bazaviy şart bölmasa çaqiruvlar çeksiz davom etib, stek toşadi (stack overflow).",
                            "Oddiy rekursiv Fibonaççi O(2^n): katta n uçun juda sekin."
                        ],
                        "terminalOutput": "5! = 120\n6! = 720",
                        "terminalOutputCpp": "5! = 120"
                    },
                    {
                        "name": "2-Misol: Xanoy minorasi",
                        "desc": "Rekursiyaning klassik masalasi: 3 ta disk.",
                        "codeC": "#include <stdio.h>\n\nvoid hanoy(int n, char dan, char ga, char yordam) {\n    if (n == 0) return;\n    hanoy(n - 1, dan, yordam, ga);\n    printf(\"%d-disk: %c -> %c\\n\", n, dan, ga);\n    hanoy(n - 1, yordam, ga, dan);\n}\n\nint main() {\n    hanoy(3, 'A', 'C', 'B');\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nvoid hanoy(int n, char dan, char ga, char yordam) {\n    if (n == 0) return;\n    hanoy(n - 1, dan, yordam, ga);\n    cout << n << \"-disk: \" << dan << \" -> \" << ga << endl;\n    hanoy(n - 1, yordam, ga, dan);\n}\n\nint main() {\n    hanoy(3, 'A', 'C', 'B');\n    return 0;\n}",
                        "explanation": [
                            "Baza holati: n = 0 bölsa heç narsa qilinmaydi.",
                            "1) n-1 diskni yordamçi sterjenga ötkazamiz. 2) eng katta diskni köçiramiz. 3) n-1 diskni ustiga qaytaramiz.",
                            "n disk uçun 2^n - 1 ta qadam: 3 disk — 7 qadam.",
                            "Har çaqiruv stekda özining n, dan, ga qiymatlarini saqlaydi."
                        ],
                        "terminalOutput": "1-disk: A -> C\n2-disk: A -> B\n1-disk: C -> B\n3-disk: A -> C\n1-disk: B -> A\n2-disk: B -> C\n1-disk: A -> C"
                    },
                    {
                        "name": "3-Misol: Çaqiruv stekini kuzatiş",
                        "desc": "Raqamlar yiğindisini rekursiv hisoblab, kiriş va qaytişni körsatamiz.",
                        "codeC": "#include <stdio.h>\n\nint yigindi(int n, int chuqurlik) {\n    printf(\"%*s-> yigindi(%d)\\n\", chuqurlik * 2, \"\", n);\n    int natija = (n < 10) ? n : n % 10 + yigindi(n / 10, chuqurlik + 1);\n    printf(\"%*s<- %d\\n\", chuqurlik * 2, \"\", natija);\n    return natija;\n}\n\nint main() {\n    yigindi(473, 0);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint yigindi(int n, int chuqurlik) {\n    string ich(chuqurlik * 2, ' ');\n    cout << ich << \"-> yigindi(\" << n << \")\" << endl;\n    int natija = (n < 10) ? n : n % 10 + yigindi(n / 10, chuqurlik + 1);\n    cout << ich << \"<- \" << natija << endl;\n    return natija;\n}\n\nint main() {\n    yigindi(473, 0);\n    return 0;\n}",
                        "explanation": [
                            "`->` funksiyaga kiriş, `<-` undan qaytiş.",
                            "Avval çaqiruvlar çuqurlaşadi (473 → 47 → 4), keyin teskari tartibda qaytadi.",
                            "Baza holati `n < 10`: bitta raqam özi javob.",
                            "`%*s` böş satrni berilgan kenglikda çiqarib, çekiniş hosil qiladi."
                        ],
                        "terminalOutput": "-> yigindi(473)\n  -> yigindi(47)\n    -> yigindi(4)\n    <- 4\n  <- 11\n<- 14"
                    },
                    {
                        "name": "4-Misol: Tez darajaga kötariş",
                        "desc": "a^n ni O(log n) qadamda hisoblaymiz.",
                        "codeC": "#include <stdio.h>\n\nlong long daraja(long long a, int n) {\n    if (n == 0) return 1;\n    long long yarim = daraja(a, n / 2);\n    if (n % 2 == 0) return yarim * yarim;\n    return yarim * yarim * a;\n}\n\nint main() {\n    printf(\"2^10 = %lld\\n\", daraja(2, 10));\n    printf(\"3^13 = %lld\\n\", daraja(3, 13));\n    printf(\"2^40 = %lld\\n\", daraja(2, 40));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nlong long daraja(long long a, int n) {\n    if (n == 0) return 1;\n    long long yarim = daraja(a, n / 2);\n    return (n % 2 == 0) ? yarim * yarim : yarim * yarim * a;\n}\n\nint main() {\n    cout << \"2^10 = \" << daraja(2, 10) << endl;\n    cout << \"3^13 = \" << daraja(3, 13) << endl;\n    cout << \"2^40 = \" << daraja(2, 40) << endl;\n    return 0;\n}",
                        "explanation": [
                            "a^n = (a^(n/2))², toq daraja bölsa yana a ga köpaytiriladi.",
                            "Yarim daraja bir marta hisoblanib `yarim` da saqlanadi.",
                            "2^40 uçun 40 ta emas, atigi 6-7 ta çaqiruv yetadi.",
                            "Agar `daraja(a, n/2)` ikki marta çaqirilsa, tezlik ustunligi yöqoladi."
                        ],
                        "terminalOutput": "2^10 = 1024\n3^13 = 1594323\n2^40 = 1099511627776"
                    }
                ],
                "pitfalls": [
                    "Bazaviy töxtaş şarti unutilsa, Stack Overflow xatosi yuz beradi.",
                    "Fibonaççini oddiy rekursiya bilan (`fib(n-1) + fib(n-2)`) hisoblaş bir xil qiymatlarni köp marta qayta hisoblaydi — n = 40 da juda sekin. Sikl yoki yodlab qoliş (memoization) işlating."
                ],
                "theory": {
                    "formula": "F(n) = n * F(n-1), F(0) = 1",
                    "points": [
                        "Har bir rekursiv çaqiruv çaqiruvlar stekida (Call Stack) qöşimça joy egallaydi.",
                        "Rekursiya — funksiyaning özini özi çaqirişi. Har bir rekursiv funksiyada ikki qism bor: bazaviy holat (töxtaş) va rekursiv qadam.",
                        "Har bir çaqiruvda masala kiçrayişi va oxiri bazaviy holatga yetişi kerak (masalan, n → n − 1).",
                        "Çaqiruvlar stekda yiğiladi va teskari tartibda qaytadi: `printf` rekursiv çaqiruvdan KEYIN tursa, natija teskari tartibda çiqadi.",
                        "Har qanday rekursiyani sikl bilan almaştiriş mumkin; sikl odatda tezroq va kamroq xotira işlatadi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_15",
        "num": 15,
        "title": {
            "uz": "15. ASCII Satrlar & Stringlar"
        },
        "shortTitle": {
            "uz": "15. Satrlar (Strings)"
        },
        "icon": "📜",
        "subtopics": [
            {
                "id": "sub_15_1",
                "title": {
                    "uz": "C-satrlar (char[] va '\\0') hamda string.h kutubxonasi"
                },
                "desc": {
                    "uz": "C tilida satrlar alohida toifa emas, balki oxiri nol belgisi (`'\\0'` - null terminator) bilan tugaydigan belgilar massividir (`char[]`). `string.h` kutubxonasida `strlen`, `strcpy`, `strcmp`, `strcat` mavjud."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Foydalanuvçi ismlari, parollar va barça matnli ma'lumotlar satr körinişida saqlanadi."
                },
                "examples": [
                    {
                        "name": "1-Misol: C tilida satr amallari (strlen, strcpy, strcat, strcmp)",
                        "desc": "Satr uzunligi, nusxalaş, birlaştiriş va soliştiriş.",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char satr1[50] = \"Kimyo\";\n    char satr2[50] = \" University\";\n    char nusxa[50];\n\n    // 1. Uzunlik (strlen)\n    printf(\"Uzunligi: %zu ta belgi\\n\", strlen(satr1));\n\n    // 2. Birlaştiriş (strcat)\n    strcat(satr1, satr2);\n    printf(\"Birlaştirilgan: %s\\n\", satr1);\n\n    // 3. Nusxalaş (strcpy)\n    strcpy(nusxa, satr1);\n    printf(\"Nusxa: %s\\n\", nusxa);\n\n    // 4. Taqqoslaş (strcmp)\n    if (strcmp(\"olma\", \"anor\") > 0) {\n        printf(\"'olma' alifboda 'anor' dan keyin keladi.\\n\");\n    }\n\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s1 = \"Kimyo\";\n    string s2 = \" University\";\n\n    string toliq = s1 + s2; // '+' orqali birlaştiriş\n    cout << \"Birlaştirilgan: \" << toliq << endl;\n    cout << \"Uzunligi: \" << toliq.length() << endl;\n\n    return 0;\n}",
                        "explanation": [
                            "`'\\0'` — Satr tugaganini bildiruvçi belgi (ASCII kodi 0).",
                            "`strlen` — '\\0' gaça bölgan belgilar sonini sanaydi.",
                            "`strcat` — Ikkinçi satrni birinçi satrning oxiriga ulaydi."
                        ],
                        "terminalOutput": "Uzunligi: 5 ta belgi\nBirlaştirilgan: Kimyo University\nNusxa: Kimyo University\n'olma' alifboda 'anor' dan keyin keladi.",
                        "terminalOutputCpp": "Birlaştirilgan: Kimyo University\nUzunligi: 16"
                    },
                    {
                        "name": "2-Misol: Polindrom sözlarni tekşiriş",
                        "desc": "Söz öngdan ham, çapdan ham bir xil öqilişi (masalan, 'kiyik').",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n#include <stdbool.h>\n\nbool polindrommi(const char *s) {\n    int chap = 0;\n    int ong = strlen(s) - 1;\n\n    while (chap < ong) {\n        if (s[chap] != s[ong]) return false;\n        chap++;\n        ong--;\n    }\n    return true;\n}\n\nint main() {\n    printf(\"'kiyik' polindrommi? %s\\n\", polindrommi(\"kiyik\") ? \"HA\" : \"YÖQ\");\n    printf(\"'dastur' polindrommi? %s\\n\", polindrommi(\"dastur\") ? \"HA\" : \"YÖQ\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nbool polindrom(string s) {\n    int i = 0, j = s.length() - 1;\n    while (i < j) {\n        if (s[i++] != s[j--]) return false;\n    }\n    return true;\n}\n\nint main() {\n    cout << \"'kiyik': \" << (polindrom(\"kiyik\") ? \"HA\" : \"YÖQ\") << endl;\n    return 0;\n}",
                        "explanation": [
                            "Ikki körsatkiç (Two pointers) usulida birinçi va oxirgi harflar markazga tomon tekşirib boriladi.",
                            "Ikki indeks satrning ikki uçidan örtaga qarab yuradi.",
                            "Birinçi farq topilişi bilan söz palindrom emasligi ma'lum böladi."
                        ],
                        "terminalOutput": "'kiyik' polindrommi? HA\n'dastur' polindrommi? YÖQ",
                        "terminalOutputCpp": "'kiyik': HA"
                    },
                    {
                        "name": "3-Misol: Unli harflar va sözlar soni",
                        "desc": "Satrni belgima-belgi tahlil qilamiz.",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[] = \"dasturlaş juda qiziqarli fan\";\n    int unli = 0, soz = 0;\n\n    for (int i = 0; s[i]; i++) {\n        if (strchr(\"aeiou\", s[i])) unli++;\n        if (s[i] != ' ' && (i == 0 || s[i - 1] == ' ')) soz++;\n    }\n    printf(\"Unlilar: %d\\nSözlar: %d\\n\", unli, soz);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <sstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s = \"dasturlaş juda qiziqarli fan\";\n    int unli = 0, soz = 0;\n    for (char c : s)\n        if (string(\"aeiou\").find(c) != string::npos) unli++;\n    stringstream ss(s);\n    string w;\n    while (ss >> w) soz++;\n    cout << \"Unlilar: \" << unli << \"\\nSözlar: \" << soz << endl;\n    return 0;\n}",
                        "explanation": [
                            "`strchr` belgi satrda bor-yöqligini tekşiradi.",
                            "Yangi söz boşlanişi: belgi probel emas va oldingisi probel (yoki satr boşi).",
                            "C++ da `stringstream` matnni sözlarga özi ajratadi.",
                            "`string::npos` — \"topilmadi\" degani."
                        ],
                        "terminalOutput": "Unlilar: 10\nSözlar: 4"
                    },
                    {
                        "name": "4-Misol: Xavfsiz satr yiğiş: snprintf",
                        "desc": "Bufer toşib ketmasligini nazorat qilamiz.",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char buf[16];\n    int kerak = snprintf(buf, sizeof(buf), \"%s %s\", \"Kimyo\", \"International\");\n\n    printf(\"Bufer: %s\\n\", buf);\n    printf(\"Uzunlik: %d\\n\", (int)strlen(buf));\n    printf(\"Aslida kerak edi: %d\\n\", kerak);\n    if (kerak >= (int)sizeof(buf))\n        printf(\"Diqqat: matn qirqildi\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s = string(\"Kimyo\") + \" \" + \"International\";\n    cout << \"Satr: \" << s << endl;\n    cout << \"Uzunlik: \" << s.length() << endl;\n    cout << \"Qism: \" << s.substr(0, 5) << endl;\n    cout << \"'Inter' örni: \" << s.find(\"Inter\") << endl;\n    return 0;\n}",
                        "explanation": [
                            "`strcpy`/`strcat` bufer ölçamini tekşirmaydi, `snprintf` esa tekşiradi.",
                            "16 baytli buferga 15 belgi va `\\0` siğadi.",
                            "Qaytgan qiymat töliq matn uzunligi — qirqilganini şundan bilamiz.",
                            "C++ `std::string` xotirani özi boşqaradi."
                        ],
                        "terminalOutput": "Bufer: Kimyo Internati\nUzunlik: 15\nAslida kerak edi: 19\nDiqqat: matn qirqildi",
                        "terminalOutputCpp": "Satr: Kimyo International\nUzunlik: 19\nQism: Kimyo\n'Inter' örni: 6"
                    }
                ],
                "pitfalls": [
                    "Null terminator ('\\0') qöyilmasa, `printf` xotiradagi barça boşqa axlat belgilarni ham çiqarib yuboradi.",
                    "`strcpy` va `strcat` maqsad massiv ölçamini tekşirmaydi — joy yetmasa xotira buziladi (buffer overflow). `strncpy` yoki `snprintf` xavfsizroq."
                ],
                "theory": {
                    "formula": "char s[6] = \"Salom\"; // ['S','a','l','o','m','\\0']",
                    "points": [
                        "C++ da `std::string` xotirani dinamik kengaytirgani sababli xavfsizroqdir.",
                        "C da satr — `'\\0'` (null terminator) bilan tugaydigan `char` massivi: \"Salom\" 6 bayt egallaydi.",
                        "`strlen(s)` — `'\\0'` gaça bölgan belgilar soni; `sizeof(s)` — massivning töliq hajmi.",
                        "`<string.h>` funksiyalari: `strcpy` (nusxalaş), `strcat` (ulaş), `strcmp` (taqqoslaş: teng bölsa 0), `strlen` (uzunlik).",
                        "Satrlarni `==` bilan taqqoslab bölmaydi (manzillar taqqoslanadi) va `=` bilan nusxalab bölmaydi — `strcmp` va `strcpy` kerak.",
                        "C++ da `std::string`: `s.length()`, `s1 + s2`, `s1 == s2` — xavfsiz va qulay."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_16",
        "num": 16,
        "title": {
            "uz": "16. Strukturalar: struct, typedef, enum va union"
        },
        "shortTitle": {
            "uz": "16. Strukturalar"
        },
        "icon": "🧱",
        "subtopics": [
            {
                "id": "sub_16_1",
                "title": {
                    "uz": "struct va typedef: bir neçta ma'lumotni bitta turga birlaştiriş"
                },
                "desc": {
                    "uz": "Struktura (`struct`) — har xil turdagi maydonlarni (ism, yoş, baho) bitta yangi turga birlaştiradi. `typedef` esa bu turga qisqa nom beradi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Bitta talaba haqidagi ma'lumotni uçta alohida massivda saqlaş noqulay va xatoga olib keladi. `struct Talaba` bilan ism, yoş va baho doim birga yuradi — bu keyingi OOP (klass) mavzusining poydevori."
                },
                "examples": [
                    {
                        "name": "1-Misol: Talaba strukturasini yaratiş va çop etiş",
                        "desc": "Uç xil turdagi maydonni bitta `struct` ga yiğamiz.",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n\nstruct Talaba {\n    char ism[30];\n    int yosh;\n    double gpa;\n};\n\nint main() {\n    struct Talaba t1 = {\"Aziza\", 19, 3.8};\n\n    struct Talaba t2;\n    strcpy(t2.ism, \"Bobur\");   // satr maydoniga strcpy bilan yoziladi\n    t2.yosh = 20;\n    t2.gpa = 3.4;\n\n    printf(\"%s, %d yoş, GPA: %.1f\\n\", t1.ism, t1.yosh, t1.gpa);\n    printf(\"%s, %d yoş, GPA: %.1f\\n\", t2.ism, t2.yosh, t2.gpa);\n    printf(\"Struktura hajmi: %zu bayt\\n\", sizeof(struct Talaba));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nstruct Talaba {\n    string ism;\n    int yosh;\n    double gpa;\n};\n\nint main() {\n    Talaba t1 = {\"Aziza\", 19, 3.8};   // C++ da \"struct\" sözi şart emas\n\n    Talaba t2;\n    t2.ism = \"Bobur\";                 // string ga = bilan yoziladi\n    t2.yosh = 20;\n    t2.gpa = 3.4;\n\n    cout << t1.ism << \", \" << t1.yosh << \" yoş, GPA: \" << t1.gpa << endl;\n    cout << t2.ism << \", \" << t2.yosh << \" yoş, GPA: \" << t2.gpa << endl;\n    return 0;\n}",
                        "explanation": [
                            "`struct Talaba { ... };` — yangi tur e'lon qilindi, u hali xotira egallamaydi.",
                            "`struct Talaba t1 = {\"Aziza\", 19, 3.8};` — maydonlar e'lon tartibida töldiriladi.",
                            "C da satr maydoniga `strcpy` bilan yoziladi, C++ `string` da oddiy `=` yetarli.",
                            "`sizeof(struct Talaba)` — maydonlar yiğindisidan katta bölişi mumkin, çunki kompilyator tekislaş (padding) qöşadi."
                        ],
                        "terminalOutput": "Aziza, 19 yoş, GPA: 3.8\nBobur, 20 yoş, GPA: 3.4\nStruktura hajmi: 48 bayt",
                        "terminalOutputCpp": "Aziza, 19 yoş, GPA: 3.8\nBobur, 20 yoş, GPA: 3.4"
                    },
                    {
                        "name": "2-Misol: Strukturalar massivi — eng yaxşi talabani topiş",
                        "desc": "`typedef` bilan qisqa nom beramiz va massiv ustida yuramiz.",
                        "codeC": "#include <stdio.h>\n\ntypedef struct {\n    char ism[30];\n    int ball;\n} Talaba;\n\nint main() {\n    Talaba guruh[4] = {\n        {\"Aziza\", 87}, {\"Bobur\", 92}, {\"Dilnoza\", 78}, {\"Jasur\", 95}\n    };\n    int n = 4, eng = 0;\n    double jami = 0;\n\n    for (int i = 0; i < n; i++) {\n        jami += guruh[i].ball;\n        if (guruh[i].ball > guruh[eng].ball) eng = i;\n    }\n\n    printf(\"Örtaça ball: %.2f\\n\", jami / n);\n    printf(\"Eng yaxşi: %s (%d)\\n\", guruh[eng].ism, guruh[eng].ball);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\n#include <iomanip>\nusing namespace std;\n\nstruct Talaba {\n    string ism;\n    int ball;\n};\n\nint main() {\n    Talaba guruh[] = {\n        {\"Aziza\", 87}, {\"Bobur\", 92}, {\"Dilnoza\", 78}, {\"Jasur\", 95}\n    };\n    int eng = 0;\n    double jami = 0;\n    int i = 0;\n\n    for (const Talaba &t : guruh) {      // range-for: har bir talaba\n        jami += t.ball;\n        if (t.ball > guruh[eng].ball) eng = i;\n        i++;\n    }\n\n    cout << fixed << setprecision(2);\n    cout << \"Örtaça ball: \" << jami / 4 << endl;\n    cout << \"Eng yaxşi: \" << guruh[eng].ism << \" (\" << guruh[eng].ball << \")\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "`typedef struct { ... } Talaba;` — endi C da ham `Talaba` deb yoziş yetarli.",
                            "`guruh[i].ball` — avval massiv elementi, söng uning maydoni.",
                            "Eng kattasining qiymatini emas, indeksini (`eng`) saqlaymiz — şunda ismini ham bilamiz.",
                            "C++ dagi `for (const Talaba &t : guruh)` har bir elementni nusxalamasdan öqiydi."
                        ],
                        "terminalOutput": "Örtaça ball: 88.00\nEng yaxşi: Jasur (95)"
                    },
                    {
                        "name": "3-Misol: Strukturaga körsatkiç va -> operatori",
                        "desc": "Funksiya strukturani özgartirişi uçun manzil (C) yoki havola (C++) uzatiladi.",
                        "codeC": "#include <stdio.h>\n\ntypedef struct {\n    char nom[20];\n    double narx;\n    int soni;\n} Mahsulot;\n\nvoid chegirma(Mahsulot *m, double foiz) {\n    m->narx = m->narx * (100 - foiz) / 100;   // m->narx == (*m).narx\n}\n\nvoid chop_et(const Mahsulot *m) {\n    printf(\"%-8s %8.2f so'm x %d = %.2f\\n\", m->nom, m->narx, m->soni, m->narx * m->soni);\n}\n\nint main() {\n    Mahsulot olma = {\"Olma\", 12000, 3};\n    chop_et(&olma);\n    chegirma(&olma, 25);\n    chop_et(&olma);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\n#include <string>\nusing namespace std;\n\nstruct Mahsulot {\n    string nom;\n    double narx;\n    int soni;\n};\n\nvoid chegirma(Mahsulot &m, double foiz) {    // havola: asl obyekt özgaradi\n    m.narx = m.narx * (100 - foiz) / 100;\n}\n\nvoid chop_et(const Mahsulot &m) {            // const &: nusxa yöq, özgartirib bölmaydi\n    cout << left << setw(8) << m.nom << right << fixed << setprecision(2)\n         << setw(9) << m.narx << \" so'm x \" << m.soni << \" = \" << m.narx * m.soni << endl;\n}\n\nint main() {\n    Mahsulot olma = {\"Olma\", 12000, 3};\n    chop_et(olma);\n    chegirma(olma, 25);\n    chop_et(olma);\n    return 0;\n}",
                        "explanation": [
                            "`chegirma(&olma, 25)` — strukturaning manzili uzatiladi, nusxasi emas.",
                            "`m->narx` — körsatkiç orqali maydonga murojaat, `(*m).narx` bilan bir xil.",
                            "`const Mahsulot *m` — funksiya faqat öqiydi, tasodifan özgartirib qöyişdan himoya.",
                            "C++ da xuddi şu işni havola (`Mahsulot &m`) bajaradi va `->` kerak bölmaydi."
                        ],
                        "terminalOutput": "Olma     12000.00 so'm x 3 = 36000.00\nOlma      9000.00 so'm x 3 = 27000.00"
                    }
                ],
                "pitfalls": [
                    "Struktura e'lonidan keyin `;` unutilsa, kompilyator keyingi qatorda tuşunarsiz xato beradi.",
                    "C da satr maydoniga `t.ism = \"Ali\";` deb yozib bölmaydi — `strcpy(t.ism, \"Ali\")` kerak (C++ `std::string` da esa `=` işlaydi).",
                    "Körsatkiç bilan `p.yosh` emas, `p->yosh` yoziladi."
                ],
                "theory": {
                    "formula": "struct Nom { tur maydon1; tur maydon2; };   özgaruvçi.maydon   körsatkiç->maydon",
                    "points": [
                        "`struct` yangi tur yaratadi: `struct Talaba { char ism[30]; int yosh; double gpa; };` — oxiridagi nuqta-vergul şart.",
                        "Maydonga nuqta orqali murojaat qilinadi: `t.yosh = 19;`.",
                        "C tilida turni `struct Talaba t;` deb yoziş kerak. `typedef struct { ... } Talaba;` qilinsa, `Talaba t;` yetarli.",
                        "C++ da `struct` kalit sözi özgaruvçi e'lon qilişda kerak emas: `Talaba t;`. C++ strukturasi içida funksiyalar ham bölişi mumkin.",
                        "Strukturani boşlanğiç qiymat bilan e'lon qiliş: `Talaba t = {\"Aziza\", 19, 3.8};` yoki C99 da nomli maydonlar bilan `{.yosh = 19}`.",
                        "Körsatkiç orqali murojaat: `p->yosh` — bu `(*p).yosh` ning qisqa yozuvi.",
                        "Katta strukturani funksiyaga körsatkiç (C) yoki `const &` (C++) bilan uzatiş nusxa olişdan tezroq."
                    ]
                }
            },
            {
                "id": "sub_16_2",
                "title": {
                    "uz": "enum va union: nomlangan konstantalar va umumiy xotira"
                },
                "desc": {
                    "uz": "`enum` — butun son konstantalariga tuşunarli nom beradi (DUŞANBA, SEŞANBA...). `union` — bir neçta maydon bitta xotira joyini böliş oladi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? `if (holat == 2)` dan köra `if (holat == TOLANGAN)` ança tuşunarli va xatosiz. `union` esa xotira tejaş va bir xil baytlarni turli körinişda öqiş uçun kerak (masalan, tarmoq paketlari)."
                },
                "examples": [
                    {
                        "name": "1-Misol: enum va switch — hafta kunlari",
                        "desc": "Raqamlar örniga nomlar bilan işlaymiz.",
                        "codeC": "#include <stdio.h>\n\nenum Kun { DUSHANBA = 1, SESHANBA, CHORSHANBA, PAYSHANBA, JUMA, SHANBA, YAKSHANBA };\n\nconst char *tur(enum Kun k) {\n    switch (k) {\n        case SHANBA:\n        case YAKSHANBA: return \"dam olish kuni\";\n        default:        return \"ish kuni\";\n    }\n}\n\nint main() {\n    enum Kun bugun = JUMA;\n    printf(\"JUMA = %d -> %s\\n\", bugun, tur(bugun));\n    printf(\"YAKSHANBA = %d -> %s\\n\", YAKSHANBA, tur(YAKSHANBA));\n    for (enum Kun k = DUSHANBA; k <= YAKSHANBA; k++)\n        printf(\"%d \", k);\n    printf(\"\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nenum class Kun { DUSHANBA = 1, SESHANBA, CHORSHANBA, PAYSHANBA, JUMA, SHANBA, YAKSHANBA };\n\nstring tur(Kun k) {\n    switch (k) {\n        case Kun::SHANBA:\n        case Kun::YAKSHANBA: return \"dam olish kuni\";\n        default:             return \"ish kuni\";\n    }\n}\n\nint main() {\n    Kun bugun = Kun::JUMA;\n    // enum class int ga öz-özidan aylanmaydi — static_cast kerak\n    cout << \"JUMA = \" << static_cast<int>(bugun) << \" -> \" << tur(bugun) << endl;\n    cout << \"YAKSHANBA = \" << static_cast<int>(Kun::YAKSHANBA) << \" -> \" << tur(Kun::YAKSHANBA) << endl;\n    for (int k = 1; k <= 7; k++)\n        cout << k << \" \";\n    cout << endl;\n    return 0;\n}",
                        "explanation": [
                            "`DUSHANBA = 1` deb boşladik, qolganlari ketma-ket 2, 3, ..., 7 qiymat oladi.",
                            "`switch` da ikki `case` ketma-ket yozilsa, ikkalasi ham bitta javobga tuşadi.",
                            "C da enum oddiy butun son: `%d` bilan çop etiladi va `k++` qilinadi.",
                            "C++ `enum class` xavfsizroq: `Kun::JUMA` deb yoziladi, songa aylantiriş uçun `static_cast<int>` kerak."
                        ],
                        "terminalOutput": "JUMA = 5 -> ish kuni\nYAKSHANBA = 7 -> dam olish kuni\n1 2 3 4 5 6 7"
                    },
                    {
                        "name": "2-Misol: union — maydonlar bitta xotirani böliş oladi",
                        "desc": "`struct` va `union` hajmini soliştiramiz.",
                        "codeC": "#include <stdio.h>\n\nstruct S { int i; float f; char c; };\nunion  U { int i; float f; char c; };\n\nint main() {\n    printf(\"struct hajmi: %zu bayt\\n\", sizeof(struct S));\n    printf(\"union hajmi:  %zu bayt\\n\", sizeof(union U));\n\n    union U u;\n    u.i = 65;\n    printf(\"u.i = %d\\n\", u.i);\n    printf(\"u.c = %c (xuddi şu baytlar, belgi sifatida)\\n\", u.c);\n\n    u.f = 2.5f;              // endi faqat f ma'noli\n    printf(\"u.f = %.1f\\n\", u.f);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nstruct S { int i; float f; char c; };\nunion  U { int i; float f; char c; };\n\nint main() {\n    cout << \"struct hajmi: \" << sizeof(S) << \" bayt\" << endl;\n    cout << \"union hajmi:  \" << sizeof(U) << \" bayt\" << endl;\n\n    U u;\n    u.i = 65;\n    cout << \"u.i = \" << u.i << endl;\n    u.c = 'A';               // C++ da faqat oxirgi yozilgan maydonni öqiymiz\n    cout << \"u.c = \" << u.c << endl;\n\n    u.f = 2.5f;\n    cout << \"u.f = \" << u.f << endl;\n    return 0;\n}",
                        "explanation": [
                            "`struct` da har bir maydonning öz joyi bor: 4 + 4 + 1 va tekislaş = 12 bayt.",
                            "`union` da hamma maydon bitta joyda: hajm eng kattasiga (4 bayt) teng.",
                            "C da `u.i = 65` dan keyin `u.c` öşa baytni belgi sifatida öqiydi — 'A'.",
                            "C++ da faqat oxirgi yozilgan maydonni öqiş töğri, şuning uçun misolda avval `u.c` ga yozdik."
                        ],
                        "terminalOutput": "struct hajmi: 12 bayt\nunion hajmi:  4 bayt\nu.i = 65\nu.c = A (xuddi şu baytlar, belgi sifatida)\nu.f = 2.5",
                        "terminalOutputCpp": "struct hajmi: 12 bayt\nunion hajmi:  4 bayt\nu.i = 65\nu.c = A\nu.f = 2.5"
                    },
                    {
                        "name": "3-Misol: Tegli union — har xil şakllarning yuzasi",
                        "desc": "`enum` + `union` + `struct`: qaysi ma'lumot saqlanganini teg aytadi.",
                        "codeC": "#include <stdio.h>\n\ntypedef enum { DOIRA, TORTBURCHAK } ShaklTuri;\n\ntypedef struct {\n    ShaklTuri tur;            // teg: qaysi maydon faol\n    union {\n        double radius;                       // DOIRA uçun\n        struct { double eni, boyi; } tb;     // TORTBURÇAK uçun\n    };\n} Shakl;\n\ndouble yuza(Shakl s) {\n    if (s.tur == DOIRA) return 3.14159 * s.radius * s.radius;\n    return s.tb.eni * s.tb.boyi;\n}\n\nint main() {\n    Shakl a = { .tur = DOIRA, .radius = 2 };\n    Shakl b = { .tur = TORTBURCHAK, .tb = {3, 4} };\n    printf(\"Doira yuzasi: %.2f\\n\", yuza(a));\n    printf(\"Törtburçak yuzasi: %.2f\\n\", yuza(b));\n    printf(\"Shakl hajmi: %zu bayt\\n\", sizeof(Shakl));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nenum class ShaklTuri { DOIRA, TORTBURCHAK };\n\nstruct Shakl {\n    ShaklTuri tur;\n    union {\n        double radius;\n        struct { double eni, boyi; } tb;\n    };\n};\n\ndouble yuza(const Shakl &s) {\n    if (s.tur == ShaklTuri::DOIRA) return 3.14159 * s.radius * s.radius;\n    return s.tb.eni * s.tb.boyi;\n}\n\nint main() {\n    Shakl a;  a.tur = ShaklTuri::DOIRA;        a.radius = 2;\n    Shakl b;  b.tur = ShaklTuri::TORTBURCHAK;  b.tb = {3, 4};\n    cout << fixed << setprecision(2);\n    cout << \"Doira yuzasi: \" << yuza(a) << endl;\n    cout << \"Törtburçak yuzasi: \" << yuza(b) << endl;\n    cout << \"Shakl hajmi: \" << sizeof(Shakl) << \" bayt\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "`tur` maydoni (teg) union içida hozir qaysi ma'lumot borligini bildiradi.",
                            "Nomsiz `union` içidagi maydonlarga töğridan-töğri `s.radius` deb murojaat qilinadi.",
                            "Doira uçun faqat radius, törtburçak uçun eni va böyi saqlanadi — xotira ikkalasiga umumiy.",
                            "C++ da bu vazifani keyinçalik meros va virtual funksiyalar (20-modul) yoki `std::variant` çiroyliroq bajaradi."
                        ],
                        "terminalOutput": "Doira yuzasi: 12.57\nTörtburçak yuzasi: 12.00\nShakl hajmi: 24 bayt"
                    }
                ],
                "pitfalls": [
                    "`union` ning bir maydoniga yozib, boşqasidan öqiş — kutilmagan natija beradi (C++ da bu aniqlanmagan xatti-harakat).",
                    "Ikki xil `enum` da bir xil nom (masalan `QIZIL`) C da töqnaşadi — C++ `enum class` bu muammoni hal qiladi."
                ],
                "theory": {
                    "formula": "enum Rang { QIZIL, YASHIL, KOK };     union Qiymat { int i; float f; };",
                    "points": [
                        "`enum` elementlari avtomatik 0, 1, 2, ... qiymat oladi; xohlagan qiymatni berib qöyiş mumkin: `enum { A = 10, B, C };` (B = 11).",
                        "C da enum qiymati oddiy `int` kabi işlatiladi. C++11 dagi `enum class` esa qat'iy: `Rang::QIZIL` deb yoziladi va int ga öz-özidan aylanmaydi.",
                        "`enum` ni `switch` bilan birga işlatiş juda qulay — har bir holat uçun `case`.",
                        "`union` ning hajmi eng katta maydon hajmiga teng; barça maydonlar bitta manzildan boşlanadi.",
                        "`union` da bir vaqtda faqat oxirgi yozilgan maydon ma'noli böladi.",
                        "Amaliyotda `union` köpinça \"teg\" (enum) bilan birga struct içida işlatiladi — qaysi maydon faol ekanini teg bildiradi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_17",
        "num": 17,
        "title": {
            "uz": "17. Dinamik xotira: malloc/free va new/delete"
        },
        "shortTitle": {
            "uz": "17. Dinamik xotira"
        },
        "icon": "🧠",
        "subtopics": [
            {
                "id": "sub_17_1",
                "title": {
                    "uz": "Uyum (heap) xotirasi: malloc, calloc, free hamda new va delete"
                },
                "desc": {
                    "uz": "Dastur işlayotgan paytda kerakli hajmdagi xotirani olib, keyin qaytarib beriş. C da `malloc`/`calloc`/`free`, C++ da `new`/`delete` işlatiladi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Oddiy massivning ölçami kompilyatsiya paytida ma'lum bölişi kerak. Foydalanuvçi neçta son kiritişini oldindan bilmasak, xotirani dastur işlayotganda (heap dan) olamiz."
                },
                "examples": [
                    {
                        "name": "1-Misol: n ta elementli dinamik massiv",
                        "desc": "Ölçami dastur işlaganda aniqlanadigan massiv.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n = 6;                                  // bu qiymat kiritişdan ham kelişi mumkin\n    int *a = malloc(n * sizeof(int));\n    if (a == NULL) {\n        printf(\"Xotira yetmadi!\\n\");\n        return 1;\n    }\n\n    for (int i = 0; i < n; i++)\n        a[i] = (i + 1) * (i + 1);               // körsatkiç ham massiv kabi indekslanadi\n\n    for (int i = 0; i < n; i++)\n        printf(\"%d \", a[i]);\n    printf(\"\\n%d ta int uçun %zu bayt ajratildi\\n\", n, n * sizeof(int));\n\n    free(a);                                    // xotirani qaytarib beramiz\n    a = NULL;\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 6;\n    int *a = new int[n];                        // massiv uçun new[]\n\n    for (int i = 0; i < n; i++)\n        a[i] = (i + 1) * (i + 1);\n\n    for (int i = 0; i < n; i++)\n        cout << a[i] << \" \";\n    cout << endl << n << \" ta int uçun \" << n * sizeof(int) << \" bayt ajratildi\" << endl;\n\n    delete[] a;                                 // massiv bölgani uçun delete[]\n    a = nullptr;\n    return 0;\n}",
                        "explanation": [
                            "`malloc(n * sizeof(int))` — n ta int siğadigan bayt soni ajratiladi.",
                            "`if (a == NULL)` — xotira berilmagan holatni tekşiriş yaxşi odat.",
                            "`a[i]` — dinamik xotira ham oddiy massiv kabi indekslanadi.",
                            "`free(a)` / `delete[] a` — işlatib bölgandan keyin xotira tizimga qaytariladi."
                        ],
                        "terminalOutput": "1 4 9 16 25 36\n6 ta int uçun 24 bayt ajratildi"
                    },
                    {
                        "name": "2-Misol: calloc va malloc farqi",
                        "desc": "`calloc` nol bilan töldiradi, `new int[n]()` ham şunday.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n = 5;\n    int *nollar = calloc(n, sizeof(int));     // hammasi 0\n    if (!nollar) return 1;\n\n    printf(\"calloc: \");\n    for (int i = 0; i < n; i++) printf(\"%d \", nollar[i]);\n    printf(\"\\n\");\n\n    // Hisoblagiç sifatida: qaysi qoldiq neçta marta uçradi\n    int sonlar[] = {7, 12, 5, 20, 9, 14, 3};\n    for (int i = 0; i < 7; i++)\n        nollar[sonlar[i] % n]++;\n\n    for (int i = 0; i < n; i++)\n        printf(\"qoldiq %d: %d ta\\n\", i, nollar[i]);\n\n    free(nollar);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 5;\n    int *nollar = new int[n]();               // () — hammasini 0 qiladi\n\n    cout << \"new int[n](): \";\n    for (int i = 0; i < n; i++) cout << nollar[i] << \" \";\n    cout << endl;\n\n    int sonlar[] = {7, 12, 5, 20, 9, 14, 3};\n    for (int x : sonlar)\n        nollar[x % n]++;\n\n    for (int i = 0; i < n; i++)\n        cout << \"qoldiq \" << i << \": \" << nollar[i] << \" ta\" << endl;\n\n    delete[] nollar;\n    return 0;\n}",
                        "explanation": [
                            "`calloc(n, sizeof(int))` — n ta element, hammasi 0 bilan boşlanadi.",
                            "`malloc` bilan olingan xotirada eski \"axlat\" qiymatlar bölişi mumkin.",
                            "Nol bilan boşlangan massiv hisoblagiç (sanoq) uçun juda qulay.",
                            "C++ da `new int[n]()` — oxiridagi qavslar elementlarni 0 ga tenglaydi."
                        ],
                        "terminalOutput": "calloc: 0 0 0 0 0\nqoldiq 0: 2 ta\nqoldiq 1: 0 ta\nqoldiq 2: 2 ta\nqoldiq 3: 1 ta\nqoldiq 4: 2 ta",
                        "terminalOutputCpp": "new int[n](): 0 0 0 0 0\nqoldiq 0: 2 ta\nqoldiq 1: 0 ta\nqoldiq 2: 2 ta\nqoldiq 3: 1 ta\nqoldiq 4: 2 ta"
                    },
                    {
                        "name": "3-Misol: Bitta strukturani dinamik yaratiş",
                        "desc": "`malloc(sizeof(...))` va `new Tur{...}` — obyekt dastur işlaganda tuğiladi.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct {\n    char ism[20];\n    int ball;\n} Oquvchi;\n\nOquvchi *yarat(const char *ism, int ball) {\n    Oquvchi *p = malloc(sizeof(Oquvchi));\n    if (p) {\n        strcpy(p->ism, ism);\n        p->ball = ball;\n    }\n    return p;           // heap dagi obyekt funksiyadan keyin ham yaşaydi\n}\n\nint main() {\n    Oquvchi *o = yarat(\"Madina\", 91);\n    if (!o) return 1;\n    printf(\"%s: %d ball\\n\", o->ism, o->ball);\n    o->ball += 5;\n    printf(\"Qöşimça balldan keyin: %d\\n\", o->ball);\n    free(o);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nstruct Oquvchi {\n    string ism;\n    int ball;\n};\n\nOquvchi *yarat(const string &ism, int ball) {\n    return new Oquvchi{ism, ball};      // new: xotira + boşlanğiç qiymat\n}\n\nint main() {\n    Oquvchi *o = yarat(\"Madina\", 91);\n    cout << o->ism << \": \" << o->ball << \" ball\" << endl;\n    o->ball += 5;\n    cout << \"Qöşimça balldan keyin: \" << o->ball << endl;\n    delete o;                           // bitta obyekt — delete (qavssiz)\n    return 0;\n}",
                        "explanation": [
                            "`malloc(sizeof(Oquvchi))` — aynan bitta struktura siğadigan joy olinadi.",
                            "Lokal özgaruvçining manzilini qaytariş xato, heap dagi obyekt esa funksiyadan keyin ham saqlanadi.",
                            "C++ `new Oquvchi{ism, ball}` xotira ajratadi va maydonlarni bir yöla töldiradi.",
                            "Bitta obyekt `delete o;`, massiv `delete[]` bilan qaytariladi."
                        ],
                        "terminalOutput": "Madina: 91 ball\nQöşimça balldan keyin: 96"
                    }
                ],
                "pitfalls": [
                    "`malloc` bilan olinganni `delete` bilan, `new[]` bilan olinganni `delete` (qavssiz) bilan qaytariş — xato.",
                    "`malloc(n)` deb yozib, `sizeof(int)` ga köpaytiriş unutilsa, n ta int emas, n bayt ajratiladi."
                ],
                "theory": {
                    "formula": "C:   int *p = malloc(n * sizeof(int));  ...  free(p);\nC++: int *p = new int[n];               ...  delete[] p;",
                    "points": [
                        "Stek (stack) — lokal özgaruvçilar uçun, funksiya tugaşi bilan avtomatik tozalanadi. Uyum (heap) — qölda olinadi va qölda qaytariladi.",
                        "`malloc(bayt)` — xotira ajratadi, içidagi qiymatlar tasodifiy. `calloc(soni, hajm)` — ajratadi va nol bilan töldiradi. Ikkalasi `<stdlib.h>` da.",
                        "Xotira yetmasa `malloc` `NULL` qaytaradi — natijani doim tekşiriş kerak.",
                        "C++ da `new int` — bitta element, `new int[n]` — massiv. Bitta element `delete p;`, massiv `delete[] p;` bilan qaytariladi.",
                        "Olingan har bir xotira bir marta qaytarilişi şart, aks holda xotira oqişi (memory leak) böladi.",
                        "`free(p)` dan keyin `p` hali eski manzilni saqlaydi — xavfsizlik uçun `p = NULL;` qiling."
                    ]
                }
            },
            {
                "id": "sub_17_2",
                "title": {
                    "uz": "realloc, ösuvçi massiv va std::vector; xotira oqişi"
                },
                "desc": {
                    "uz": "Massivni dastur işlayotganda kattalaştiriş (`realloc`), C++ dagi tayyor yeçim `std::vector` va xotira bilan işlaşdagi eng köp uçraydigan xatolar."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Köp hollarda elementlar soni oldindan noma'lum: fayldan qator öqiymiz, foydalanuvçi son kiritadi. Massiv tölsa, uni kattalaştiriş kerak. C++ da `vector` buni özi bajaradi va xotirani özi tozalaydi."
                },
                "examples": [
                    {
                        "name": "1-Misol: realloc bilan ösuvçi massiv",
                        "desc": "Joy tugasa, hajmni 2 baravar oşiramiz.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int sigim = 2, soni = 0;\n    int *a = malloc(sigim * sizeof(int));\n    if (!a) return 1;\n\n    for (int x = 10; x <= 100; x += 10) {\n        if (soni == sigim) {\n            sigim *= 2;\n            int *yangi = realloc(a, sigim * sizeof(int));\n            if (!yangi) { free(a); return 1; }\n            a = yangi;\n            printf(\"Sig'im %d ga oşirildi\\n\", sigim);\n        }\n        a[soni++] = x;\n    }\n\n    printf(\"Elementlar (%d ta): \", soni);\n    for (int i = 0; i < soni; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    free(a);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> a;                     // böş vektor\n    size_t oldingi = a.capacity();\n\n    for (int x = 10; x <= 100; x += 10) {\n        a.push_back(x);                // kerak bölsa özi kattalaşadi\n        if (a.capacity() != oldingi) {\n            oldingi = a.capacity();\n            cout << \"Sig'im \" << oldingi << \" ga oşirildi\" << endl;\n        }\n    }\n\n    cout << \"Elementlar (\" << a.size() << \" ta): \";\n    for (int x : a) cout << x << \" \";\n    cout << endl;\n    return 0;                          // xotira avtomatik qaytariladi\n}",
                        "explanation": [
                            "`soni == sigim` — massiv töldi, yangi element uçun joy yöq.",
                            "`realloc` natijasi avval `yangi` ga olinadi: `NULL` bölsa ham eski `a` yöqolmaydi.",
                            "Siğim 2 → 4 → 8 → 16 bölib ösadi, şuning uçun qayta ajratiş kam böladi.",
                            "C++ `vector` aynan şu işni ički tomonda bajaradi; `free` ham kerak emas."
                        ],
                        "terminalOutput": "Sig'im 4 ga oşirildi\nSig'im 8 ga oşirildi\nSig'im 16 ga oşirildi\nElementlar (10 ta): 10 20 30 40 50 60 70 80 90 100",
                        "terminalOutputCpp": "Sig'im 1 ga oşirildi\nSig'im 2 ga oşirildi\nSig'im 4 ga oşirildi\nSig'im 8 ga oşirildi\nSig'im 16 ga oşirildi\nElementlar (10 ta): 10 20 30 40 50 60 70 80 90 100"
                    },
                    {
                        "name": "2-Misol: C da özimizning \"vektor\"imiz",
                        "desc": "`struct` + funksiyalar bilan `vector` ga öxşaş tur yasaymiz.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    int *data;\n    int size, cap;\n} Vektor;\n\nvoid vk_init(Vektor *v)  { v->data = NULL; v->size = v->cap = 0; }\nvoid vk_free(Vektor *v)  { free(v->data); vk_init(v); }\n\nvoid vk_push(Vektor *v, int x) {\n    if (v->size == v->cap) {\n        v->cap = v->cap ? v->cap * 2 : 4;\n        v->data = realloc(v->data, v->cap * sizeof(int));   // qisqalik uçun tekşiruvsiz\n    }\n    v->data[v->size++] = x;\n}\n\nint main() {\n    Vektor v;\n    vk_init(&v);\n    for (int i = 1; i <= 9; i++) vk_push(&v, i * 3);\n\n    printf(\"size = %d, cap = %d\\n\", v.size, v.cap);\n    for (int i = 0; i < v.size; i++) printf(\"%d \", v.data[i]);\n    printf(\"\\n\");\n    vk_free(&v);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v;\n    v.reserve(4);                       // oldindan 4 ta joy\n    for (int i = 1; i <= 9; i++) v.push_back(i * 3);\n\n    cout << \"size = \" << v.size() << \", cap = \" << v.capacity() << endl;\n    for (size_t i = 0; i < v.size(); i++) cout << v[i] << \" \";\n    cout << endl;\n\n    v.pop_back();                       // oxirgisini olib taşlaş\n    cout << \"pop_back dan keyin: \" << v.size() << \" ta, oxirgisi \" << v.back() << endl;\n    return 0;\n}",
                        "explanation": [
                            "Vektor 3 ta maydondan iborat: ma'lumot körsatkiçi, elementlar soni va siğim.",
                            "`vk_push` joy tugasa siğimni ikki baravar oşiradi — 4 → 8 → 16.",
                            "Bu — C++ dagi `std::vector` ning soddalaştirilgan nusxasi; OOP da buni klass içiga yaşiramiz.",
                            "C++ da `reserve`, `push_back`, `pop_back`, `back()` tayyor holda bor."
                        ],
                        "terminalOutput": "size = 9, cap = 16\n3 6 9 12 15 18 21 24 27",
                        "terminalOutputCpp": "size = 9, cap = 16\n3 6 9 12 15 18 21 24 27\npop_back dan keyin: 8 ta, oxirgisi 24"
                    },
                    {
                        "name": "3-Misol: Xotira oqişi va osilib qolgan körsatkiç",
                        "desc": "Xatoni qanday oldini oliş kerak: `NULL` va `unique_ptr`.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n\nint *nusxa(const int *a, int n) {\n    int *b = malloc(n * sizeof(int));\n    for (int i = 0; i < n; i++) b[i] = a[i];\n    return b;                 // çaqiruvçi free qilişi şart!\n}\n\nint main() {\n    int asl[] = {4, 8, 15, 16, 23, 42};\n    int *b = nusxa(asl, 6);\n\n    int s = 0;\n    for (int i = 0; i < 6; i++) s += b[i];\n    printf(\"Yiğindi: %d\\n\", s);\n\n    free(b);                  // 1) xotirani qaytardik\n    b = NULL;                 // 2) eski manzilni öçirdik\n\n    if (b == NULL)\n        printf(\"b endi NULL — tasodifan işlatib bölmaydi\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <memory>\nusing namespace std;\n\nunique_ptr<int[]> nusxa(const int *a, int n) {\n    auto b = make_unique<int[]>(n);     // aqlli körsatkiç\n    for (int i = 0; i < n; i++) b[i] = a[i];\n    return b;\n}\n\nint main() {\n    int asl[] = {4, 8, 15, 16, 23, 42};\n    auto b = nusxa(asl, 6);\n\n    int s = 0;\n    for (int i = 0; i < 6; i++) s += b[i];\n    cout << \"Yiğindi: \" << s << endl;\n\n    b.reset();                          // xohlasak oldinroq qaytaramiz\n    if (!b)\n        cout << \"b endi böş — delete yozişga heç hojat yöq edi\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "`nusxa` funksiyasi heap dan xotira oladi — uni qaytariş mas'uliyati çaqiruvçida.",
                            "`free(b)` unutilsa, xotira oqişi böladi: dastur tugagunça 24 bayt band qoladi.",
                            "`b = NULL` — free dan keyin eski manzil orqali murojaat qilişdan saqlaydi.",
                            "C++ `unique_ptr` doiradan çiqqanda xotirani özi qaytaradi — oqiş ham, double free ham bölmaydi."
                        ],
                        "terminalOutput": "Yiğindi: 108\nb endi NULL — tasodifan işlatib bölmaydi",
                        "terminalOutputCpp": "Yiğindi: 108\nb endi böş — delete yozişga heç hojat yöq edi"
                    }
                ],
                "pitfalls": [
                    "`p = realloc(p, ...)` muvaffaqiyatsiz bölsa `NULL` qaytaradi va eski xotira yöqolib ketadi — natijani avval vaqtinçalik özgaruvçiga oling.",
                    "Bitta xotirani ikki marta `free` qiliş (double free) dasturni buzadi."
                ],
                "theory": {
                    "formula": "p = realloc(p, yangi_soni * sizeof(int));     vector<int> v;  v.push_back(x);",
                    "points": [
                        "`realloc(p, yangi_hajm)` — eski ma'lumotni saqlagan holda xotirani kattalaştiradi (yoki kiçraytiradi). Kerak bölsa, boşqa joyga köçiradi va yangi manzil qaytaradi.",
                        "Har gal 1 taga emas, 2 baravar kattalaştiriş (capacity doubling) tezroq işlaydi — `vector` ham şunday qiladi.",
                        "`std::vector<int>` — öz-özidan ösuvçi massiv: `push_back`, `size()`, `capacity()`, `v[i]`, `pop_back()`.",
                        "`vector` obyekt doirasidan çiqqanda xotirasini özi qaytaradi — `delete[]` yoziş kerak emas.",
                        "Xotira oqişi (leak) — `free`/`delete` unutilsa, dastur tugagunça xotira band bölib qoladi.",
                        "Osilib qolgan körsatkiç (dangling pointer) — qaytarilgan xotiraga murojaat qiliş. `free` dan keyin `p = NULL` qiling yoki C++ da `unique_ptr` işlating."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_18",
        "num": 18,
        "title": {
            "uz": "18. Fayllar bilan işlaş: FILE* va fstream"
        },
        "shortTitle": {
            "uz": "18. Fayllar"
        },
        "icon": "📁",
        "subtopics": [
            {
                "id": "sub_18_1",
                "title": {
                    "uz": "Matnli fayllar: yoziş, öqiş va qöşiş (fopen / ofstream)"
                },
                "desc": {
                    "uz": "Ma'lumotni dastur tugagandan keyin ham saqlab qoliş uçun faylga yozamiz va keyin qayta öqiymiz. C da `FILE*` va `fprintf`/`fscanf`/`fgets`, C++ da `ofstream`/`ifstream`."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Özgaruvçilar operativ xotirada yaşaydi va dastur yopilişi bilan yöqoladi. Baholar jurnali, sozlamalar, hisobotlar — hammasi faylda saqlanadi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Faylga yoziş va qayta öqiş",
                        "desc": "Baholarni faylga saqlaymiz, söng öqib örtaçasini hisoblaymiz.",
                        "codeC": "#include <stdio.h>\n\nint main() {\n    FILE *f = fopen(\"baholar.txt\", \"w\");\n    if (f == NULL) {\n        printf(\"Fayl oçilmadi!\\n\");\n        return 1;\n    }\n    fprintf(f, \"Aziza 87\\n\");\n    fprintf(f, \"Bobur 92\\n\");\n    fprintf(f, \"Dilnoza 78\\n\");\n    fclose(f);                                   // yozib bölgaç yopamiz\n\n    f = fopen(\"baholar.txt\", \"r\");\n    char ism[30];\n    int ball, soni = 0, jami = 0;\n    while (fscanf(f, \"%29s %d\", ism, &ball) == 2) {   // 2 ta qiymat öqilsa davom\n        printf(\"%-8s %d\\n\", ism, ball);\n        jami += ball;\n        soni++;\n    }\n    fclose(f);\n    printf(\"Örtaça: %.2f\\n\", (double)jami / soni);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <fstream>\n#include <iomanip>\n#include <string>\nusing namespace std;\n\nint main() {\n    {\n        ofstream out(\"baholar.txt\");\n        if (!out) { cout << \"Fayl oçilmadi!\" << endl; return 1; }\n        out << \"Aziza 87\\n\" << \"Bobur 92\\n\" << \"Dilnoza 78\\n\";\n    }   // out şu yerda avtomatik yopiladi\n\n    ifstream in(\"baholar.txt\");\n    string ism;\n    int ball, soni = 0, jami = 0;\n    while (in >> ism >> ball) {                  // öqiş muvaffaqiyatli bölsa davom\n        cout << left << setw(9) << ism << ball << endl;\n        jami += ball;\n        soni++;\n    }\n    cout << \"Örtaça: \" << fixed << setprecision(2) << (double)jami / soni << endl;\n    return 0;\n}",
                        "explanation": [
                            "`fopen(\"baholar.txt\", \"w\")` — yoziş uçun yangi fayl oçiladi (bor bölsa öçiriladi).",
                            "`fprintf(f, ...)` — ekranga emas, faylga yozadi.",
                            "`while (fscanf(...) == 2)` — har safar ism va ball öqilganini tekşiradi; fayl tugaganda sikl töxtaydi.",
                            "C++ da `ofstream` bloki tugaşi bilan fayl yopiladi, `while (in >> ism >> ball)` esa xuddi şu tekşiruvni bajaradi."
                        ],
                        "terminalOutput": "Aziza    87\nBobur    92\nDilnoza  78\nÖrtaça: 85.67"
                    },
                    {
                        "name": "2-Misol: Qatorma-qator öqiş (fgets / getline)",
                        "desc": "Matnni qatorlar böyiça öqib, qator va belgilar sonini sanaymiz.",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    FILE *f = fopen(\"sher.txt\", \"w\");\n    if (!f) return 1;\n    fputs(\"Bilim — kuç.\\n\", f);\n    fputs(\"Mehnat — baxt.\\n\", f);\n    fputs(\"Sabr — oltin.\\n\", f);\n    fclose(f);\n\n    f = fopen(\"sher.txt\", \"r\");\n    char qator[100];\n    int raqam = 0;\n    while (fgets(qator, sizeof(qator), f) != NULL) {\n        qator[strcspn(qator, \"\\n\")] = '\\0';      // oxiridagi \\n ni olib taşlaymiz\n        raqam++;\n        printf(\"%d: %s\\n\", raqam, qator);\n    }\n    fclose(f);\n    printf(\"Jami %d qator\\n\", raqam);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    {\n        ofstream out(\"sher.txt\");\n        out << \"Bilim — kuç.\\n\" << \"Mehnat — baxt.\\n\" << \"Sabr — oltin.\\n\";\n    }\n\n    ifstream in(\"sher.txt\");\n    string qator;\n    int raqam = 0;\n    while (getline(in, qator)) {                 // \\n ni özi olib taşlaydi\n        raqam++;\n        cout << raqam << \": \" << qator << endl;\n    }\n    cout << \"Jami \" << raqam << \" qator\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "`fputs(matn, f)` — satrni faylga yozadi.",
                            "`fgets` butun qatorni (probellari bilan) öqiydi, `\\n` belgisi ham qatorga kiradi.",
                            "`strcspn(qator, \"\\n\")` — `\\n` ning örnini topadi, u yerga `'\\0'` qöyib uni olib taşlaymiz.",
                            "C++ `getline(in, qator)` qatorni `\\n` siz öqiydi va fayl tugaganda `false` beradi."
                        ],
                        "terminalOutput": "1: Bilim — kuç.\n2: Mehnat — baxt.\n3: Sabr — oltin.\nJami 3 qator"
                    },
                    {
                        "name": "3-Misol: Faylga qöşiş (\"a\") va mavjud bölmagan faylni tekşiriş",
                        "desc": "Eski yozuvlarni öçirmasdan yangisini qöşamiz.",
                        "codeC": "#include <stdio.h>\n\nvoid yoz(const char *rejim, const char *matn) {\n    FILE *f = fopen(\"log.txt\", rejim);\n    fprintf(f, \"%s\\n\", matn);\n    fclose(f);\n}\n\nvoid korsat(void) {\n    FILE *f = fopen(\"log.txt\", \"r\");\n    char q[80];\n    while (fgets(q, sizeof q, f)) printf(\"  %s\", q);\n    fclose(f);\n}\n\nint main() {\n    yoz(\"w\", \"1) Dastur boşlandi\");\n    yoz(\"a\", \"2) Ma'lumot saqlandi\");\n    yoz(\"a\", \"3) Dastur tugadi\");\n    printf(\"log.txt:\\n\");\n    korsat();\n\n    FILE *x = fopen(\"yoq_fayl.txt\", \"r\");\n    if (x == NULL)\n        printf(\"yoq_fayl.txt topilmadi — NULL qaytdi\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nvoid yoz(bool qoshish, const string &matn) {\n    ofstream f(\"log.txt\", qoshish ? ios::app : ios::trunc);\n    f << matn << '\\n';\n}\n\nvoid korsat() {\n    ifstream f(\"log.txt\");\n    string q;\n    while (getline(f, q)) cout << \"  \" << q << endl;\n}\n\nint main() {\n    yoz(false, \"1) Dastur boşlandi\");\n    yoz(true,  \"2) Ma'lumot saqlandi\");\n    yoz(true,  \"3) Dastur tugadi\");\n    cout << \"log.txt:\" << endl;\n    korsat();\n\n    ifstream x(\"yoq_fayl.txt\");\n    if (!x)\n        cout << \"yoq_fayl.txt topilmadi — oqim oçilmadi\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "`\"w\"` faylni noldan boşlaydi, `\"a\"` esa yangi qatorni oxiriga qöşadi.",
                            "Uçta çaqiruvdan keyin faylda uçala qator saqlanib qoladi.",
                            "Mavjud bölmagan faylni `\"r\"` bilan oçiş `NULL` beradi — tekşirmasak dastur yiqiladi.",
                            "C++ da `ios::app` — qöşiş, `ios::trunc` — tozalab yoziş; `if (!x)` oçilmaganini bildiradi."
                        ],
                        "terminalOutput": "log.txt:\n  1) Dastur boşlandi\n  2) Ma'lumot saqlandi\n  3) Dastur tugadi\nyoq_fayl.txt topilmadi — NULL qaytdi",
                        "terminalOutputCpp": "log.txt:\n  1) Dastur boşlandi\n  2) Ma'lumot saqlandi\n  3) Dastur tugadi\nyoq_fayl.txt topilmadi — oqim oçilmadi"
                    }
                ],
                "pitfalls": [
                    "`\"w\"` rejimida oçilgan fayldagi eski ma'lumot darhol öçib ketadi — qöşiş uçun `\"a\"` kerak.",
                    "`while (!feof(f))` bilan öqiş oxirgi qatorni ikki marta işlaydi — öqiş funksiyasining natijasini tekşiring."
                ],
                "theory": {
                    "formula": "FILE *f = fopen(\"nom.txt\", \"w\");  fprintf(f, ...);  fclose(f);\nofstream out(\"nom.txt\");  out << ...;   ifstream in(\"nom.txt\");  in >> x;",
                    "points": [
                        "Rejimlar: `\"r\"` — öqiş (fayl bölişi şart), `\"w\"` — yoziş (bor bölsa töliq öçiriladi), `\"a\"` — oxiriga qöşiş.",
                        "`fopen` fayl oçilmasa `NULL` qaytaradi — doim tekşiring.",
                        "`fprintf(f, ...)` va `fscanf(f, ...)` — xuddi `printf`/`scanf`, faqat birinçi argument fayl.",
                        "`fgets(qator, hajm, f)` — butun qatorni öqiydi; fayl tugasa `NULL` qaytaradi.",
                        "C++ da `ofstream` — yoziş, `ifstream` — öqiş, `ios::app` — qöşiş. `<<` va `>>` xuddi `cout`/`cin` kabi.",
                        "Işni tugatgaç `fclose(f)` çaqiriladi. C++ oqimi doiradan çiqqanda özi yopiladi."
                    ]
                }
            },
            {
                "id": "sub_18_2",
                "title": {
                    "uz": "Ikkilik (binary) fayllar: strukturalarni fwrite / fread bilan saqlaş"
                },
                "desc": {
                    "uz": "Ikkilik faylga ma'lumot xotiradagi körinişida, bayt-bayt yoziladi. Strukturalar massivini bitta buyruq bilan saqlab, bitta buyruq bilan qayta yuklaş mumkin."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Rasmlar, öyin saqlanmalari (save), ma'lumotlar bazasi fayllari ikkilik formatda. U matnga aylantirişni talab qilmaydi, şuning uçun tez va ixçam."
                },
                "examples": [
                    {
                        "name": "1-Misol: Strukturalar massivini saqlaş va yuklaş",
                        "desc": "Bitta `fwrite` — butun massiv faylda, bitta `fread` — qayta xotirada.",
                        "codeC": "#include <stdio.h>\n\ntypedef struct {\n    char nom[16];\n    int soni;\n    double narx;\n} Tovar;\n\nint main() {\n    Tovar ombor[3] = { {\"Daftar\", 120, 3500}, {\"Qalam\", 300, 1500}, {\"Kitob\", 45, 4000} };\n\n    FILE *f = fopen(\"ombor.bin\", \"wb\");\n    size_t yozildi = fwrite(ombor, sizeof(Tovar), 3, f);\n    fclose(f);\n    printf(\"%zu ta yozuv saqlandi (%zu bayt)\\n\", yozildi, 3 * sizeof(Tovar));\n\n    Tovar yuklangan[3];\n    f = fopen(\"ombor.bin\", \"rb\");\n    size_t oqildi = fread(yuklangan, sizeof(Tovar), 3, f);\n    fclose(f);\n\n    printf(\"%zu ta yozuv öqildi:\\n\", oqildi);\n    for (int i = 0; i < 3; i++)\n        printf(\"  %-8s %4d dona  %.0f so'm\\n\", yuklangan[i].nom, yuklangan[i].soni, yuklangan[i].narx);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <fstream>\n#include <iomanip>\nusing namespace std;\n\nstruct Tovar {\n    char nom[16];       // string emas: bayt-bayt yozib bölişi uçun\n    int soni;\n    double narx;\n};\n\nint main() {\n    Tovar ombor[3] = { {\"Daftar\", 120, 3500}, {\"Qalam\", 300, 1500}, {\"Kitob\", 45, 4000} };\n\n    ofstream out(\"ombor.bin\", ios::binary);\n    out.write(reinterpret_cast<const char*>(ombor), sizeof(ombor));\n    out.close();\n    cout << \"3 ta yozuv saqlandi (\" << sizeof(ombor) << \" bayt)\" << endl;\n\n    Tovar yuklangan[3];\n    ifstream in(\"ombor.bin\", ios::binary);\n    in.read(reinterpret_cast<char*>(yuklangan), sizeof(yuklangan));\n\n    cout << in.gcount() / sizeof(Tovar) << \" ta yozuv öqildi:\" << endl;\n    for (const Tovar &t : yuklangan)\n        cout << \"  \" << left << setw(9) << t.nom << right << setw(4) << t.soni\n             << \" dona  \" << fixed << setprecision(0) << t.narx << \" so'm\" << endl;\n    return 0;\n}",
                        "explanation": [
                            "`\"wb\"` — ikkilik yoziş rejimi; matnga aylantiriş bölmaydi.",
                            "`fwrite(ombor, sizeof(Tovar), 3, f)` — 3 ta strukturaning barça baytlari bir yöla yoziladi.",
                            "`fread` xuddi şu tartibda öqiydi va neçta element öqilganini qaytaradi.",
                            "C++ da `ios::binary` va `write`/`read` işlatiladi; `reinterpret_cast<char*>` manzilni bayt körsatkiçiga aylantiradi."
                        ],
                        "terminalOutput": "3 ta yozuv saqlandi (96 bayt)\n3 ta yozuv öqildi:\n  Daftar    120 dona  3500 so'm\n  Qalam     300 dona  1500 so'm\n  Kitob      45 dona  4000 so'm"
                    },
                    {
                        "name": "2-Misol: fseek bilan n-yozuvni töğridan-töğri öqiş va özgartiriş",
                        "desc": "Butun faylni öqimasdan faqat kerakli yozuvga boramiz.",
                        "codeC": "#include <stdio.h>\n\ntypedef struct { int id; int ball; } Yozuv;\n\nint main() {\n    FILE *f = fopen(\"natija.bin\", \"wb+\");          // yoziş + öqiş\n    for (int i = 0; i < 5; i++) {\n        Yozuv y = { 100 + i, 60 + i * 7 };\n        fwrite(&y, sizeof y, 1, f);\n    }\n\n    Yozuv y;\n    fseek(f, 3 * sizeof(Yozuv), SEEK_SET);         // 4-yozuvga (indeks 3) ötamiz\n    fread(&y, sizeof y, 1, f);\n    printf(\"3-indeks: id=%d, ball=%d\\n\", y.id, y.ball);\n\n    y.ball = 100;                                  // özgartirib, öşa joyga qayta yozamiz\n    fseek(f, 3 * sizeof(Yozuv), SEEK_SET);\n    fwrite(&y, sizeof y, 1, f);\n\n    rewind(f);                                     // boşiga qaytamiz\n    while (fread(&y, sizeof y, 1, f) == 1)\n        printf(\"id=%d ball=%d\\n\", y.id, y.ball);\n    fclose(f);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <fstream>\nusing namespace std;\n\nstruct Yozuv { int id; int ball; };\n\nint main() {\n    fstream f(\"natija.bin\", ios::binary | ios::in | ios::out | ios::trunc);\n    for (int i = 0; i < 5; i++) {\n        Yozuv y{100 + i, 60 + i * 7};\n        f.write(reinterpret_cast<char*>(&y), sizeof y);\n    }\n\n    Yozuv y;\n    f.seekg(3 * sizeof(Yozuv));                    // öqiş joyini siljitamiz\n    f.read(reinterpret_cast<char*>(&y), sizeof y);\n    cout << \"3-indeks: id=\" << y.id << \", ball=\" << y.ball << endl;\n\n    y.ball = 100;\n    f.seekp(3 * sizeof(Yozuv));                    // yoziş joyini siljitamiz\n    f.write(reinterpret_cast<char*>(&y), sizeof y);\n\n    f.seekg(0);\n    while (f.read(reinterpret_cast<char*>(&y), sizeof y))\n        cout << \"id=\" << y.id << \" ball=\" << y.ball << endl;\n    return 0;\n}",
                        "explanation": [
                            "`\"wb+\"` — faylni ham yoziş, ham öqiş uçun oçadi.",
                            "Har bir yozuv bir xil hajmda, şuning uçun n-yozuv `n * sizeof(Yozuv)` baytdan boşlanadi.",
                            "`fseek` bilan öşa joyga qaytib, faqat bitta yozuvni ustidan yozamiz — qolganlari tegilmaydi.",
                            "C++ da öqiş uçun `seekg`, yoziş uçun `seekp` işlatiladi."
                        ],
                        "terminalOutput": "3-indeks: id=103, ball=81\nid=100 ball=60\nid=101 ball=67\nid=102 ball=74\nid=103 ball=100\nid=104 ball=88"
                    }
                ],
                "pitfalls": [
                    "Ikkilik faylni matn muharririda oçsangiz tuşunarsiz belgilar körinadi — bu normal hol.",
                    "`std::string` maydonli strukturani `write` bilan yoziş faqat körsatkiçni saqlaydi, matnning özini emas."
                ],
                "theory": {
                    "formula": "fwrite(&obj, sizeof(obj), soni, f);   fread(&obj, sizeof(obj), soni, f);\nout.write((char*)&obj, sizeof(obj));   in.read((char*)&obj, sizeof(obj));",
                    "points": [
                        "Ikkilik rejimlar: `\"wb\"` — yoziş, `\"rb\"` — öqiş, `\"ab\"` — qöşiş.",
                        "`fwrite(manzil, element_hajmi, soni, f)` — xotiradagi baytlarni faylga köçiradi va yozilgan elementlar sonini qaytaradi.",
                        "`fread` xuddi şunday parametrlar oladi va öqilgan elementlar sonini qaytaradi.",
                        "`fseek(f, siljiş, SEEK_SET)` — fayl içida kerakli joyga ötiş; n-yozuvni topiş: `fseek(f, n * sizeof(T), SEEK_SET)`.",
                        "C++ da `ios::binary` bayroği bilan oçiladi, `write`/`read` `char*` körsatkiç oladi.",
                        "Faqat oddiy maydonli (int, double, char[]) strukturalarni şunday saqlaş mumkin; `std::string` yoki körsatkiçli strukturani bayt-bayt yozib bölmaydi."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_19",
        "num": 19,
        "title": {
            "uz": "19. OOP asoslari: Klass, Obyekt va Inkapsulyatsiya (C++)"
        },
        "shortTitle": {
            "uz": "19. OOP: Klass va obyekt"
        },
        "icon": "🏛️",
        "subtopics": [
            {
                "id": "sub_19_1",
                "title": {
                    "uz": "Klass va obyekt, a'zo funksiyalar, private / public (inkapsulyatsiya)"
                },
                "desc": {
                    "uz": "Klass (`class`) — ma'lumotlar (maydonlar) va ular ustidagi amallar (metodlar) birlaşgan tur. Obyekt — şu klassdan yaratilgan aniq nusxa. C tilida klass yöq: xuddi şu ğoya `struct` + funksiyalar bilan taqlid qilinadi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Katta dasturda bank hisobining balansini istalgan joydan özgartirib bölsa, xato topiş qiyin. Inkapsulyatsiya (`private`) ma'lumotni yaşiradi va unga faqat tekşiruvli metodlar (`deposit`, `withdraw`) orqali tegişga ruxsat beradi."
                },
                "examples": [
                    {
                        "name": "1-Misol: BankHisob klassi — private balans va public metodlar",
                        "desc": "Balansni faqat tekşiruvli metodlar orqali özgartiriş mumkin.",
                        "codeC": "#include <stdio.h>\n\n/* C da klass yöq: struct + funksiyalar bilan taqlid qilamiz.\n   Lekin balans \"yaşirin\" emas — istalgan kod h.balans ni özgartira oladi. */\ntypedef struct {\n    char egasi[30];\n    double balans;\n} Hisob;\n\nvoid hisob_deposit(Hisob *h, double s) {\n    if (s > 0) h->balans += s;\n}\n\nint hisob_withdraw(Hisob *h, double s) {\n    if (s <= 0 || s > h->balans) return 0;     // rad etildi\n    h->balans -= s;\n    return 1;\n}\n\nint main() {\n    Hisob h = {\"Aziza\", 0};\n    hisob_deposit(&h, 500000);\n    printf(\"Yeçiş 200000: %s\\n\", hisob_withdraw(&h, 200000) ? \"OK\" : \"rad\");\n    printf(\"Yeçiş 900000: %s\\n\", hisob_withdraw(&h, 900000) ? \"OK\" : \"rad\");\n    printf(\"%s balansi: %.0f so'm\\n\", h.egasi, h.balans);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass BankHisob {\nprivate:                       // taşqaridan körinmaydi\n    string egasi;\n    double balans = 0;\n\npublic:                        // hamma uçun oçiq interfeys\n    BankHisob(string ism) : egasi(ism) {}\n\n    void deposit(double s) {\n        if (s > 0) balans += s;\n    }\n    bool withdraw(double s) {\n        if (s <= 0 || s > balans) return false;\n        balans -= s;\n        return true;\n    }\n    double getBalans() const { return balans; }\n    string getEgasi()  const { return egasi; }\n};\n\nint main() {\n    BankHisob h(\"Aziza\");\n    h.deposit(500000);\n    cout << \"Yeçiş 200000: \" << (h.withdraw(200000) ? \"OK\" : \"rad\") << endl;\n    cout << \"Yeçiş 900000: \" << (h.withdraw(900000) ? \"OK\" : \"rad\") << endl;\n    cout << h.getEgasi() << \" balansi: \" << h.getBalans() << \" so'm\" << endl;\n    // h.balans = 1000000;  // XATO: balans private\n    return 0;\n}",
                        "explanation": [
                            "`private:` ostidagi `balans` ga faqat klass metodlari tega oladi — bu inkapsulyatsiya.",
                            "`withdraw` yetarli pul bölmasa `false` qaytaradi: balans heç qaçon manfiy bölmaydi.",
                            "`getBalans() const` — öqiydi, lekin özgartirmaydi.",
                            "C variantida ğoya bir xil, lekin `h.balans = -5;` deb yozişga heç narsa töxtatmaydi — C++ ning afzalligi şunda."
                        ],
                        "terminalOutput": "Yeçiş 200000: OK\nYeçiş 900000: rad\nAziza balansi: 300000 so'm"
                    },
                    {
                        "name": "2-Misol: Getter va setter — ma'lumotni tekşirib yoziş",
                        "desc": "Baho faqat 0..100 oraliğida bölişi kerak.",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    char ism[30];\n    int baho;\n} Talaba;\n\nint talaba_set_baho(Talaba *t, int b) {\n    if (b < 0 || b > 100) return 0;    // notöğri qiymat qabul qilinmaydi\n    t->baho = b;\n    return 1;\n}\n\nconst char *talaba_daraja(const Talaba *t) {\n    if (t->baho >= 86) return \"a'lo\";\n    if (t->baho >= 71) return \"yaxşi\";\n    if (t->baho >= 56) return \"qoniqarli\";\n    return \"qoniqarsiz\";\n}\n\nint main() {\n    Talaba t;\n    strcpy(t.ism, \"Jasur\");\n    t.baho = 0;\n\n    int urinishlar[] = {120, 88, -5};\n    for (int i = 0; i < 3; i++) {\n        int ok = talaba_set_baho(&t, urinishlar[i]);\n        printf(\"set_baho(%d): %s\\n\", urinishlar[i], ok ? \"qabul qilindi\" : \"rad etildi\");\n    }\n    printf(\"%s: %d — %s\\n\", t.ism, t.baho, talaba_daraja(&t));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Talaba {\n    string ism;            // class da standart holda private\n    int baho = 0;\n\npublic:\n    Talaba(const string &i) : ism(i) {}\n\n    bool setBaho(int b) {                 // setter: tekşirib yozadi\n        if (b < 0 || b > 100) return false;\n        baho = b;\n        return true;\n    }\n    int getBaho() const { return baho; }  // getter\n\n    string daraja() const {\n        if (baho >= 86) return \"a'lo\";\n        if (baho >= 71) return \"yaxşi\";\n        if (baho >= 56) return \"qoniqarli\";\n        return \"qoniqarsiz\";\n    }\n    string getIsm() const { return ism; }\n};\n\nint main() {\n    Talaba t(\"Jasur\");\n    for (int b : {120, 88, -5})\n        cout << \"setBaho(\" << b << \"): \" << (t.setBaho(b) ? \"qabul qilindi\" : \"rad etildi\") << endl;\n    cout << t.getIsm() << \": \" << t.getBaho() << \" — \" << t.daraja() << endl;\n    return 0;\n}",
                        "explanation": [
                            "Setter `setBaho` notöğri qiymatni (120, -5) rad etadi — obyekt doim töğri holatda qoladi.",
                            "Getter `getBaho` qiymatni faqat öqişga beradi.",
                            "`daraja()` — obyekt özi haqida hisoblaydigan metod; ma'lumot va mantiq bir joyda.",
                            "`class` da `private:` yozilmasa ham a'zolar yaşirin — standart holat şunday."
                        ],
                        "terminalOutput": "set_baho(120): rad etildi\nset_baho(88): qabul qilindi\nset_baho(-5): rad etildi\nJasur: 88 — a'lo",
                        "terminalOutputCpp": "setBaho(120): rad etildi\nsetBaho(88): qabul qilindi\nsetBaho(-5): rad etildi\nJasur: 88 — a'lo"
                    },
                    {
                        "name": "3-Misol: Bir klassdan bir neçta obyekt",
                        "desc": "Har bir obyektning öz maydonlari bor, metodlar esa umumiy.",
                        "codeC": "#include <stdio.h>\n\ntypedef struct {\n    double eni, boyi;\n} Tortburchak;\n\ndouble tb_yuza(const Tortburchak *t)     { return t->eni * t->boyi; }\ndouble tb_perimetr(const Tortburchak *t) { return 2 * (t->eni + t->boyi); }\nint    tb_kvadratmi(const Tortburchak *t){ return t->eni == t->boyi; }\n\nint main() {\n    Tortburchak xonalar[3] = { {4, 5}, {3, 3}, {6, 2.5} };\n    for (int i = 0; i < 3; i++) {\n        printf(\"%d-xona: %.1f x %.1f  yuza=%.2f  perimetr=%.2f%s\\n\",\n               i + 1, xonalar[i].eni, xonalar[i].boyi,\n               tb_yuza(&xonalar[i]), tb_perimetr(&xonalar[i]),\n               tb_kvadratmi(&xonalar[i]) ? \"  (kvadrat)\" : \"\");\n    }\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nclass Tortburchak {\n    double eni, boyi;\npublic:\n    Tortburchak(double e, double b) : eni(e), boyi(b) {}\n    double yuza() const     { return eni * boyi; }\n    double perimetr() const { return 2 * (eni + boyi); }\n    bool kvadratmi() const  { return eni == boyi; }\n    double getEni() const   { return eni; }\n    double getBoyi() const  { return boyi; }\n};\n\nint main() {\n    Tortburchak xonalar[] = { {4, 5}, {3, 3}, {6, 2.5} };\n    int i = 1;\n    cout << fixed;\n    for (const auto &x : xonalar) {\n        cout << i++ << \"-xona: \" << setprecision(1) << x.getEni() << \" x \" << x.getBoyi()\n             << setprecision(2) << \"  yuza=\" << x.yuza() << \"  perimetr=\" << x.perimetr()\n             << (x.kvadratmi() ? \"  (kvadrat)\" : \"\") << endl;\n    }\n    return 0;\n}",
                        "explanation": [
                            "Uçta obyekt — uçta alohida `eni`/`boyi` jufti, lekin `yuza()` kodi bitta.",
                            "C++ da `x.yuza()` deb çaqiramiz: metod qaysi obyekt uçun çaqirilganini özi biladi.",
                            "C da buning uçun obyekt manzilini aniq uzatiş kerak: `tb_yuza(&xonalar[i])`.",
                            "Aslida C++ kompilyatori ham ički tomonda xuddi şunday qiladi — buni keyingi mavzudagi `this` körsatkiçi oçib beradi."
                        ],
                        "terminalOutput": "1-xona: 4.0 x 5.0  yuza=20.00  perimetr=18.00\n2-xona: 3.0 x 3.0  yuza=9.00  perimetr=12.00  (kvadrat)\n3-xona: 6.0 x 2.5  yuza=15.00  perimetr=17.00"
                    }
                ],
                "pitfalls": [
                    "Klass e'lonidan keyin `};` dagi nuqta-vergul unutilsa, kompilyator tuşunarsiz xato beradi.",
                    "`private` maydonga `obj.balans = 5;` deb murojaat — kompilyatsiya xatosi; buning uçun public metod kerak."
                ],
                "theory": {
                    "formula": "class Nom {\nprivate:\n    tur maydon;\npublic:\n    tur metod(parametrlar);\n};\nNom obyekt;  obyekt.metod();",
                    "points": [
                        "OOP ning 4 ustuni: inkapsulyatsiya (yaşiriş), meros, polimorfizm va abstraksiya. Bu modulda birinçisi, 20-modulda qolganlari.",
                        "`private` a'zolarga faqat klass içidan, `public` a'zolarga hamma joydan murojaat qiliş mumkin. `class` da standart — `private`, `struct` da — `public`.",
                        "Metod (a'zo funksiya) obyektning maydonlariga töğridan-töğri murojaat qiladi: `balans += summa;`.",
                        "Maydonni özgartirmaydigan metodlar `const` deb belgilanadi: `double getBalans() const`.",
                        "Getter (`getX`) va setter (`setX`) — maydonni xavfsiz öqiş va tekşirib yoziş uçun.",
                        "Metodni klass taşqarisida aniqlaş mumkin: `void Hisob::deposit(double s) { ... }` — `::` qaysi klassga tegişli ekanini bildiradi.",
                        "C da xuddi şu ğoya: `struct` + birinçi parametri struktura körsatkiçi bölgan funksiyalar (`hisob_deposit(&h, 100)`). Lekin C maydonni yaşira olmaydi."
                    ]
                }
            },
            {
                "id": "sub_19_2",
                "title": {
                    "uz": "Konstruktor, destruktor, this va static a'zolar"
                },
                "desc": {
                    "uz": "Konstruktor obyekt yaratilganda avtomatik çaqiriladi va uni töğri boşlanğiç holatga keltiradi. Destruktor obyekt yöq bölayotganda resurslarni (xotira, fayl) qaytaradi. `this` — joriy obyekt manzili, `static` — barça obyektlar uçun umumiy a'zo."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? C da `init()` va `destroy()` ni çaqiriş esdan çiqsa, obyekt buzuq holatda qoladi yoki xotira oqadi. C++ konstruktor va destruktorni kompilyator özi çaqiradi — bu RAII deb ataladigan eng muhim C++ qoidasi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Bir neçta konstruktor va initsializatsiya röyxati",
                        "desc": "Obyektni turli usulda yaratiş mumkin.",
                        "codeC": "#include <stdio.h>\n\ntypedef struct {\n    int soat, daqiqa;\n} Vaqt;\n\n/* C da konstruktor yöq — \"init\" funksiyalarini qölda çaqiramiz */\nvoid vaqt_init(Vaqt *v)                    { v->soat = 0; v->daqiqa = 0; }\nvoid vaqt_init2(Vaqt *v, int s, int d)     { v->soat = s + d / 60; v->daqiqa = d % 60; }\nvoid vaqt_chop(const Vaqt *v)              { printf(\"%02d:%02d\\n\", v->soat, v->daqiqa); }\n\nint main() {\n    Vaqt a, b, c;\n    vaqt_init(&a);\n    vaqt_init2(&b, 9, 30);\n    vaqt_init2(&c, 13, 135);         // 135 daqiqa = 2 soat 15 daqiqa\n    vaqt_chop(&a);\n    vaqt_chop(&b);\n    vaqt_chop(&c);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nclass Vaqt {\n    int soat, daqiqa;\npublic:\n    Vaqt() : soat(0), daqiqa(0) {}                              // standart\n    Vaqt(int s, int d) : soat(s + d / 60), daqiqa(d % 60) {}    // parametrli\n\n    void chop() const {\n        cout << setfill('0') << setw(2) << soat << \":\" << setw(2) << daqiqa << endl;\n    }\n};\n\nint main() {\n    Vaqt a;               // Vaqt() çaqiriladi\n    Vaqt b(9, 30);        // Vaqt(int, int)\n    Vaqt c{13, 135};      // {} bilan ham bölişi mumkin\n    a.chop();\n    b.chop();\n    c.chop();\n    return 0;\n}",
                        "explanation": [
                            "Ikkita konstruktor bor: parametrsiz va ikki parametrli — kompilyator argumentlarga qarab tanlaydi.",
                            "`: soat(s + d / 60), daqiqa(d % 60)` — initsializatsiya röyxati maydonlarni darhol töğri qiymat bilan boşlaydi.",
                            "Konstruktor obyekt yaratilişi bilan avtomatik işlaydi — uni unutib bölmaydi.",
                            "C da `vaqt_init` ni çaqiriş unutilsa, `soat` va `daqiqa` da tasodifiy qiymat qoladi."
                        ],
                        "terminalOutput": "00:00\n09:30\n15:15"
                    },
                    {
                        "name": "2-Misol: Destruktor va RAII — xotira avtomatik qaytariladi",
                        "desc": "Obyektlar qaysi tartibda tuğilib, qaysi tartibda öladi?",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    char nom;\n    int *data;\n} Bufer;\n\nvoid bufer_init(Bufer *b, char nom, int n) {\n    b->nom = nom;\n    b->data = malloc(n * sizeof(int));\n    printf(\"Bufer %c: %d ta int ajratildi\\n\", nom, n);\n}\nvoid bufer_free(Bufer *b) {\n    free(b->data);\n    printf(\"Bufer %c: xotira qaytarildi\\n\", b->nom);\n}\n\nint main() {\n    Bufer a, b;\n    bufer_init(&a, 'A', 100);\n    bufer_init(&b, 'B', 50);\n    printf(\"... işlaymiz ...\\n\");\n    bufer_free(&b);          // qölda, teskari tartibda\n    bufer_free(&a);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nclass Bufer {\n    char nom;\n    int *data;\npublic:\n    Bufer(char n, int hajm) : nom(n), data(new int[hajm]) {\n        cout << \"Bufer \" << nom << \": \" << hajm << \" ta int ajratildi\" << endl;\n    }\n    ~Bufer() {                                   // destruktor\n        delete[] data;\n        cout << \"Bufer \" << nom << \": xotira qaytarildi\" << endl;\n    }\n};\n\nint main() {\n    Bufer a('A', 100);\n    Bufer b('B', 50);\n    cout << \"... işlaymiz ...\" << endl;\n    return 0;            // destruktorlar avtomatik: avval b, keyin a\n}",
                        "explanation": [
                            "Konstruktor `new int[hajm]` bilan xotira oladi, destruktor `~Bufer()` uni `delete[]` qiladi.",
                            "`main` tugaganda obyektlar teskari tartibda yöq böladi: avval B, keyin A.",
                            "Bu RAII: resurs obyektga boğlanadi va obyekt ölganda avtomatik qaytariladi.",
                            "C da `bufer_free` ni qölda va töğri tartibda çaqiriş dasturçi zimmasida."
                        ],
                        "terminalOutput": "Bufer A: 100 ta int ajratildi\nBufer B: 50 ta int ajratildi\n... işlaymiz ...\nBufer B: xotira qaytarildi\nBufer A: xotira qaytarildi"
                    },
                    {
                        "name": "3-Misol: this körsatkiçi va static hisoblagiç",
                        "desc": "Neçta obyekt yaratilganini barça obyektlar uçun umumiy maydon sanaydi.",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n\nstatic int jami_talaba = 0;      /* C da \"static a'zo\" örniga fayl darajasidagi özgaruvçi */\n\ntypedef struct {\n    char ism[20];\n    int id;\n} Talaba;\n\nvoid talaba_init(Talaba *self, const char *ism) {   /* self — C++ dagi this */\n    strcpy(self->ism, ism);\n    self->id = ++jami_talaba;\n}\n\nint main() {\n    Talaba a, b, c;\n    talaba_init(&a, \"Aziza\");\n    talaba_init(&b, \"Bobur\");\n    talaba_init(&c, \"Kamola\");\n    printf(\"%s id=%d\\n%s id=%d\\n%s id=%d\\n\", a.ism, a.id, b.ism, b.id, c.ism, c.id);\n    printf(\"Jami talaba: %d\\n\", jami_talaba);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Talaba {\n    string ism;\n    int id;\n    inline static int jami = 0;       // barça obyektlar uçun BITTA\npublic:\n    Talaba(const string &ism) {\n        this->ism = ism;              // this->ism — maydon, ism — parametr\n        this->id = ++jami;\n    }\n    void chop() const { cout << ism << \" id=\" << id << endl; }\n    static int soni() { return jami; }   // static metod: obyektsiz çaqiriladi\n};\n\nint main() {\n    Talaba a(\"Aziza\"), b(\"Bobur\"), c(\"Kamola\");\n    a.chop();\n    b.chop();\n    c.chop();\n    cout << \"Jami talaba: \" << Talaba::soni() << endl;\n    return 0;\n}",
                        "explanation": [
                            "`this` — metod çaqirilgan obyektning manzili; parametr va maydon nomi bir xil bölganda farqlaş uçun kerak.",
                            "`static int jami` hamma obyekt uçun bitta nusxada — har yangi talaba uni bittaga oşiradi.",
                            "`Talaba::soni()` — static metod, obyekt yaratmasdan klass nomi orqali çaqiriladi.",
                            "C dagi `self` parametri aynan C++ `this` ning qölda yozilgan körinişi."
                        ],
                        "terminalOutput": "Aziza id=1\nBobur id=2\nKamola id=3\nJami talaba: 3"
                    }
                ],
                "pitfalls": [
                    "Konstruktorda `new` bilan xotira olib, destruktorda `delete` qilinmasa — xotira oqişi.",
                    "`Klass obj();` — bu obyekt emas, funksiya e'loni! Standart konstruktor uçun `Klass obj;` yoki `Klass obj{};` yozing."
                ],
                "theory": {
                    "formula": "class A {\npublic:\n    A();                 // standart konstruktor\n    A(int x) : m(x) {}   // parametrli + initsializatsiya ro'yxati\n    ~A();                // destruktor\n    static int soni;     // umumiy a'zo\n};",
                    "points": [
                        "Konstruktor nomi klass nomi bilan bir xil va qaytariş turi yöq. Bir neçta konstruktor bölişi mumkin (overloading).",
                        "Initsializatsiya röyxati `: eni(e), boyi(b)` — maydonlarni konstruktor tanasidan oldin boşlaydi; `const` va havola maydonlar uçun majburiy.",
                        "Destruktor `~Klass()` — parametrsiz, bitta böladi; obyekt doiradan çiqqanda yoki `delete` qilinganda avtomatik çaqiriladi.",
                        "Obyektlar yaratilişining teskari tartibida yöq qilinadi (oxirgi yaratilgan — birinçi öçadi).",
                        "`this` — metod çaqirilgan obyektning manzili. Parametr nomi maydon bilan bir xil bölsa: `this->ism = ism;`.",
                        "`static` maydon barça obyektlar uçun bitta: masalan, neçta obyekt yaratilganini sanaş. U klass taşqarisida aniqlanadi yoki `inline static` deb yoziladi.",
                        "C da konstruktor/destruktor yöq — ularning örnini `xxx_init()` va `xxx_free()` funksiyalari bosadi va ularni qölda çaqiriş kerak."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_20",
        "num": 20,
        "title": {
            "uz": "20. OOP: Meros (Inheritance) va Polimorfizm (C++)"
        },
        "shortTitle": {
            "uz": "20. Meros & Polimorfizm"
        },
        "icon": "🧬",
        "subtopics": [
            {
                "id": "sub_20_1",
                "title": {
                    "uz": "Meros: asos (base) va hosila (derived) klasslar, protected"
                },
                "desc": {
                    "uz": "Meros — yangi klass mavjud klassning barça maydon va metodlarini olib, ustiga özinikini qöşadi: `class It : public Hayvon`. C da meros yöq, lekin bir strukturani boşqasining birinçi maydoni qilib taqlid qilinadi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Talaba, Öqituvçi va Xodim — hammasida ism, yoş, telefon bor. Bu umumiy qismni bir marta `Shaxs` klassida yozib, qolganlari undan meros oladi — kod takrorlanmaydi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Hayvon → It va Muşuk",
                        "desc": "Umumiy qism asos klassda, özgaçalik hosila klassda.",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    char ism[20];\n    int yosh;\n} Hayvon;\n\nvoid hayvon_info(const Hayvon *h) {\n    printf(\"%s, %d yoş\", h->ism, h->yosh);\n}\n\n/* \"Meros\"ni taqlid qilamiz: Hayvon — birinçi maydon */\ntypedef struct {\n    Hayvon asos;\n    char zoti[20];\n} It;\n\ntypedef struct {\n    Hayvon asos;\n    int hayot_soni;\n} Mushuk;\n\nint main() {\n    It it = { {\"Bobik\", 3}, \"Ovçarka\" };\n    Mushuk m = { {\"Mosh\", 2}, 9 };\n\n    hayvon_info(&it.asos);  printf(\" — zoti: %s\\n\", it.zoti);\n    hayvon_info((Hayvon *)&m); printf(\" — %d ta jon\\n\", m.hayot_soni);  /* boşida Hayvon turgani uçun töğri */\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Hayvon {\nprotected:                        // hosila klasslarga oçiq\n    string ism;\n    int yosh;\npublic:\n    Hayvon(const string &i, int y) : ism(i), yosh(y) {}\n    void info() const { cout << ism << \", \" << yosh << \" yoş\"; }\n};\n\nclass It : public Hayvon {        // It — bu Hayvon\n    string zoti;\npublic:\n    It(const string &i, int y, const string &z) : Hayvon(i, y), zoti(z) {}\n    void hur() const { info(); cout << \" — zoti: \" << zoti << endl; }\n};\n\nclass Mushuk : public Hayvon {\n    int hayotSoni = 9;\npublic:\n    Mushuk(const string &i, int y) : Hayvon(i, y) {}\n    void miyov() const { cout << ism << \" miyovladi, \" << hayotSoni << \" ta jon\" << endl; }\n};\n\nint main() {\n    It it(\"Bobik\", 3, \"Ovçarka\");\n    Mushuk m(\"Mosh\", 2);\n    it.hur();\n    m.info(); cout << endl;       // meros qilib olingan metod\n    m.miyov();\n    return 0;\n}",
                        "explanation": [
                            "`class It : public Hayvon` — It Hayvonning `ism`, `yosh` va `info()` ini meros qilib oladi.",
                            "`: Hayvon(i, y)` — asos qismini asos konstruktori töldiradi.",
                            "`protected` bölgani uçun `Mushuk::miyov` içida `ism` ga murojaat qiliş mumkin, taşqaridan esa yöq.",
                            "C da Hayvon strukturaning birinçi maydoni qilib qöyiladi — meros ana şu ğoyadan tuğilgan."
                        ],
                        "terminalOutput": "Bobik, 3 yoş — zoti: Ovçarka\nMosh, 2 yoş — 9 ta jon",
                        "terminalOutputCpp": "Bobik, 3 yoş — zoti: Ovçarka\nMosh, 2 yoş\nMosh miyovladi, 9 ta jon"
                    },
                    {
                        "name": "2-Misol: Konstruktor va destruktor zanjiri",
                        "desc": "Asos va hosila qaysi tartibda yaratilib, qaysi tartibda öçadi?",
                        "codeC": "#include <stdio.h>\n\ntypedef struct { int id; } Transport;\ntypedef struct { Transport asos; int orinlar; } Avtobus;\n\nvoid transport_init(Transport *t, int id) { t->id = id; printf(\"Transport(%d) yaratildi\\n\", id); }\nvoid transport_free(Transport *t)         { printf(\"Transport(%d) öçirildi\\n\", t->id); }\n\nvoid avtobus_init(Avtobus *a, int id, int o) {\n    transport_init(&a->asos, id);          /* avval asos qism */\n    a->orinlar = o;\n    printf(\"Avtobus(%d örin) yaratildi\\n\", o);\n}\nvoid avtobus_free(Avtobus *a) {\n    printf(\"Avtobus(%d örin) öçirildi\\n\", a->orinlar);\n    transport_free(&a->asos);              /* oxirida asos qism */\n}\n\nint main() {\n    Avtobus a;\n    avtobus_init(&a, 7, 40);\n    printf(\"--- yöl yurilmoqda ---\\n\");\n    avtobus_free(&a);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nclass Transport {\nprotected:\n    int id;\npublic:\n    Transport(int i) : id(i) { cout << \"Transport(\" << id << \") yaratildi\" << endl; }\n    ~Transport()             { cout << \"Transport(\" << id << \") öçirildi\" << endl; }\n};\n\nclass Avtobus : public Transport {\n    int orinlar;\npublic:\n    Avtobus(int i, int o) : Transport(i), orinlar(o) {\n        cout << \"Avtobus(\" << orinlar << \" örin) yaratildi\" << endl;\n    }\n    ~Avtobus() { cout << \"Avtobus(\" << orinlar << \" örin) öçirildi\" << endl; }\n};\n\nint main() {\n    Avtobus a(7, 40);\n    cout << \"--- yöl yurilmoqda ---\" << endl;\n    return 0;            // destruktorlar: avval Avtobus, keyin Transport\n}",
                        "explanation": [
                            "Yaratiş: avval asos (`Transport`), keyin hosila (`Avtobus`) — poydevor avval quriladi.",
                            "Öçiriş teskari: avval hosila, keyin asos.",
                            "C++ da bu tartibni kompilyator özi ta'minlaydi.",
                            "C da init/free funksiyalarini aynan şu tartibda qölda çaqiriş kerak."
                        ],
                        "terminalOutput": "Transport(7) yaratildi\nAvtobus(40 örin) yaratildi\n--- yöl yurilmoqda ---\nAvtobus(40 örin) öçirildi\nTransport(7) öçirildi"
                    },
                    {
                        "name": "3-Misol: Metodni qayta yoziş va asl metodni çaqiriş",
                        "desc": "Menejer — bu Xodim, lekin maoşi boşqaça hisoblanadi.",
                        "codeC": "#include <stdio.h>\n\ntypedef struct {\n    char ism[20];\n    double oylik;\n} Xodim;\n\ntypedef struct {\n    Xodim asos;\n    double bonus_foiz;\n} Menejer;\n\ndouble xodim_maosh(const Xodim *x)   { return x->oylik; }\ndouble menejer_maosh(const Menejer *m) {\n    return xodim_maosh(&m->asos) * (1 + m->bonus_foiz / 100);   /* asos hisobini qayta işlatamiz */\n}\n\nint main() {\n    Xodim x = {\"Sardor\", 6000000};\n    Menejer m = { {\"Nilufar\", 8000000}, 25 };\n    printf(\"%s: %.0f so'm\\n\", x.ism, xodim_maosh(&x));\n    printf(\"%s: %.0f so'm (bonus bilan)\\n\", m.asos.ism, menejer_maosh(&m));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Xodim {\nprotected:\n    string ism;\n    double oylik;\npublic:\n    Xodim(const string &i, double o) : ism(i), oylik(o) {}\n    double maosh() const { return oylik; }\n    void chop() const { cout << ism << \": \" << fixed << maosh() << \" so'm\" << endl; }\n};\n\nclass Menejer : public Xodim {\n    double bonusFoiz;\npublic:\n    Menejer(const string &i, double o, double b) : Xodim(i, o), bonusFoiz(b) {}\n    double maosh() const {                         // asos metodini qayta yozamiz\n        return Xodim::maosh() * (1 + bonusFoiz / 100);\n    }\n    void chop() const { cout << ism << \": \" << fixed << maosh() << \" so'm (bonus bilan)\" << endl; }\n};\n\nint main() {\n    cout.precision(0);\n    Xodim x(\"Sardor\", 6000000);\n    Menejer m(\"Nilufar\", 8000000, 25);\n    x.chop();\n    m.chop();\n    return 0;\n}",
                        "explanation": [
                            "`Menejer::maosh()` asos klassdagi `maosh()` ni yaşiradi (qayta yozadi).",
                            "`Xodim::maosh()` — asl hisobni qayta işlatamiz, kodni takrorlamaymiz.",
                            "Bu metodlar hali `virtual` emas: `Xodim*` orqali çaqirilsa, asos versiyasi işlaydi — buni keyingi mavzu hal qiladi.",
                            "C da ham ğoya bir xil: hosila funksiya asos funksiyani çaqirib, natijani boyitadi."
                        ],
                        "terminalOutput": "Sardor: 6000000 so'm\nNilufar: 10000000 so'm (bonus bilan)"
                    }
                ],
                "pitfalls": [
                    "`class B : A` deb `public` yozilmasa, meros `private` böladi va A ning public metodlari taşqaridan körinmay qoladi.",
                    "Asos klassda standart konstruktor bölmasa va hosila uni initsializatsiya röyxatida çaqirmasa — kompilyatsiya xatosi."
                ],
                "theory": {
                    "formula": "class Asos { protected: ...; public: ...; };\nclass Hosila : public Asos { ... };",
                    "points": [
                        "Hosila klass asos klassning `public` va `protected` a'zolarini oladi; `private` a'zolari mavjud, lekin hosila klassdan körinmaydi.",
                        "`protected` — taşqaridan yaşirin, lekin meros olgan klasslarga oçiq.",
                        "Yaratilganda avval asos klass konstruktori, keyin hosila konstruktori işlaydi; yöq qilinişda — teskari tartibda.",
                        "Asos konstruktoriga argument initsializatsiya röyxatida beriladi: `It(string i) : Hayvon(i) {}`.",
                        "Hosila klass asos metodini qayta yozişi (yaşirişi) mumkin; asl metodni çaqiriş: `Hayvon::info()`.",
                        "\"is-a\" qoidasi: It — bu Hayvon, şuning uçun meros mos. \"has-a\" (Maşinada dvigatel bor) bölsa, maydon sifatida saqlaş kerak.",
                        "C da taqlid: `struct It { struct Hayvon asos; ... };` — It ning boşida Hayvon turadi, şuning uçun `(Hayvon*)&it` ham töğri manzil."
                    ]
                }
            },
            {
                "id": "sub_20_2",
                "title": {
                    "uz": "Polimorfizm: virtual funksiyalar, override va abstrakt klass"
                },
                "desc": {
                    "uz": "Polimorfizm — bitta buyruq (`s->yuza()`) obyektning haqiqiy turiga qarab har xil işlaydi. Buning uçun asos klassdagi metod `virtual` qilinadi. C da xuddi şu narsa funksiya körsatkiçlari bilan qilinadi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? Grafik muharrirda yuzlab şakl bor: doira, törtburçak, uçburçak. Har biri uçun alohida `if` yozmasdan, `for (Shakl *s : shakllar) s->chiz();` deyiş yetarli. Yangi şakl qöşilsa, eski kod özgarmaydi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Abstrakt Şakl va bir neçta şakl — bitta sikl",
                        "desc": "Har bir şakl yuzasini özi biladi, sikl esa turlarni bilmaydi.",
                        "codeC": "#include <stdio.h>\n\n/* C da polimorfizm: funksiya körsatkiçlari (\"qölda vtable\") */\ntypedef struct Shakl {\n    const char *nom;\n    double (*yuza)(const struct Shakl *self);\n    double a, b;                       /* ölçamlar */\n} Shakl;\n\ndouble doira_yuza(const Shakl *s)       { return 3.14159 * s->a * s->a; }\ndouble tortburchak_yuza(const Shakl *s) { return s->a * s->b; }\ndouble uchburchak_yuza(const Shakl *s)  { return 0.5 * s->a * s->b; }\n\nint main() {\n    Shakl shakllar[] = {\n        {\"Doira\",       doira_yuza,       2, 0},\n        {\"Törtburçak\",  tortburchak_yuza, 3, 4},\n        {\"Uçburçak\",    uchburchak_yuza,  6, 5},\n    };\n    double jami = 0;\n    for (int i = 0; i < 3; i++) {\n        double y = shakllar[i].yuza(&shakllar[i]);    /* qaysi funksiya — obyekt biladi */\n        printf(\"%s: %.2f\\n\", shakllar[i].nom, y);\n        jami += y;\n    }\n    printf(\"Jami yuza: %.2f\\n\", jami);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\n#include <memory>\n#include <vector>\nusing namespace std;\n\nclass Shakl {                                  // abstrakt klass\npublic:\n    virtual double yuza() const = 0;           // sof virtual\n    virtual string nom() const = 0;\n    virtual ~Shakl() = default;                // virtual destruktor\n};\n\nclass Doira : public Shakl {\n    double r;\npublic:\n    Doira(double r) : r(r) {}\n    double yuza() const override { return 3.14159 * r * r; }\n    string nom() const override  { return \"Doira\"; }\n};\n\nclass Tortburchak : public Shakl {\n    double a, b;\npublic:\n    Tortburchak(double a, double b) : a(a), b(b) {}\n    double yuza() const override { return a * b; }\n    string nom() const override  { return \"Törtburçak\"; }\n};\n\nclass Uchburchak : public Shakl {\n    double asos, h;\npublic:\n    Uchburchak(double a, double h) : asos(a), h(h) {}\n    double yuza() const override { return 0.5 * asos * h; }\n    string nom() const override  { return \"Uçburçak\"; }\n};\n\nint main() {\n    vector<unique_ptr<Shakl>> shakllar;\n    shakllar.push_back(make_unique<Doira>(2));\n    shakllar.push_back(make_unique<Tortburchak>(3, 4));\n    shakllar.push_back(make_unique<Uchburchak>(6, 5));\n\n    double jami = 0;\n    cout << fixed << setprecision(2);\n    for (const auto &s : shakllar) {           // sikl turlarni bilmaydi\n        cout << s->nom() << \": \" << s->yuza() << endl;\n        jami += s->yuza();\n    }\n    cout << \"Jami yuza: \" << jami << endl;\n    return 0;\n}",
                        "explanation": [
                            "`virtual double yuza() const = 0;` — Şakl abstrakt: `Shakl s;` deb yaratib bölmaydi.",
                            "Har bir hosila klass `yuza()` ni `override` qiladi — öz formulasini beradi.",
                            "`s->yuza()` çaqirilganda obyektning haqiqiy turi (Doira, Törtburçak...) bölib versiya tanlanadi.",
                            "C variantidagi `yuza` funksiya körsatkiçi — C++ kompilyatori ički tomonda yasaydigan vtable ning qölda yozilgani."
                        ],
                        "terminalOutput": "Doira: 12.57\nTörtburçak: 12.00\nUçburçak: 15.00\nJami yuza: 39.57"
                    },
                    {
                        "name": "2-Misol: virtual bilan va virtual siz — farqni köriş",
                        "desc": "Bir xil kod, bitta kalit söz — natija boşqa.",
                        "codeC": "#include <stdio.h>\n\n/* C da \"virtual\" yöq. Töğridan-töğri çaqiruv — doim bir xil funksiya (statik),\n   funksiya körsatkiçi orqali çaqiruv — obyektga qarab (dinamik). */\ntypedef struct Hayvon {\n    const char *nom;\n    void (*ovoz)(void);\n} Hayvon;\n\nvoid umumiy_ovoz(void) { printf(\"...\\n\"); }\nvoid it_ovoz(void)     { printf(\"Vov!\\n\"); }\nvoid mushuk_ovoz(void) { printf(\"Miyov!\\n\"); }\n\nint main() {\n    Hayvon h[2] = { {\"It\", it_ovoz}, {\"Mushuk\", mushuk_ovoz} };\n\n    printf(\"Statik (töğridan-töğri çaqiruv):\\n\");\n    for (int i = 0; i < 2; i++) { printf(\"  %s: \", h[i].nom); umumiy_ovoz(); }\n\n    printf(\"Dinamik (funksiya körsatkiçi orqali):\\n\");\n    for (int i = 0; i < 2; i++) { printf(\"  %s: \", h[i].nom); h[i].ovoz(); }\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nclass A {                 // virtual YÖQ\npublic:\n    void ovoz() const { cout << \"...\" << endl; }\n};\nclass ItA : public A {\npublic:\n    void ovoz() const { cout << \"Vov!\" << endl; }\n};\n\nclass B {                 // virtual BOR\npublic:\n    virtual void ovoz() const { cout << \"...\" << endl; }\n    virtual ~B() = default;\n};\nclass ItB : public B {\npublic:\n    void ovoz() const override { cout << \"Vov!\" << endl; }\n};\n\nint main() {\n    ItA it1;\n    ItB it2;\n    A &a = it1;           // asos havolasi orqali\n    B &b = it2;\n\n    cout << \"virtual siz:  \"; a.ovoz();   // asos versiyasi — \"...\"\n    cout << \"virtual bilan: \"; b.ovoz();  // haqiqiy tur versiyasi — \"Vov!\"\n    return 0;\n}",
                        "explanation": [
                            "Ikkala holatda ham obyekt — It, lekin u asos klass havolasi (`A&`, `B&`) orqali çaqirilmoqda.",
                            "`virtual` yöq bölsa, kompilyator havola turiga (A) qaraydi — \"...\" çiqadi (statik boğlaniş).",
                            "`virtual` bölsa, dastur işlayotganda obyektning haqiqiy turi (ItB) aniqlanadi — \"Vov!\" (dinamik boğlaniş).",
                            "C da xuddi şu farq: oddiy funksiya çaqiruvi va funksiya körsatkiçi orqali çaqiruv."
                        ],
                        "terminalOutput": "Statik (töğridan-töğri çaqiruv):\n  It: ...\n  Mushuk: ...\nDinamik (funksiya körsatkiçi orqali):\n  It: Vov!\n  Mushuk: Miyov!",
                        "terminalOutputCpp": "virtual siz:  ...\nvirtual bilan: Vov!"
                    },
                    {
                        "name": "3-Misol: virtual destruktor nima uçun kerak",
                        "desc": "Asos körsatkiçi orqali `delete` qilinganda hosila destruktori ham işlaşi kerak.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n\n/* C da obyektni \"öçiriş\" funksiyasi ham körsatkiç sifatida saqlanadi */\ntypedef struct Resurs {\n    void (*yoq_qil)(struct Resurs *self);\n    int *bufer;\n} Resurs;\n\nvoid fayl_resurs_yoq_qil(Resurs *r) {\n    printf(\"Fayl bufer qaytarildi\\n\");\n    free(r->bufer);\n    printf(\"Resurs öçirildi\\n\");\n    free(r);\n}\n\nResurs *fayl_resurs_yarat(void) {\n    Resurs *r = malloc(sizeof(Resurs));\n    r->bufer = malloc(1024 * sizeof(int));\n    r->yoq_qil = fayl_resurs_yoq_qil;\n    printf(\"Fayl resurs yaratildi\\n\");\n    return r;\n}\n\nint main() {\n    Resurs *r = fayl_resurs_yarat();\n    r->yoq_qil(r);            /* töğri \"destruktor\" çaqiriladi */\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\nusing namespace std;\n\nclass Resurs {\npublic:\n    virtual ~Resurs() { cout << \"Resurs öçirildi\" << endl; }   // virtual!\n};\n\nclass FaylResurs : public Resurs {\n    int *bufer;\npublic:\n    FaylResurs() : bufer(new int[1024]) { cout << \"Fayl resurs yaratildi\" << endl; }\n    ~FaylResurs() override {\n        delete[] bufer;\n        cout << \"Fayl bufer qaytarildi\" << endl;\n    }\n};\n\nint main() {\n    Resurs *r = new FaylResurs();   // asos körsatkiçi\n    delete r;                       // virtual bölgani uçun avval ~FaylResurs, keyin ~Resurs\n    return 0;\n}",
                        "explanation": [
                            "`Resurs *r = new FaylResurs();` — obyekt hosila turida, körsatkiç esa asos turida.",
                            "Destruktor `virtual` bölgani uçun `delete r` avval `~FaylResurs` ni (bufer qaytariladi), keyin `~Resurs` ni çaqiradi.",
                            "`virtual` olib taşlansa, faqat `~Resurs` işlaydi va 4 KB bufer oqib ketadi.",
                            "Qoida: klassda kamida bitta virtual metod bölsa, destruktor ham virtual bölsin."
                        ],
                        "terminalOutput": "Fayl resurs yaratildi\nFayl bufer qaytarildi\nResurs öçirildi"
                    }
                ],
                "pitfalls": [
                    "`virtual` yozilmasa, `Shakl *s = new Doira; s->yuza();` asos versiyasini çaqiradi — xato natija, lekin kompilyator jim turadi.",
                    "Obyektni qiymat böyiça (`Shakl s = doira;`) nusxalaş hosila qismini kesib taşlaydi (slicing) — körsatkiç yoki havola işlating."
                ],
                "theory": {
                    "formula": "class Shakl { public: virtual double yuza() const = 0; virtual ~Shakl() = default; };\nclass Doira : public Shakl { double yuza() const override { ... } };",
                    "points": [
                        "`virtual` metod asos klass körsatkiçi/havolasi orqali çaqirilganda ham obyektning haqiqiy turidagi versiya işlaydi (dinamik boğlaniş).",
                        "`override` kalit sözi — \"bu metod asos klassdagi virtual metodni almaştiradi\" degan kafolat; nomi yoki parametri xato bölsa, kompilyator xabar beradi.",
                        "`virtual ... = 0;` — sof virtual (pure virtual) metod. Bunday metodi bor klass abstrakt böladi: undan obyekt yaratib bölmaydi, faqat meros olinadi.",
                        "Asos klass körsatkiçi orqali `delete` qilinadigan bölsa, destruktor `virtual` bölişi şart, aks holda hosila destruktori çaqirilmaydi.",
                        "Ički tomonda: har bir klassda virtual funksiyalar jadvali (vtable), har bir obyektda unga körsatkiç bor.",
                        "C da taqlid: strukturada funksiya körsatkiçi saqlanadi: `double (*yuza)(const void *self);` — bu aynan qölda yasalgan vtable."
                    ]
                }
            }
        ]
    },
    {
        "id": "module_21",
        "num": 21,
        "title": {
            "uz": "21. C++ imkoniyatlari: Overloading, Şablonlar va STL"
        },
        "shortTitle": {
            "uz": "21. Şablonlar & STL"
        },
        "icon": "🧰",
        "subtopics": [
            {
                "id": "sub_21_1",
                "title": {
                    "uz": "Funksiya va operatorlarni qayta yuklaş (overloading)"
                },
                "desc": {
                    "uz": "C++ da bir xil nomli bir neçta funksiya parametrlari farq qilsa, yonma-yon yaşay oladi. Operatorlar (`+`, `==`, `<<`) ham özimizning klasslarimiz uçun qayta aniqlanadi. C da har bir variantga alohida nom beriladi."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? `k1 + k2` deb kasrlarni qöşiş `kasr_qosh(k1, k2)` dan ança tabiiy. `cout << k` bilan istalgan obyektni çop etiş mumkin bölsa, kod matematik formulaga öxşab qoladi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Bir xil nomli funksiyalar (function overloading)",
                        "desc": "`maks` uç xil körinişda.",
                        "codeC": "#include <stdio.h>\n\n/* C da bir xil nom ikki marta bölmaydi — har biriga alohida nom */\nint    maks_int(int a, int b)            { return a > b ? a : b; }\ndouble maks_double(double a, double b)   { return a > b ? a : b; }\nint    maks3_int(int a, int b, int c)    { return maks_int(maks_int(a, b), c); }\n\nint main() {\n    printf(\"maks_int(3, 7) = %d\\n\", maks_int(3, 7));\n    printf(\"maks_double(2.5, 1.5) = %.1f\\n\", maks_double(2.5, 1.5));\n    printf(\"maks3_int(4, 9, 6) = %d\\n\", maks3_int(4, 9, 6));\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint    maks(int a, int b)            { return a > b ? a : b; }\ndouble maks(double a, double b)      { return a > b ? a : b; }\nint    maks(int a, int b, int c)     { return maks(maks(a, b), c); }\nstring maks(const string &a, const string &b) { return a > b ? a : b; }   // alifbo böyiça\n\nint main() {\n    cout << \"maks(3, 7) = \" << maks(3, 7) << endl;\n    cout << \"maks(2.5, 1.5) = \" << maks(2.5, 1.5) << endl;\n    cout << \"maks(4, 9, 6) = \" << maks(4, 9, 6) << endl;\n    cout << \"maks(\\\"olma\\\", \\\"anor\\\") = \" << maks(string(\"olma\"), string(\"anor\")) << endl;\n    return 0;\n}",
                        "explanation": [
                            "C++ da tört xil `maks` bor — farqi parametrlar turida va sonida.",
                            "Kompilyator `maks(3, 7)` uçun int versiyani, `maks(2.5, 1.5)` uçun double versiyani tanlaydi.",
                            "string uçun `>` alifbo tartibida soliştiradi: \"olma\" > \"anor\".",
                            "C da bu imkoniyat yöq, şuning uçun nomga tur qöşiladi: `maks_int`, `maks_double`."
                        ],
                        "terminalOutput": "maks_int(3, 7) = 7\nmaks_double(2.5, 1.5) = 2.5\nmaks3_int(4, 9, 6) = 9",
                        "terminalOutputCpp": "maks(3, 7) = 7\nmaks(2.5, 1.5) = 2.5\nmaks(4, 9, 6) = 9\nmaks(\"olma\", \"anor\") = olma"
                    },
                    {
                        "name": "2-Misol: Kasr klassi — operator+ va operator<<",
                        "desc": "Kasrlarni oddiy sonlar kabi qöşamiz va çop etamiz.",
                        "codeC": "#include <stdio.h>\n\ntypedef struct { int sur, mahraj; } Kasr;\n\nint ekub(int a, int b) { return b == 0 ? a : ekub(b, a % b); }\n\nKasr kasr_yarat(int s, int m) {\n    int g = ekub(s, m);\n    Kasr k = { s / g, m / g };\n    return k;\n}\nKasr kasr_qosh(Kasr a, Kasr b)   { return kasr_yarat(a.sur * b.mahraj + b.sur * a.mahraj, a.mahraj * b.mahraj); }\nKasr kasr_kopayt(Kasr a, Kasr b) { return kasr_yarat(a.sur * b.sur, a.mahraj * b.mahraj); }\nvoid kasr_chop(Kasr k)           { printf(\"%d/%d\", k.sur, k.mahraj); }\n\nint main() {\n    Kasr a = kasr_yarat(1, 2), b = kasr_yarat(1, 3);\n    kasr_chop(a); printf(\" + \"); kasr_chop(b); printf(\" = \"); kasr_chop(kasr_qosh(a, b)); printf(\"\\n\");\n    kasr_chop(a); printf(\" * \"); kasr_chop(b); printf(\" = \"); kasr_chop(kasr_kopayt(a, b)); printf(\"\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <numeric>     // gcd\nusing namespace std;\n\nclass Kasr {\n    int sur, mahraj;\npublic:\n    Kasr(int s, int m = 1) {\n        int g = gcd(s, m);\n        sur = s / g;\n        mahraj = m / g;\n    }\n    Kasr operator+(const Kasr &b) const { return Kasr(sur * b.mahraj + b.sur * mahraj, mahraj * b.mahraj); }\n    Kasr operator*(const Kasr &b) const { return Kasr(sur * b.sur, mahraj * b.mahraj); }\n    bool operator==(const Kasr &b) const { return sur == b.sur && mahraj == b.mahraj; }\n\n    friend ostream &operator<<(ostream &os, const Kasr &k) {    // cout << k\n        return os << k.sur << \"/\" << k.mahraj;\n    }\n};\n\nint main() {\n    Kasr a(1, 2), b(1, 3);\n    cout << a << \" + \" << b << \" = \" << a + b << endl;\n    cout << a << \" * \" << b << \" = \" << a * b << endl;\n    cout << boolalpha << \"2/4 == 1/2 ? \" << (Kasr(2, 4) == a) << endl;\n    return 0;\n}",
                        "explanation": [
                            "Konstruktor kasrni darhol qisqartiradi: EKUB ga böliş orqali 2/4 → 1/2.",
                            "`operator+` va `operator*` — endi `a + b`, `a * b` deb yoziş mumkin.",
                            "`friend ostream &operator<<` — `cout << a` işlaşi uçun; `os` qaytgani uçun zanjir davom etadi.",
                            "C da xuddi şu hisob `kasr_qosh(a, b)` kabi funksiya çaqiruvlari bilan bajariladi — işlaydi, lekin öqiş qiyinroq."
                        ],
                        "terminalOutput": "1/2 + 1/3 = 5/6\n1/2 * 1/3 = 1/6",
                        "terminalOutputCpp": "1/2 + 1/3 = 5/6\n1/2 * 1/3 = 1/6\n2/4 == 1/2 ? true"
                    },
                    {
                        "name": "3-Misol: Taqqoslaş operatorlari va saralaş",
                        "desc": "`operator<` bölsa, `sort` özimizning obyektlarimizni ham saralay oladi.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int soat, daqiqa; } Vaqt;\n\nint vaqt_cmp(const void *x, const void *y) {          /* qsort uçun soliştiruvçi */\n    const Vaqt *a = x, *b = y;\n    return (a->soat * 60 + a->daqiqa) - (b->soat * 60 + b->daqiqa);\n}\n\nint main() {\n    Vaqt darslar[] = { {14, 0}, {8, 30}, {11, 15}, {9, 50} };\n    int n = 4;\n    qsort(darslar, n, sizeof(Vaqt), vaqt_cmp);\n    printf(\"Dars jadvali: \");\n    for (int i = 0; i < n; i++) printf(\"%02d:%02d \", darslar[i].soat, darslar[i].daqiqa);\n    printf(\"\\n\");\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\n#include <algorithm>\n#include <vector>\nusing namespace std;\n\nstruct Vaqt {\n    int soat, daqiqa;\n    int jami() const { return soat * 60 + daqiqa; }\n    bool operator<(const Vaqt &b) const { return jami() < b.jami(); }\n};\n\nostream &operator<<(ostream &os, const Vaqt &v) {\n    return os << setfill('0') << setw(2) << v.soat << \":\" << setw(2) << v.daqiqa;\n}\n\nint main() {\n    vector<Vaqt> darslar = { {14, 0}, {8, 30}, {11, 15}, {9, 50} };\n    sort(darslar.begin(), darslar.end());      // operator< işlatiladi\n    cout << \"Dars jadvali: \";\n    for (const auto &v : darslar) cout << v << \" \";\n    cout << endl;\n    cout << \"Eng erta: \" << *min_element(darslar.begin(), darslar.end()) << endl;\n    return 0;\n}",
                        "explanation": [
                            "C da `qsort` ga soliştiruvçi funksiya körsatkiçi beriladi: manfiy, 0 yoki musbat qaytaradi.",
                            "C++ da `operator<` yozilsa, `sort` va `min_element` uni özi topib işlatadi.",
                            "Vaqtlar daqiqalarga aylantirib soliştiriladi: 8:30 = 510, 9:50 = 590.",
                            "`setfill('0') << setw(2)` — 8 ni 08 kabi ikki xonali çiqaradi."
                        ],
                        "terminalOutput": "Dars jadvali: 08:30 09:50 11:15 14:00",
                        "terminalOutputCpp": "Dars jadvali: 08:30 09:50 11:15 14:00\nEng erta: 08:30"
                    }
                ],
                "pitfalls": [
                    "`maks(3, 4.5)` — int va double aralaş bölsa, kompilyator qaysi versiyani tanlaşni bilmay \"ambiguous\" xatosini beradi.",
                    "`operator<<` ni klass metodi qilib yoziş noqulay (`k << cout` bölib qoladi) — uni oddiy (yoki friend) funksiya qiling."
                ],
                "theory": {
                    "formula": "int maks(int a, int b);   double maks(double a, double b);\nKasr operator+(const Kasr &a, const Kasr &b);\nostream &operator<<(ostream &os, const Kasr &k);",
                    "points": [
                        "Funksiya yuklaş: nomi bir xil, parametrlar soni yoki turi har xil. Kompilyator argumentlarga qarab kerakli versiyani tanlaydi.",
                        "Faqat qaytariş turi bilan farqlanadigan funksiyalarni yuklab bölmaydi.",
                        "Operator yuklaş: `operator+`, `operator==`, `operator<` va boşqalar oddiy funksiya kabi yoziladi.",
                        "`ostream &operator<<(ostream &os, const T &x)` — obyektni `cout << x` bilan çiqariş; `os` ni qaytariş zanjir (`cout << a << b`) uçun kerak.",
                        "Operator ma'nosini saqlang: `+` qöşişga öxşaş iş qilsin, kutilmagan narsa emas.",
                        "C da yuklaş yöq: `maks_int`, `maks_double` kabi alohida nomlar işlatiladi (C11 da `_Generic` bor, lekin u keyingi standart)."
                    ]
                }
            },
            {
                "id": "sub_21_2",
                "title": {
                    "uz": "Şablonlar (templates) va STL: vector, string, map, algoritmlar"
                },
                "desc": {
                    "uz": "Şablon (`template`) — bitta kodni istalgan tur uçun işlataş imkoni. STL (Standard Template Library) — şablonlar asosida yozilgan tayyor konteynerlar (`vector`, `map`, `set`) va algoritmlar (`sort`, `find`, `accumulate`)."
                },
                "whyNeeded": {
                    "uz": "Nima uçun kerak? int, double va string uçun bir xil saralaş funksiyasini uç marta yozmaslik uçun. Amaliyotda C++ dasturçilari massiv örniga `vector`, luğat uçun `map` işlatadi — bu tez, xavfsiz va xotirani özi boşqaradi."
                },
                "examples": [
                    {
                        "name": "1-Misol: Şablon funksiya va şablon klass",
                        "desc": "Bitta kod — har xil turlar uçun.",
                        "codeC": "#include <stdio.h>\n\n/* C da şablon yöq. Eng yaqin muqobili — makros (tur tekşirilmaydi!) */\n#define KATTASI(a, b) ((a) > (b) ? (a) : (b))\n\n/* Har bir tur uçun alohida struct kerak bölardi */\ntypedef struct { int a, b; } JuftlikInt;\ntypedef struct { double a, b; } JuftlikDouble;\n\nint main() {\n    printf(\"KATTASI(3, 8) = %d\\n\", KATTASI(3, 8));\n    printf(\"KATTASI(2.5, 1.2) = %.1f\\n\", KATTASI(2.5, 1.2));\n    printf(\"KATTASI('a', 'z') = %c\\n\", KATTASI('a', 'z'));\n\n    JuftlikInt p = {4, 9};\n    JuftlikDouble q = {1.5, 0.5};\n    printf(\"JuftlikInt yiğindi: %d\\n\", p.a + p.b);\n    printf(\"JuftlikDouble yiğindi: %.1f\\n\", q.a + q.b);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\ntemplate <typename T>\nT kattasi(T a, T b) {                 // istalgan tur uçun bitta funksiya\n    return a > b ? a : b;\n}\n\ntemplate <typename T>\nclass Juftlik {                       // istalgan tur uçun bitta klass\n    T a, b;\npublic:\n    Juftlik(T x, T y) : a(x), b(y) {}\n    T yigindi() const { return a + b; }\n};\n\nint main() {\n    cout << \"kattasi(3, 8) = \" << kattasi(3, 8) << endl;\n    cout << \"kattasi(2.5, 1.2) = \" << kattasi(2.5, 1.2) << endl;\n    cout << \"kattasi('a', 'z') = \" << kattasi('a', 'z') << endl;\n    cout << \"kattasi<string> = \" << kattasi<string>(\"olma\", \"behi\") << endl;\n\n    Juftlik<int> p(4, 9);\n    Juftlik<double> q(1.5, 0.5);\n    Juftlik<string> s(\"Salom, \", \"dunyo\");\n    cout << \"Juftlik<int> yiğindi: \" << p.yigindi() << endl;\n    cout << \"Juftlik<double> yiğindi: \" << q.yigindi() << endl;\n    cout << \"Juftlik<string> yiğindi: \" << s.yigindi() << endl;\n    return 0;\n}",
                        "explanation": [
                            "`template <typename T>` — T hozirça noma'lum tur; çaqirilganda kompilyator uni aniqlaydi.",
                            "`kattasi(3, 8)` uçun int, `kattasi(2.5, 1.2)` uçun double versiya avtomatik yasaladi.",
                            "`Juftlik<string>` uçun `+` — satrlarni ulaydi, şuning uçun \"Salom, dunyo\" çiqadi.",
                            "C dagi makros ham işlaydi, lekin turni tekşirmaydi va `KATTASI(i++, j)` kabi holatlarda xato beradi."
                        ],
                        "terminalOutput": "KATTASI(3, 8) = 8\nKATTASI(2.5, 1.2) = 2.5\nKATTASI('a', 'z') = z\nJuftlikInt yiğindi: 13\nJuftlikDouble yiğindi: 2.0",
                        "terminalOutputCpp": "kattasi(3, 8) = 8\nkattasi(2.5, 1.2) = 2.5\nkattasi('a', 'z') = z\nkattasi<string> = olma\nJuftlik<int> yiğindi: 13\nJuftlik<double> yiğindi: 2\nJuftlik<string> yiğindi: Salom, dunyo"
                    },
                    {
                        "name": "2-Misol: vector va algoritmlar — sort, accumulate, find, count",
                        "desc": "Massiv bilan qölda qilinadigan işlarni bir qatorda bajaramiz.",
                        "codeC": "#include <stdio.h>\n#include <stdlib.h>\n\nint int_cmp(const void *a, const void *b) { return *(const int *)a - *(const int *)b; }\n\nint main() {\n    int a[] = {42, 7, 19, 88, 7, 63, 25};\n    int n = sizeof(a) / sizeof(a[0]);\n\n    qsort(a, n, sizeof(int), int_cmp);          /* saralaş */\n    printf(\"Saralangan: \");\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n\n    int s = 0, yettilar = 0, joy = -1;\n    for (int i = 0; i < n; i++) {\n        s += a[i];                               /* yiğindi */\n        if (a[i] == 7) yettilar++;               /* sanaş */\n        if (a[i] == 63 && joy < 0) joy = i;      /* qidiriş */\n    }\n    printf(\"\\nYiğindi: %d\\n7 lar soni: %d\\n63 indeksi: %d\\n\", s, yettilar, joy);\n    printf(\"Min: %d, Max: %d\\n\", a[0], a[n - 1]);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\nusing namespace std;\n\nint main() {\n    vector<int> a = {42, 7, 19, 88, 7, 63, 25};\n\n    sort(a.begin(), a.end());\n    cout << \"Saralangan: \";\n    for (int x : a) cout << x << \" \";\n\n    int s = accumulate(a.begin(), a.end(), 0);\n    int yettilar = count(a.begin(), a.end(), 7);\n    auto it = find(a.begin(), a.end(), 63);\n\n    cout << \"\\nYiğindi: \" << s << endl;\n    cout << \"7 lar soni: \" << yettilar << endl;\n    cout << \"63 indeksi: \" << (it - a.begin()) << endl;\n    cout << \"Min: \" << *min_element(a.begin(), a.end())\n         << \", Max: \" << *max_element(a.begin(), a.end()) << endl;\n    return 0;\n}",
                        "explanation": [
                            "`sort(a.begin(), a.end())` — butun vektorni saralaydi; C da buning uçun `qsort` va soliştiruvçi funksiya kerak.",
                            "`accumulate(..., 0)` — yiğindi; oxirgi argument boşlanğiç qiymat.",
                            "`find` topilgan elementga iterator qaytaradi; `it - a.begin()` uni indeksga aylantiradi.",
                            "Natija ikkala tilda bir xil, lekin C++ da har bir amal tayyor, sinalgan algoritm."
                        ],
                        "terminalOutput": "Saralangan: 7 7 19 25 42 63 88\nYiğindi: 251\n7 lar soni: 2\n63 indeksi: 5\nMin: 7, Max: 88"
                    },
                    {
                        "name": "3-Misol: map — sözlarning neçta marta uçraşini sanaş",
                        "desc": "Kalit-qiymat luğati: söz → soni.",
                        "codeC": "#include <stdio.h>\n#include <string.h>\n\ntypedef struct { char soz[20]; int soni; } Juft;\n\nint main() {\n    const char *matn[] = {\"olma\", \"nok\", \"olma\", \"uzum\", \"nok\", \"olma\", \"anor\"};\n    int n = 7;\n    Juft lugat[10];\n    int k = 0;\n\n    for (int i = 0; i < n; i++) {\n        int j;\n        for (j = 0; j < k; j++)                       /* bor-yöqligini qölda qidiramiz */\n            if (strcmp(lugat[j].soz, matn[i]) == 0) break;\n        if (j == k) { strcpy(lugat[k].soz, matn[i]); lugat[k].soni = 0; k++; }\n        lugat[j].soni++;\n    }\n\n    /* alifbo tartibida çiqariş uçun oddiy saralaş */\n    for (int a = 0; a < k; a++)\n        for (int b = a + 1; b < k; b++)\n            if (strcmp(lugat[a].soz, lugat[b].soz) > 0) { Juft t = lugat[a]; lugat[a] = lugat[b]; lugat[b] = t; }\n\n    for (int i = 0; i < k; i++) printf(\"%-5s: %d\\n\", lugat[i].soz, lugat[i].soni);\n    return 0;\n}",
                        "codeCpp": "#include <iostream>\n#include <iomanip>\n#include <map>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<string> matn = {\"olma\", \"nok\", \"olma\", \"uzum\", \"nok\", \"olma\", \"anor\"};\n    map<string, int> lugat;               // kalitlar avtomatik saralanadi\n\n    for (const string &s : matn)\n        lugat[s]++;                       // yöq bölsa 0 bilan qöşiladi, söng +1\n\n    for (const auto &[soz, soni] : lugat)\n        cout << left << setw(5) << soz << \": \" << soni << endl;\n\n    cout << \"\\\"olma\\\" bormi? \" << (lugat.count(\"olma\") ? \"ha\" : \"yöq\") << endl;\n    cout << \"\\\"behi\\\" bormi? \" << (lugat.count(\"behi\") ? \"ha\" : \"yöq\") << endl;\n    return 0;\n}",
                        "explanation": [
                            "`map<string, int>` — har bir sözga (kalit) bitta son (qiymat) mos keladi.",
                            "`lugat[s]++` — söz birinçi uçrasa 0 bilan yaratiladi va 1 böladi, keyin oşib boradi.",
                            "`map` kalitlarni doim saralangan holda saqlaydi — alohida saralaş kerak emas.",
                            "C da xuddi şu iş uçun qidiriş sikli, `strcmp` va qölda saralaş yozişga töğri keldi — STL ning foydasi şunda."
                        ],
                        "terminalOutput": "anor : 1\nnok  : 2\nolma : 3\nuzum : 1",
                        "terminalOutputCpp": "anor : 1\nnok  : 2\nolma : 3\nuzum : 1\n\"olma\" bormi? ha\n\"behi\" bormi? yöq"
                    }
                ],
                "pitfalls": [
                    "`map` da mavjud bölmagan kalitga `m[\"x\"]` deb murojaat qilinsa, u avtomatik 0 qiymat bilan qöşiladi — faqat tekşiriş uçun `m.count(\"x\")` yoki `m.find` işlating.",
                    "`vector` ga element qöşilganda eski iteratorlar va körsatkiçlar yaroqsiz bölişi mumkin."
                ],
                "theory": {
                    "formula": "template <typename T> T kattasi(T a, T b) { return a > b ? a : b; }\nvector<int> v;  map<string, int> m;  sort(v.begin(), v.end());",
                    "points": [
                        "`template <typename T>` — T ning örniga kompilyator kerakli turni (int, double, string...) qöyib, alohida funksiya yasaydi.",
                        "Klass ham şablon bölişi mumkin: `template <typename T> class Juftlik { T a, b; };` va `Juftlik<int>`.",
                        "`vector<T>` — dinamik massiv; `string` — matn; `map<K, V>` — kalit böyiça saralangan luğat; `set<T>` — takrorlanmaydigan elementlar.",
                        "Iterator — konteyner elementlari böyiça yuruvçi \"körsatkiç\": `v.begin()`, `v.end()`.",
                        "`<algorithm>`: `sort`, `find`, `count`, `reverse`, `min_element`; `<numeric>`: `accumulate` (yiğindi).",
                        "C da şablon yöq: umumiy kod `void*` va `sizeof` (masalan `qsort`) yoki makroslar (`#define MAX(a,b)`) bilan yoziladi — tur tekşiruvisiz va xavfliroq."
                    ]
                }
            }
        ]
    }
];
