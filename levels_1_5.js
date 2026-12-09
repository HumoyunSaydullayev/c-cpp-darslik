// LEVELS 1 - 5 DATA

const levels_1_5 = [
  {
    "id": 1,
    "moduleId": "module_01",
    "title": "1-Bosqiç: Sanoq sistemalari & Binar olam",
    "desc": "O'nlik, ikkilik, sakkizlik va 16-lik sanoq sistemalari, format prefikslari.",
    "icon": "🔢",
    "requiredXp": 0,
    "questions": {
      "c": [
        {
          "type": "predict_output",
          "q": "C tilida uşbu kod ekranga nima çiqaradi?",
          "code": "#include <stdio.h>\nint main() {\n    int a = 0x1F;\n    printf(\"%d\", a);\n    return 0;\n}",
          "options": [
            "31",
            "15",
            "32",
            "16"
          ],
          "answer": 0,
          "explanation": "0x1F bu 16-lik son: 1*16 + 15 = 31. %d formati uni 10-likda çiqaradi."
        },
        {
          "type": "predict_output",
          "q": "C tilida 8-lik sonning ekranga çiqişi qanday böladi?",
          "code": "#include <stdio.h>\nint main() {\n    int x = 052;\n    printf(\"%d\", x);\n    return 0;\n}",
          "options": [
            "52",
            "40",
            "42",
            "10"
          ],
          "answer": 2,
          "explanation": "Boşida '0' bölgani uçun bu 8-lik son: 5*8 + 2 = 42."
        },
        {
          "type": "multiple_choice",
          "q": "C tilida sonni 16-lik (katta harflarda) çiqariş formati qaysi?",
          "code": "int n = 42;\nprintf(\"___\", n); // 2A",
          "options": [
            "%x",
            "%X",
            "%o",
            "%d"
          ],
          "answer": 1,
          "explanation": "%X katta harflar bilan (2A), %x esa kiçik harflar bilan (2a) çiqaradi."
        },
        {
          "type": "multiple_choice",
          "q": "C tilida 8-lik (Octal) format spetsifikatori qaysi?",
          "code": "printf(\"___\", 64);",
          "options": [
            "%x",
            "%d",
            "%u",
            "%o"
          ],
          "answer": 3,
          "explanation": "%o sakkizlik (octal) sanoq sistemasidagi sonlarni çop etiş uçun xizmat qiladi."
        },
        {
          "type": "predict_output",
          "q": "Quyidagi C kodidagi xatolik sababi nima?",
          "code": "int a = 089;",
          "options": [
            "Nol qöyiş taqiqlangan",
            "a özgaruvçisi float bölişi kerak",
            "8-lik sanoq sistemasida 8 va 9 raqamlari mavjud emas",
            "Xato yöq"
          ],
          "answer": 2,
          "explanation": "Son '0' bilan boşlanganda 8-lik deb qaraladi, 8-likda esa faqat 0 dan 7 gaça raqamlar bölişi mumkin."
        },
        {
          "type": "multiple_choice",
          "q": "10-likdagi 13 soni ikkilik sanoq sistemasida qanday ifodalanadi?",
          "code": "// 13 = 8 + 4 + 1",
          "options": [
            "1101",
            "1110",
            "1011",
            "1001"
          ],
          "answer": 0,
          "explanation": "13 ni 2 ga bölib qoldiqlarni yozsak: 1101 böladi (8 + 4 + 1 = 13)."
        },
        {
          "type": "predict_output",
          "q": "Uşbu kod ekranga nima çiqaradi?",
          "code": "int n = 0x10;\nprintf(\"%d\", n);",
          "options": [
            "10",
            "8",
            "20",
            "16"
          ],
          "answer": 3,
          "explanation": "0x10 bu 16-likda 1*16 + 0 = 16 ga teng."
        },
        {
          "type": "multiple_choice",
          "q": "C tilida 1 bayt xotira neça bitga teng deb standartlaştirilgan?",
          "code": "sizeof(char); // 1 bayt",
          "options": [
            "4 bit",
            "8 bit",
            "16 bit",
            "32 bit"
          ],
          "answer": 1,
          "explanation": "1 bayt har doim 8 bitga teng (CHAR_BIT = 8)."
        },
        {
          "type": "predict_output",
          "q": "Quyidagi kod natijasini toping:",
          "code": "int a = 0x2A;\nprintf(\"%o\", a);",
          "options": [
            "52",
            "10",
            "2A",
            "42"
          ],
          "answer": 0,
          "explanation": "0x2A = 42 (10-likda). 42 soni 8-likda: 42 = 5*8 + 2 bölib '52' böladi."
        },
        {
          "type": "multiple_choice",
          "q": "C tilida 16-lik (Hexadecimal) son qaysi prefiks bilan belgilanadi?",
          "code": "int son = ___FF; // 255 soni",
          "options": [
            "#",
            "0b",
            "0x",
            "0o"
          ],
          "answer": 2,
          "explanation": "C tilida 16-lik (hexadecimal) sonlar '0x' yoki '0X' prefiksi bilan yoziladi. 0xFF = 255."
        }
      ],
      "cpp": [
        {
          "type": "predict_output",
          "q": "C++ da oqim manipulyatori natijasi nima böladi?",
          "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int n = 42;\n    cout << hex << n;\n    return 0;\n}",
          "options": [
            "52",
            "2a",
            "42",
            "2A"
          ],
          "answer": 1,
          "explanation": "std::hex manipulyatori keyingi chiqadigan sonlarni 16-likda (kichik harfda) chiqaradi: 2a."
        },
        {
          "type": "predict_output",
          "q": "C++ da oct manipulyatori ta'siri qanday?",
          "code": "int a = 42;\ncout << oct << a;",
          "options": [
            "42",
            "64",
            "2A",
            "52"
          ],
          "answer": 3,
          "explanation": "42 soni 8-likda 52 böladi (5*8 + 2 = 42)."
        },
        {
          "type": "predict_output",
          "q": "Ikkilik sonlar bilan bit amali ekranga nima çiqaradi?",
          "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 0b1010; // 10\n    int b = 0b0101; // 5\n    cout << (a + b);\n    return 0;\n}",
          "options": [
            "15",
            "10",
            "5",
            "150"
          ],
          "answer": 0,
          "explanation": "0b1010 bu 10-likda 10, 0b0101 esa 5 ga teng. 10 + 5 = 15."
        },
        {
          "type": "predict_output",
          "q": "Quyidagi C++ kodi natijasi nima?",
          "code": "int x = 0b1111;\ncout << x;",
          "options": [
            "8",
            "16",
            "15",
            "1111"
          ],
          "answer": 2,
          "explanation": "0b1111 = 8 + 4 + 2 + 1 = 15."
        },
        {
          "type": "predict_output",
          "q": "Hex manipulyatoridan keyin dec qöyilsa nima böladi?",
          "code": "cout << hex << 16 << \" \" << dec << 16;",
          "options": [
            "16 10",
            "16 16",
            "10 10",
            "10 16"
          ],
          "answer": 3,
          "explanation": "16 soni 16-likda '10', dec qöyilgaç yana 10-likda '16' çiqadi."
        },
        {
          "type": "multiple_choice",
          "q": "C++ da sonlarni 8-bitli ikkilik körinişda çop etiş uçun qaysi sinf işlatiladi?",
          "code": "#include <___>\nbitset<8> b(5);",
          "options": [
            "<binary>",
            "<bitset>",
            "<string>",
            "<vector>"
          ],
          "answer": 1,
          "explanation": "C++ standart kutubxonasidagi `<bitset>` sinfi sonlarni bitlar ko'rinishida formatlash uchun xizmat qiladi."
        },
        {
          "type": "predict_output",
          "q": "std::uppercase manipulyatori ta'siri:",
          "code": "cout << uppercase << hex << 255;",
          "options": [
            "FF",
            "255",
            "ff",
            "XFF"
          ],
          "answer": 0,
          "explanation": "uppercase manipulyatori 16-lik harflarni katta qilib çop etadi: 'FF'."
        },
        {
          "type": "predict_output",
          "q": "Uşbu kod ekranga nima çiqaradi?",
          "code": "cout << (0b1000 >> 1);",
          "options": [
            "8",
            "16",
            "4",
            "2"
          ],
          "answer": 2,
          "explanation": "0b1000 = 8. Öngga 1 bit suriş uni 2 ga böladi: 8 / 2 = 4."
        },
        {
          "type": "predict_output",
          "q": "C++ oqim manipulyatorlari bilan 10-likka qaytiş kodi natijasi:",
          "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << hex << 26 << \" \" << dec << 26;\n    return 0;\n}",
          "options": [
            "26 26",
            "1a 26",
            "1a 1a",
            "26 1a"
          ],
          "answer": 1,
          "explanation": "hex manipulyatori 26 ni 16-likda ('1a') çiqaradi. dec manipulyatori oqimni yana 10-likka qaytarib '26' çiqaradi. Natija: '1a 26'."
        },
        {
          "type": "predict_output",
          "q": "Quyidagi kod natijasini toping:",
          "code": "int a = 0x10 + 0b10;\ncout << a;",
          "options": [
            "16",
            "20",
            "12",
            "18"
          ],
          "answer": 3,
          "explanation": "0x10 = 16, 0b10 = 2. 16 + 2 = 18."
        }
      ],
      "dual": [
        {
          "type": "multiple_choice",
          "q": "C tilidagi printf(\"%x\", n) ning C++ dagi bevosita ekvivalenti qaysi?",
          "options": [
            "cout << oct << n;",
            "cout << bin << n;",
            "cout << hex << n;",
            "cout << n;"
          ],
          "answer": 2,
          "explanation": "C da '%x' format spetsifikatori C++ da 'cout << hex << n' manipulyatoriga to'liq mos keladi.",
          "code": "// C: printf(\"%x\", 255);\n// C++: cout << hex << 255;"
        },
        {
          "type": "multiple_choice",
          "q": "C va C++ da 8-lik (Octal) son qanday e'lon qilinadi?",
          "options": [
            "Son oldiga '0' (nol) qöyiladi",
            "Son oxiriga '8' qöyiladi",
            "Son oldiga 'o' qöyiladi",
            "Son oldiga 'oct' yoziladi"
          ],
          "answer": 0,
          "explanation": "Ikkala tilda ham son oldiga '0' raqami qöyilsa, kompilyator uni 8-lik son deb qabul qiladi (masalan 052).",
          "code": "int octVal = 052; // 8-lik (Octal) son"
        },
        {
          "type": "predict_output",
          "q": "Taqqoslaş: C va C++ da 0x2A soni bir xil qiymatga egami?",
          "code": "// C: int a = 0x2A;\n// C++: int a = 0x2A;\n// a ning 10-likdagi qiymati?",
          "options": [
            "C da 42, C++ da 26",
            "C++ da sintaktik xato",
            "Ikkala tilda ham 28",
            "Ikkala tilda ham 42"
          ],
          "answer": 3,
          "explanation": "16-lik (Hex) sonlar C va C++ da aynan bir xil qoidaga ega: 0x2A = 2*16 + 10 = 42."
        },
        {
          "type": "predict_output",
          "q": "C va C++ da turli sanoq sistemalari qöşilganda qanday natija çiqadi?",
          "code": "int a = 0x14; // 16-lik (20)\nint b = 014;  // 8-lik (12)\nprintf(\"%d\", a + b);",
          "options": [
            "28",
            "32",
            "24",
            "40"
          ],
          "answer": 1,
          "explanation": "0x14 = 1*16 + 4 = 20. 014 = 1*8 + 4 = 12. Ularning yiğindisi: 20 + 12 = 32."
        },
        {
          "type": "predict_output",
          "q": "Uşbu ifoda ikkala tilda qanday natija beradi?",
          "code": "int x = 012 + 0x12;\n// x ning qiymati 10-likda?",
          "options": [
            "28",
            "18",
            "30",
            "24"
          ],
          "answer": 0,
          "explanation": "012 (8-lik) = 1*8 + 2 = 10. 0x12 (16-lik) = 1*16 + 2 = 18. 10 + 18 = 28."
        },
        {
          "type": "multiple_choice",
          "q": "C da format o'zgarishi faqat joriy printf ga tegishli. C++ da 'cout << hex' manipulyatori keyingi chiqishlarga qanday ta'sir qiladi?",
          "options": [
            "Heç narsani özgartirmaydi",
            "Faqat bitta songa ta'sir qiladi",
            "Keyin dec berilmagunça doimiy 16-lik bölib qoladi",
            "Dasturni töxtatadi"
          ],
          "answer": 2,
          "explanation": "C++ da 'hex', 'oct' oqim holatini özgartiradi va keyin 'dec' çaqirilmagunça keyingi barça sonlar öşa tizimda çiqadi!",
          "code": "cout << hex << 15 << \" \" << 16;"
        },
        {
          "type": "predict_output",
          "q": "C da printf(\"%d\", 0x0A) va C++ da cout << 0x0A nima chiqaradi?",
          "options": [
            "16 va 16",
            "10 va 10",
            "0 va 0",
            "A va A"
          ],
          "answer": 1,
          "explanation": "0x0A 16-likda 10 ga teng. Ikkala tilda ham 10-likda 10 çop etiladi.",
          "code": "// C: printf(\"%d\", 0x0A);\n// C++: cout << 0x0A;"
        },
        {
          "type": "multiple_choice",
          "q": "Manfiy sonlarni ikkilikda ifodalaşda C va C++ qaysi arxitektura qoidasiga tayanadi?",
          "options": [
            "Teskari kod",
            "Töğri kod",
            "Tasodifiy kod",
            "Qöşimça kod (Two's complement)"
          ],
          "answer": 3,
          "explanation": "Zamonaviy kompyuterlarda C va C++ manfiy sonlarni Two's complement (qöşimça kod) yordamida ifodalaydi.",
          "code": "int x = -1; // 0xFFFFFFFF (Two's complement)"
        },
        {
          "type": "multiple_choice",
          "q": "C da sanoq sistemalarini kiritish uchun scanf da qaysi formatlar bor?",
          "options": [
            "%d (10), %o (8), %x (16)",
            "%dec, %oct, %hex",
            "Faqat %d",
            "%b, %o, %h"
          ],
          "answer": 0,
          "explanation": "scanf(\"%d\", &a) 10-lik, scanf(\"%o\", &a) 8-lik, scanf(\"%x\", &a) 16-lik kiritishni ta'minlaydi.",
          "code": "int n; scanf(\"%x\", &n); // 16-likda o'qish"
        },
        {
          "type": "predict_output",
          "q": "Ikkala tilda ham 1 baytning eng katta unsigned qiymati 16-likda qanday yoziladi?",
          "options": [
            "0x7F",
            "0xFF",
            "0x100",
            "0xFE"
          ],
          "answer": 1,
          "explanation": "1 bayt = 8 bit. Barça 8 bit bir (1111 1111) bölsa, bu 16-likda 0xFF (255) ga teng böladi.",
          "code": "unsigned char max_byte = ___; // Önlikda: 255"
        }
      ]
    }
  },
  {
    "id": 2,
    "moduleId": "module_02",
    "title": "2-Bosqiç: ASCII & Xotira poydevori",
    "desc": "Bitlar, baytlar, standart ASCII jadvali va bitwise amallar.",
    "icon": "🔤",
    "requiredXp": 40,
    "questions": {
      "c": [
        {
          "type": "predict_output",
          "q": "C tilida uşbu kod ekranga nima çiqaradi?",
          "code": "char ch = 'A';\nprintf(\"%d\", ch);",
          "options": [
            "0",
            "A",
            "97",
            "65"
          ],
          "answer": 3,
          "explanation": "'A' harfining ASCII sonli kodi 65 ga teng."
        },
        {
          "type": "predict_output",
          "q": "C tilida belgini çop etiş formati:",
          "code": "int k = 66;\nprintf(\"%c\", k);",
          "options": [
            "A",
            "B",
            "C",
            "66"
          ],
          "answer": 1,
          "explanation": "%c formati 66 sonini ASCII dagi 'B' harfi sifatida çop etadi."
        },
        {
          "type": "multiple_choice",
          "q": "ASCII jadvalida '0' (nol belgisi) kodi neçaga teng?",
          "options": [
            "1",
            "0",
            "48",
            "32"
          ],
          "answer": 2,
          "explanation": "'0' raqam belgisi kodi 48 ga teng.",
          "code": "char c = '0'; printf(\"%d\", c);"
        },
        {
          "type": "predict_output",
          "q": "C tilida bitwise AND amali: 5 & 3 natijasi nima?",
          "code": "int a = 5;\nint b = 3;\nprintf(\"%d\", a & b);",
          "options": [
            "1",
            "3",
            "0",
            "7"
          ],
          "answer": 0,
          "explanation": "101 & 011 = 001 (önlikda 1)."
        },
        {
          "type": "predict_output",
          "q": "C tilida bitwise OR amali: 5 | 2 natijasi nima?",
          "code": "// 101 | 010",
          "options": [
            "5",
            "7",
            "3",
            "2"
          ],
          "answer": 1,
          "explanation": "101 | 010 = 111 (önlikda 7)."
        },
        {
          "type": "predict_output",
          "q": "C tilida çapga 2 bit suriş amali: 3 << 2",
          "code": "int a = 3 << 2;\nprintf(\"%d\", a);",
          "options": [
            "16",
            "8",
            "6",
            "12"
          ],
          "answer": 3,
          "explanation": "3 << 2 bu 3 * 2^2 = 3 * 4 = 12."
        },
        {
          "type": "predict_output",
          "q": "C tilida öngga 1 bit suriş amali: 16 >> 1",
          "code": "printf(\"%d\", 16 >> 1);",
          "options": [
            "15",
            "4",
            "8",
            "32"
          ],
          "answer": 2,
          "explanation": "16 >> 1 bu 16 / 2 = 8."
        },
        {
          "type": "predict_output",
          "q": "Quyidagi ASCII belgilar ketma-ketligi ekranga nima çiqaradi?",
          "code": "#include <stdio.h>\nint main() {\n    char a = 'A';\n    printf(\"%c %c\", a, a + 32);\n    return 0;\n}",
          "options": [
            "A a",
            "65 97",
            "A A",
            "A B"
          ],
          "answer": 0,
          "explanation": "'A' harfining kodi 65. 65 + 32 = 97 bölib, bu kiçik 'a' harfining kodi hisoblanadi."
        },
        {
          "type": "predict_output",
          "q": "C tilida belgini kiçik harfga aylantiriş amali:",
          "code": "char c = 'B' + 32;\nprintf(\"%c\", c);",
          "options": [
            "C",
            "B",
            "b",
            "c"
          ],
          "answer": 2,
          "explanation": "'B' (66) + 32 = 98 bu kiçik 'b' harfining kodidir."
        },
        {
          "type": "multiple_choice",
          "q": "C tilida xotirada 1 bayt egallaydigan toifa qaysi?",
          "options": [
            "4 bayt",
            "8 bayt",
            "2 bayt",
            "1 bayt"
          ],
          "answer": 3,
          "explanation": "char toifasi C standartiga muvofiq har doim 1 bayt joy oladi.",
          "code": "printf(\"%zu bayt\", sizeof(char));"
        }
      ],
      "cpp": [
        {
          "type": "predict_output",
          "q": "C++ da belgi toifasi va int ötişi:",
          "code": "char ch = 'C';\ncout << (int)ch;",
          "options": [
            "67",
            "3",
            "99",
            "C"
          ],
          "answer": 0,
          "explanation": "'C' harfi ASCII kodi 67 ga teng."
        },
        {
          "type": "predict_output",
          "q": "C++ da belgilarni ayiriş amali:",
          "code": "char c = '7';\ncout << c - '0';",
          "options": [
            "55",
            "0",
            "7",
            "48"
          ],
          "answer": 2,
          "explanation": "'7' (55) - '0' (48) = 7 butun soni hosil böladi."
        },
        {
          "type": "predict_output",
          "q": "C++ da XOR operatori natijasi: 6 ^ 3",
          "code": "cout << (6 ^ 3); // 110 ^ 011",
          "options": [
            "2",
            "5",
            "3",
            "7"
          ],
          "answer": 1,
          "explanation": "110 ^ 011 = 101 (önlikda 5)."
        },
        {
          "type": "predict_output",
          "q": "bool toifasi xotira hajmi C++ da:",
          "code": "cout << sizeof(bool);",
          "options": [
            "8",
            "4",
            "0",
            "1"
          ],
          "answer": 3,
          "explanation": "C++ da bool toifasi xotirada 1 bayt joy egallaydi."
        },
        {
          "type": "predict_output",
          "q": "C++ boolalpha manipulyatori bilan taqqoslaş:",
          "code": "cout << boolalpha << (10 > 5);",
          "options": [
            "1",
            "0",
            "true",
            "TRUE"
          ],
          "answer": 2,
          "explanation": "boolalpha 1 örniga söz körinişida 'true' çop etadi."
        },
        {
          "type": "predict_output",
          "q": "std::bitset orqali bitlarni inkor qilish (~):",
          "code": "bitset<4> b(0b0101);\ncout << ~b;",
          "options": [
            "1010",
            "0101",
            "1111",
            "0000"
          ],
          "answer": 0,
          "explanation": "0101 ning barça bitlari inkor qilinib 1010 ga aylanadi."
        },
        {
          "type": "multiple_choice",
          "q": "C++ da 'A' harfining hajmi sizeof('A') nimaga teng?",
          "options": [
            "8 bayt",
            "2 bayt",
            "4 bayt",
            "1 bayt"
          ],
          "answer": 3,
          "explanation": "C++ da belgili literal char toifasida bo'ladi va sizeof('A') == 1 bayt.",
          "code": "cout << sizeof('A'); // C++ da 'A' char toifasida"
        },
        {
          "type": "predict_output",
          "q": "C++ da katta harfga ötkaziş:",
          "code": "char k = 'd';\ncout << (char)(k - 32);",
          "options": [
            "C",
            "D",
            "d",
            "E"
          ],
          "answer": 1,
          "explanation": "Kiçik 'd' (100) dan 32 ayrilsa 68, ya'ni katta 'D' harfi çiqadi."
        },
        {
          "type": "predict_output",
          "q": "C++ da compound bitwise amal: x &= 3",
          "code": "int x = 6;\nx &= 3;\ncout << x;",
          "options": [
            "2",
            "3",
            "7",
            "6"
          ],
          "answer": 0,
          "explanation": "6 (110) & 3 (011) = 2 (010)."
        },
        {
          "type": "predict_output",
          "q": "C++ da boolalpha manipulyatori va mantiqiy qiymat kodi natijasi:",
          "code": "#include <iostream>\nusing namespace std;\nint main() {\n    bool isActive = (10 != 20);\n    cout << boolalpha << isActive;\n    return 0;\n}",
          "options": [
            "false",
            "1",
            "true",
            "0"
          ],
          "answer": 2,
          "explanation": "10 != 20 şarti rost (true). boolalpha manipulyatori 1 örniga söz körinişida 'true' çop etadi."
        }
      ],
      "dual": [
        {
          "type": "multiple_choice",
          "q": "Qiziqarli farq: sizeof('A') C tilida neçaga, C++ da neçaga teng?",
          "options": [
            "Ikkala tilda ham 1 bayt",
            "C da 4 bayt (int), C++ da 1 bayt (char)",
            "Ikkala tilda ham 4 bayt",
            "C da 1 bayt, C++ da 4 bayt"
          ],
          "answer": 1,
          "explanation": "Klassik C tilida belgili konstantalar 'int' deb qaraladi (4 bayt), C++ da esa qat'iy 'char' (1 bayt) hisoblanadi!",
          "code": "// C: sizeof('A') -> 4 (int)\n// C++: sizeof('A') -> 1 (char)"
        },
        {
          "type": "predict_output",
          "q": "Quyidagi C++ mantiqiy amali ekranga nima çiqaradi?",
          "code": "#include <iostream>\nusing namespace std;\nint main() {\n    bool ok = (10 > 5) && (3 == 3);\n    cout << boolalpha << !ok;\n    return 0;\n}",
          "options": [
            "1",
            "0",
            "true",
            "false"
          ],
          "answer": 3,
          "explanation": "(10 > 5) rost (true), (3 == 3) rost (true). Rost && Rost = true. Inkor !ok esa false böladi. boolalpha tufayli 'false' çop etiladi."
        },
        {
          "type": "predict_output",
          "q": "Taqqoslaş: böşliq (probel) belgisining ASCII kodi ikkala tilda neçaga teng?",
          "code": "// int sp = ' ';",
          "options": [
            "32",
            "10",
            "0",
            "13"
          ],
          "answer": 0,
          "explanation": "Probel belgisi kodi C va C++ da bir xil: 32 ga teng."
        },
        {
          "type": "multiple_choice",
          "q": "Bitwise operatorlar (&, |, ^, ~, <<, >>) C va C++ da qanday farq qiladi?",
          "options": [
            "C tilida çapga suriş yöq",
            "C++ da bitwise yöq",
            "Heç qanday farq yöq, bir xil işlaydi",
            "C++ da faqat sinflar bilan işlaydi"
          ],
          "answer": 2,
          "explanation": "Bitwise amallar ikkala tilda ham operativ xotirada aynan bir xil maşina buyruqlari bilan işlaydi.",
          "code": "int r = (5 & 3) + (5 | 2); // 1 + 7 = 8"
        },
        {
          "type": "predict_output",
          "q": "C da (5 > 2) nima qaytaradi va C++ da (5 > 2) nima qaytaradi?",
          "options": [
            "Ikkala tilda ham 'true'",
            "Ikkala tilda ham faqat 1",
            "C da true, C++ da 1",
            "C da 1 (int), C++ da true (bool)"
          ],
          "answer": 3,
          "explanation": "C tilida taqqoslaş amali natijasi int (1 yoki 0), C++ da esa bool (true yoki false) toifasidadir.",
          "code": "// C: printf(\"%d\", 5 > 2);\n// C++: cout << (5 > 2);"
        },
        {
          "type": "multiple_choice",
          "q": "Belgilar satri oxiridagi null-terminator kodi ikkala tilda nimaga teng?",
          "options": [
            "48",
            "0",
            "255",
            "32"
          ],
          "answer": 1,
          "explanation": "'\\0' (null-terminator) belgisi ASCII da 0 ga teng.",
          "code": "char str[10] = \"KIUT\";\n// str[4] dagi null-terminator kodi: ___"
        },
        {
          "type": "predict_output",
          "q": "Bitwise suriş: x << 1 amali sonni nima qiladi?",
          "code": "// x musbat son bölsa:",
          "options": [
            "2 ga köpaytiradi",
            "2 ga böladi",
            "1 ni qöşadi",
            "Özgartirmaydi"
          ],
          "answer": 0,
          "explanation": "Ikkilikda çapga 1 bit suriş sonni 2 ga köpaytiriş demakdir."
        },
        {
          "type": "predict_output",
          "q": "Bitwise suriş: x >> 1 amali musbat sonni nima qiladi?",
          "code": "// x musbat son bölsa:",
          "options": [
            "0 ga tenglaydi",
            "1 ni ayiradi",
            "2 ga böladi",
            "2 ga köpaytiradi"
          ],
          "answer": 2,
          "explanation": "Öngga 1 bit suriş butun sonli 2 ga böliş amali bilan teng kuçli."
        },
        {
          "type": "multiple_choice",
          "q": "C++ da <cctype> va C da <ctype.h> kutubxonasidagi isalpha('A') funksiyasi nima qiladi?",
          "options": [
            "Son ekanligini tekşiradi",
            "Harf ekanligini tekşiradi",
            "Katta harfga aylantiradi",
            "ASCII kodini hisoblaydi"
          ],
          "answer": 1,
          "explanation": "isalpha funksiyasi berilgan belgi alifbo harfi bölsa noldan farqli qiymat qaytaradi.",
          "code": "isalpha('A'); // 0 bölmagan qiymat (rost)"
        },
        {
          "type": "predict_output",
          "q": "Belgi arifmetikasi amali natijasini aniqlang:",
          "code": "char c1 = 'A';\nchar c2 = c1 + 3;\nprintf(\"%c %d\", c2, c2);",
          "options": [
            "D 65",
            "A 68",
            "C 67",
            "D 68"
          ],
          "answer": 3,
          "explanation": "'A' ning ASCII kodi 65. 65 + 3 = 68 bölib, bu 'D' harfiga töğri keladi. %c harfni ('D'), %d esa kodni (68) çiqaradi."
        }
      ]
    }
  },
  {
    "id": 3,
    "moduleId": "module_03",
    "title": "3-Bosqiç: Algoritmlar va Blok-sxemalar",
    "desc": "GOST standartlari, chiziqli, tarmoqlanuvchi va takrorlanuvchi algoritmlar.",
    "icon": "📊",
    "requiredXp": 90,
    "questions": {
      "c": [
        {
          "type": "predict_output",
          "q": "Qiymatlarni uçinçi özgaruvçisiz almaştiriş (swap) algoritmi natijasini toping:",
          "code": "#include <stdio.h>\nint main() {\n    int a = 5, b = 9;\n    a = a + b;\n    b = a - b;\n    a = a - b;\n    printf(\"a=%d b=%d\", a, b);\n    return 0;\n}",
          "options": [
            "a=5 b=9",
            "a=9 b=9",
            "a=9 b=5",
            "a=14 b=9"
          ],
          "answer": 2,
          "explanation": "Uçinçi özgaruvçisiz qiymat almaştiriş: a=14, b=14-9=5, a=14-5=9. Natijada a=9, b=5 böladi."
        },
        {
          "type": "predict_output",
          "q": "Çiziqli hisoblaş algoritmi natijasi nima böladi?",
          "code": "#include <stdio.h>\nint main() {\n    int a = 10, b = 20, c = 30;\n    int s = a + b * 2 + c / 3;\n    printf(\"%d\", s);\n    return 0;\n}",
          "options": [
            "60",
            "70",
            "50",
            "45"
          ],
          "answer": 0,
          "explanation": "Çiziqli ketma-ketlik: b*2 = 40, c/3 = 10. s = 10 + 40 + 10 = 60."
        },
        {
          "type": "predict_output",
          "q": "Ketma-ket hisoblaş formulasi kodi qanday natija beradi?",
          "code": "int x = 4;\nint y = x * x + 2 * x + 1;\nprintf(\"%d\", y);",
          "options": [
            "20",
            "16",
            "24",
            "25"
          ],
          "answer": 3,
          "explanation": "y = 4^2 + 2*4 + 1 = 16 + 8 + 1 = 25 (ya'ni (x + 1)^2)."
        },
        {
          "type": "predict_output",
          "q": "Tarmoqlanuvçi algoritm: eng katta sonni topiş kodi natijasi:",
          "code": "int a = 14, b = 25;\nint max = (a > b) ? a : b;\nprintf(\"max=%d\", max);",
          "options": [
            "max=0",
            "max=25",
            "max=14",
            "max=39"
          ],
          "answer": 1,
          "explanation": "Tarmoqlaniş şarti (a > b) yolğon, şuning uçun b (25) tanlanadi: 'max=25'."
        },
        {
          "type": "predict_output",
          "q": "Çiziqli ketma-ketlikda özgaruvçilar özgarişi natijasi:",
          "code": "int x = 10;\nx = x + 5;\nx = x * 2;\nx = x - 6;\nprintf(\"%d\", x);",
          "options": [
            "24",
            "20",
            "18",
            "30"
          ],
          "answer": 0,
          "explanation": "10 + 5 = 15; 15 * 2 = 30; 30 - 6 = 24."
        },
        {
          "type": "predict_output",
          "q": "Tarmoqlanuvçi algoritm (şart tekşiriş) natijasini toping:",
          "code": "int score = 75;\nif (score >= 90) printf(\"A\");\nelse if (score >= 70) printf(\"B\");\nelse printf(\"C\");",
          "options": [
            "C",
            "A",
            "B",
            "AB"
          ],
          "answer": 2,
          "explanation": "75 soni score >= 70 şartini qanoatlantiradi, konsolga 'B' çiqadi."
        },
        {
          "type": "predict_output",
          "q": "Takrorlanuvçi algoritm (sikl) yordamida yiğindini topiş:",
          "code": "int sum = 0;\nfor (int i = 1; i <= 5; i++) sum += i;\nprintf(\"%d\", sum);",
          "options": [
            "10",
            "15",
            "25",
            "20"
          ],
          "answer": 1,
          "explanation": "1 dan 5 gaça sonlar yiğindisi: 1 + 2 + 3 + 4 + 5 = 15."
        },
        {
          "type": "predict_output",
          "q": "Yordamçi algoritm (funksiya) çaqiruvi natijasi:",
          "code": "int kvadrat(int n) { return n * n; }\n// main içida:\nprintf(\"%d\", kvadrat(6) + kvadrat(8));",
          "options": [
            "28",
            "64",
            "196",
            "100"
          ],
          "answer": 3,
          "explanation": "6^2 = 36, 8^2 = 64. 36 + 64 = 100."
        },
        {
          "type": "predict_output",
          "q": "Old şartli while sikli köpaytmasi natijasini hisoblang:",
          "code": "int p = 1, i = 1;\nwhile (i <= 4) {\n    p *= i;\n    i++;\n}\nprintf(\"%d\", p);",
          "options": [
            "24",
            "20",
            "10",
            "12"
          ],
          "answer": 0,
          "explanation": "4 faktorial (1*2*3*4) köpaytmasi = 24."
        },
        {
          "type": "predict_output",
          "q": "Ket şartli do-while sikli şart false bölsa neça marta işlaydi?",
          "code": "int count = 0;\ndo {\n    count++;\n} while (count < 0);\nprintf(\"%d\", count);",
          "options": [
            "Xatolik",
            "1",
            "0",
            "Çeksiz"
          ],
          "answer": 1,
          "explanation": "do-while şarti pastda tekşirilgani uçun hatto şart yolğon bölsa ham kamida 1 marta bajariladi."
        }
      ],
      "cpp": [
        {
          "type": "predict_output",
          "q": "Diskret qadamlar böyiça hisoblaş kodi natijasi nima böladi?",
          "code": "int a = 2;\na = a * 3; // 1-qadam\na = a + 4; // 2-qadam\na = a * 2; // 3-qadam\ncout << a;",
          "options": [
            "24",
            "16",
            "18",
            "20"
          ],
          "answer": 3,
          "explanation": "(2 * 3 + 4) * 2 = (6 + 4) * 2 = 20."
        },
        {
          "type": "predict_output",
          "q": "Aniq körsatmali determinallik algoritmi natijasi:",
          "code": "int x = 5, y = 3;\nint res = (x > y) ? (x - y) : (y - x);\ncout << res;",
          "options": [
            "8",
            "2",
            "15",
            "-2"
          ],
          "answer": 1,
          "explanation": "5 > 3 rost bölgani uçun 5 - 3 = 2 olinadi."
        },
        {
          "type": "predict_output",
          "q": "Çekli qadamda natijaga erişuvçi algoritm natijasini toping:",
          "code": "int n = 1234, sum = 0;\nwhile (n > 0) {\n    sum += n % 10;\n    n /= 10;\n}\ncout << sum;",
          "options": [
            "12",
            "14",
            "10",
            "24"
          ],
          "answer": 2,
          "explanation": "1234 raqamlari yiğindisi: 4 + 3 + 2 + 1 = 10."
        },
        {
          "type": "predict_output",
          "q": "Kiritiş va çiqariş oqimi kodi qanday işlaydi?",
          "code": "int a = 15, b = 4;\ncout << \"Natija: \" << (a / b) << \".\" << (a % b);",
          "options": [
            "Natija: 3.3",
            "Natija: 4.3",
            "Natija: 3",
            "Natija: 3.75"
          ],
          "answer": 0,
          "explanation": "15 / 4 = 3 (butun qism) va 15 % 4 = 3 (qoldiq). Ekranga 'Natija: 3.3' çiqadi."
        },
        {
          "type": "predict_output",
          "q": "Oqimga formatlab çiqariş algoritmi natijasi:",
          "code": "for (int i = 1; i <= 3; i++) cout << i * 10 << \" \";",
          "options": [
            "30 20 10 ",
            "10 20 30 ",
            "1 2 3 ",
            "10 20 "
          ],
          "answer": 1,
          "explanation": "Sikl 1, 2, 3 uçun 10, 20, 30 va böşliq çop etadi."
        },
        {
          "type": "predict_output",
          "q": "Modifikatsiyali for sikli hisoblagiç amallari:",
          "code": "int cnt = 0;\nfor (int i = 0; i < 10; i += 3) cnt++;\ncout << cnt;",
          "options": [
            "5",
            "10",
            "3",
            "4"
          ],
          "answer": 3,
          "explanation": "i qiymatlari: 0, 3, 6, 9 (jami 4 marta sikl aylanadi)."
        },
        {
          "type": "predict_output",
          "q": "Ketma-ket boğlangan mantiqiy bloklar natijasini aniqlang:",
          "code": "int x = 7;\nif (x > 5) x += 3;\nif (x > 8) x *= 2;\ncout << x;",
          "options": [
            "17",
            "10",
            "20",
            "14"
          ],
          "answer": 2,
          "explanation": "7 > 5 rost -> x = 10. Keyin 10 > 8 ham rost -> x = 20."
        },
        {
          "type": "predict_output",
          "q": "Ikki karrali içma-iç siklning amallar soni (murakkabligi) qanday?",
          "code": "int ops = 0;\nfor (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) ops++;\n}",
          "options": [
            "O(n^2)",
            "O(n)",
            "O(1)",
            "O(log n)"
          ],
          "answer": 0,
          "explanation": "Taşqi sikl n marta, içki sikl n marta aylanadi: jami n * n = O(n^2)."
        },
        {
          "type": "multiple_choice",
          "q": "Uşbu sikl nima uçun çeksiz (infinite loop) bölib qoladi?",
          "code": "int i = 1;\nwhile (i > 0) {\n    i++;\n}",
          "options": [
            "Sikl sintaktik xato",
            "while içida i++ mumkin emas",
            "Hisoblagiç oşadi va şart (i > 0) int tölib ketgunça doim rost böladi",
            "Heç qaçon aylanmaydi"
          ],
          "answer": 2,
          "explanation": "i doim 0 dan katta bölib boraveradi, töxtaş şarti berilmagani sababli çeksiz aylanadi."
        },
        {
          "type": "predict_output",
          "q": "Uşbu kod strukturaviy dasturlaşning qaysi tuzilmalarini öz içiga olgan?",
          "code": "int s = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i % 2 == 0) s += i;\n}\ncout << s;",
          "options": [
            "Faqat siklik",
            "Faqat şartli",
            "Faqat çiziqli",
            "Ketma-ketlik, Tarmoqlaniş (if) va Takrorlaniş (for)"
          ],
          "answer": 3,
          "explanation": "Kodda ketma-ketlik (int s=0), sikl (for) va tarmoqlaniş (if) birgalikda qöllangan."
        }
      ],
      "dual": [
        {
          "type": "multiple_choice",
          "q": "Taqqoslaş: Blok-sxemalar C yoki C++ ga boğliqmi?",
          "options": [
            "Yöq, blok-sxema har qanday dasturlaş tilidan mustaqil grafik modeldir",
            "Faqat C tilida işlatiladi",
            "Faqat Python uçun",
            "Ha, faqat C++ uçun çiziladi"
          ],
          "answer": 0,
          "explanation": "Blok-sxema algoritmni tildan mustaqil vizual ifodalaş vositasidir."
        },
        {
          "type": "multiple_choice",
          "q": "C dagi if va C++ dagi if blok-sxemada bir xil ifodalanadimi?",
          "options": [
            "C da töğri törtburçak",
            "Yöq, C++ da ellips böladi",
            "Ha, aynan bir xil romb bloki bilan",
            "Farqi katta"
          ],
          "answer": 2,
          "explanation": "Ikkala tilda ham şart tekşiruvi romb şaklida belgilanadi."
        },
        {
          "type": "multiple_choice",
          "q": "C dagi do-while va C++ dagi do-while qaysi sikl turiga kiradi?",
          "options": [
            "Pre-condition (Old şartli)",
            "Post-condition (Ket şartli) sikl",
            "Çiziqli sikl",
            "Çeksiz sikl"
          ],
          "answer": 1,
          "explanation": "do-while ikkala tilda ham tana bir marta bajarilgaç şart tekşiriladigan ket şartli sikldir."
        },
        {
          "type": "multiple_choice",
          "q": "C dagi scanf va C++ dagi cin blok-sxemada qaysi blok bilan ifodalanadi?",
          "options": [
            "Romb",
            "Töğri törtburçak",
            "Oval",
            "Parallelogramm (Kiritiş)"
          ],
          "answer": 3,
          "explanation": "Ikkala tildagi ma'lumot kiritiş amali ham parallelogramm bilan belgilanadi."
        },
        {
          "type": "multiple_choice",
          "q": "Blok-sxemadagi Boşlaniş ovali C va C++ kodida qaysi funksiyaga mos?",
          "options": [
            "run() funksiyasiga",
            "init() funksiyasiga",
            "main() funksiyasiga",
            "start() funksiyasiga"
          ],
          "answer": 2,
          "explanation": "Har ikkala tilda ham dastur bajarilishi main() funksiyasidan boshlanadi.",
          "code": "int main() {\n    // Dastur boşlaniş nuqtasi\n    return 0;\n}"
        },
        {
          "type": "multiple_choice",
          "q": "Romb blokining 'Yöq' (False) tarmoği kodda qaysi blokga mos keladi?",
          "options": [
            "else blokiga",
            "return blokiga",
            "if blokiga",
            "while blokiga"
          ],
          "answer": 0,
          "explanation": "Şart yolğon bölganda else bloki işga tuşadi."
        },
        {
          "type": "multiple_choice",
          "q": "Çiziqli algoritmda break yoki continue operatori işlatiladimi?",
          "options": [
            "Faqat boşida",
            "Faqat C++ da",
            "Ha, doim böladi",
            "Yöq, çiziqli algoritmda şart va sikl bölmaydi"
          ],
          "answer": 3,
          "explanation": "Çiziqli algoritmda tarmoqlar bölmagani uçun sakraş operatorlari işlatilmaydi.",
          "code": "int a = 5, b = 10; int c = a + b;"
        },
        {
          "type": "multiple_choice",
          "q": "Oltiburçak (modifikatsiya) bloki C va C++ da köpinça qaysi siklga xos?",
          "options": [
            "switch ga",
            "for sikliga",
            "do-while sikliga",
            "if ga"
          ],
          "answer": 1,
          "explanation": "for siklida boşlanğiç qiymat, şart va qadam bir joyda bölgani uçun modifikatsiya blokiga mos keladi.",
          "code": "for (int i = 0; i < n; i++) {\n    // Modifikatsiya va hisoblagiç\n}"
        },
        {
          "type": "multiple_choice",
          "q": "Algoritm murakkabligi O(1) degani nimani anglatadi?",
          "options": [
            "Amal özgarmas (doimiy) vaqtda bajariladi",
            "Amal n marta bajariladi",
            "1 bayt joy oladi",
            "Heç qaçon tugamaydi"
          ],
          "answer": 0,
          "explanation": "O(1) murakkablik kiruvçi ma'lumot hajmidan qat'i nazar bir xil minimal vaqtni bildiradi.",
          "code": "int getFirst(int arr[]) { return arr[0]; } // O(1)"
        },
        {
          "type": "multiple_choice",
          "q": "Blok-sxemalarning dastur kodidan ustunligi nima?",
          "options": [
            "Koddan tezroq işlaşi",
            "Fayl ölçami kiçikligi",
            "Mantiqiy xatolar va sikllar yönalişini köz bilan körib tahlil qiliş osonligi",
            "Avtomatik kompilyatsiya bölişi"
          ],
          "answer": 2,
          "explanation": "Vizual blok-sxema loyihalaş bosqiçida xatolarni oldini oliş uçun eng qulay vositadir."
        }
      ]
    }
  },
  {
    "id": 4,
    "moduleId": "module_04",
    "title": "4-Bosqiç: C va C++ Kiriş & Sintaksis",
    "desc": "main funksiyasi, kutubxonalar, printf/scanf va cin/cout oqimlari.",
    "icon": "💻",
    "requiredXp": 150,
    "questions": {
      "c": [
        {
          "type": "predict_output",
          "q": "Format spetsifikatorlari bilan çiqariş natijasini toping:",
          "code": "#include <stdio.h>\nint main() {\n    int x = 7;\n    float y = 2.5;\n    printf(\"%d + %.1f = %.1f\", x, y, x + y);\n    return 0;\n}",
          "options": [
            "Kompilyatsiya xatosi",
            "7 + 2.5 = 9.5",
            "7 + 2 = 9",
            "7 + 2.50 = 9.50"
          ],
          "answer": 1,
          "explanation": "%d butun son 7 ni, %.1f esa önlik kasrni 1 xona aniqlikda (2.5 va 9.5) çiqaradi."
        },
        {
          "type": "multiple_choice",
          "q": "C tilida konsolga formatlangan matn çiqaruvçi funksiya:",
          "options": [
            "print()",
            "write()",
            "cout",
            "printf()"
          ],
          "answer": 3,
          "explanation": "C tilida printf() asosiy chiqarish funksiyasidir.",
          "code": "printf(\"Salom, %s!\\n\", \"KIUT\");"
        },
        {
          "type": "multiple_choice",
          "q": "C tilida klaviaturadan butun son öqiş töğri varianti:",
          "code": "int x;\n___(\"%d\", &x);",
          "options": [
            "scanf",
            "read",
            "cin",
            "input"
          ],
          "answer": 0,
          "explanation": "scanf(\"%d\", &x) manzil (&) orqali qiymatni o'zgaruvchiga yozadi."
        },
        {
          "type": "predict_output",
          "q": "C kodida yangi qatorga ötiş:",
          "code": "printf(\"A\\nB\");",
          "options": [
            "AB",
            "Xatolik",
            "A va B alohida qatorda",
            "A\\nB"
          ],
          "answer": 2,
          "explanation": "\\n maxsus escape belgisi yangi qatorga ötkazadi."
        },
        {
          "type": "multiple_choice",
          "q": "C tilida barça operatorlar oxiriga nima qöyiladi?",
          "options": [
            ": (ikki nuqta)",
            ". (nuqta)",
            ", (vergul)",
            "; (nuqta-vergul)"
          ],
          "answer": 3,
          "explanation": "C sintaksisida buyruqlar nuqta-vergul (;) bilan tugallanadi.",
          "code": "int a = 5; int b = 10; // har bir qator oxirida ';'"
        },
        {
          "type": "multiple_choice",
          "q": "main funksiyasi muvaffaqiyatli yakunlanganda nima qaytaradi?",
          "options": [
            "exit",
            "return 0;",
            "return -1;",
            "return 1;"
          ],
          "answer": 1,
          "explanation": "0 qaytariş operatsion tizimga dastur xatosiz yakunlanganini bildiradi.",
          "code": "int main() {\n    ___ // Muvaffaqiyatli yakun\n}"
        },
        {
          "type": "multiple_choice",
          "q": "C tilida bir qatorli izoh qaysi belgi bilan boşlanadi?",
          "options": [
            "//",
            "--",
            "/*",
            "#"
          ],
          "answer": 0,
          "explanation": "// belgisi öşa qator oxirigaça bölgan matnni izoh deb belgilaydi.",
          "code": "___ Bu bir qatorli izoh\nint x = 10;"
        },
        {
          "type": "multiple_choice",
          "q": "C tilida köp qatorli izoh qanday oçiladi va yopiladi?",
          "options": [
            "// va //",
            "# va #",
            "/* va */",
            "<!-- va -->"
          ],
          "answer": 2,
          "explanation": "/* bilan boşlanib, */ bilan yopiladi.",
          "code": "/* Bu ko'p\n   qatorli izoh */"
        },
        {
          "type": "multiple_choice",
          "q": "Kompilyator direktivalari qaysi belgi bilan boşlanadi?",
          "options": [
            "$",
            "#",
            "@",
            "&"
          ],
          "answer": 1,
          "explanation": "Preprotsessor direktivalari (#include, #define) # belgisi bilan boshlanadi.",
          "code": "___include <stdio.h>\n___define PI 3.1415"
        },
        {
          "type": "multiple_choice",
          "q": "C dasturlaş tili fayllari qaysi kengaytmaga ega?",
          "options": [
            ".cpp",
            ".cp",
            ".cs",
            ".c"
          ],
          "answer": 3,
          "explanation": "C manba fayllari .c kengaytmasida saqlanadi.",
          "code": "// Dastur kodi yozilgan fayl: main.___"
        }
      ],
      "cpp": [
        {
          "type": "predict_output",
          "q": "C++ oqimlari bilan qator çiqariş natijasi nima böladi?",
          "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 12, b = 4;\n    cout << a / b << \" \" << a % b << endl;\n    return 0;\n}",
          "options": [
            "4 0",
            "3 4",
            "3 0",
            "3.0 0"
          ],
          "answer": 2,
          "explanation": "12 / 4 = 3 (bölinma) va 12 % 4 = 0 (qoldiq). Ekranga '3 0' çop etiladi."
        },
        {
          "type": "multiple_choice",
          "q": "C++ da ekranga çiqariş operatori qaysi?",
          "code": "cout ___ \"Salom\";",
          "options": [
            "<<",
            "==",
            ">>",
            "<="
          ],
          "answer": 0,
          "explanation": "<< (insertion operator) ma'lumotni cout oqimiga yuboradi."
        },
        {
          "type": "multiple_choice",
          "q": "C++ da klaviaturadan öqiş operatori qaysi?",
          "code": "cin ___ x;",
          "options": [
            ">=",
            "->",
            "<<",
            ">>"
          ],
          "answer": 3,
          "explanation": ">> (extraction operator) cin oqimidan ma'lumotni olib o'zgaruvchiga yuklaydi."
        },
        {
          "type": "multiple_choice",
          "q": "std::endl ning \\n dan asosiy farqi nima?",
          "options": [
            "Faqat probel qöyadi",
            "Yangi qatorga ötadi va oqim buferini tozalaydi (fluş qiladi)",
            "Faqat 2 ta qator taşlaydi",
            "Farqi yöq"
          ],
          "answer": 1,
          "explanation": "endl yangi qator bilan birga buferdagi ma'lumotni zudlik bilan ekranga çiqarişni majburlaydi.",
          "code": "cout << \"A\" << endl; // '\\n' chiqarib buferni tozalaydi (flush)"
        },
        {
          "type": "multiple_choice",
          "q": "using namespace std; buyruğining maqsadi nima?",
          "options": [
            "std:: prefiksini har safar yozmaslik imkonini beradi",
            "Dasturni tezlaştiradi",
            "Kompilyatsiyani töxtatadi",
            "Xotirani tozalaydi"
          ],
          "answer": 0,
          "explanation": "Bu buyruq standart nomlar fazosidagi obyektlarni töğridan-töğri işlatişga ruxsat beradi.",
          "code": "using namespace std;\ncout << \"Prefiksiz!\";"
        },
        {
          "type": "predict_output",
          "q": "C++ da oqim zanjiri natijasi:",
          "code": "int a = 5, b = 10;\ncout << a << \" + \" << b << \" = \" << a + b;",
          "options": [
            "a + b = 15",
            "510 = 15",
            "5 + 10 = 15",
            "Xatolik"
          ],
          "answer": 2,
          "explanation": "<< operatori zanjirsimon bir neçta qiymatni ketma-ket çiqariş imkonini beradi."
        },
        {
          "type": "predict_output",
          "q": "Quyidagi C++ kodida çiqiş oqimlari qanday işlaydi?",
          "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cerr << \"Err \";\n    cout << \"OK\";\n    return 0;\n}",
          "options": [
            "Dastur töxtaydi",
            "Konsolga 'Err OK' çiqadi",
            "Faqat 'Err' çiqadi",
            "Faqat 'OK' çiqadi"
          ],
          "answer": 1,
          "explanation": "cerr (unbuffered error) va cout (buffered output) ikkalasi ham konsol terminaliga ma'lumot uzatadi, ekranga 'Err OK' chiqadi."
        },
        {
          "type": "multiple_choice",
          "q": "C++ fayllarining asosiy kengaytmasi nima?",
          "options": [
            ".cxx",
            ".c",
            ".cp",
            ".cpp"
          ],
          "answer": 3,
          "explanation": "C++ fayllari köpinça .cpp kengaytmasiga ega böladi.",
          "code": "// C++ manba fayli: main.___"
        },
        {
          "type": "predict_output",
          "q": "C++ da main da return 0; yozilmasa nima böladi?",
          "code": "int main() {\n    cout << \"Test\";\n}",
          "options": [
            "Standart böyiça avtomatik 0 qaytariladi va xatosiz işlaydi",
            "Dastur qulab tuşadi",
            "Natija çiqmaydi",
            "Kompilyatsiya xatosi beradi"
          ],
          "answer": 0,
          "explanation": "C++ standartiga köra main funksiyasida return tuşirib qoldirilsa avtomatik return 0; deb hisoblanadi."
        },
        {
          "type": "multiple_choice",
          "q": "C++ kompilyatori nomi odatda nima deb ataladi?",
          "options": [
            "javac",
            "g++ (yoki clang++)",
            "gcc",
            "python"
          ],
          "answer": 1,
          "explanation": "C++ dasturlarini kompilyatsiya qiliş uçun g++ yoki clang++ işlatiladi.",
          "code": "g++ main.cpp -o app"
        }
      ],
      "dual": [
        {
          "type": "multiple_choice",
          "q": "printf va cout orasidagi eng muhim farq nima?",
          "options": [
            "printf faqat sonlar bilan ishlaydi",
            "cout da son chiqarib bo'lmaydi",
            "Ikkisi aynan bir xil",
            "cout toifani avtomatik taniydi (type-safe), printf ga esa %d, %s kabi format kerak"
          ],
          "answer": 3,
          "explanation": "cout xavfsiz (type-safe) bo'lib, o'zgaruvchi toifasini kompilyator o'zi aniqlaydi.",
          "code": "printf(\"%d\", x); // C\ncout << x; // C++"
        },
        {
          "type": "predict_output",
          "q": "C++ da C kutubxonasi yordamida formatlangan satr tayyorlaş kodi:",
          "code": "#include <cstdio>\nint main() {\n    char buf[20];\n    sprintf(buf, \"%d-%s\", 2026, \"KIUT\");\n    printf(\"%s\", buf);\n    return 0;\n}",
          "options": [
            "buf",
            "2026-KIUT",
            "KIUT-2026",
            "2026 KIUT"
          ],
          "answer": 1,
          "explanation": "sprintf buferga formatlangan '2026-KIUT' matnini yozadi, printf esa uni konsolga chop etadi."
        },
        {
          "type": "multiple_choice",
          "q": "Nega scanf da o'zgaruvchi oldiga & qo'yiladi, lekin cin >> x da & qo'yilmaydi?",
          "options": [
            "Farqi yöq",
            "cin da o'zgaruvchi o'zgarmaydi",
            "cin havola (reference) orqali oladi, scanf esa ko'rsatkich (pointer) talab qiladi",
            "scanf xato ishlaydi"
          ],
          "answer": 2,
          "explanation": "C++ havolalarni (reference) qo'llab-quvvatlagani uchun cin ichida x ni o'zgartira oladi.",
          "code": "scanf(\"%d\", &x); // manzil kerak\ncin >> x; // havola (reference) orqali"
        },
        {
          "type": "multiple_choice",
          "q": "C++ dasturida printf dan foydalanish mumkinmi?",
          "options": [
            "Ha, <cstdio> yoki <stdio.h> ulab bemalol ishlatish mumkin",
            "Faqat Linux da mumkin",
            "Faqat sinflar içida mumkin",
            "Yo'q, C++ da printf taqiqlangan"
          ],
          "answer": 0,
          "explanation": "C++ C tilining sintaksisini to'liq qo'llab-quvvatlaydi, printf ni ham bemalol chaqirish mumkin.",
          "code": "#include <iostream>\n#include <cstdio>\n// C++ da printf bemalol ishlaydi"
        },
        {
          "type": "multiple_choice",
          "q": "Kompilyatsiya jarayonining birinçi bosqiçi nima deb ataladi?",
          "options": [
            "Boğlovçi (Linker)",
            "Preprotsessor (Preprocessor)",
            "Kompilyator (Compiler)",
            "Assembler"
          ],
          "answer": 1,
          "explanation": "Preprotsessor #include va #define kabi direktivalarni qayta ishlab matnni tayyorlaydi.",
          "code": "gcc -E main.c // Preprocessor (#include, #define)"
        },
        {
          "type": "multiple_choice",
          "q": "Bir neçta obyekt (.o) fayllarni va kutubxonalarni bitta .exe ga birlaştiruvçi bosqiç:",
          "options": [
            "Preprotsessor",
            "Parser",
            "Kompilyator",
            "Boğlovçi (Linker)"
          ],
          "answer": 3,
          "explanation": "Linker (boğlovçi) barça ikkilik fayllarni birlaştirib yakuniy dasturni hosil qiladi.",
          "code": "gcc main.o utils.o -o program // Linker bosqiçi"
        },
        {
          "type": "multiple_choice",
          "q": "C tilida funksiya nomlarini bir xil qilib parametrlarini özgartiriş (overloading) mumkinmi?",
          "options": [
            "Ha, ikkalasida ham mumkin",
            "Faqat C da mumkin",
            "Yöq, faqat C++ da mumkin",
            "Faqat main funksiyasida"
          ],
          "answer": 2,
          "explanation": "Funksiyalarni qayta yuklaş (Function Overloading) faqat C++ da mavjud, C tilida bir nomda faqat 1 ta funksiya bölişi şart.",
          "code": "// void f(int); void f(double); // C++ da mumkin, C da xato!"
        },
        {
          "type": "multiple_choice",
          "q": "C da int main() va int main(void) farqi nima?",
          "options": [
            "C da main() noaniq parametrlarni bildiradi, main(void) esa hech qanday parametr olmaslikni qat'iy bildiradi",
            "main() faqat C++ da ishlaydi",
            "main(void) xato hisoblanadi",
            "Farqi yöq"
          ],
          "answer": 0,
          "explanation": "C tilida böş qavs 'noma'lum parametrlar' degani. C++ da esa böş qavs void bilan teng kuçli.",
          "code": "int main(void); // C da heç qanday parametr olmaydi"
        },
        {
          "type": "multiple_choice",
          "q": "Tezlik böyiça standart sozlamada qaysi biri tezroq?",
          "options": [
            "cin scanf dan tez",
            "cout har doim tezroq",
            "printf odatda cout dan tezroq",
            "Ikkisi teng"
          ],
          "answer": 2,
          "explanation": "Standart cout C oqimlari bilan sinxronlashgani sababli biroz sekinroq ishlaydi (sync_with_stdio(false) qilinmasa).",
          "code": "ios_base::sync_with_stdio(false); // cout ni tezlashtirish"
        },
        {
          "type": "multiple_choice",
          "q": "C faylini g++ kompilyatori bilan yiğsa nima böladi?",
          "options": [
            "Kompyuterni öçiradi",
            "Faqat C kodini öçiradi",
            "Mutlaqo işlamaydi",
            "g++ uni C++ qoidalari böyiça qat'iyroq tekşirib kompilyatsiya qiladi"
          ],
          "answer": 3,
          "explanation": "g++ C fayllarini C++ tili qoidalariga binoan yiğadi (tiplarni qat'iyroq tekşiradi).",
          "code": "g++ main.c // C++ qoidalari bilan yiğadi"
        }
      ]
    }
  },
  {
    "id": 5,
    "moduleId": "module_05",
    "title": "5-Bosqiç: Ma'lumot turlari & Özgaruvçilar",
    "desc": "int, float, double, char, bool va format spetsifikatorlari.",
    "icon": "📦",
    "requiredXp": 210,
    "questions": {
      "c": [
        {
          "type": "multiple_choice",
          "q": "C tilida butun sonlarni saqlaş uçun asosiy toifa:",
          "options": [
            "int",
            "float",
            "double",
            "char"
          ],
          "answer": 0,
          "explanation": "int (integer) butun sonlarni ifodalovçi asosiy toifadir.",
          "code": "___ son = 100;"
        },
        {
          "type": "multiple_choice",
          "q": "C tilida float toifasidagi sonni çiqariş formati:",
          "options": [
            "%d",
            "%lf",
            "%f",
            "%c"
          ],
          "answer": 2,
          "explanation": "%f float toifasidagi haqiqiy sonlarni çiqaradi.",
          "code": "float f = 3.14f;\nprintf(\"___\", f);"
        },
        {
          "type": "multiple_choice",
          "q": "C tilida double toifasidagi sonni scanf orqali o'qish formati:",
          "options": [
            "%s",
            "%lf",
            "%d",
            "%f"
          ],
          "answer": 1,
          "explanation": "scanf da double uchun aynan %lf (long float) yozilishi shart.",
          "code": "double d;\nscanf(\"___\", &d);"
        },
        {
          "type": "predict_output",
          "q": "C da butun sonli böliş natijasi:",
          "code": "int a = 5, b = 2;\nprintf(\"%d\", a / b);",
          "options": [
            "0",
            "2.5",
            "3",
            "2"
          ],
          "answer": 3,
          "explanation": "Ikkala son int bölgani uçun kasr qismi taşlanadi: 5 / 2 = 2."
        },
        {
          "type": "predict_output",
          "q": "Tipni özgartiriş (type casting) natijasi:",
          "code": "int a = 5, b = 2;\nprintf(\"%.1f\", (float)a / b);",
          "options": [
            "2",
            "3.0",
            "2.5",
            "2.0"
          ],
          "answer": 2,
          "explanation": "(float)a amali a ni haqiqiy songa aylantiradi, şuning uçun 5.0 / 2 = 2.5 çiqadi."
        },
        {
          "type": "multiple_choice",
          "q": "Faqat musbat butun sonlarni saqlaydigan modifikator qaysi?",
          "options": [
            "unsigned",
            "short",
            "signed",
            "long"
          ],
          "answer": 0,
          "explanation": "unsigned modifikatori manfiy sonlarni bekor qilib musbat sonlar diapazonini 2 barobar oşiradi.",
          "code": "___ int musbat_son = 45000;"
        },
        {
          "type": "predict_output",
          "q": "Turli toifalar hajmini hisoblaş kodi natijasi:",
          "code": "#include <stdio.h>\nint main() {\n    char c = 'Z';\n    int i = 100;\n    printf(\"%zu\", sizeof(c) + sizeof(i));\n    return 0;\n}",
          "options": [
            "8",
            "2",
            "4",
            "5"
          ],
          "answer": 3,
          "explanation": "sizeof(char) har doim 1 bayt. 32/64-bit tizimlarda sizeof(int) 4 bayt. 1 + 4 = 5."
        },
        {
          "type": "multiple_choice",
          "q": "double toifasi xotirada neça bayt joy oladi?",
          "options": [
            "4 bayt",
            "8 bayt",
            "2 bayt",
            "16 bayt"
          ],
          "answer": 1,
          "explanation": "double ikki barobar aniqlikdagi haqiqiy son bölib 8 bayt (64 bit) joy egallaydi.",
          "code": "printf(\"%zu bayt\", sizeof(double)); // Natija: ___"
        },
        {
          "type": "predict_output",
          "q": "Quyidagi C kodida çop etiladigan qiymat:",
          "code": "const int x = 10;\n// x = 20; // xatolik\nprintf(\"%d\", x);",
          "options": [
            "10",
            "Xato",
            "0",
            "20"
          ],
          "answer": 0,
          "explanation": "const kalit sözi özgaruvçini faqat öqiş uçun möljallangan özgarmasga aylantiradi."
        },
        {
          "type": "multiple_choice",
          "q": "C tilida char toifasi diapazoni (signed char):",
          "options": [
            "-1 dan 1 gaça",
            "0 dan 255 gaça",
            "-128 dan 127 gaça",
            "-32768 dan 32767 gaça"
          ],
          "answer": 2,
          "explanation": "1 baytli signed char -128 dan 127 gacha bo'lgan sonlarni saqlay oladi.",
          "code": "signed char sc; // Qiymatlar diapazoni: ___"
        }
      ],
      "cpp": [
        {
          "type": "predict_output",
          "q": "auto kalit sözi va toifani aniqlaş kodi natijasi nima böladi?",
          "code": "#include <iostream>\nusing namespace std;\nint main() {\n    auto x = 5.5;\n    auto y = 2;\n    cout << (sizeof(x) > sizeof(y));\n    return 0;\n}",
          "options": [
            "true",
            "1",
            "0",
            "false"
          ],
          "answer": 1,
          "explanation": "x double (8 bayt), y int (4 bayt). 8 > 4 rost bölgani uçun 1 çop etiladi."
        },
        {
          "type": "predict_output",
          "q": "C++ da auto toifasi natijasi:",
          "code": "auto pi = 3.14;\ncout << sizeof(pi);",
          "options": [
            "4",
            "16",
            "2",
            "8"
          ],
          "answer": 3,
          "explanation": "3.14 literali double bölgani uçun pi double böladi (8 bayt)."
        },
        {
          "type": "multiple_choice",
          "q": "C++ da toifani xavfsiz özgartiriş (explicit casting) operatori:",
          "options": [
            "static_cast<toifa>(qiymat)",
            "cast(qiymat)",
            "(toifa)qiymat",
            "convert<toifa>(qiymat)"
          ],
          "answer": 0,
          "explanation": "static_cast C++ da eng tavsiya etilgan toifani özgartiriş usulidir.",
          "code": "double pi = 3.14; int p = static_cast<int>(pi);"
        },
        {
          "type": "predict_output",
          "q": "static_cast amali natijasi:",
          "code": "int a = 7, b = 2;\ncout << static_cast<double>(a) / b;",
          "options": [
            "4",
            "3.0",
            "3.5",
            "3"
          ],
          "answer": 2,
          "explanation": "a double ga ögirilib 7.0 / 2 = 3.5 böladi."
        },
        {
          "type": "multiple_choice",
          "q": "C++ da mantiqiy rost va yolğonni saqlaydigan toifa:",
          "options": [
            "logical",
            "boolean",
            "bit",
            "bool"
          ],
          "answer": 3,
          "explanation": "C++ da mantiqiy toifa bool deb ataladi.",
          "code": "___ flag = true;"
        },
        {
          "type": "predict_output",
          "q": "C++ da int tölib ketişi (overflow) sodir bölganda:",
          "code": "unsigned int u = 0;\nu--;\n// u ning qiymati nima böladi?",
          "options": [
            "0",
            "Maksimal unsigned qiymat (4294967295)",
            "Kompilyator xatosi",
            "-1"
          ],
          "answer": 1,
          "explanation": "unsigned son 0 dan kamayganda uning maksimal qiymatiga aylanadi (underflow)."
        },
        {
          "type": "multiple_choice",
          "q": "Kasr qismini aniq 2 xonagaça çiqariş uçun qaysi manipulyatorlar kerak?",
          "code": "#include <iomanip>\ncout << fixed << setprecision(2) << 3.14159;",
          "options": [
            "fixed va setprecision",
            "hex va dec",
            "setw va setfill",
            "showpoint"
          ],
          "answer": 0,
          "explanation": "fixed va setprecision(n) kasr qismini aniq n ta raqamgaça çiqaradi."
        },
        {
          "type": "predict_output",
          "q": "Quyidagi C++ kodi ekranga nima çiqaradi?",
          "code": "const double PI = 3.1415;\ncout << (int)PI;",
          "options": [
            "3.14",
            "3.0",
            "3",
            "4"
          ],
          "answer": 2,
          "explanation": "(int) amali haqiqiy sonning kasr qismini taşlab butun qismini (3) oladi."
        },
        {
          "type": "multiple_choice",
          "q": "C++ da özgaruvçi xotira çegaralari qaysi sarlavha faylida berilgan?",
          "options": [
            "<climits>",
            "Barçasi töğri",
            "<limits.h>",
            "<cfloat>"
          ],
          "answer": 1,
          "explanation": "<climits> (butun toifalar) va <cfloat> (haqiqiy toifalar) toifalarning min va max qiymatlarini saqlaydi.",
          "code": "#include <climits>\ncout << INT_MAX;"
        },
        {
          "type": "predict_output",
          "q": "C++ da bir neçta özgaruvçini e'lon qiliş:",
          "code": "int a = 2, b = 3, c = a + b;\ncout << c;",
          "options": [
            "0",
            "23",
            "6",
            "5"
          ],
          "answer": 3,
          "explanation": "Bir qatorda bir neçta özgaruvçini vergul bilan e'lon qiliş va hisoblaş mumkin: 2 + 3 = 5."
        }
      ],
      "dual": [
        {
          "type": "multiple_choice",
          "q": "bool toifasining C va C++ dagi asosiy farqi nima?",
          "options": [
            "C++ da bool yöq",
            "Heç qanday farqi yöq",
            "C++ da u o'rnatilgan fundamental toifa, C da esa <stdbool.h> talab qilinadi",
            "C da bool 4 bayt, C++ da 8 bayt"
          ],
          "answer": 2,
          "explanation": "C++ da bool kalit söz bölib qöşimça kutubxonasiz işlaydi. C tilida esa C99 standartigaça bool bölmagan.",
          "code": "// C: <stdbool.h> dagi bool\n// C++: örnatilgan bool toifasi"
        },
        {
          "type": "multiple_choice",
          "q": "C da auto kalit sözi nimani anglatadi, C++ da-çi?",
          "options": [
            "C da mahalliy xotira saqlaş sinfi (avtomatik), C++11 da esa toifani avtomatik aniqlaş",
            "Ikkala tilda ham maşina tezligini bildiradi",
            "Ikkala tilda ham toifani aniqlaydi",
            "C++ da auto yöq"
          ],
          "answer": 0,
          "explanation": "Klassik C tilida 'auto' lokal özgaruvçining storage class'i edi. C++11 da uning ma'nosi butunlay özgarib toifa aniqlovçiga aylandi.",
          "code": "// C (eski): auto int x = 10; (lokal)\n// C++: auto x = 10; (toifani aniqlaş)"
        },
        {
          "type": "multiple_choice",
          "q": "const int n = 5; massiv ölçami sifatida C va C++ da işlatilişi:",
          "code": "const int n = 5;\nint arr[n];",
          "options": [
            "Ikkala tilda ham xato",
            "C++ da const bilan massiv oçib bölmaydi",
            "Faqat C da işlaydi",
            "C++ da töliq standart va qonuniy, C da esa özgaruvçan massiv (VLA) hisoblanadi"
          ],
          "answer": 3,
          "explanation": "C++ da const qiymati kompilyatsiya vaqtidagi haqiqiy konstanta böladi, C tilida esa faqat read-only özgaruvçi deb qaraladi."
        },
        {
          "type": "multiple_choice",
          "q": "Toifani o'zgartirish: (int)x va static_cast<int>(x) farqi nima?",
          "options": [
            "Ikkalasi aynan bir xil",
            "static_cast faqat C++ da mavjud bölib, xavfsizroq va kompilyatsiya paytida xatolarni uşlaydi",
            "(int)x C++ da taqiqlangan",
            "static_cast C tilida ham bor"
          ],
          "answer": 1,
          "explanation": "C-style cast (int)x xavfli va har qanday toifaga majburlaydi, C++ dagi static_cast esa xavfsiz konvertatsiyadir.",
          "code": "double d = 9.9;\nint a = (int)d; // C-style\nint b = static_cast<int>(d); // C++ style"
        },
        {
          "type": "predict_output",
          "q": "Taqqoslash: C da printf(\"%f\", 5 / 2); nima chiqaradi?",
          "options": [
            "0.000000 (yoki xato, çunki 5/2 butun son)",
            "5.000000",
            "2.000000",
            "2.500000"
          ],
          "answer": 0,
          "explanation": "5/2 butun son (2) qaytaradi, uni %f ga uzatiş notöğri va kutilmagan 0.000000 çiqaradi.",
          "code": "printf(\"%d\", 5 / 2); // 2"
        },
        {
          "type": "predict_output",
          "q": "C++ da cout << 5 / 2; nima chiqaradi?",
          "options": [
            "Xatolik",
            "2.5",
            "2",
            "2.0"
          ],
          "answer": 2,
          "explanation": "cout o'zgaruvchi toifasini aniq bilgani sababli to'g'ri butun son 2 ni chop etadi.",
          "code": "cout << 5 / 2;"
        },
        {
          "type": "multiple_choice",
          "q": "C va C++ da float va double toifalarining asosiy farqi:",
          "options": [
            "double butun son",
            "double 2 barobar aniqroq (15-17 ta raqam), float esa 6-7 ta raqam",
            "Farqi yöq",
            "float xotirada köproq joy oladi"
          ],
          "answer": 1,
          "explanation": "float 4 bayt (single precision), double esa 8 bayt (double precision) hisoblanadi.",
          "code": "sizeof(float); // 4 bayt\nsizeof(double); // 8 bayt"
        },
        {
          "type": "predict_output",
          "q": "Körsatkiç qiymatini özgartiriş kodi natijasini toping:",
          "code": "#include <stdio.h>\nint main() {\n    int val = 50;\n    int *p = &val;\n    *p += 25;\n    printf(\"%d\", val);\n    return 0;\n}",
          "options": [
            "25",
            "50",
            "100",
            "75"
          ],
          "answer": 3,
          "explanation": "*p körsatkiçi val ning qiymatini 25 ga oşiradi (50 + 25 = 75)."
        },
        {
          "type": "multiple_choice",
          "q": "signed int va unsigned int örtasidagi asosiy farq:",
          "options": [
            "unsigned faqat 0 va musbat sonlarni saqlaydi, siğimi 2 barobar katta",
            "signed faqat manfiy sonlarni saqlaydi",
            "Heç qanday farqi yöq",
            "unsigned da kasr sonlar saqlanadi"
          ],
          "answer": 0,
          "explanation": "unsigned manfiy işora bitini ham songa qöşib musbat diapazonni 0..4294967295 gaça kengaytiradi.",
          "code": "unsigned int u = 4000000000U;\nsigned int s = -5;"
        },
        {
          "type": "predict_output",
          "q": "Özgaruvçiga qiymat bermasdan e'lon qilinganda (lokal özgaruvçi) uning qiymati:",
          "code": "int x;\n// x ning qiymati nima?",
          "options": [
            "Har doim 0",
            "Noma'lum (xotiradagi axlat qiymat / garbage value)",
            "Har doim 1",
            "NULL"
          ],
          "answer": 1,
          "explanation": "Lokal özgaruvçi initsializatsiya qilinmasa, xotirada avvaldan qolgan tasodifiy axlat qiymat saqlanadi."
        }
      ]
    }
  }
];

module.exports = { levels_1_5 };
