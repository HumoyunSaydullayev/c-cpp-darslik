const QUIZ_ARENA_DATA = {
  "tracks": {
    "c": {
      "id": "c",
      "title": "C tili (C99)",
      "badge": "C",
      "badgeClass": "c-badge",
      "subtitle": "Faqat C tili qoidalari va standartlari"
    },
    "cpp": {
      "id": "cpp",
      "title": "C++ tili (C++20)",
      "badge": "C++",
      "badgeClass": "cpp-badge",
      "subtitle": "Faqat C++ tili xususiyatlari va oqimlari"
    },
    "dual": {
      "id": "dual",
      "title": "C va C++ Kombinatsiyasi",
      "badge": "VS",
      "badgeClass": "dual-badge",
      "subtitle": "Taqqoslaş, farqlar va birgalikdagi integratsiya"
    }
  },
  "levels": [
    {
      "id": 1,
      "moduleId": "module_01",
      "title": "1-Bosqiç: Sanoq sistemalari & Binar olam",
      "desc": "Önlik, ikkilik, sakkizlik va 16-lik sanoq sistemalari, format prefikslari.",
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
          },
          {
            "type": "multiple_choice",
            "q": "Önlik sanoq sistemasidagi 12 sonining 2-likdagi körinişi qanday?",
            "code": "int n = 12;\n// n ning 2-likdagi körinişi qanday?",
            "options": [
              "1010",
              "1100",
              "1110",
              "1001"
            ],
            "answer": 1,
            "explanation": "12 = 8 + 4 = 1100_2."
          },
          {
            "type": "predict_output",
            "q": "159 sonining 16-lik (Hexadecimal) sanoq sistemasidagi qiymati nima?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%X\", 159);\n    return 0;\n}",
            "options": [
              "9F",
              "A0",
              "8F",
              "9E"
            ],
            "answer": 0,
            "explanation": "159 / 16 = 9 qoldiq 15 (F). Natija 9F."
          },
          {
            "type": "predict_output",
            "q": "77 sonining 8-lik (Octal) sanoq sistemasidagi qiymati qanday?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%o\", 77);\n    return 0;\n}",
            "options": [
              "115",
              "105",
              "125",
              "77"
            ],
            "answer": 0,
            "explanation": "77 / 8 = 9 (qoldiq 5), 9 / 8 = 1 (qoldiq 1). Natija 115."
          },
          {
            "type": "predict_output",
            "q": "42 sonining 2-likdagi (binary) qiymati qaysi variantda töğri körsatilgan?",
            "code": "#include <stdio.h>\nint main() {\n    int x = 42;\n    return 0;\n}",
            "options": [
              "101010",
              "110010",
              "100110",
              "101100"
            ],
            "answer": 0,
            "explanation": "42 = 32 + 8 + 2 = 101010_2."
          },
          {
            "type": "predict_output",
            "q": "C tilida 0x2F soni 10-lik sanoq sistemasida neçiga teng?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%d\", 0x2F);\n    return 0;\n}",
            "options": [
              "47",
              "37",
              "45",
              "51"
            ],
            "answer": 0,
            "explanation": "0x2F = 2*16 + 15 = 47."
          },
          {
            "type": "predict_output",
            "q": "C tilida 057 sakkizlik (octal) soni 10-likda neçiga teng?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%d\", 057);\n    return 0;\n}",
            "options": [
              "47",
              "57",
              "45",
              "39"
            ],
            "answer": 0,
            "explanation": "5*8 + 7 = 47."
          },
          {
            "type": "predict_output",
            "q": "Ikkilikdagi 101101 soni 16-likda qanday ifodalanadi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%X\", 45);\n    return 0;\n}",
            "options": [
              "2D",
              "3D",
              "2C",
              "2E"
            ],
            "answer": 0,
            "explanation": "0010 (2) va 1101 (D) = 2D."
          },
          {
            "type": "predict_output",
            "q": "Ikkilik qöşiş amali natijasini toping: 1011_2 + 0110_2",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%d\", 11 + 6);\n    return 0;\n}",
            "options": [
              "17",
              "16",
              "18",
              "15"
            ],
            "answer": 0,
            "explanation": "11 + 6 = 17 (10001_2)."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida sonni 16-likda '0x' prefiksi bilan birga çiqariş spetsifikatori qaysi?",
            "code": "printf(\"%#x\", 255);",
            "options": [
              "%#x",
              "%0x",
              "%x#",
              "%hx"
            ],
            "answer": 0,
            "explanation": "%#x prefiks bilan birga çiqaradi."
          },
          {
            "type": "predict_output",
            "q": "255 sonining 16-lik sanoq sistemasidagi qiymati nima?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%X\", 255);\n    return 0;\n}",
            "options": [
              "FF",
              "FE",
              "100",
              "EE"
            ],
            "answer": 0,
            "explanation": "255 = FF_16."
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
            "explanation": "std::hex manipulyatori keyingi çiqadigan sonlarni 16-likda (kiçik harfda) çiqaradi: 2a."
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
            "explanation": "C++ standart kutubxonasidagi `<bitset>` sinfi sonlarni bitlar körinişida formatlaş uçun xizmat qiladi."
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
          },
          {
            "type": "predict_output",
            "q": "C++ da önlik 12 sonini 2-likdagi qiymati qaysi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (12 == 0b1100);\n    return 0;\n}",
            "options": [
              "1",
              "0",
              "12",
              "1100"
            ],
            "answer": 0,
            "explanation": "12 = 0b1100, şuning uçun 1 (true)."
          },
          {
            "type": "predict_output",
            "q": "C++ da 159 sonini hex manipulyatori bilan çop etiş natijasi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << hex << uppercase << 159;\n    return 0;\n}",
            "options": [
              "9F",
              "9f",
              "A0",
              "8F"
            ],
            "answer": 0,
            "explanation": "159 16-likda 9F."
          },
          {
            "type": "predict_output",
            "q": "C++ da 77 sonini oct manipulyatori orqali çiqarganda natija:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << oct << 77;\n    return 0;\n}",
            "options": [
              "115",
              "105",
              "77",
              "125"
            ],
            "answer": 0,
            "explanation": "77 8-likda 115."
          },
          {
            "type": "predict_output",
            "q": "C++14 binar literali böyiça uşbu kod nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << 0b101010;\n    return 0;\n}",
            "options": [
              "42",
              "21",
              "84",
              "101010"
            ],
            "answer": 0,
            "explanation": "0b101010 = 42."
          },
          {
            "type": "predict_output",
            "q": "C++ da 0x2F soni ekranga önlikda çiqarilsa:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << dec << 0x2F;\n    return 0;\n}",
            "options": [
              "47",
              "37",
              "45",
              "51"
            ],
            "answer": 0,
            "explanation": "0x2F = 47."
          },
          {
            "type": "predict_output",
            "q": "C++ da 057 sakkizlik soni dec manipulyatori bilan nima böladi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << 057;\n    return 0;\n}",
            "options": [
              "47",
              "57",
              "40",
              "49"
            ],
            "answer": 0,
            "explanation": "057 = 47."
          },
          {
            "type": "predict_output",
            "q": "C++ da 0b101101 sonining 16-likdagi qiymati:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << hex << uppercase << 0b101101;\n    return 0;\n}",
            "options": [
              "2D",
              "3D",
              "45",
              "2C"
            ],
            "answer": 0,
            "explanation": "45 = 2D."
          },
          {
            "type": "predict_output",
            "q": "C++ da ikkilik qöşiş: 0b1011 + 0b0110",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (0b1011 + 0b0110);\n    return 0;\n}",
            "options": [
              "17",
              "16",
              "18",
              "15"
            ],
            "answer": 0,
            "explanation": "11 + 6 = 17."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da son oldiga '0x' yoki '0' prefiksini körsatiş manipulyatori:",
            "code": "cout << showbase << hex << 255;",
            "options": [
              "showbase",
              "setbase",
              "hexbase",
              "prefix"
            ],
            "answer": 0,
            "explanation": "std::showbase prefiks qöşadi."
          },
          {
            "type": "predict_output",
            "q": "C++ da 255 sonining 16-likdagi körinişi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << hex << uppercase << 255;\n    return 0;\n}",
            "options": [
              "FF",
              "ff",
              "255",
              "FE"
            ],
            "answer": 0,
            "explanation": "255 = FF."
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
            "explanation": "C da '%x' format spetsifikatori C++ da 'cout << hex << n' manipulyatoriga töliq mos keladi.",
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
            "q": "C da format özgarişi faqat joriy printf ga tegişli. C++ da 'cout << hex' manipulyatori keyingi çiqişlarga qanday ta'sir qiladi?",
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
            "q": "C da printf(\"%d\", 0x0A) va C++ da cout << 0x0A nima çiqaradi?",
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
            "q": "C da sanoq sistemalarini kiritiş uçun scanf da qaysi formatlar bor?",
            "options": [
              "%d (10), %o (8), %x (16)",
              "%dec, %oct, %hex",
              "Faqat %d",
              "%b, %o, %h"
            ],
            "answer": 0,
            "explanation": "scanf(\"%d\", &a) 10-lik, scanf(\"%o\", &a) 8-lik, scanf(\"%x\", &a) 16-lik kiritişni ta'minlaydi.",
            "code": "int n; scanf(\"%x\", &n); // 16-likda öqiş"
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
          },
          {
            "type": "multiple_choice",
            "q": "12 sonining ikkilikdagi körinişi C va C++ da qaysi literallar orqali teng kuçli?",
            "options": [
              "C: 12 va C++14: 0b1100",
              "C: 0x12 va C++: 12",
              "C: 012 va C++: 12",
              "Ikkisida ham faqat 12"
            ],
            "answer": 0,
            "explanation": "0b1100 önlikdagi 12 ga teng."
          },
          {
            "type": "multiple_choice",
            "q": "C dagi printf(\"%X\", n) bilan C++ dagi qaysi ifoda aynan bir xil 16-lik natija beradi?",
            "options": [
              "cout << hex << uppercase << n",
              "cout << hex << n",
              "cout << oct << n",
              "cout << dec << n"
            ],
            "answer": 0,
            "explanation": "%X katta harflarda çiqaradi."
          },
          {
            "type": "multiple_choice",
            "q": "C dagi printf(\"%o\", n) ning C++ dagi ekvivalenti qaysi?",
            "options": [
              "cout << oct << n",
              "cout << hex << n",
              "cout << dec << n",
              "cout << bin << n"
            ],
            "answer": 0,
            "explanation": "%o sakkizlik (octal) format."
          },
          {
            "type": "multiple_choice",
            "q": "42 sonining ikkilikdagi qiymati 101010_2 bölib, 16-likda nima böladi?",
            "options": [
              "2A",
              "2B",
              "3A",
              "29"
            ],
            "answer": 0,
            "explanation": "42 = 2A_16."
          },
          {
            "type": "multiple_choice",
            "q": "0x2F va 057 sonlari C va C++ da özaro tengmi?",
            "options": [
              "Ha, ikkalasi ham 47 ga teng",
              "Yöq, 0x2F katta",
              "Yöq, 057 katta",
              "Sintaktik xato"
            ],
            "answer": 0,
            "explanation": "Ikkalasi ham 47 ga teng."
          },
          {
            "type": "multiple_choice",
            "q": "Ikkilik 101101 soni önlikda neçiga teng?",
            "options": [
              "45",
              "43",
              "47",
              "41"
            ],
            "answer": 0,
            "explanation": "32 + 8 + 4 + 1 = 45."
          },
          {
            "type": "multiple_choice",
            "q": "C dagi printf(\"%#x\", 255) va C++ dagi qaysi kod 0xff çiqaradi?",
            "options": [
              "cout << showbase << hex << 255",
              "cout << hex << 255",
              "cout << uppercase << 255",
              "cout << dec << 255"
            ],
            "answer": 0,
            "explanation": "std::showbase prefiks çiqaradi."
          },
          {
            "type": "multiple_choice",
            "q": "10001_2 ikkilik soni önlikda neçiga teng?",
            "options": [
              "17",
              "15",
              "19",
              "33"
            ],
            "answer": 0,
            "explanation": "16 + 1 = 17."
          },
          {
            "type": "multiple_choice",
            "q": "Sanoq sistemalarida bitta 16-lik raqam (Hex digit) xotirada neça bitga töğri keladi?",
            "options": [
              "4 bit (nibble)",
              "8 bit",
              "2 bit",
              "16 bit"
            ],
            "answer": 0,
            "explanation": "16 = 2^4, demak 4 bit."
          },
          {
            "type": "multiple_choice",
            "q": "255 soni 1 bayt (8 bit) da qanday ifodalanadi?",
            "options": [
              "11111111_2 (barça 8 bit 1)",
              "10000000_2",
              "01111111_2",
              "11110000_2"
            ],
            "answer": 0,
            "explanation": "255 = 11111111_2."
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
          },
          {
            "type": "predict_output",
            "q": "'A' ning kodi 65 bölsa, 'E' harfining ASCII kodi neçiga teng?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%d\", 'A' + 4);\n    return 0;\n}",
            "options": [
              "69",
              "68",
              "70",
              "65"
            ],
            "answer": 0,
            "explanation": "'A' = 65, 'E' = 69."
          },
          {
            "type": "predict_output",
            "q": "Belgidan raqam ajratiş: '7' - '0' amali nima natija beradi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%d\", '7' - '0');\n    return 0;\n}",
            "options": [
              "7",
              "0",
              "48",
              "55"
            ],
            "answer": 0,
            "explanation": "55 - 48 = 7."
          },
          {
            "type": "predict_output",
            "q": "Kiçik 'b' harfidan 32 ayirilsa qaysi belgi hosil böladi?",
            "code": "#include <stdio.h>\nint main() {\n    char ch = 'b' - 32;\n    printf(\"%c\", ch);\n    return 0;\n}",
            "options": [
              "B",
              "A",
              "b",
              "C"
            ],
            "answer": 0,
            "explanation": "'b' (98) - 32 = 66 ('B')."
          },
          {
            "type": "predict_output",
            "q": "ASCII jadvalida yangi qatorga ötiş '\\n' belgisi kodi neçiga teng?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%d\", '\\n');\n    return 0;\n}",
            "options": [
              "10",
              "13",
              "0",
              "32"
            ],
            "answer": 0,
            "explanation": "Line Feed '\\n' = 10."
          },
          {
            "type": "predict_output",
            "q": "'0' raqamining ASCII kodi 16-likda qanday yoziladi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"0x%X\", '0');\n    return 0;\n}",
            "options": [
              "0x30",
              "0x48",
              "0x00",
              "0x20"
            ],
            "answer": 0,
            "explanation": "'0' = 48 = 0x30."
          },
          {
            "type": "predict_output",
            "q": "0x4B kodi qaysi belgini ifodalaydi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%c\", 0x4B);\n    return 0;\n}",
            "options": [
              "K",
              "J",
              "L",
              "M"
            ],
            "answer": 0,
            "explanation": "0x4B = 75 = 'K'."
          },
          {
            "type": "predict_output",
            "q": "Böşliq (Space) belgisining ASCII kodi neçiga teng?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%d\", ' ');\n    return 0;\n}",
            "options": [
              "32",
              "0",
              "10",
              "48"
            ],
            "answer": 0,
            "explanation": "Space = 32."
          },
          {
            "type": "predict_output",
            "q": "'Z' - 'A' + 1 ifodasi nimani anglatadi va qiymati neçiga teng?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%d\", 'Z' - 'A' + 1);\n    return 0;\n}",
            "options": [
              "26",
              "25",
              "27",
              "90"
            ],
            "answer": 0,
            "explanation": "90 - 65 + 1 = 26."
          },
          {
            "type": "predict_output",
            "q": "Null-terminator '\\0' belgisining sonli qiymati neçiga teng?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%d\", '\\0');\n    return 0;\n}",
            "options": [
              "0",
              "48",
              "-1",
              "1"
            ],
            "answer": 0,
            "explanation": "Null = 0."
          },
          {
            "type": "multiple_choice",
            "q": "Standart ASCII jadvali jami neça xil belgini standartlaştiradi?",
            "options": [
              "128 ta (0..127)",
              "256 ta",
              "64 ta",
              "100 ta"
            ],
            "answer": 0,
            "explanation": "Standart ASCII 0..127 jami 128 ta belgidir."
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
            "q": "std::bitset orqali bitlarni inkor qiliş (~):",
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
            "explanation": "C++ da belgili literal char toifasida böladi va sizeof('A') == 1 bayt.",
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
          },
          {
            "type": "predict_output",
            "q": "C++ da 'E' harfining ASCII kodi qanday hisoblanadi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << int('A' + 4);\n    return 0;\n}",
            "options": [
              "69",
              "68",
              "70",
              "65"
            ],
            "answer": 0,
            "explanation": "'A' + 4 = 69."
          },
          {
            "type": "predict_output",
            "q": "C++ da '7' - '0' belgilar ayirmasi natijasi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << ('7' - '0');\n    return 0;\n}",
            "options": [
              "7",
              "0",
              "48",
              "55"
            ],
            "answer": 0,
            "explanation": "55 - 48 = 7."
          },
          {
            "type": "predict_output",
            "q": "C++ da char('b' - 32) ifodasi nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << char('b' - 32);\n    return 0;\n}",
            "options": [
              "B",
              "A",
              "b",
              "C"
            ],
            "answer": 0,
            "explanation": "98 - 32 = 66 ('B')."
          },
          {
            "type": "predict_output",
            "q": "C++ da '\\n' ning ASCII kodi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << int('\\n');\n    return 0;\n}",
            "options": [
              "10",
              "13",
              "0",
              "32"
            ],
            "answer": 0,
            "explanation": "'\\n' = 10."
          },
          {
            "type": "predict_output",
            "q": "C++ da '0' raqamining 16-likdagi kodi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << hex << int('0');\n    return 0;\n}",
            "options": [
              "30",
              "48",
              "0",
              "20"
            ],
            "answer": 0,
            "explanation": "48 = 0x30."
          },
          {
            "type": "predict_output",
            "q": "C++ da char(0x4B) belgisi nima?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << char(0x4B);\n    return 0;\n}",
            "options": [
              "K",
              "J",
              "L",
              "M"
            ],
            "answer": 0,
            "explanation": "0x4B = 'K'."
          },
          {
            "type": "predict_output",
            "q": "C++ da böşliq kodi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << int(' ');\n    return 0;\n}",
            "options": [
              "32",
              "0",
              "10",
              "48"
            ],
            "answer": 0,
            "explanation": "Space = 32."
          },
          {
            "type": "predict_output",
            "q": "C++ da 'Z' - 'A' + 1 neçiga teng?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << ('Z' - 'A' + 1);\n    return 0;\n}",
            "options": [
              "26",
              "25",
              "27",
              "90"
            ],
            "answer": 0,
            "explanation": "26 ta harf."
          },
          {
            "type": "predict_output",
            "q": "C++ da '\\0' null belgisining sonli qiymati:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << int('\\0');\n    return 0;\n}",
            "options": [
              "0",
              "48",
              "-1",
              "1"
            ],
            "answer": 0,
            "explanation": "Null = 0."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da belgining ASCII kodini butun songa aylantirişning eng toza usuli qaysi?",
            "options": [
              "static_cast<int>(ch)",
              "to_int(ch)",
              "ch.toInt()",
              "parse(ch)"
            ],
            "answer": 0,
            "explanation": "static_cast<int>(ch) standart tur özgartirişdir."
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
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da 'A' va 'a' harflarining ASCII kodlari farqi neçiga teng?",
            "options": [
              "Aynan 32 ga teng",
              "16 ga teng",
              "64 ga teng",
              "Harflarga qarab özgaradi"
            ],
            "answer": 0,
            "explanation": "'a' - 'A' = 97 - 65 = 32."
          },
          {
            "type": "multiple_choice",
            "q": "C tilidagi printf(\"%d\", '7' - '0') va C++ dagi cout << ('7' - '0') natijasi:",
            "options": [
              "Ikkalasida ham 7 çiqadi",
              "C da 48, C++ da 7",
              "Ikkalasida ham '7' çiqadi",
              "Kompilyatsiya xatosi"
            ],
            "answer": 0,
            "explanation": "Ikkalasida ham 7 çiqadi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida sizeof('A') 4 bayt, C++ da esa 1 bayt çiqişining sababi nima?",
            "options": [
              "C da belgi literali 'int' turiga, C++ da esa 'char' turiga ega",
              "C da xotira köp sarflanadi",
              "C++ da char 4 bayt böladi",
              "Xatolik yöq, ikkalasida ham 1 bayt"
            ],
            "answer": 0,
            "explanation": "C da belgi literallari int, C++ da char turiga ega."
          },
          {
            "type": "multiple_choice",
            "q": "LF ('\\n') va CR ('\\r') belgilarining ASCII kodlari mos ravişda qaysilar?",
            "options": [
              "10 va 13",
              "13 va 10",
              "0 va 32",
              "32 va 0"
            ],
            "answer": 0,
            "explanation": "'\\n' = 10, '\\r' = 13."
          },
          {
            "type": "multiple_choice",
            "q": "ASCII jadvalidagi 0 dan 31 gaça bölgan belgilar qanday belgilar deb ataladi?",
            "options": [
              "Boşqaruvçi belgilar (Control characters)",
              "Çop etiluvçi belgilar",
              "Raqamlar",
              "Tiniş belgilari"
            ],
            "answer": 0,
            "explanation": "Control characters çop etilmaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Özbek tilidagi 'o'' va 'g'' harflari standart ASCII jadvaliga kiradimi?",
            "options": [
              "Yöq, çunki standart ASCII faqat 0..127 gaça ingliz belgilarini öz içiga oladi (UTF-8 kerak)",
              "Ha, 128 dan keyin kiradi",
              "Ha, töliq kiradi",
              "Faqat boş harflari kiradi"
            ],
            "answer": 0,
            "explanation": "ASCII da faqat 0..127 ingliz harflari bor."
          },
          {
            "type": "multiple_choice",
            "q": "Belgi raqam ekanligini tekşiriş uçun töğri şart qaysi?",
            "options": [
              "ch >= '0' && ch <= '9'",
              "ch >= 0 && ch <= 9",
              "ch == '0' || ch == '9'",
              "ch == isdigit"
            ],
            "answer": 0,
            "explanation": "ASCII ketma-ket joylaşgani sababli ch >= '0' && ch <= '9'."
          },
          {
            "type": "multiple_choice",
            "q": "char c = 'A'; c = c | 32; amali natijasi nima böladi?",
            "options": [
              "'a' (kiçik harfga aylanadi)",
              "'A'",
              "'B'",
              "' '"
            ],
            "answer": 0,
            "explanation": "| 32 amali 5-bitni 1 qilib kiçik harfga aylantiradi."
          },
          {
            "type": "multiple_choice",
            "q": "char c = 'a'; c = c & ~32; amali natijasi nima böladi?",
            "options": [
              "'A' (katta harfga aylanadi)",
              "'a'",
              "0",
              "32"
            ],
            "answer": 0,
            "explanation": "& ~32 amali 5-bitni öçirib katta harfga aylantiradi."
          },
          {
            "type": "multiple_choice",
            "q": "Standart ASCII da DEL (Delete) belgisining kodi neçiga teng?",
            "options": [
              "127 (0x7F)",
              "128",
              "255",
              "0"
            ],
            "answer": 0,
            "explanation": "DEL = 127."
          }
        ]
      }
    },
    {
      "id": 3,
      "moduleId": "module_03",
      "title": "3-Bosqiç: Algoritmlar va Blok-sxemalar",
      "desc": "GOST standartlari, çiziqli, tarmoqlanuvçi va takrorlanuvçi algoritmlar.",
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
          },
          {
            "type": "multiple_choice",
            "q": "Blok-sxemada şart tekşiriş (if) qaysi geometrik şakl bilan tasvirlanadi?",
            "options": [
              "Romb",
              "Töğri törtburçak",
              "Parallelogramm",
              "Oval"
            ],
            "answer": 0,
            "explanation": "Romb şart va tarmoqlaniş bloki."
          },
          {
            "type": "multiple_choice",
            "q": "Blok-sxemada ma'lumotlarni kiritiş/çiqariş (scanf/printf) qaysi şakl bilan beriladi?",
            "options": [
              "Parallelogramm",
              "Romb",
              "Doira",
              "Trapetsiya"
            ],
            "answer": 0,
            "explanation": "Parallelogramm I/O amallaridir."
          },
          {
            "type": "multiple_choice",
            "q": "Qadamlar soni oldindan aniq bölgan takrorlanuvçi algoritm qanday ataladi?",
            "options": [
              "Siklik algoritm",
              "Çiziqli algoritm",
              "Tarmoqlanuvçi algoritm",
              "Tasodifiy algoritm"
            ],
            "answer": 0,
            "explanation": "Takrorlanuvçi algoritm - siklik algoritm."
          },
          {
            "type": "multiple_choice",
            "q": "Algoritmning diskretlik xossasi nimani anglatadi?",
            "options": [
              "Har bir qadamning alohida va ketma-ket aniq amallardan iboratligi",
              "Barça uçun tuşunarliligi",
              "Natijaga erişiş kafolati",
              "Dasturlaş tilida yozilişi"
            ],
            "answer": 0,
            "explanation": "Diskretlik - bölinuvçan qadamlar."
          },
          {
            "type": "multiple_choice",
            "q": "Algoritmning ommaviylik (universallik) xossasi nimani bildiradi?",
            "options": [
              "Bir turdagi barça boşlanğiç ma'lumotlar uçun yaroqliligi",
              "Faqat bitta masalani yeçişi",
              "Tez işlaşi",
              "Grafik körinişdaligi"
            ],
            "answer": 0,
            "explanation": "Universallik - ommaviylik xossasi."
          },
          {
            "type": "multiple_choice",
            "q": "Faqat ketma-ket bajariladigan, heç qanday şartsiz amallar qanday algoritm tuzilmasi?",
            "options": [
              "Çiziqli algoritm",
              "Tarmoqlanuvçi algoritm",
              "Siklik algoritm",
              "Rekursiv algoritm"
            ],
            "answer": 0,
            "explanation": "Çiziqli algoritm."
          },
          {
            "type": "multiple_choice",
            "q": "Blok-sxemada algoritmning boşi va oxiri qanday şaklda tasvirlanadi?",
            "options": [
              "Oval (ellips)",
              "Kvadrat",
              "Uçburçak",
              "Romb"
            ],
            "answer": 0,
            "explanation": "Boşlaniş va tugaş oval bilan tasvirlanadi."
          },
          {
            "type": "multiple_choice",
            "q": "Ikkita sonning EKUBini topiş Evklid algoritmi qaysi tuzilmaga misol?",
            "options": [
              "Takrorlanuvçi (siklik) algoritm",
              "Çiziqli algoritm",
              "Faqat şartli",
              "Doimiy algoritm"
            ],
            "answer": 0,
            "explanation": "Evklid algoritmi siklikdir."
          },
          {
            "type": "multiple_choice",
            "q": "Algoritmning natijaviylik (çekliylik) xossasi nimani anglatadi?",
            "options": [
              "Çekli sondagi qadamlardan söng aniq natija berib töxtaşi",
              "Çeksiz işlaşi",
              "Natija noaniq bölişi",
              "Xotirani töldirişi"
            ],
            "answer": 0,
            "explanation": "Natijaviylik çekli qadamda töxtaşni talab qiladi."
          },
          {
            "type": "multiple_choice",
            "q": "Blok-sxemada qiymat beriş amali (a = b + c) qaysi şaklda yoziladi?",
            "options": [
              "Töğri törtburçak",
              "Romb",
              "Parallelogramm",
              "Doira"
            ],
            "answer": 0,
            "explanation": "Hisoblaş - törtburçak."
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
          },
          {
            "type": "multiple_choice",
            "q": "C++ da if-else şart strukturasi blok-sxemaning qaysi blokiga mos keladi?",
            "options": [
              "Romb (şart bloki)",
              "Parallelogramm",
              "Töğri törtburçak",
              "Oval"
            ],
            "answer": 0,
            "explanation": "if-else romb bloki."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da cin >> x va cout << y amallari blok-sxemada qaysi blokda böladi?",
            "options": [
              "Parallelogramm (kiritiş/çiqariş)",
              "Töğri törtburçak",
              "Romb",
              "Ellips"
            ],
            "answer": 0,
            "explanation": "I/O parallelogramm."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da for siklining blok-sxemadagi tuzilişi nimalardan iborat?",
            "options": [
              "Boşlanğiç qiymat beriş, şart tekşiriş va qadam özgarişi",
              "Faqat bitta romb",
              "Faqat parallelogramm",
              "Faqat oval"
            ],
            "answer": 0,
            "explanation": "for siklida initsializatsiya, şart va qadam mavjud."
          },
          {
            "type": "multiple_choice",
            "q": "Algoritmik murakkablik O(1) nimani anglatadi?",
            "options": [
              "Kiruvçi ma'lumotlar hajmiga boğliq bölmagan özgarmas vaqt",
              "Çiziqli vaqt",
              "Logarifmik vaqt",
              "Kvadratik vaqt"
            ],
            "answer": 0,
            "explanation": "O(1) özgarmas doimiy vaqt."
          },
          {
            "type": "multiple_choice",
            "q": "Massiv elementlarini bittalab körib çiqiş algoritmining vaqt murakkabligi qanday?",
            "options": [
              "O(n) - çiziqli",
              "O(1)",
              "O(n^2)",
              "O(log n)"
            ],
            "answer": 0,
            "explanation": "n ta elementni köriş O(n) vaqt oladi."
          },
          {
            "type": "multiple_choice",
            "q": "Binar qidiruv (Binary Search) algoritmining vaqt murakkabligi:",
            "options": [
              "O(log n)",
              "O(n)",
              "O(n^2)",
              "O(1)"
            ],
            "answer": 0,
            "explanation": "Binar qidiruv O(log n)."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da rekursiv funksiyalarning töxtaş şarti nima deb ataladi?",
            "options": [
              "Base case (asosiy holat)",
              "Recursive step",
              "Break condition",
              "Return type"
            ],
            "answer": 0,
            "explanation": "Base case töxtaş şartidir."
          },
          {
            "type": "multiple_choice",
            "q": "Ikkita massivni saralaşda Bubble Sort ning örtaça vaqt murakkabligi:",
            "options": [
              "O(n^2)",
              "O(n)",
              "O(log n)",
              "O(n log n)"
            ],
            "answer": 0,
            "explanation": "Bubble sort O(n^2)."
          },
          {
            "type": "multiple_choice",
            "q": "Algoritmni sözlar orqali ifodalaş nima deyiladi?",
            "options": [
              "Psevdo-kod (yoki sözli tavsif)",
              "Kompilyator",
              "Maşina kodi",
              "Blok-sxema"
            ],
            "answer": 0,
            "explanation": "Psevdokod sözli ifodalaşdir."
          },
          {
            "type": "multiple_choice",
            "q": "Blok-sxemada boşqa sahifaga ötiş boğlovçisi (connector) qanday şaklda böladi?",
            "options": [
              "Kiçik doira",
              "Katta romb",
              "Kvadrat",
              "Uçburçak"
            ],
            "answer": 0,
            "explanation": "Doiraça boğlovçidir."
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
            "explanation": "Har ikkala tilda ham dastur bajarilişi main() funksiyasidan boşlanadi.",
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
          },
          {
            "type": "multiple_choice",
            "q": "C dagi scanf/printf va C++ dagi cin/cout blok-sxemada bir xil belgilanadimi?",
            "options": [
              "Ha, ikkalasi ham kiritiş-çiqariş parallelogrammida tasvirlanadi",
              "Yöq, C++ uçun romb işlatiladi",
              "Yöq, C uçun törtburçak işlatiladi",
              "Standartda farqlanadi"
            ],
            "answer": 0,
            "explanation": "Blok sxema tildan mustaqil."
          },
          {
            "type": "multiple_choice",
            "q": "Dasturning xotira böyiça murakkabligi (Space Complexity) nima?",
            "options": [
              "Algoritm bajarilişi uçun talab qilinadigan qöşimça xotira miqdori",
              "Dastur faylining hajmi",
              "Kompilyatsiya vaqti",
              "Ekranga çiqarilgan belgilar soni"
            ],
            "answer": 0,
            "explanation": "Space complexity operativ xotira sarfidir."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da while va do-while ning asosiy farqi qaysi?",
            "options": [
              "do-while şart qanoatlantirilmasa ham kamida 1 marta bajariladi",
              "while kamida 1 marta bajariladi",
              "Heç qanday farqi yöq",
              "do-while da şart tekşirilmaydi"
            ],
            "answer": 0,
            "explanation": "do-while kamida bir marta işlaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Deterministik algoritm nima?",
            "options": [
              "Bir xil kiruvçi ma'lumotlar berilganda har doim bir xil natija beruvçi algoritm",
              "Tasodifiy sonlar generatsiya qiluvçi algoritm",
              "Natijasi oldindan noma'lum algoritm",
              "Faqat bir marta işlovçi algoritm"
            ],
            "answer": 0,
            "explanation": "Determinizm bir xil natija berişdir."
          },
          {
            "type": "multiple_choice",
            "q": "Top-down (yuqoridan pastga) dasturlaş paradigmasi nima?",
            "options": [
              "Katta masalani kiçik funksiyalarga bölib yeçiş",
              "Pastdan tepaga kod yoziş",
              "Faqat main içida yoziş",
              "Massivlardan boşlaş"
            ],
            "answer": 0,
            "explanation": "Top-down modullarga bölişdir."
          },
          {
            "type": "multiple_choice",
            "q": "Algoritmdagi çeksiz sikl (infinite loop) nimaga olib keladi?",
            "options": [
              "Dasturning qotib qolişi va javob bermay qolişiga",
              "Dasturning tezlaşişiga",
              "Kompilyatsiya xatosiga",
              "Fayl öçib ketişiga"
            ],
            "answer": 0,
            "explanation": "Çeksiz sikl qotib qolişga sabab böladi."
          },
          {
            "type": "multiple_choice",
            "q": "Dry-run (stol ustida tekşiriş) usuli nima?",
            "options": [
              "Algoritm va kodni kompyutersiz, qoğozda özgaruvçilar jadvalini tuzib qadamma-qadam tahlil qiliş",
              "Kodni kompyuterda run qiliş",
              "Avtomatik test yoziş",
              "Kompilyator sozlamasi"
            ],
            "answer": 0,
            "explanation": "Dry-run qölda tekşirişdir."
          },
          {
            "type": "multiple_choice",
            "q": "Greedy (oçköz) algoritmlarning asosiy xususiyati nima?",
            "options": [
              "Har bir bosqiçda ayni paytdagi eng optimal (mahalliy eng yaxşi) yeçimni tanlaş",
              "Barça variantlarni körib çiqiş",
              "Eng yomon variantni tanlaş",
              "Tasodifiy tanlaş"
            ],
            "answer": 0,
            "explanation": "Greedy hozirgi qadamdagi eng yaxşi variantni oladi."
          },
          {
            "type": "multiple_choice",
            "q": "Bölib taşla va hukmronlik qil (Divide and Conquer) usuli qaysi algoritmda qöllaniladi?",
            "options": [
              "Merge Sort va Quick Sort",
              "Bubble Sort",
              "Linear Search",
              "Counting Sort"
            ],
            "answer": 0,
            "explanation": "Merge sort va Quick sort bölib taşlaş tamoyiliga asoslangan."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da kodning samaradorligini ölçaşda nima eng asosiy omil hisoblanadi?",
            "options": [
              "Asimptotik vaqt (Big O) va xotira murakkabligi",
              "Kod qatorlari soni",
              "Fayl nomi uzunligi",
              "Izohlarning köpligi"
            ],
            "answer": 0,
            "explanation": "Vaqt va xotira Big O murakkabligi."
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
            "explanation": "C tilida printf() asosiy çiqariş funksiyasidir.",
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
            "explanation": "scanf(\"%d\", &x) manzil (&) orqali qiymatni özgaruvçiga yozadi."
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
            "code": "/* Bu köp\n   qatorli izoh */"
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
            "explanation": "Preprotsessor direktivalari (#include, #define) # belgisi bilan boşlanadi.",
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
          },
          {
            "type": "predict_output",
            "q": "printf(\"%04d\", 42); ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%04d\", 42);\n    return 0;\n}",
            "options": [
              "0042",
              "4200",
              "  42",
              "42"
            ],
            "answer": 0,
            "explanation": "%04d kengligi 4 bölib, böş joylarni 0 bilan töldiradi."
          },
          {
            "type": "predict_output",
            "q": "printf(\"%.2f\", 3.14159); ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%.2f\", 3.14159);\n    return 0;\n}",
            "options": [
              "3.14",
              "3.15",
              "3.1",
              "3.141"
            ],
            "answer": 0,
            "explanation": "%.2f nuqtadan keyin 2 ta belgi çiqaradi (3.14)."
          },
          {
            "type": "predict_output",
            "q": "printf(\"%%d\"); ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%%d\");\n    return 0;\n}",
            "options": [
              "%d",
              "d",
              "%%d",
              "Xatolik"
            ],
            "answer": 0,
            "explanation": "printf içida %% bitta % belgisini çiqaradi, d esa oddiy harf. Natija: %d."
          },
          {
            "type": "predict_output",
            "q": "printf(\"\\\"Salom\\\"\"); ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"\\\"Salom\\\"\");\n    return 0;\n}",
            "options": [
              "\"Salom\"",
              "Salom",
              "\\Salom\\",
              "\\\"Salom\\\""
            ],
            "answer": 0,
            "explanation": "\\\" qöştirnoq belgisini çop etadi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida int turidagi özgaruvçini scanf bilan öqişda nima uçun & qöyiladi?",
            "code": "int a;\nscanf(\"%d\", &a);",
            "options": [
              "Özgaruvçining xotira manzilini uzatiş uçun",
              "Özgaruvçini int qiliş uçun",
              "Xavfsizlik uçun",
              "Majburiy emas"
            ],
            "answer": 0,
            "explanation": "scanf qiymatni yoziş uçun özgaruvçining xotira manziliga (&) muhtoj."
          },
          {
            "type": "predict_output",
            "q": "printf(\"Hello\\tWorld\"); da \\t qanday natija beradi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"A\\tB\");\n    return 0;\n}",
            "options": [
              "A va B örtasida tabulyatsiya (böşliq) böladi",
              "A\\tB çiqadi",
              "Yangi qatorga ötadi",
              "Xatolik beradi"
            ],
            "answer": 0,
            "explanation": "\\t tabulyatsiya belgisidir."
          },
          {
            "type": "multiple_choice",
            "q": "int main() funksiyasi oxirida return 0; ning vazifasi nima?",
            "options": [
              "Dastur muvaffaqiyatli, xatosiz yakunlanganini OS ga bildiriş",
              "Xotirani tozalaş",
              "Ekranni yopiş",
              "0 sonini ekranga çiqariş"
            ],
            "answer": 0,
            "explanation": "0 kodi operatsion tizimga muvaffaqiyatli tugaşni bildiradi."
          },
          {
            "type": "predict_output",
            "q": "printf(\"%+d\", 25); ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%+d\", 25);\n    return 0;\n}",
            "options": [
              "+25",
              "25",
              " 25",
              "+ 25"
            ],
            "answer": 0,
            "explanation": "%+d har doim son işorasini (+ yoki -) körsatadi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida bitta belgini konsoldan öqib olişning eng oddiy funksiyasi qaysi?",
            "options": [
              "getchar()",
              "read()",
              "input()",
              "getch_var()"
            ],
            "answer": 0,
            "explanation": "getchar() bitta belgini öqiydi."
          },
          {
            "type": "predict_output",
            "q": "printf(\"%5d\", 7); ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"[%5d]\", 7);\n    return 0;\n}",
            "options": [
              "[    7]",
              "[7    ]",
              "[00007]",
              "[7]"
            ],
            "answer": 0,
            "explanation": "%5d kengligi 5 bölib, öngga tekislanadi (4 ta böşliq va 7)."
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
            "explanation": ">> (extraction operator) cin oqimidan ma'lumotni olib özgaruvçiga yuklaydi."
          },
          {
            "type": "multiple_choice",
            "q": "std::endl ning \\n dan asosiy farqi nima?",
            "options": [
              "Faqat probel qöyadi",
              "Yangi qatorga ötadi va oqim buferini tozalaydi (flush qiladi)",
              "Faqat 2 ta qator taşlaydi",
              "Farqi yöq"
            ],
            "answer": 1,
            "explanation": "endl yangi qator bilan birga buferdagi ma'lumotni zudlik bilan ekranga çiqarişni majburlaydi.",
            "code": "cout << \"A\" << endl; // '\\n' çiqarib buferni tozalaydi (flush)"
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
            "explanation": "cerr (unbuffered error) va cout (buffered output) ikkalasi ham konsol terminaliga ma'lumot uzatadi, ekranga 'Err OK' çiqadi."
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
          },
          {
            "type": "predict_output",
            "q": "C++ da boolalpha manipulyatori bilan cout << (5 > 2) nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << boolalpha << (5 > 2);\n    return 0;\n}",
            "options": [
              "true",
              "1",
              "TRUE",
              "0"
            ],
            "answer": 0,
            "explanation": "boolalpha mantiqiy qiymatlarni 1/0 örniga true/false qilib çiqaradi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da setw() va setprecision() kabi manipulyatorlar qaysi sarlavha faylida joylaşgan?",
            "options": [
              "<iomanip>",
              "<iostream>",
              "<cmath>",
              "<iomanip.h>"
            ],
            "answer": 0,
            "explanation": "Kiriş-çiqiş formatlaş manipulyatorlari <iomanip> da joylaşgan."
          },
          {
            "type": "predict_output",
            "q": "C++ da endl va '\\n' ning asosiy farqi nimada?",
            "options": [
              "endl buferni darhol tozalaydi (flush), '\\n' esa faqat yangi qatorga ötadi",
              "Heç qanday farqi yöq",
              "endl tezroq işlaydi",
              "'\\n' C++ da işlamaydi"
            ],
            "answer": 0,
            "explanation": "endl buferni flush qiladi, şuning uçun '\\n' tezroq hisoblanadi."
          },
          {
            "type": "predict_output",
            "q": "C++ da cout.precision(3); cout << 3.14159; nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout.precision(3);\n    cout << 3.14159;\n    return 0;\n}",
            "options": [
              "3.14",
              "3.142",
              "3.1",
              "3.141"
            ],
            "answer": 0,
            "explanation": "Standart precision(3) umumiy 3 ta raqamni saqlaydi (3.14)."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da cin orqali probelli butun satrni öqiş uçun nima işlatiladi?",
            "options": [
              "getline(cin, s)",
              "cin >> s",
              "cin.read(s)",
              "gets(s)"
            ],
            "answer": 0,
            "explanation": "getline() böşliqlari bilan butun satrni öqiydi."
          },
          {
            "type": "predict_output",
            "q": "C++ da cerr oqimining cout dan farqi nima?",
            "options": [
              "cerr xatoliklar oqimi bölib, buferlanmaydi (unbuffered)",
              "cerr faylga yozadi",
              "cerr sekin işlaydi",
              "Heç qanday farqi yöq"
            ],
            "answer": 0,
            "explanation": "std::cerr standart xatolik oqimidir va buferlanmaydi."
          },
          {
            "type": "predict_output",
            "q": "C++ da cin.ignore() nima vazifani bajaradi?",
            "options": [
              "Kiritiş oqimidagi qolib ketgan belgilarni (masalan enter '\\n') taşlab yuboradi",
              "Dasturni töxtatadi",
              "Özgaruvçini öçiradi",
              "Ekranni tozalaydi"
            ],
            "answer": 0,
            "explanation": "cin.ignore() kiritiş buferidagi kutilmagan belgilarni tozalaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da std::noshowbase manipulyatori nima qiladi?",
            "options": [
              "Sonlar oldidagi '0x' yoki '0' prefikslarini yaşiradi",
              "Sonlarni manfiy qiladi",
              "Nollarni öçiradi",
              "Önlikka ötkazadi"
            ],
            "answer": 0,
            "explanation": "noshowbase prefikslarni körsatişni öçiradi."
          },
          {
            "type": "predict_output",
            "q": "C++ da cout << fixed << setprecision(2) << 5.0; nima çiqaradi?",
            "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() {\n    cout << fixed << setprecision(2) << 5.0;\n    return 0;\n}",
            "options": [
              "5.00",
              "5",
              "5.0",
              "5.000"
            ],
            "answer": 0,
            "explanation": "fixed va setprecision(2) nuqtadan keyin aniq 2 ta nol çiqaradi: 5.00."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da fast I/O uçun qaysi qatorlar tavsiya etiladi?",
            "options": [
              "ios_base::sync_with_stdio(false); cin.tie(NULL);",
              "cin.fast();",
              "cout.speed();",
              "ios::quick;"
            ],
            "answer": 0,
            "explanation": "sync_with_stdio(false) va cin.tie(NULL) C++ kiritiş-çiqarişini keskin tezlaştiradi."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "printf va cout orasidagi eng muhim farq nima?",
            "options": [
              "printf faqat sonlar bilan işlaydi",
              "cout da son çiqarib bölmaydi",
              "Ikkisi aynan bir xil",
              "cout toifani avtomatik taniydi (type-safe), printf ga esa %d, %s kabi format kerak"
            ],
            "answer": 3,
            "explanation": "cout xavfsiz (type-safe) bölib, özgaruvçi toifasini kompilyator özi aniqlaydi.",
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
            "explanation": "sprintf buferga formatlangan '2026-KIUT' matnini yozadi, printf esa uni konsolga çop etadi."
          },
          {
            "type": "multiple_choice",
            "q": "Nega scanf da özgaruvçi oldiga & qöyiladi, lekin cin >> x da & qöyilmaydi?",
            "options": [
              "Farqi yöq",
              "cin da özgaruvçi özgarmaydi",
              "cin havola (reference) orqali oladi, scanf esa körsatkiç (pointer) talab qiladi",
              "scanf xato işlaydi"
            ],
            "answer": 2,
            "explanation": "C++ havolalarni (reference) qöllab-quvvatlagani uçun cin içida x ni özgartira oladi.",
            "code": "scanf(\"%d\", &x); // manzil kerak\ncin >> x; // havola (reference) orqali"
          },
          {
            "type": "multiple_choice",
            "q": "C++ dasturida printf dan foydalaniş mumkinmi?",
            "options": [
              "Ha, <cstdio> yoki <stdio.h> ulab bemalol işlatiş mumkin",
              "Faqat Linux da mumkin",
              "Faqat sinflar içida mumkin",
              "Yöq, C++ da printf taqiqlangan"
            ],
            "answer": 0,
            "explanation": "C++ C tilining sintaksisini töliq qöllab-quvvatlaydi, printf ni ham bemalol çaqiriş mumkin.",
            "code": "#include <iostream>\n#include <cstdio>\n// C++ da printf bemalol işlaydi"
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
            "explanation": "Preprotsessor #include va #define kabi direktivalarni qayta işlab matnni tayyorlaydi.",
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
              "C da main() noaniq parametrlarni bildiradi, main(void) esa heç qanday parametr olmaslikni qat'iy bildiradi",
              "main() faqat C++ da işlaydi",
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
            "explanation": "Standart cout C oqimlari bilan sinxronlaşgani sababli biroz sekinroq işlaydi (sync_with_stdio(false) qilinmasa).",
            "code": "ios_base::sync_with_stdio(false); // cout ni tezlaştiriş"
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
          },
          {
            "type": "multiple_choice",
            "q": "C tilidagi printf/scanf bilan C++ dagi cin/cout ning eng katta afzalligi qaysi?",
            "options": [
              "cin/cout turni avtomatik aniqlaydi (type-safe), format spetsifikatori talab qilmaydi",
              "printf tezroq",
              "scanf xotirani kam oladi",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "C++ oqimlari type-safe bölib, %d, %s kabi xatolarga örin qoldirmaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C dagi printf(\"%.2f\", x) ning C++ dagi bevosita ekvivalenti qaysi?",
            "options": [
              "cout << fixed << setprecision(2) << x",
              "cout << precision(2) << x",
              "cout << setprecision(2) << x",
              "cout << x.fixed(2)"
            ],
            "answer": 0,
            "explanation": "fixed va setprecision(2) birgalikda '%.2f' vazifasini töliq bajaradi."
          },
          {
            "type": "multiple_choice",
            "q": "C dagi scanf(\"%s\", str) va C++ dagi cin >> str da qanday umumiy çeklov bor?",
            "options": [
              "Ikkalasi ham birinçi böşliqqa (probelligaça) öqiydi",
              "Faqat raqam öqiydi",
              "Satr uzunligi çeklanmagan",
              "Katta harflarni öqimaydi"
            ],
            "answer": 0,
            "explanation": "Standart kiritiş böşliq (probel yoki enter) kelganda töxtaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C dagi stderr ning C++ dagi töğridan-töğri ekvivalenti qaysi?",
            "options": [
              "std::cerr",
              "std::clog",
              "std::cout",
              "std::cin"
            ],
            "answer": 0,
            "explanation": "stderr C++ da std::cerr ga töliq mos keladi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida stdbool.h ulanmasa bool turi bormi?",
            "options": [
              "C99 gaça yöq edi (0 va 1 işlatilgan), C++ da esa 'bool' tili özining fundamental turidir",
              "C da har doim bor bölgan",
              "C++ da ham yöq",
              "Ikkalasida ham kutubxona kerak"
            ],
            "answer": 0,
            "explanation": "C99 da _Bool kiritilgan, C++ da esa boşidanoq bool örnatilgan kalit söz."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da using namespace std; yozilmasa, cout va cin qanday çaqiriladi?",
            "options": [
              "std::cout va std::cin",
              "cout va cin",
              "system.cout",
              "io::cout"
            ],
            "answer": 0,
            "explanation": "std:: prefiksi standart nomlar maydonini bildiradi."
          },
          {
            "type": "multiple_choice",
            "q": "C dagi fflush(stdout) ning C++ dagi ekvivalenti qaysi?",
            "options": [
              "cout << flush (yoki endl)",
              "cout.clear()",
              "cin.sync()",
              "cout.flush_all()"
            ],
            "answer": 0,
            "explanation": "std::flush va std::endl buferni majburiy tozalaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Qaysi I/O usuli odatda katta hajmdagi ma'lumotlar bilan işlaşda tezroq hisoblanadi?",
            "options": [
              "C dagi scanf va printf (yoki fast I/O yoqilgan cin/cout)",
              "Oddiy cin va cout",
              "Faqat getline",
              "Barçasi bir xil"
            ],
            "answer": 0,
            "explanation": "scanf/printf buferlaş mexanizmi tufayli standart cin/cout dan ança tezroq."
          },
          {
            "type": "multiple_choice",
            "q": "C dagi puts(\"Hi\"); funksiyasining C++ dagi ekvivalenti qaysi?",
            "options": [
              "cout << \"Hi\" << '\\n';",
              "cout << \"Hi\";",
              "cin >> \"Hi\";",
              "print(\"Hi\");"
            ],
            "answer": 0,
            "explanation": "puts() satr oxiriga avtomatik yangi qator '\\n' qöşadi."
          },
          {
            "type": "multiple_choice",
            "q": "C dagi sprintf() funksiyasi nima vazifani bajaradi?",
            "options": [
              "Ma'lumotlarni konsolga emas, xotiradagi satr (string buffer) ga formatlab yozadi",
              "Faqat son çop etadi",
              "Xatolik çiqaradi",
              "Kiritiş öqiydi"
            ],
            "answer": 0,
            "explanation": "sprintf formatlangan matnni xotiradagi char massiviga yozadi."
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
            "q": "C tilida double toifasidagi sonni scanf orqali öqiş formati:",
            "options": [
              "%s",
              "%lf",
              "%d",
              "%f"
            ],
            "answer": 1,
            "explanation": "scanf da double uçun aynan %lf (long float) yozilişi şart.",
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
            "explanation": "1 baytli signed char -128 dan 127 gaça bölgan sonlarni saqlay oladi.",
            "code": "signed char sc; // Qiymatlar diapazoni: ___"
          },
          {
            "type": "predict_output",
            "q": "int a = 7, b = 2; double c = a / b; da c ning qiymati nima böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 7, b = 2;\n    double c = a / b;\n    printf(\"%.1f\", c);\n    return 0;\n}",
            "options": [
              "3.0",
              "3.5",
              "4.0",
              "3"
            ],
            "answer": 0,
            "explanation": "a va b butun son, butun sonli böliniş 3 böladi, keyin 3.0 ga aylanadi."
          },
          {
            "type": "predict_output",
            "q": "int a = 7, b = 2; double c = (double)a / b; da c ning qiymati nima böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 7, b = 2;\n    double c = (double)a / b;\n    printf(\"%.1f\", c);\n    return 0;\n}",
            "options": [
              "3.5",
              "3.0",
              "3",
              "4.0"
            ],
            "answer": 0,
            "explanation": "(double)a amali a ni 7.0 qiladi, 7.0 / 2 = 3.5 böladi."
          },
          {
            "type": "predict_output",
            "q": "64-bitli tizimlarda sizeof(int) neça bayt?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%zu\", sizeof(int));\n    return 0;\n}",
            "options": [
              "4",
              "8",
              "2",
              "16"
            ],
            "answer": 0,
            "explanation": "Standart int 64-bitli arxitekturada 4 bayt (32 bit) egallaydi."
          },
          {
            "type": "predict_output",
            "q": "sizeof(double) neça bayt?",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%zu\", sizeof(double));\n    return 0;\n}",
            "options": [
              "8",
              "4",
              "16",
              "2"
            ],
            "answer": 0,
            "explanation": "double IEEE 754 standarti böyiça 8 bayt (64 bit) dir."
          },
          {
            "type": "predict_output",
            "q": "int a = 5; int b = a++; dan söng a va b qiymatlari:",
            "code": "#include <stdio.h>\nint main() {\n    int a = 5;\n    int b = a++;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
            "options": [
              "6 5",
              "6 6",
              "5 5",
              "5 6"
            ],
            "answer": 0,
            "explanation": "Post-inkrement avval eski qiymatni b ga beradi (5), keyin a ortadi (6)."
          },
          {
            "type": "predict_output",
            "q": "int a = 5; int b = ++a; dan söng a va b qiymatlari:",
            "code": "#include <stdio.h>\nint main() {\n    int a = 5;\n    int b = ++a;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
            "options": [
              "6 6",
              "6 5",
              "5 6",
              "5 5"
            ],
            "answer": 0,
            "explanation": "Pre-inkrement avval a ni 6 qiladi va b ga 6 yozadi."
          },
          {
            "type": "multiple_choice",
            "q": "unsigned short turining qabul qiladigan qiymatlar oraliği qanday?",
            "options": [
              "0 dan 65535 gaça",
              "-32768 dan 32767 gaça",
              "0 dan 255 gaça",
              "0 dan 4294967295 gaça"
            ],
            "answer": 0,
            "explanation": "16-bitli unsigned short 0 dan 2^16-1 (65535) gaça qabul qiladi."
          },
          {
            "type": "predict_output",
            "q": "const int MAX = 50; MAX = 100; kodi nima natija beradi?",
            "code": "#include <stdio.h>\nint main() {\n    const int MAX = 50;\n    // MAX = 100;\n    printf(\"%d\", MAX);\n    return 0;\n}",
            "options": [
              "50 (MAX ni özgartirilsa kompilyatsiya xatosi beradi)",
              "100",
              "0",
              "Ogohlantiriş bilan 100"
            ],
            "answer": 0,
            "explanation": "const özgaruvçini özgartiriş qat'iyan taqiqlangan (Read-only)."
          },
          {
            "type": "predict_output",
            "q": "signed char x = 127; x++; ekranga nima çiqadi?",
            "code": "#include <stdio.h>\nint main() {\n    signed char x = 127;\n    x++;\n    printf(\"%d\", x);\n    return 0;\n}",
            "options": [
              "-128",
              "128",
              "0",
              "127"
            ],
            "answer": 0,
            "explanation": "Signed 8-bit tölib toşganda (overflow) 127 dan -128 ga aylanadi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida özgaruvçi nomi qaysi belgi bilan boşlanişi mumkin emas?",
            "options": [
              "Raqam bilan (masalan: 1a)",
              "Pastki çiziq bilan (_a)",
              "Katta harf bilan (A)",
              "Kiçik harf bilan (a)"
            ],
            "answer": 0,
            "explanation": "Identifikatorlar raqam bilan boşlanişi mumkin emas."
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
            "q": "C++ da unsigned int 0 dan yana kamaytirilsa nima böladi?",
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
          },
          {
            "type": "predict_output",
            "q": "C++ da double c = 7 / 2; nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    double c = 7 / 2;\n    cout << c;\n    return 0;\n}",
            "options": [
              "3",
              "3.5",
              "4",
              "3.00"
            ],
            "answer": 0,
            "explanation": "7 va 2 butun son bölgani uçun natija 3 böladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da static_cast<double>(7) / 2 nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << static_cast<double>(7) / 2;\n    return 0;\n}",
            "options": [
              "3.5",
              "3",
              "4",
              "3.0"
            ],
            "answer": 0,
            "explanation": "static_cast 7.0 / 2 = 3.5 qiladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da auto x = 3.14f; özgaruvçisining turi nima böladi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    auto x = 3.14f;\n    cout << (sizeof(x) == 4);\n    return 0;\n}",
            "options": [
              "1 (float turi, 4 bayt)",
              "0 (double turi)",
              "8",
              "xato"
            ],
            "answer": 0,
            "explanation": "'f' suffiksi tufayli turi float böladi (4 bayt)."
          },
          {
            "type": "predict_output",
            "q": "C++ da bool b = -5; cout << b; nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    bool b = -5;\n    cout << b;\n    return 0;\n}",
            "options": [
              "1",
              "0",
              "-5",
              "true"
            ],
            "answer": 0,
            "explanation": "Noldan farqli har qanday son mantiqiy 1 (true) böladi."
          },
          {
            "type": "predict_output",
            "q": "C++11 da constexpr int x = 5 * 5; ning afzalligi nima?",
            "options": [
              "Qiymat kompilyatsiya vaqtida hisoblab qöyiladi",
              "Dastur tez işga tuşadi",
              "Xotira olmaydi",
              "Faqat son saqlaydi"
            ],
            "answer": 0,
            "explanation": "constexpr kompilyatsiya paytida hisoblanadi (compile-time constant)."
          },
          {
            "type": "predict_output",
            "q": "C++ da int a = 5; int b = a++; cout << a << b; nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 5;\n    int b = a++;\n    cout << a << b;\n    return 0;\n}",
            "options": [
              "65",
              "66",
              "55",
              "56"
            ],
            "answer": 0,
            "explanation": "a=6, b=5 bölib, 65 çiqadi."
          },
          {
            "type": "predict_output",
            "q": "C++ da int a = 5; int b = ++a; cout << a << b; nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 5;\n    int b = ++a;\n    cout << a << b;\n    return 0;\n}",
            "options": [
              "66",
              "65",
              "56",
              "55"
            ],
            "answer": 0,
            "explanation": "a=6, b=6 bölib, 66 çiqadi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da char16_t va char32_t nima uçun kiritilgan?",
            "options": [
              "UTF-16 va UTF-32 Unicode belgilarini saqlaş uçun",
              "Faqat raqam saqlaş uçun",
              "Xotirani tejaş uçun",
              "ASCII uçun"
            ],
            "answer": 0,
            "explanation": "char16_t va char32_t Unicode kodlaşini qöllab-quvvatlaydi."
          },
          {
            "type": "predict_output",
            "q": "C++ da int a{5.5}; e'loni qanday natija beradi?",
            "code": "// int a{5.5};",
            "options": [
              "Kompilyatsiya xatosi (narrowing conversion taqiqlangan)",
              "a = 5 böladi",
              "a = 6 böladi",
              "Ogohlantiriş beradi"
            ],
            "answer": 0,
            "explanation": "C++11 uniform initialization ({}) ma'lumot yöqotilişiga (narrowing) yöl qöymaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da decltype(x) nimani qaytaradi?",
            "options": [
              "x ifodasi yoki özgaruvçisining turini",
              "x ning qiymatini",
              "x ning xotira manzilini",
              "x ning hajmini"
            ],
            "answer": 0,
            "explanation": "decltype ifodaning turini aniqlaydi."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "bool toifasining C va C++ dagi asosiy farqi nima?",
            "options": [
              "C++ da bool yöq",
              "Heç qanday farqi yöq",
              "C++ da u örnatilgan fundamental toifa, C da esa <stdbool.h> talab qilinadi",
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
            "q": "Toifani özgartiriş: (int)x va static_cast<int>(x) farqi nima?",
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
            "q": "Taqqoslaş: C da printf(\"%f\", 5 / 2); nima çiqaradi?",
            "options": [
              "Aniqlanmagan xulq: %f ga butun son berilgan, natija kafolatlanmaydi",
              "5.000000",
              "2.000000",
              "2.500000"
            ],
            "answer": 0,
            "explanation": "5 / 2 butun son (2) beradi, %f esa double kutadi. Bunday nomuvofiqlik aniqlanmagan xulqqa (undefined behavior) olib keladi.",
            "code": "printf(\"%f\", 5 / 2);"
          },
          {
            "type": "predict_output",
            "q": "C++ da cout << 5 / 2; nima çiqaradi?",
            "options": [
              "Xatolik",
              "2.5",
              "2",
              "2.0"
            ],
            "answer": 2,
            "explanation": "cout özgaruvçi toifasini aniq bilgani sababli töğri butun son 2 ni çop etadi.",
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
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da butun sonli böliniş (7 / 2) nima uçun 3.5 emas, 3 böladi?",
            "options": [
              "Operatsiyadagi ikkala operand butun son bölgani uçun kasr qismi taşlab yuboriladi",
              "Xatolik bor",
              "Kompilyator sozlamasiga boğliq",
              "double ga siğmaydi"
            ],
            "answer": 0,
            "explanation": "Ikkala operand int bölsa, natija ham qat'iy int böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C dagi (double)x va C++ dagi static_cast<double>(x) ning farqi nimada?",
            "options": [
              "static_cast kompilyatsiya vaqtida turning mosligini qat'iy tekşiradi va xavfsizroq",
              "Farqi yöq",
              "C usuli tezroq",
              "static_cast sekinroq"
            ],
            "answer": 0,
            "explanation": "static_cast xavfsiz va xatoliklarni erta aniqlaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da int toifasi xotirada neça bit?",
            "options": [
              "Odatda 32 bit (4 bayt)",
              "16 bit",
              "64 bit",
              "8 bit"
            ],
            "answer": 0,
            "explanation": "Standart int 32 bit (4 bayt) dan iborat."
          },
          {
            "type": "multiple_choice",
            "q": "Pre-inkrement (++x) va Post-inkrement (x++) ning işlaş tezligi C++ obyektlarida qanday?",
            "options": [
              "++x tezroq (çunki vaqtinçalik nusxa yaratmaydi)",
              "x++ tezroq",
              "Bir xil",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "++x töğridan-töğri qiymatni oşiradi, x++ esa eski nusxani saqlaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da özgaruvçini initsializatsiya qilmasdan e'lon qilinsa, uning qiymati nima böladi?",
            "options": [
              "Axlat qiymat (Garbage value / noaniq xotira qoldiği)",
              "Har doim 0",
              "NULL",
              "1"
            ],
            "answer": 0,
            "explanation": "Lokal özgaruvçilarga avtomatik nol berilmaydi, axlat qiymat yotadi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da 'auto' kalit sözi C tilidagi eski ma'nosidan qanday farq qiladi?",
            "options": [
              "C++11 da turni avtomatik aniqlaşga özgargan, C da esa avtomatik xotira sinfi edi",
              "Bir xil",
              "C da auto yöq",
              "C++ da auto taqiqlangan"
            ],
            "answer": 0,
            "explanation": "C++11 dan boşlab auto kompyuterga turni özi topişni topşiradi."
          },
          {
            "type": "multiple_choice",
            "q": "Signed va Unsigned turlarining eng asosiy farqi nimada?",
            "options": [
              "Unsigned faqat musbat sonlarni saqlaydi va siğimi 2 barobar kattaroq böladi",
              "Signed tezroq",
              "Unsigned manfiy sonlarni saqlaydi",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "Unsigned işora bitini ham son qiymatiga qöşadi (0..2^n - 1)."
          },
          {
            "type": "multiple_choice",
            "q": "Float va Double ning aniqlik darajasi (precision) qanday?",
            "options": [
              "Float 6-7 ta, Double esa 15-16 ta önlik raqam aniqligiga ega",
              "Ikkalasi ham 10 ta",
              "Float aniqroq",
              "Double 32 ta"
            ],
            "answer": 0,
            "explanation": "Float 32 bit (7 raqam), Double 64 bit (15-16 raqam)."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da sizeof operatori funksiyami yoki operator?",
            "options": [
              "Kompilyatsiya vaqtida hisoblanuvçi operator",
              "Standart funksiya",
              "Makros",
              "Kalit söz emas"
            ],
            "answer": 0,
            "explanation": "sizeof funksiya emas, kompilyator operatoridir."
          },
          {
            "type": "multiple_choice",
            "q": "bool turining xotiradagi minimal hajmi qança?",
            "options": [
              "1 bayt (çunki xotirada 1 bitga töğridan-töğri murojaat qilib bölmaydi)",
              "1 bit",
              "4 bayt",
              "2 bayt"
            ],
            "answer": 0,
            "explanation": "Xotira eng kiçik manzil birligi 1 bayt bölgani sababli bool 1 bayt egallaydi."
          }
        ]
      }
    },
    {
      "id": 6,
      "moduleId": "module_06",
      "title": "6-Bosqiç: Amal operatorlari & Matematika",
      "desc": "Arifmetik amallar, qoldiq (%), math.h va cmath funksiyalari.",
      "icon": "⚡",
      "requiredXp": 270,
      "questions": {
        "c": [
          {
            "type": "predict_output",
            "q": "C tilida böliş qoldiği (%) amali:",
            "code": "int a = 19 % 4;\nprintf(\"%d\", a);",
            "options": [
              "2",
              "4",
              "1",
              "3"
            ],
            "answer": 3,
            "explanation": "19 = 4 * 4 + 3. Şuning uçun qoldiq 3 böladi."
          },
          {
            "type": "predict_output",
            "q": "C tilida post-inkrement amali:",
            "code": "int x = 5;\nint y = x++;\nprintf(\"%d %d\", y, x);",
            "options": [
              "5 5",
              "5 6",
              "6 5",
              "6 6"
            ],
            "answer": 1,
            "explanation": "x++ avval joriy qiymatni (5) y ga beradi, keyin x ni 1 ga oşirib 6 qiladi."
          },
          {
            "type": "predict_output",
            "q": "C tilida pre-inkrement amali:",
            "code": "int x = 5;\nint y = ++x;\nprintf(\"%d %d\", y, x);",
            "options": [
              "5 5",
              "5 6",
              "6 6",
              "6 5"
            ],
            "answer": 2,
            "explanation": "++x avval x ni 6 qiladi, keyin y ga 6 qiymatini beradi."
          },
          {
            "type": "predict_output",
            "q": "sqrt() va pow() funksiyalari natijasi:",
            "code": "#include <stdio.h>\n#include <math.h>\nint main() {\n    printf(\"%.0f\", sqrt(pow(3, 2) + pow(4, 2)));\n    return 0;\n}",
            "options": [
              "5",
              "7",
              "12",
              "25"
            ],
            "answer": 0,
            "explanation": "3^2 + 4^2 = 9 + 16 = 25. sqrt(25) = 5."
          },
          {
            "type": "predict_output",
            "q": "C tilida pow() funksiyasi natijasi:",
            "code": "#include <math.h>\nprintf(\"%.0f\", pow(2, 4));",
            "options": [
              "8",
              "16",
              "6",
              "64"
            ],
            "answer": 1,
            "explanation": "pow(2, 4) 2 ning 4-darajasini (16) hisoblaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida mantiqiy VA (AND) operatori qaysi?",
            "options": [
              "||",
              "and",
              "&",
              "&&"
            ],
            "answer": 3,
            "explanation": "Mantiqiy VA operatori qöş ampersand && bilan yoziladi.",
            "code": "int res = (5 > 2) ___ (10 > 3);"
          },
          {
            "type": "multiple_choice",
            "q": "C tilida mantiqiy YOKI (OR) operatori qaysi?",
            "options": [
              "!=",
              "|",
              "||",
              "or"
            ],
            "answer": 2,
            "explanation": "Mantiqiy YOKI operatori qöş vertikal çiziq || bilan yoziladi.",
            "code": "int res = (5 < 2) ___ (10 > 3);"
          },
          {
            "type": "predict_output",
            "q": "Quyidagi mantiqiy amal natijasi:",
            "code": "int a = 1, b = 0;\nprintf(\"%d\", a && b);",
            "options": [
              "0",
              "false",
              "true",
              "1"
            ],
            "answer": 0,
            "explanation": "1 (rost) VA 0 (yolğon) mantiqiy köpaytmasi 0 (yolğon) böladi."
          },
          {
            "type": "predict_output",
            "q": "C tilida fabs(-7.5) funksiyasi nima qaytaradi?",
            "code": "#include <math.h>\nprintf(\"%.1f\", fabs(-7.5));",
            "options": [
              "7",
              "-7.5",
              "7.5",
              "8.0"
            ],
            "answer": 2,
            "explanation": "fabs() haqiqiy sonning mutlaq qiymatini (modulini) qaytaradi."
          },
          {
            "type": "predict_output",
            "q": "Trigonometrik funksiya kodi natijasi:",
            "code": "#include <stdio.h>\n#include <math.h>\nint main() {\n    printf(\"%.0f\", sin(0.0) + cos(0.0));\n    return 0;\n}",
            "options": [
              "0",
              "-1",
              "2",
              "1"
            ],
            "answer": 3,
            "explanation": "sin(0) = 0, cos(0) = 1. 0 + 1 = 1."
          },
          {
            "type": "predict_output",
            "q": "Ifodaning qiymatini toping: 27 << 1 & 13 - 5 | 30 >> 1",
            "code": "#include <stdio.h>\nint main() {\n    int res = 27 << 1 & 13 - 5 | 30 >> 1;\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "15",
              "14",
              "16",
              "0"
            ],
            "answer": 0,
            "explanation": "Prioritet: 13 - 5 = 8. Keyin: 27 << 1 = 54, 30 >> 1 = 15. Keyin AND: 54 & 8 = 0. Oxirida OR: 0 | 15 = 15."
          },
          {
            "type": "predict_output",
            "q": "Ifodaning qiymatini toping: 10 >> 2 | 6 + 19 & 17 << 2",
            "code": "#include <stdio.h>\nint main() {\n    int res = 10 >> 2 | 6 + 19 & 17 << 2;\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "66",
              "64",
              "2",
              "68"
            ],
            "answer": 2,
            "explanation": "Ustuvorlik: avval + (6 + 19 = 25), keyin siljitiş (10 >> 2 = 2, 17 << 2 = 68), keyin & (25 & 68 = 0), oxirida | (2 | 0 = 2)."
          },
          {
            "type": "predict_output",
            "q": "Ifodaning qiymatini toping: 11 >> 2 & 52 - 26 | 2 << 1",
            "code": "#include <stdio.h>\nint main() {\n    int res = 11 >> 2 & 52 - 26 | 2 << 1;\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "6",
              "4",
              "2",
              "8"
            ],
            "answer": 0,
            "explanation": "52 - 26 = 26. 11 >> 2 = 2. 2 << 1 = 4. 2 & 26 = 2. 2 | 4 = 6."
          },
          {
            "type": "predict_output",
            "q": "Ifodaning qiymatini toping: 9 >> 1 | 4 + 15 & 14 << 1",
            "code": "#include <stdio.h>\nint main() {\n    int res = 9 >> 1 | 4 + 15 & 14 << 1;\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "20",
              "16",
              "4",
              "24"
            ],
            "answer": 0,
            "explanation": "4 + 15 = 19. 9 >> 1 = 4. 14 << 1 = 28. 19 & 28 = 16. 4 | 16 = 20."
          },
          {
            "type": "predict_output",
            "q": "Ifodaning qiymatini toping: 2 << 1 | 45 - 31 & 8 >> 1",
            "code": "#include <stdio.h>\nint main() {\n    int res = 2 << 1 | 45 - 31 & 8 >> 1;\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "4",
              "6",
              "8",
              "2"
            ],
            "answer": 0,
            "explanation": "45 - 31 = 14. 2 << 1 = 4. 8 >> 1 = 4. 14 & 4 = 4. 4 | 4 = 4."
          },
          {
            "type": "predict_output",
            "q": "Ifodaning qiymatini toping: 31 << 2 | 13 + 3 & 31 >> 2",
            "code": "#include <stdio.h>\nint main() {\n    int res = 31 << 2 | 13 + 3 & 31 >> 2;\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "124",
              "127",
              "120",
              "31"
            ],
            "answer": 0,
            "explanation": "13 + 3 = 16. 31 >> 2 = 7. 16 & 7 = 0. 31 << 2 = 124. 124 | 0 = 124."
          },
          {
            "type": "predict_output",
            "q": "Ifodaning qiymatini toping: 13 >> 2 | 21 - 17 & 7 << 2",
            "code": "#include <stdio.h>\nint main() {\n    int res = 13 >> 2 | 21 - 17 & 7 << 2;\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "7",
              "3",
              "4",
              "11"
            ],
            "answer": 0,
            "explanation": "21 - 17 = 4. 13 >> 2 = 3. 7 << 2 = 28. 4 & 28 = 4. 3 | 4 = 7."
          },
          {
            "type": "predict_output",
            "q": "Ifodaning qiymatini toping: 1 << 2 | 22 + 7 & 13 >> 2",
            "code": "#include <stdio.h>\nint main() {\n    int res = 1 << 2 | 22 + 7 & 13 >> 2;\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "5",
              "4",
              "1",
              "7"
            ],
            "answer": 0,
            "explanation": "22 + 7 = 29. 1 << 2 = 4. 13 >> 2 = 3. 29 & 3 = 1. 4 | 1 = 5."
          },
          {
            "type": "predict_output",
            "q": "Ifodaning qiymatini toping: 30 >> 1 & 22 + 17 | 4 << 1",
            "code": "#include <stdio.h>\nint main() {\n    int res = 30 >> 1 & 22 + 17 | 4 << 1;\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "15",
              "8",
              "7",
              "23"
            ],
            "answer": 0,
            "explanation": "22 + 17 = 39. 30 >> 1 = 15. 4 << 1 = 8. 15 & 39 = 7. 7 | 8 = 15."
          },
          {
            "type": "predict_output",
            "q": "C tilida qoldiq oliş amali: 17 % 5 va -17 % 5",
            "code": "#include <stdio.h>\nint main() {\n    printf(\"%d %d\", 17 % 5, -17 % 5);\n    return 0;\n}",
            "options": [
              "2 -2",
              "2 3",
              "-2 2",
              "2 2"
            ],
            "answer": 0,
            "explanation": "C da qoldiq işorasi çap operandning işorasi bilan belgilanadi: 17 % 5 = 2, -17 % 5 = -2."
          }
        ],
        "cpp": [
          {
            "type": "predict_output",
            "q": "C++ da arifmetik operatorlar zanjiri:",
            "code": "int a = 10 + 5 * 2;\ncout << a;",
            "options": [
              "20",
              "25",
              "15",
              "30"
            ],
            "answer": 0,
            "explanation": "Amallar tartibiga köra köpaytiriş birinçi bajariladi: 5 * 2 = 10, keyin 10 + 10 = 20."
          },
          {
            "type": "predict_output",
            "q": "C++ da compound assignment (+=) amali:",
            "code": "int x = 10;\nx += 5 * 2;\ncout << x;",
            "options": [
              "15",
              "30",
              "20",
              "25"
            ],
            "answer": 2,
            "explanation": "x += 10 demak x = x + 10 = 20."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da matematik funksiyalar qaysi zamonaviy sarlavha faylida joylaşgan?",
            "options": [
              "<math>",
              "<cmath>",
              "<numeric>",
              "<math.h>"
            ],
            "answer": 1,
            "explanation": "C++ da matematik funksiyalar uçun <cmath> işlatiladi.",
            "code": "#include ___\ncout << std::sqrt(144);"
          },
          {
            "type": "predict_output",
            "q": "std::ceil(4.2) funksiyasi nima qaytaradi?",
            "code": "#include <cmath>\ncout << ceil(4.2);",
            "options": [
              "4.2",
              "4",
              "0",
              "5"
            ],
            "answer": 3,
            "explanation": "ceil() (shift) sonni yuqoriga qarab eng yaqin butun songa yaxlitlaydi: 5."
          },
          {
            "type": "predict_output",
            "q": "std::floor(4.9) funksiyasi nima qaytaradi?",
            "code": "#include <cmath>\ncout << floor(4.9);",
            "options": [
              "5",
              "0",
              "4",
              "4.9"
            ],
            "answer": 2,
            "explanation": "floor() (pol) sonni pastga qarab eng yaqin butun songa yaxlitlaydi: 4."
          },
          {
            "type": "predict_output",
            "q": "C++ da qisqa tutaşuvli mantiqiy baholaş (short-circuit evaluation):",
            "code": "int a = 0;\nif (a != 0 && (10 / a > 1)) cout << \"OK\";\nelse cout << \"Xavfsiz\";",
            "options": [
              "Xavfsiz",
              "Kompilyator xatosi",
              "Nolga böliş xatosi",
              "OK"
            ],
            "answer": 0,
            "explanation": "&& operatorida birinçi şart (a != 0) false bölsa, ikkinçi şart bajarilmaydi va nolga böliş xatosi yuz bermaydi."
          },
          {
            "type": "predict_output",
            "q": "C++ da mantiqiy inkor (!) operatori:",
            "code": "bool b = false;\ncout << !b;",
            "options": [
              "true",
              "false",
              "0",
              "1"
            ],
            "answer": 3,
            "explanation": "!false bu true, cout uni 1 sifatida çiqaradi."
          },
          {
            "type": "predict_output",
            "q": "std::round(2.6) va std::round(2.3) natijasi:",
            "code": "cout << round(2.6) << \" \" << round(2.3);",
            "options": [
              "2.6 2.3",
              "3 2",
              "2 2",
              "3 3"
            ],
            "answer": 1,
            "explanation": "round() eng yaqin butun songa yaxlitlaydi: 2.6 -> 3, 2.3 -> 2."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da uçlik (ternary) şart operatori qaysi?",
            "code": "int max = (a > b) ___ a ___ b;",
            "options": [
              "? va :",
              "if va else",
              "then va else",
              ": va ?"
            ],
            "answer": 0,
            "explanation": "Ternary operator şart ? rost : yolğon körinişida böladi."
          },
          {
            "type": "predict_output",
            "q": "Ternary operatori natijasi:",
            "code": "int x = 8;\nint res = (x % 2 == 0) ? 100 : 200;\ncout << res;",
            "options": [
              "0",
              "200",
              "100",
              "8"
            ],
            "answer": 2,
            "explanation": "8 juft bölgani uçun (x % 2 == 0) rost va 100 tanlanadi."
          },
          {
            "type": "predict_output",
            "q": "C++ da ifodaning qiymatini toping: 27 << 1 & 13 - 5 | 30 >> 1",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (27 << 1 & 13 - 5 | 30 >> 1);\n    return 0;\n}",
            "options": [
              "15",
              "14",
              "16",
              "0"
            ],
            "answer": 0,
            "explanation": "Arifmetik amal (-) bitwisega qaraganda yuqori turadi: 13 - 5 = 8. Keyin surişlar va mantiqiy amallar: 15."
          },
          {
            "type": "predict_output",
            "q": "C++ da ifodaning qiymatini toping: 10 >> 2 | 6 + 19 & 17 << 2",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (10 >> 2 | 6 + 19 & 17 << 2);\n    return 0;\n}",
            "options": [
              "66",
              "64",
              "2",
              "68"
            ],
            "answer": 2,
            "explanation": "Ustuvorlik: avval + (6 + 19 = 25), keyin siljitiş (10 >> 2 = 2, 17 << 2 = 68), keyin & (25 & 68 = 0), oxirida | (2 | 0 = 2)."
          },
          {
            "type": "predict_output",
            "q": "C++ da ifodaning qiymatini toping: 11 >> 2 & 52 - 26 | 2 << 1",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (11 >> 2 & 52 - 26 | 2 << 1);\n    return 0;\n}",
            "options": [
              "6",
              "4",
              "2",
              "8"
            ],
            "answer": 0,
            "explanation": "Natija 6."
          },
          {
            "type": "predict_output",
            "q": "C++ da ifodaning qiymatini toping: 9 >> 1 | 4 + 15 & 14 << 1",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (9 >> 1 | 4 + 15 & 14 << 1);\n    return 0;\n}",
            "options": [
              "20",
              "16",
              "4",
              "24"
            ],
            "answer": 0,
            "explanation": "Natija 20."
          },
          {
            "type": "predict_output",
            "q": "C++ da ifodaning qiymatini toping: 2 << 1 | 45 - 31 & 8 >> 1",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (2 << 1 | 45 - 31 & 8 >> 1);\n    return 0;\n}",
            "options": [
              "4",
              "6",
              "8",
              "2"
            ],
            "answer": 0,
            "explanation": "Natija 4."
          },
          {
            "type": "predict_output",
            "q": "C++ da ifodaning qiymatini toping: 31 << 2 | 13 + 3 & 31 >> 2",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (31 << 2 | 13 + 3 & 31 >> 2);\n    return 0;\n}",
            "options": [
              "124",
              "127",
              "120",
              "31"
            ],
            "answer": 0,
            "explanation": "Natija 124."
          },
          {
            "type": "predict_output",
            "q": "C++ da ifodaning qiymatini toping: 13 >> 2 | 21 - 17 & 7 << 2",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (13 >> 2 | 21 - 17 & 7 << 2);\n    return 0;\n}",
            "options": [
              "7",
              "3",
              "4",
              "11"
            ],
            "answer": 0,
            "explanation": "Natija 7."
          },
          {
            "type": "predict_output",
            "q": "C++ da ifodaning qiymatini toping: 1 << 2 | 22 + 7 & 13 >> 2",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (1 << 2 | 22 + 7 & 13 >> 2);\n    return 0;\n}",
            "options": [
              "5",
              "4",
              "1",
              "7"
            ],
            "answer": 0,
            "explanation": "Natija 5."
          },
          {
            "type": "predict_output",
            "q": "C++ da ifodaning qiymatini toping: 30 >> 1 & 22 + 17 | 4 << 1",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (30 >> 1 & 22 + 17 | 4 << 1);\n    return 0;\n}",
            "options": [
              "15",
              "8",
              "7",
              "23"
            ],
            "answer": 0,
            "explanation": "Natija 15."
          },
          {
            "type": "predict_output",
            "q": "C++ cmath kutubxonasidagi pow(2, 3) + abs(-5) ifodasi neçiga teng?",
            "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    cout << pow(2, 3) + abs(-5);\n    return 0;\n}",
            "options": [
              "13",
              "11",
              "8",
              "16"
            ],
            "answer": 0,
            "explanation": "pow(2, 3) = 8, abs(-5) = 5. 8 + 5 = 13."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "Taqqoslaş: C dagi <math.h> va C++ dagi <cmath> örtasidagi asosiy farq:",
            "options": [
              "Farqi yöq",
              "<cmath> funksiyalari float, double va long double uçun qayta yuklangan (overloaded)",
              "<math.h> faqat C++ da işlaydi",
              "<cmath> sekinroq"
            ],
            "answer": 1,
            "explanation": "<cmath> C++ da har xil toifalar uçun maxsus funksiyalar overloadi bilan boyitilgan.",
            "code": "#include <math.h> // C\n#include <cmath>  // C++"
          },
          {
            "type": "multiple_choice",
            "q": "C tilida butun son modulini oliş qaysi kutubxonada joylaşgan?",
            "options": [
              "<conio.h>",
              "<stdio.h>",
              "<math.h> dagi sqrt()",
              "<stdlib.h> dagi abs()"
            ],
            "answer": 3,
            "explanation": "C tilida butun sonlar uçun abs() <stdlib.h> da, haqiqiy sonlar uçun fabs() <math.h> da böladi. C++ da esa std::abs() <cmath> da barça toifalar uçun işlaydi.",
            "code": "#include <stdlib.h> // abs(int)\n#include <math.h>   // fabs(double)"
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: Ikkala tilda ham 17 % 5 amali nimani qaytaradi?",
            "options": [
              "2",
              "1",
              "3",
              "3.4"
            ],
            "answer": 0,
            "explanation": "17 sonini 5 ga bölgandagi qoldiq ikkala tilda ham 2 böladi.",
            "code": "int a = 17 % 5;\n// a ning qiymati neçaga teng?"
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da % (modulo) operatori float yoki double bilan işlaydimi?",
            "options": [
              "Faqat C++ da işlaydi",
              "Faqat manfiy sonlarda",
              "Yöq, faqat butun (int) toifalar bilan işlaydi; haqiqiy sonlar uçun fmod() kerak",
              "Ha, bemalol işlaydi"
            ],
            "answer": 2,
            "explanation": "% operatori faqat butun toifalar uçun. Haqiqiy sonlar qoldiği uçun fmod(x, y) işlatiladi.",
            "code": "fmod(7.5, 2.0); // 1.5 haqiqiy son qoldiği"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham amallar ketma-ketligi:",
            "code": "int x = 2 + 3 * 4;\n// x ning qiymati?",
            "options": [
              "24",
              "20",
              "12",
              "14"
            ],
            "answer": 3,
            "explanation": "Köpaytiriş qöşişdan ustun: 3 * 4 = 12 + 2 = 14."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da post-inkrement (x++) va pre-inkrement (++x) farqi:",
            "options": [
              "Heç qanday farqi yöq",
              "++x avval qiymatni oşirib keyin qaytaradi, x++ esa avval joriy qiymatni qaytarib keyin oşiradi",
              "++x sekinroq işlaydi",
              "x++ 2 ga oşiradi"
            ],
            "answer": 1,
            "explanation": "Pre-inkrement yangi qiymatni, post-inkrement eski qiymatni qaytaradi.",
            "code": "int x = 5;\nint a = ++x; // a = 6, x = 6\nint b = x++; // b = 6, x = 7"
          },
          {
            "type": "predict_output",
            "q": "Quyidagi mantiqiy ifoda natijasi:",
            "code": "int a = 5, b = 10;\nint res = (a > 3) && (b < 20);\n// res ning qiymati?",
            "options": [
              "1 (yoki true)",
              "0 (yoki false)",
              "5",
              "10"
            ],
            "answer": 0,
            "explanation": "5 > 3 rost va 10 < 20 rost. Rost && Rost = Rost (1)."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da kiritilgan and, or, not kalit sözlari (muqobil operatorlar):",
            "options": [
              "Xato sintaksis",
              "Kutubxona nomlari",
              "&&, ||, ! operatorlarining muqobil söz körinişi",
              "Yangi sikl turlari"
            ],
            "answer": 2,
            "explanation": "C++ da and (&&), or (||), not (!) muqobil operator belgilari sifatida standartga kiritilgan.",
            "code": "#include <iostream>\nif (true and not false) cout << \"OK\";"
          },
          {
            "type": "predict_output",
            "q": "C va C++ da manfiy sonning qoldiği: -7 % 3",
            "code": "int r = -7 % 3;\n// r neçaga teng?",
            "options": [
              "-2",
              "-1",
              "1",
              "2"
            ],
            "answer": 1,
            "explanation": "C99 va C++11 standartlari böyiça bölinuvçi manfiy bölsa qoldiq ham manfiy böladi: -7 = 3 * (-2) + (-1)."
          },
          {
            "type": "multiple_choice",
            "q": "M_PI doimiysi (3.14159...) qaysi sarlavha faylini oçganda paydo böladi?",
            "options": [
              "<iostream>",
              "<stdlib.h>",
              "<stdio.h>",
              "<math.h> (yoki <cmath>)"
            ],
            "answer": 3,
            "explanation": "M_PI doimiysi matematika kutubxonasida Pi sonini yuqori aniqlikda saqlaydi.",
            "code": "#include <cmath>\ncout << M_PI; // 3.14159..."
          },
          {
            "type": "multiple_choice",
            "q": "Operatorlar ustunligi (precedence) böyiça töğri ketma-ketlik qaysi?",
            "options": [
              "Arifmetik (+, -) > Bitwise suriş (<<, >>) > Bitwise AND (&) > Bitwise OR (|)",
              "Bitwise OR > AND > Arifmetik",
              "Suriş > Arifmetik > OR",
              "Barçasi teng"
            ],
            "answer": 0,
            "explanation": "Arifmetik amallar eng yuqori, keyin << va >>, keyin &, oxirida | bajariladi."
          },
          {
            "type": "multiple_choice",
            "q": "x << 1 amali son ustida matematik qanday amalga teng?",
            "options": [
              "x ni 2 ga köpaytiriş (x * 2)",
              "x ni 2 ga böliş (x / 2)",
              "x ning kvadratini oliş",
              "x ga 1 qöşiş"
            ],
            "answer": 0,
            "explanation": "Çapga 1 bit suriş sonni 2 ga köpaytirişga teng."
          },
          {
            "type": "multiple_choice",
            "q": "x >> 1 amali son ustida qanday matematik amalni bajaradi?",
            "options": [
              "x ni 2 ga butunli böliş (x / 2)",
              "x ni 2 ga köpaytiriş",
              "x dan 1 ayiriş",
              "x ning ildizini oliş"
            ],
            "answer": 0,
            "explanation": "Öngga 1 bit suriş 2 ga butunli bölişga teng."
          },
          {
            "type": "multiple_choice",
            "q": "Bitwise XOR (^) operatorining xususiyati nimada?",
            "options": [
              "Ikkala bit har xil bölsa 1, bir xil bölsa 0 beradi",
              "Ikkala bit 1 bölsa 1 beradi",
              "Ikkala bit 0 bölsa 1 beradi",
              "Faqat birinçisini oladi"
            ],
            "answer": 0,
            "explanation": "XOR amali faqat bitlar turliça (1 va 0) bölganda 1 qaytaradi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da ~x (Bitwise NOT) amali butun son uçun qaysi formulaga töğri keladi?",
            "options": [
              "-(x + 1)",
              "-x",
              "x - 1",
              "0"
            ],
            "answer": 0,
            "explanation": "Ikki töldiruvçi (two's complement) kodlaşida ~x = -(x + 1) böladi."
          },
          {
            "type": "multiple_choice",
            "q": "Sonning juft yoki toqligini bitwise tekşirişning eng tezkor usuli qaysi?",
            "options": [
              "(n & 1) == 0 bölsa juft, aks holda toq",
              "n % 2 == 0",
              "n >> 1 == 0",
              "n | 1 == 0"
            ],
            "answer": 0,
            "explanation": "Eng kiçik 0-bit faqat toq sonlarda 1 böladi, (n & 1) eng tezkor tekşirişdir."
          },
          {
            "type": "multiple_choice",
            "q": "Ikkita özgaruvçini uçinçi özgaruvçisiz almaştiriş (XOR swap):",
            "code": "a = a ^ b;\nb = a ^ b;\na = a ^ b;",
            "options": [
              "a va b ning qiymatlari özaro almaşadi",
              "Ikkalasi ham 0 bölib qoladi",
              "Kompilyatsiya xatosi beradi",
              "Qiymatlar özgarmaydi"
            ],
            "answer": 0,
            "explanation": "Uşbu 3 ta XOR amali uçinçi özgaruvçisiz qiymatlarni mukammal almaştiradi."
          },
          {
            "type": "multiple_choice",
            "q": "fmod(x, y) funksiyasining vazifasi nima?",
            "options": [
              "Haqiqiy (double/float) sonlar uçun qoldiqni hisoblaş",
              "Faqat butun sonlar uçun",
              "Faktorial hisoblaş",
              "Darajaga kötariş"
            ],
            "answer": 0,
            "explanation": "C/C++ da '%' faqat int uçun işlaydi, double uçun fmod() işlatiladi."
          },
          {
            "type": "multiple_choice",
            "q": "ceil(4.2) va floor(4.8) funksiyalari mos ravişda nima qaytaradi?",
            "options": [
              "5.0 va 4.0",
              "4.0 va 5.0",
              "4.0 va 4.0",
              "5.0 va 5.0"
            ],
            "answer": 0,
            "explanation": "ceil tepaga yaxlitlaydi (5.0), floor esa pastga yaxlitlaydi (4.0)."
          },
          {
            "type": "multiple_choice",
            "q": "Ternary (uçlik) şart operatori sintaksisi qaysi?",
            "options": [
              "şart ? ifoda1 : ifoda2",
              "şart : ifoda1 ? ifoda2",
              "şart ?? ifoda1",
              "ifoda1 if şart else ifoda2"
            ],
            "answer": 0,
            "explanation": "şart ? agar_rost : agar_yolğon ternary operatorining standart sintaksisidir."
          }
        ]
      }
    },
    {
      "id": 7,
      "moduleId": "module_07",
      "title": "7-Bosqiç: Şart operatorlari (if, switch)",
      "desc": "if, else if, else, nested if va switch-case tanlaş operatorlari.",
      "icon": "🔀",
      "requiredXp": 340,
      "questions": {
        "c": [
          {
            "type": "predict_output",
            "q": "C tilida uşbu şart kodi natijasi:",
            "code": "int x = 10;\nif (x > 5) printf(\"A\");\nelse printf(\"B\");",
            "options": [
              "B",
              "Heç narsa",
              "A",
              "AB"
            ],
            "answer": 2,
            "explanation": "10 > 5 rost bölgani uçun if tarmoği işlab 'A' çiqadi."
          },
          {
            "type": "predict_output",
            "q": "C tilida nol bölmagan sonning şartdagi qiymati:",
            "code": "if (-5) printf(\"Rost\");\nelse printf(\"Yolğon\");",
            "options": [
              "Rost",
              "Yolğon",
              "Kompilyator xatosi",
              "0"
            ],
            "answer": 0,
            "explanation": "C tilida 0 dan boşqa har qanday butun son (hatto manfiy bölsa ham) rost (true) deb baholanadi!"
          },
          {
            "type": "predict_output",
            "q": "C tilida else if zanjiri:",
            "code": "int ball = 85;\nif (ball >= 90) printf(\"A\");\nelse if (ball >= 80) printf(\"B\");\nelse printf(\"C\");",
            "options": [
              "AB",
              "C",
              "A",
              "B"
            ],
            "answer": 3,
            "explanation": "ball=85 90 dan kiçik, lekin 80 dan katta bölgani uçun 'B' tarmoği bajariladi."
          },
          {
            "type": "multiple_choice",
            "q": "switch operatorida case lar orasida töxtaş uçun nima yoziladi?",
            "options": [
              "stop;",
              "break;",
              "continue;",
              "exit;"
            ],
            "answer": 1,
            "explanation": "break joriy case tugagaç switch blokidan darhol çiqib ketişni ta'minlaydi.",
            "code": "switch(k) {\n    case 1: printf(\"A\"); ___\n    case 2: printf(\"B\"); ___\n}"
          },
          {
            "type": "predict_output",
            "q": "break yozilmaganda fall-through hodisasi:",
            "code": "int n = 1;\nswitch (n) {\n    case 1: printf(\"1\");\n    case 2: printf(\"2\"); break;\n    default: printf(\"D\");\n}",
            "options": [
              "12",
              "2",
              "12D",
              "1"
            ],
            "answer": 0,
            "explanation": "case 1 da break bölmagani sababli u töxtamay case 2 ga ham ötadi va '12' çiqaradi."
          },
          {
            "type": "multiple_choice",
            "q": "switch operatorida mos case topilmaganda qaysi blok işga tuşadi?",
            "options": [
              "otherwise",
              "else",
              "default",
              "catch"
            ],
            "answer": 2,
            "explanation": "default bloki heç qaysi case şartiga töğri kelmaganda bajariladi.",
            "code": "switch(x) {\n    ___: printf(\"Boşqa\"); break;\n}"
          },
          {
            "type": "multiple_choice",
            "q": "C tilida switch da qaysi toifani işlatib bölmaydi?",
            "options": [
              "int",
              "float va double",
              "enum",
              "char"
            ],
            "answer": 1,
            "explanation": "switch faqat butun (integral) toifalar bilan işlaydi, suzuvçi nuqtali haqiqiy sonlar qat'iyan taqiqlangan.",
            "code": "float f = 2.5;\n// switch(f) - Kompilyatsiya xatosi!"
          },
          {
            "type": "predict_output",
            "q": "Katta xato: if qavsidan keyin nuqta-vergul (;) qöyilsa:",
            "code": "int x = 5;\nif (x > 10);\n    printf(\"Salom\");",
            "options": [
              "Çop etilmaydi",
              "Kompilyatsiya xatosi",
              "x=10 böladi",
              "Salom çop etiladi"
            ],
            "answer": 3,
            "explanation": "if (x > 10); şart böş operator bilan tugaydi, keyingi qatordagi kod şartdan mustaqil işlab ketadi!"
          },
          {
            "type": "predict_output",
            "q": "Ternary operatori bilan minimal qiymatni topiş:",
            "code": "int a = 12, b = 20;\nint min = (a < b) ? a : b;\nprintf(\"%d\", min);",
            "options": [
              "12",
              "1",
              "0",
              "20"
            ],
            "answer": 0,
            "explanation": "12 < 20 rost bölgani uçun a (12) tanlanadi."
          },
          {
            "type": "predict_output",
            "q": "C tilida özlaştiriş va tenglikni adaştiriş xatosi:",
            "code": "int x = 0;\nif (x = 5) printf(\"A\");\nelse printf(\"B\");",
            "options": [
              "Xatolik",
              "A",
              "B",
              "0"
            ],
            "answer": 1,
            "explanation": "x = 5 tenglik emas, özlaştiriş! x ga 5 beriladi, if(5) esa rost bölib 'A' çop etiladi!"
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\n#include <math.h>\nint main() {\n    int a = 3, b = 3;\n    if (pow(a++, b) == 65) a += b * 4;\n    else a *= ++b;\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "16",
              "65",
              "12",
              "20"
            ],
            "answer": 0,
            "explanation": "pow(3, 3) = 27 != 65. a post-inkrement sababli 4 böladi. Else şoxida: ++b (b=4), a = 4 * 4 = 16."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 2, b = 4;\n    if (a != 2 - b) a = b;\n    else b = a;\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "4",
              "2",
              "0",
              "-2"
            ],
            "answer": 0,
            "explanation": "2 - 4 = -2. 2 != -2 şarti rost, şuning uçun a = b = 4 böladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\n#include <math.h>\nint main() {\n    int a = 0, b = 10;\n    if (pow(b, a) == 1) a = (++b) * b;\n    else a = (--b) * b;\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "121",
              "100",
              "81",
              "90"
            ],
            "answer": 0,
            "explanation": "pow(10, 0) = 1. 1 == 1 rost! ++b amali b ni 11 qiladi, 11 * 11 = 121."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\n#include <math.h>\nint main() {\n    int a = 0, b = 10;\n    if (pow(b, a) != 1) a = b * a;\n    else a = b * b;\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "100",
              "0",
              "10",
              "1"
            ],
            "answer": 0,
            "explanation": "pow(10, 0) = 1. 1 != 1 yolğon, else bajariladi: 10 * 10 = 100."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    if (5) printf(\"-5\");\n    else printf(\"5\");\n    return 0;\n}",
            "options": [
              "-5",
              "5",
              "0",
              "Xatolik"
            ],
            "answer": 0,
            "explanation": "C da har qanday noldan farqli butun son rost (true) hisoblanadi, şuning uçun -5 çiqadi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\n#include <math.h>\nint main() {\n    int a = 26, b = 5;\n    if (sqrt(a) == b) a = sqrt(a);\n    else a = b + a;\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "31",
              "5",
              "26",
              "30"
            ],
            "answer": 0,
            "explanation": "sqrt(26) taxminan 5.099 != 5. Else bajariladi: 5 + 26 = 31."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 9, b = 10;\n    if (b * a == 1) a = b * b;\n    else a = b / a;\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "1",
              "0",
              "90",
              "10"
            ],
            "answer": 0,
            "explanation": "b * a = 90 != 1. a = 10 / 9 butun sonli böliniş natijasi 1 böladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 4, b = 3;\n    if (a / b == a - 1 / b) a += a;\n    else a += b;\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "7",
              "8",
              "4",
              "3"
            ],
            "answer": 0,
            "explanation": "a / b = 4 / 3 = 1. 1 / b = 1 / 3 = 0. a - 0 = 4. 1 == 4 yolğon, else: 4 + 3 = 7."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int k = 1789, s, b = 10, b1 = 1000;\n    if (k % 2 + k % b == 10) s = k % b + k / b1;\n    else s = k % b - k / b1;\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "10",
              "8",
              "9",
              "1"
            ],
            "answer": 0,
            "explanation": "k % 2 = 1, k % b = 9. 1 + 9 = 10 == 10 rost. s = 9 + 1789 / 1000 = 9 + 1 = 10."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int a = 11, b = 2, s = 4;\n    if (a + b - a - b == 0) s = s * a;\n    if (a - b == abs(a - b)) s++;\n    else s--;\n    s++;\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "46",
              "44",
              "45",
              "47"
            ],
            "answer": 0,
            "explanation": "1) s = 4 * 11 = 44. 2) 9 == abs(9) rost, s++ = 45. 3) s++ = 46."
          }
        ],
        "cpp": [
          {
            "type": "predict_output",
            "q": "C++ da bool qiymat bilan şart tekşiriş:",
            "code": "bool isOpen = false;\nif (!isOpen) cout << \"Yopiq\";\nelse cout << \"Oçiq\";",
            "options": [
              "0",
              "Oçiq",
              "false",
              "Yopiq"
            ],
            "answer": 3,
            "explanation": "!false rost (true) bölgani sababli 'Yopiq' çiqadi."
          },
          {
            "type": "predict_output",
            "q": "Initsializatorli if operatori natijasini toping:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    if (int val = 15; val > 10) {\n        cout << val * 2;\n    }\n    return 0;\n}",
            "options": [
              "15",
              "30",
              "Kompilyatsiya xatosi",
              "10"
            ],
            "answer": 1,
            "explanation": "if qavsida val = 15 yaratiladi. val > 10 rost bölgani uçun val * 2 = 30 çop etiladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da nested if (içma-iç if):",
            "code": "int yosh = 20;\nbool ruxsat = true;\nif (yosh >= 18) {\n    if (ruxsat) cout << \"Kiring\";\n    else cout << \"Ruxsat yöq\";\n}",
            "options": [
              "Ruxsat yöq",
              "Heç narsa",
              "Kiring",
              "Xato"
            ],
            "answer": 2,
            "explanation": "Ikkala şart ham rost bölgani sababli 'Kiring' çiqadi."
          },
          {
            "type": "predict_output",
            "q": "C++ da switch belgilar bilan işlaganda:",
            "code": "char c = 'B';\nswitch (c) {\n    case 'A': cout << \"A\"; break;\n    case 'B': cout << \"B\"; break;\n    default: cout << \"D\";\n}",
            "options": [
              "B",
              "AB",
              "D",
              "A"
            ],
            "answer": 0,
            "explanation": "Belgilar butun sonli ASCII kodga ega bölgani uçun switch da töliq işlaydi: 'B'."
          },
          {
            "type": "predict_output",
            "q": "C++ da şart zanjiri natijasi:",
            "code": "int n = 0;\nif (n > 0) cout << \"Musbat\";\nelse if (n < 0) cout << \"Manfiy\";\nelse cout << \"Nol\";",
            "options": [
              "0",
              "Nol",
              "Musbat",
              "Manfiy"
            ],
            "answer": 1,
            "explanation": "n = 0 bölganda else bloki işga tuşib 'Nol' çiqadi."
          },
          {
            "type": "predict_output",
            "q": "Içma-iç if (nested if) şartlar zanjiri natijasi nima böladi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 12;\n    if (a % 2 == 0) {\n        if (a % 3 == 0) cout << \"Div6\";\n        else cout << \"Div2\";\n    }\n    return 0;\n}",
            "options": [
              "Div6Div2",
              "Heç narsa çiqmaydi",
              "Div2",
              "Div6"
            ],
            "answer": 3,
            "explanation": "12 soni ham 2 ga, ham 3 ga bölinadi, şuning uçun 'Div6' çop etiladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da mantiqiy amallar zanjiri:",
            "code": "int x = 15;\nif (x >= 10 && x <= 20) cout << \"Oraliqda\";",
            "options": [
              "Xato",
              "Heç narsa",
              "Oraliqda",
              "15"
            ],
            "answer": 2,
            "explanation": "15 soni 10 va 20 oraliğida bölgani sababli şart bajariladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da switch da bir neçta case bir xil amal bajarsa:",
            "code": "int x = 2;\nswitch (x) {\n    case 1:\n    case 2:\n    case 3: cout << \"Kiçik\"; break;\n    default: cout << \"Katta\";\n}",
            "options": [
              "Kiçik",
              "Katta",
              "Xato",
              "2"
            ],
            "answer": 0,
            "explanation": "1, 2 va 3 bitta kod blokiga yönaltirilgan: 'Kiçik' çiqadi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da if şart qavsiga nima yozilişi şart?",
            "options": [
              "Jingalak qavslar {şart}",
              "Kvadrat qavslar [şart]",
              "Dumaloq qavslar (şart)",
              "Qavssiz yoziladi"
            ],
            "answer": 2,
            "explanation": "C++ da if şarti qat'iy ravişda dumaloq qavs () içida bölişi şart.",
            "code": "if (x > 0) { /* blok */ }"
          },
          {
            "type": "predict_output",
            "q": "C++ da ternary operatorini cout bilan çiqariş:",
            "code": "int a = 5;\ncout << (a > 3 ? \"Katta\" : \"Kiçik\");",
            "options": [
              "0",
              "1",
              "Kiçik",
              "Katta"
            ],
            "answer": 3,
            "explanation": "5 > 3 rost bölgani uçun 'Katta' çop etiladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    int a = 3, b = 3;\n    if (pow(a++, b) == 65) a += b * 4;\n    else a *= ++b;\n    cout << a;\n    return 0;\n}",
            "options": [
              "16",
              "65",
              "12",
              "20"
            ],
            "answer": 0,
            "explanation": "pow(3, 3)=27, a=4 böladi. ++b=4, a = 4 * 4 = 16."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 2, b = 4;\n    if (a != 2 - b) a = b;\n    else b = a;\n    cout << a;\n    return 0;\n}",
            "options": [
              "4",
              "2",
              "0",
              "-2"
            ],
            "answer": 0,
            "explanation": "2 != -2 rost, a = 4."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    int a = 0, b = 10;\n    if (pow(b, a) == 1) a = (++b) * b;\n    else a = (--b) * b;\n    cout << a;\n    return 0;\n}",
            "options": [
              "121",
              "100",
              "81",
              "90"
            ],
            "answer": 0,
            "explanation": "pow(10, 0)=1, 11 * 11 = 121."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    int a = 0, b = 10;\n    if (pow(b, a) != 1) a = b * a;\n    else a = b * b;\n    cout << a;\n    return 0;\n}",
            "options": [
              "100",
              "0",
              "10",
              "1"
            ],
            "answer": 0,
            "explanation": "Else qismi: 10 * 10 = 100."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    if (bool(5)) cout << -5;\n    else cout << 5;\n    return 0;\n}",
            "options": [
              "-5",
              "5",
              "0",
              "Xatolik"
            ],
            "answer": 0,
            "explanation": "bool(5) true bölgani uçun -5 çiqadi."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    int a = 26, b = 5;\n    if (sqrt(a) == b) a = sqrt(a);\n    else a = b + a;\n    cout << a;\n    return 0;\n}",
            "options": [
              "31",
              "5",
              "26",
              "30"
            ],
            "answer": 0,
            "explanation": "sqrt(26) != 5, 5 + 26 = 31."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 9, b = 10;\n    if (b * a == 1) a = b * b;\n    else a = b / a;\n    cout << a;\n    return 0;\n}",
            "options": [
              "1",
              "0",
              "90",
              "10"
            ],
            "answer": 0,
            "explanation": "10 / 9 = 1."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 4, b = 3;\n    if (a / b == a - 1 / b) a += a;\n    else a += b;\n    cout << a;\n    return 0;\n}",
            "options": [
              "7",
              "8",
              "4",
              "3"
            ],
            "answer": 0,
            "explanation": "1 == 4 yolğon, a = 4 + 3 = 7."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int k = 1789, s, b = 10, b1 = 1000;\n    if (k % 2 + k % b == 10) s = k % b + k / b1;\n    else s = k % b - k / b1;\n    cout << s;\n    return 0;\n}",
            "options": [
              "10",
              "8",
              "9",
              "1"
            ],
            "answer": 0,
            "explanation": "1 + 9 = 10, s = 9 + 1 = 10."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    int a = 11, b = 2, s = 4;\n    if (a + b - a - b == 0) s = s * a;\n    if (a - b == abs(a - b)) s++;\n    else s--;\n    s++;\n    cout << s;\n    return 0;\n}",
            "options": [
              "46",
              "44",
              "45",
              "47"
            ],
            "answer": 0,
            "explanation": "s = 4*11 = 44, keyin s++ (45), s++ (46)."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "Dangling Else (Muallaq else) muammosi nima?",
            "options": [
              "Qavssiz yozilganda else eng yaqin turgan if ga birikib qolişi",
              "if siz else yozilişi",
              "switch dagi xato",
              "else xato işlaşi"
            ],
            "answer": 0,
            "explanation": "Ikkala tilda ham jingalak qavs qöyilmasa, else har doim öziga eng yaqin joylaşgan içki if ga tegişli böladi.",
            "code": "if (x > 5) printf(\"Katta\"); // C va C++"
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: Dangling else natijasi ikkala tilda nima böladi?",
            "code": "int a = 5, b = 2;\nif (a > 10)\n    if (b > 1) printf(\"OK\");\nelse\n    printf(\"NO\");",
            "options": [
              "OK",
              "NO",
              "Heç narsa çop etilmaydi",
              "Kompilyator xatosi"
            ],
            "answer": 2,
            "explanation": "else içki if ga tegişli! a > 10 yolğon bölgani uçun butun içki blok taşlab ötiladi va heç narsa çiqmaydi!"
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da switch operatorida string (satr) lardan foydalaniş mumkinmi?",
            "options": [
              "Ha, ikkalasida ham mumkin",
              "Yöq, ikkala tilda ham switch da satrlar taqiqlangan (faqat butun son va belgilar)",
              "Faqat C tilida mumkin",
              "Faqat C++ da mumkin"
            ],
            "answer": 1,
            "explanation": "C va C++ da switch faqat butun (integral) qiymatlar bilan işlaydi, satrlar (char[] yoki std::string) qabul qilinmaydi.",
            "code": "int a = (x > y) ? x : y;"
          },
          {
            "type": "multiple_choice",
            "q": "C tilida if (x) va C++ da if (x) işlaş mexanizmi:",
            "options": [
              "C da x!=0 butun son tekşiriladi, C++ da implicit bool ga konvertatsiya qilinadi",
              "C++ da son yoziş taqiqlangan",
              "C da faqat musbat son mumkin",
              "Ikkala tilda ham bir xil natija beradi"
            ],
            "answer": 3,
            "explanation": "Amalda ikkala tilda ham 0 yolğon (false), noldan farqli har qanday qiymat rost (true) deb hisoblanadi.",
            "code": "if (a) if (b) printf(\"1\"); else printf(\"2\"); // eng yaqin if ga tegişli"
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: C va C++ da if (a == b) örniga if (a = b) yozilsa nima böladi?",
            "options": [
              "xatolik çiqadi",
              "a va b tenglaştiriladi lekin şart işlamaydi",
              "a ga b ning qiymati beriladi va hosil bölgan qiymat şart sifatida tekşiriladi",
              "Kompilyator buni rad etadi"
            ],
            "answer": 2,
            "explanation": "Bu eng maşhur mantiqiy xatodir: = özlaştiradi, == esa taqqoslaydi. Şuning uçun köpçilik 5 == a deb yozişni tavsiya qiladi.",
            "code": "int x = 5;\nif (x = 0) printf(\"A\"); else printf(\"B\"); // x = 0 (false)"
          },
          {
            "type": "multiple_choice",
            "q": "switch operatori if-else if zanjiridan qaçon ustun hisoblanadi?",
            "options": [
              "Bitta özgaruvçining juda köp aniq butun qiymatlarini tekşirişda (jumptable orqali tez işlaydi)",
              "Faqat 2 ta variant bölganda",
              "Oraliq şartlarni (<, >) tekşirişda",
              "Satrlarni soliştirişda"
            ],
            "answer": 0,
            "explanation": "switch diskret butun sonlar uçun kompilyator tomonidan sakraş jadvali (jump-table) orqali juda tez O(1) vaqtda bajariladi.",
            "code": "switch (val) { case 1: ...; case 2: ...; }"
          },
          {
            "type": "predict_output",
            "q": "C va C++ da default ning joylaşuvi:",
            "code": "int x = 5;\nswitch (x) {\n    default: printf(\"D \");\n    case 1: printf(\"1\"); break;\n}",
            "options": [
              "1",
              "Xato",
              "D ",
              "D 1"
            ],
            "answer": 3,
            "explanation": "default boşida bölsa va break bölmasa, u işlab söng case 1 ga ham tuşadi va 'D 1' çiqaradi!"
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da şart operatorida jingalak qavs {} qaçon şart emas?",
            "options": [
              "Heç qaçon şart emas",
              "if tanasida faqat bitta buyruq bölsa",
              "Har doim şart",
              "Faqat switch da"
            ],
            "answer": 1,
            "explanation": "if yoki else tanasida faqat bitta buyruq bölsa jingalak qavsni yozmaslik mumkin, lekin xavfsizlik uçun yoziş tavsiya etiladi.",
            "code": "if (x > 0) x++; // bitta buyruqda {} şart emas"
          },
          {
            "type": "predict_output",
            "q": "C++ da kiritilgan boolalpha bilan taqqoslaş:",
            "code": "cout << boolalpha << (5 == 5);",
            "options": [
              "true",
              "1",
              "0",
              "TRUE"
            ],
            "answer": 0,
            "explanation": "5 == 5 rost bölgani sababli boolalpha uni 'true' sözi bilan çiqaradi."
          },
          {
            "type": "multiple_choice",
            "q": "C da (x > y ? x : y) l-value böla oladimi, C++ da-çi?",
            "options": [
              "Ikkalasida ham mumkin",
              "Ikkalasida ham taqiqlangan",
              "C++ da ternary natijasiga qiymat beriş mumkin: (a>b?a:b)=10, C tilida esa bu taqiqlangan",
              "Faqat C da mumkin"
            ],
            "answer": 2,
            "explanation": "C++ da agar ikkala parametr l-value bölsa, ternary natijasi ham l-value böladi va unga qiymat beriş mumkin.",
            "code": "int a = 5, b = 2;\n(a > b ? a : b) = 100; // C++ da mumkinmi?"
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da short-circuit (qisqa tutaşuv) baholaş qanday işlaydi?",
            "code": "if (a != 0 && b / a > 2) { ... }",
            "options": [
              "Agar birinçi şart false bölsa, ikkinçi şart umuman hisoblanmaydi (0 ga böliş xatosi yuz bermaydi)",
              "Ikkala şart har doim hisoblanadi",
              "Xatolik beradi",
              "Kompilyatorga boğliq"
            ],
            "answer": 0,
            "explanation": "&& operatorida birinçi şart false bölsa, keyingi şartlar tekşirilmaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ dagi switch-case da break qöyilmasa nima sodir böladi?",
            "options": [
              "Fall-through: mos kelgan case dan keyingi barça case lar ketma-ket bajarilib ketadi",
              "Dastur töxtaydi",
              "Kompilyatsiya xatosi beradi",
              "Faqat default bajariladi"
            ],
            "answer": 0,
            "explanation": "break bölmasa pastga qarab barça qatorlar (fall-through) bajariladi."
          },
          {
            "type": "multiple_choice",
            "q": "switch(x) da x özgaruvçisining turi qanday bölişi şart?",
            "options": [
              "Butun son (integral type: int, char, enum)",
              "Haqiqiy son (float, double)",
              "Satr (string)",
              "Har qanday tur"
            ],
            "answer": 0,
            "explanation": "switch faqat butun sonli turlar (int, char, enum) bilan işlaydi."
          },
          {
            "type": "multiple_choice",
            "q": "if (x = 5) ifodasi if (x == 5) dan qanday xatolik bilan farq qiladi?",
            "options": [
              "x = 5 qiymat beriş amali bölib har doim true böladi, x == 5 esa tenglikni tekşiradi",
              "Ikkalasi bir xil",
              "Sintaktik xato beradi",
              "Har doim false böladi"
            ],
            "answer": 0,
            "explanation": "x = 5 özgaruvçiga 5 ni yozadi va şart 5 (true) ga teng böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C++17 da kiritilgan 'if with initializer' sintaksisi qaysi?",
            "options": [
              "if (int x = getVal(); x > 0)",
              "if (x > 0; int x)",
              "if with (int x)",
              "if (init: x)"
            ],
            "answer": 0,
            "explanation": "if (init; condition) faqat if doirasida yaşovçi özgaruvçi e'lon qiliş imkonini beradi."
          },
          {
            "type": "multiple_choice",
            "q": "Dangling else muammosi nima?",
            "options": [
              "else qaysi if ga tegişli ekanligi noaniq bölib, har doim eng yaqin öralmagan if ga boğlanişi",
              "else ga kod yetmay qolişi",
              "Xatolik kodi",
              "switch dagi else"
            ],
            "answer": 0,
            "explanation": "else har doim qavs bilan öralmagan eng yaqin oldingi if ga tegişli böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da mantiqiy NOT (!) operatorining natijasi qanday böladi?",
            "options": [
              "0 bölsa 1, noldan farqli bölsa 0 qaytaradi",
              "Faqat manfiy qiladi",
              "Bitlarni teskari qiladi",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "! operatori true ni false (0), false ni true (1) qiladi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da [[fallthrough]] atributining vazifasi nima?",
            "options": [
              "switch case da ataylab break qöyilmaganini kompilyatorga bildirib ogohlantirişni öçiriş",
              "Dasturni tezlaştiriş",
              "Break örnida işlaş",
              "Xatoni tuzatiş"
            ],
            "answer": 0,
            "explanation": "[[fallthrough]] bila turib keyingi case ga ötişni bildiradi."
          },
          {
            "type": "multiple_choice",
            "q": "if (a > b ? a : b) ifodasi nimani qaytaradi?",
            "options": [
              "a va b orasidagi kattasini (maksimumini)",
              "Kiçigini",
              "Faqat mantiqiy rost/yolğon",
              "Ikkalasining yiğindisini"
            ],
            "answer": 0,
            "explanation": "Ternary orqali ikki sonning kattasi (max) tanlanadi."
          },
          {
            "type": "multiple_choice",
            "q": "switch dagi default blokining joylaşuvi majburiymi?",
            "options": [
              "Majburiy emas va har qanday joyda (odatda oxirida) yozilişi mumkin",
              "Faqat boşida bölişi şart",
              "Faqat oxirida bölişi şart",
              "Majburiy talab"
            ],
            "answer": 0,
            "explanation": "default ixtiyoriy va istalgan joyda bölişi mumkin."
          }
        ]
      }
    },
    {
      "id": 8,
      "moduleId": "module_08",
      "title": "8-Bosqiç: Sikl operatorlari (for, while)",
      "desc": "for, while, do-while takrorlaniş jarayonlari va hisoblagiçlar.",
      "icon": "🔁",
      "requiredXp": 410,
      "questions": {
        "c": [
          {
            "type": "predict_output",
            "q": "C tilida uşbu for sikli neça marta takrorlanadi?",
            "code": "int i;\nfor (i = 0; i < 5; i++) {\n    printf(\"*\");\n}",
            "options": [
              "Çeksiz",
              "5 marta",
              "4 marta",
              "6 marta"
            ],
            "answer": 1,
            "explanation": "i = 0, 1, 2, 3, 4 bölib jami 5 marta aylanadi."
          },
          {
            "type": "predict_output",
            "q": "Sikldan keyin hisoblagiç qiymati:",
            "code": "int i;\nfor (i = 0; i < 5; i++);\nprintf(\"%d\", i);",
            "options": [
              "0",
              "6",
              "4",
              "5"
            ],
            "answer": 3,
            "explanation": "i = 5 bölganda i < 5 şarti yolğon böladi va sikldan çiqadi. i ning yakuniy qiymati 5."
          },
          {
            "type": "predict_output",
            "q": "C tilida while sikli natijasi:",
            "code": "int s = 0, i = 1;\nwhile (i <= 4) {\n    s += i;\n    i++;\n}\nprintf(\"%d\", s);",
            "options": [
              "10",
              "15",
              "6",
              "4"
            ],
            "answer": 0,
            "explanation": "s = 1 + 2 + 3 + 4 = 10."
          },
          {
            "type": "multiple_choice",
            "q": "do-while siklining boşqa sikllardan asosiy farqi:",
            "options": [
              "Faqat çeksiz işlaydi",
              "Bunday sikl yöq",
              "Şart notöğri bölsa ham tana kamida 1 marta albatta bajariladi",
              "Şart boşida tekşiriladi"
            ],
            "answer": 2,
            "explanation": "do-while da şart eng oxirida tekşirilgani uçun tana har doim kamida bir marta bajariladi."
          },
          {
            "type": "predict_output",
            "q": "do-while kodi natijasi:",
            "code": "int x = 10;\ndo {\n    printf(\"%d\", x);\n    x++;\n} while (x < 5);",
            "options": [
              "Xatolik",
              "Heç narsa",
              "10 11",
              "10"
            ],
            "answer": 3,
            "explanation": "x=10 da tana bajarilib 10 çop etiladi, keyin (11 < 5) şarti tekşirilib sikl töxtaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida çeksiz for sikli qanday yoziladi?",
            "options": [
              "while (for)",
              "for (;;)",
              "for (1..inf)",
              "for (true)"
            ],
            "answer": 1,
            "explanation": "for (;;) şartsiz, qadamsiz çeksiz for siklining standart şaklidir."
          },
          {
            "type": "predict_output",
            "q": "Sikl qadami 2 ga teng bölganda:",
            "code": "for (int i = 1; i <= 7; i += 2) {\n    printf(\"%d \", i);\n}",
            "options": [
              "1 3 5 7 ",
              "1 3 5 ",
              "1 2 3 4 5 6 7 ",
              "2 4 6 "
            ],
            "answer": 0,
            "explanation": "i qiymatlari: 1, 3, 5, 7 böladi."
          },
          {
            "type": "predict_output",
            "q": "Kamayuvçi sikl natijasi:",
            "code": "for (int i = 3; i > 0; i--) {\n    printf(\"%d\", i);\n}",
            "options": [
              "3210",
              "3",
              "321",
              "123"
            ],
            "answer": 2,
            "explanation": "i qiymatlari 3, 2, 1 bölib '321' çiqadi."
          },
          {
            "type": "multiple_choice",
            "q": "Qadamlar soni oldindan aniq bölganda qaysi sikl eng qulay?",
            "options": [
              "do-while sikli",
              "for sikli",
              "while sikli",
              "goto"
            ],
            "answer": 1,
            "explanation": "Aniq n marta takrorlanişlar uçun hisoblagiçli for sikli eng qulay hisoblanadi."
          },
          {
            "type": "predict_output",
            "q": "C tilida sikl şartida 0 yozilsa:",
            "code": "while (0) {\n    printf(\"Salom\");\n}",
            "options": [
              "Salom 1 marta çiqadi",
              "Xatolik beradi",
              "Çeksiz aylanadi",
              "Heç narsa çop etilmaydi"
            ],
            "answer": 3,
            "explanation": "0 har doim yolğon (false) bölgani uçun sikl içiga umuman kirmaydi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 0;\n    for (int i = 0; i < 100; i += 10)\n        if (i % 30 == 0) a += i;\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "180",
              "150",
              "90",
              "120"
            ],
            "answer": 0,
            "explanation": "i qabul qiladigan qiymatlar orasida 30 ga bölinadiganlari: 0, 30, 60, 90. Yiğindi: 0 + 30 + 60 + 90 = 180."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 2, c = 2;\n    for (int i = 10; i < 60; i += 15) {\n        a += c;\n        c++;\n    }\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "16",
              "14",
              "18",
              "12"
            ],
            "answer": 0,
            "explanation": "i=10 (a=4, c=3); i=25 (a=7, c=4); i=40 (a=11, c=5); i=55 (a=16, c=6). Jami a = 16."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 8, b = 13, c = 17;\n    for (int i = b; i < c; i++)\n        a += 2;\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "16",
              "14",
              "18",
              "12"
            ],
            "answer": 0,
            "explanation": "i qiymatlari: 13, 14, 15, 16 (4 qadam). a = 8 + 4 * 2 = 16."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int s = 0, n = 5;\n    while (n > 0) {\n        s += n;\n        n -= 2;\n    }\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "9",
              "15",
              "6",
              "8"
            ],
            "answer": 0,
            "explanation": "n = 5 (s=5), n = 3 (s=8), n = 1 (s=9). Keyin n = -1 bölib töxtaydi. Natija: 9."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 1, i = 1;\n    do {\n        a *= 2;\n        i++;\n    } while (i <= 4);\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "16",
              "8",
              "32",
              "4"
            ],
            "answer": 0,
            "explanation": "i = 1, 2, 3, 4 (4 marta 2 ga köpayadi): 2^4 = 16."
          },
          {
            "type": "predict_output",
            "q": "Raqamlar sonini hisoblaş kodi natijasi nima böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int count = 0, n = 1234;\n    while (n > 0) {\n        count++;\n        n /= 10;\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
            "options": [
              "4",
              "3",
              "5",
              "10"
            ],
            "answer": 0,
            "explanation": "1234 tört xonali son, 10 ga böliş 4 qadam davom etadi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 5; i++)\n        s += i * i;\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "55",
              "50",
              "25",
              "30"
            ],
            "answer": 0,
            "explanation": "1 + 4 + 9 + 16 + 25 = 55."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 10;\n    while (a < 5) {\n        a++;\n    }\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "10",
              "11",
              "5",
              "0"
            ],
            "answer": 0,
            "explanation": "Şart (10 < 5) boşidanoq yolğon, sikl 0 marta işlaydi. a özgarmaydi (10)."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 10;\n    do {\n        a++;\n    } while (a < 5);\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "11",
              "10",
              "5",
              "12"
            ],
            "answer": 0,
            "explanation": "do-while da şart oxirida tekşiriladi, tana kamida 1 marta işlab a ni 11 qiladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 5, b = 2;\n    for (int i = b; i < 4; i++) {\n        a = i * 2;\n    }\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "6",
              "4",
              "5",
              "8"
            ],
            "answer": 0,
            "explanation": "1-qadam (i = 2): 2 < 4 rost, a = 2 * 2 = 4 böladi. 2-qadam (i = 3): 3 < 4 rost, a = 3 * 2 = 6 böladi. Keyin i = 4 bölganda 4 < 4 şarti yolğon bölib sikl töxtaydi. Natijada ekranga 6 çiqadi."
          }
        ],
        "cpp": [
          {
            "type": "predict_output",
            "q": "Range-based for sikli natijasida ekranga nima çiqadi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int arr[] = {1, 2, 3, 4};\n    int sum = 0;\n    for (int x : arr) sum += x * x;\n    cout << sum;\n    return 0;\n}",
            "options": [
              "24",
              "20",
              "30",
              "10"
            ],
            "answer": 2,
            "explanation": "Massiv elementlari kvadratlari yiğindisi: 1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30."
          },
          {
            "type": "predict_output",
            "q": "Range-based for kodi natijasi:",
            "code": "int arr[] = {1, 2, 3};\nfor (int x : arr) {\n    cout << x * 2 << \" \";\n}",
            "options": [
              "2 4 6 ",
              "6 4 2 ",
              "1 2 3 ",
              "2 4 "
            ],
            "answer": 0,
            "explanation": "Har bir element 2 ga köpaytiriladi: 1*2=2, 2*2=4, 3*2=6."
          },
          {
            "type": "predict_output",
            "q": "C++ da sikl içida hisoblaş:",
            "code": "int sum = 0;\nfor (int i = 1; i <= 3; ++i) sum += i * i;\ncout << sum;",
            "options": [
              "6",
              "36",
              "9",
              "14"
            ],
            "answer": 3,
            "explanation": "1*1 + 2*2 + 3*3 = 1 + 4 + 9 = 14."
          },
          {
            "type": "predict_output",
            "q": "C++ while siklida decrement:",
            "code": "int n = 3;\nwhile (n--) {\n    cout << n << \" \";\n}",
            "options": [
              "3 2 1 0 ",
              "2 1 0 ",
              "3 2 1 ",
              "2 1 "
            ],
            "answer": 1,
            "explanation": "n=3 tekşirilib 2 böladi, keyin n=2 tekşirilib 1 böladi, n=1 tekşirilib 0 böladi, n=0 da sikl töxtaydi."
          },
          {
            "type": "multiple_choice",
            "q": "for siklida ++i va i++ işlaş tezligi C++ da (ayniqsa iteratorlarda):",
            "options": [
              "++i odatda tezroq va ortiqça vaqtinçalik nusxa yaratmaydi",
              "i++ tezroq",
              "Farqi yöq",
              "Ikkisi teng"
            ],
            "answer": 0,
            "explanation": "Pre-inkrement (++i) nusxa yaratmasdan töğridan-töğri oşiradi, şuning uçun C++ da ++i afzal köriladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da özgaruvçi kölami (scope) for siklida:",
            "code": "for (int i = 0; i < 3; i++) {}\n// cout << i; // xatolikmi?",
            "options": [
              "Yöq, i global böladi",
              "i = 3 böladi",
              "Ha, i faqat for sikli içida mavjud",
              "i = 0 böladi"
            ],
            "answer": 2,
            "explanation": "for qavsida e'lon qilingan özgaruvçi faqat öşa sikl tanasida körinadi (block scope)."
          },
          {
            "type": "predict_output",
            "q": "C++ do-while kodi natijasi:",
            "code": "int a = 5;\ndo {\n    cout << a;\n} while (false);",
            "options": [
              "0",
              "5",
              "Xatolik",
              "Heç narsa"
            ],
            "answer": 1,
            "explanation": "do-while da şart false bölsa ham tana birinçi marta şartsiz bajariladi: 5."
          },
          {
            "type": "predict_output",
            "q": "C++ da bir neçta özgaruvçili for sikli:",
            "code": "for (int i = 0, j = 2; i < j; i++) {\n    cout << i << j << \" \";\n}",
            "options": [
              "Xatolik",
              "02 ",
              "12 ",
              "02 12 "
            ],
            "answer": 3,
            "explanation": "i=0 da '02', i=1 da '12', i=2 bölganda (2 < 2) töxtaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da çeksiz while sikli qanday yoziladi?",
            "options": [
              "Ikkala variant ham töğri",
              "while (1)",
              "while ()",
              "while (true)"
            ],
            "answer": 0,
            "explanation": "C++ da while(true) ham, while(1) ham çeksiz siklni hosil qiladi."
          },
          {
            "type": "predict_output",
            "q": "Range-based for da havola (reference) işlatilganda:",
            "code": "int arr[] = {1, 2};\nfor (int &x : arr) {\n    x *= 10;\n}\ncout << arr[0] << \" \" << arr[1];",
            "options": [
              "10 2",
              "10 20",
              "1 2",
              "Xatolik"
            ],
            "answer": 1,
            "explanation": "int& havola bölgani sababli massivning haqiqiy elementlari 10 ga köpayadi."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 0;\n    for (int i = 0; i < 100; i += 10)\n        if (i % 30 == 0) a += i;\n    cout << a;\n    return 0;\n}",
            "options": [
              "180",
              "150",
              "90",
              "120"
            ],
            "answer": 0,
            "explanation": "0 + 30 + 60 + 90 = 180."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 2, c = 2;\n    for (int i = 10; i < 60; i += 15) {\n        a += c;\n        c++;\n    }\n    cout << a;\n    return 0;\n}",
            "options": [
              "16",
              "14",
              "18",
              "12"
            ],
            "answer": 0,
            "explanation": "Natija a = 16."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 8, b = 13, c = 17;\n    for (int i = b; i < c; i++)\n        a += 2;\n    cout << a;\n    return 0;\n}",
            "options": [
              "16",
              "14",
              "18",
              "12"
            ],
            "answer": 0,
            "explanation": "8 + 4*2 = 16."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int s = 0, n = 5;\n    while (n > 0) {\n        s += n;\n        n -= 2;\n    }\n    cout << s;\n    return 0;\n}",
            "options": [
              "9",
              "15",
              "6",
              "8"
            ],
            "answer": 0,
            "explanation": "5 + 3 + 1 = 9."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 1, i = 1;\n    do {\n        a *= 2;\n        i++;\n    } while (i <= 4);\n    cout << a;\n    return 0;\n}",
            "options": [
              "16",
              "8",
              "32",
              "4"
            ],
            "answer": 0,
            "explanation": "2^4 = 16."
          },
          {
            "type": "predict_output",
            "q": "C++ da raqamlar sonini topiş natijasi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int count = 0, n = 1234;\n    while (n > 0) {\n        count++;\n        n /= 10;\n    }\n    cout << count;\n    return 0;\n}",
            "options": [
              "4",
              "3",
              "5",
              "10"
            ],
            "answer": 0,
            "explanation": "Natija 4."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 5; i++)\n        s += i * i;\n    cout << s;\n    return 0;\n}",
            "options": [
              "55",
              "50",
              "25",
              "30"
            ],
            "answer": 0,
            "explanation": "Kvadratlar yiğindisi: 55."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 10;\n    while (a < 5) {\n        a++;\n    }\n    cout << a;\n    return 0;\n}",
            "options": [
              "10",
              "11",
              "5",
              "0"
            ],
            "answer": 0,
            "explanation": "Sikl işlamaydi: 10."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 10;\n    do {\n        a++;\n    } while (a < 5);\n    cout << a;\n    return 0;\n}",
            "options": [
              "11",
              "10",
              "5",
              "12"
            ],
            "answer": 0,
            "explanation": "do-while kamida 1 marta işlaydi: 11."
          },
          {
            "type": "predict_output",
            "q": "C++ da for (int i : {1, 2, 3, 4}) s += i; ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int s = 0;\n    for (int i : {1, 2, 3, 4}) s += i;\n    cout << s;\n    return 0;\n}",
            "options": [
              "10",
              "4",
              "24",
              "15"
            ],
            "answer": 0,
            "explanation": "Range-based for sikli: 1 + 2 + 3 + 4 = 10."
          }
        ],
        "dual": [
          {
            "type": "predict_output",
            "q": "Nuqtali vergul bilan tugagan for sikli natijasini aniqlang:",
            "code": "#include <stdio.h>\nint main() {\n    int i;\n    for (i = 0; i < 5; i++);\n    printf(\"%d\", i * 2);\n    return 0;\n}",
            "options": [
              "8",
              "0",
              "4",
              "10"
            ],
            "answer": 3,
            "explanation": "for sikli oxiridagi ';' böş buyruqdir. Sikl töliq aylanib i=5 bölganda töxtaydi. i * 2 = 10 çop etiladi."
          },
          {
            "type": "multiple_choice",
            "q": "Range-based for sikli (for (auto x : container)) C tilida bormi?",
            "options": [
              "Faqat massivlarda bor",
              "Yöq, u faqat C++ ga xos (C++11)",
              "Faqat C99 da bor",
              "Ha, C da ham bor"
            ],
            "answer": 1,
            "explanation": "Range-based for sikli C++ ning zamonaviy imkoniyati bölib, C tilida mavjud emas."
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: C va C++ da for(;;) sikli qanday işlaydi?",
            "options": [
              "Kompilyator töxtatadi",
              "C da xato beradi",
              "Ikkala tilda ham çeksiz siklni hosil qiladi",
              "C++ da 1 marta aylanadi"
            ],
            "answer": 2,
            "explanation": "for(;;) ikkala tilda ham heç qanday şart qöyilmagan standart çeksiz sikldir.",
            "code": "for (;;) {\n    // qanday sikl hosil böladi?\n}"
          },
          {
            "type": "multiple_choice",
            "q": "while(1) va while(true) farqi:",
            "options": [
              "while(1) C va C++ da bir xil işlaydi, while(true) esa C da <stdbool.h> talab qiladi",
              "while(1) sekinroq",
              "while(true) C da taqiqlangan",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "C tilida 'true' kalit sözi bölmagani uçun <stdbool.h> siz while(true) xato beradi, while(1) esa ikkala tilda ham işlaydi.",
            "code": "// C: while (1)\n// C++: while (true)"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham sikl içida e'lon qilingan özgaruvçi:",
            "code": "for (int i = 0; i < 2; i++) {\n    int val = 10;\n    val++;\n    cout << val << \" \";\n}",
            "options": [
              "10 11 ",
              "11 11 ",
              "11 12 ",
              "12 12 "
            ],
            "answer": 1,
            "explanation": "Har bir iteratsiyada val qaytadan 10 bölib yaratiladi va 11 çiqadi: '11 11 '."
          },
          {
            "type": "multiple_choice",
            "q": "Sikldan muddatidan oldin çiqiş uçun ikkala tilda qaysi operator işlatiladi?",
            "options": [
              "continue",
              "exit",
              "return",
              "break"
            ],
            "answer": 3,
            "explanation": "break operatori joriy sikl işini töxtatib undan darhol çiqadi.",
            "code": "for (int i = 0; i < 10; i++) {\n    if (i == 5) ___; // muddatidan oldin çiqiş\n}"
          },
          {
            "type": "multiple_choice",
            "q": "Joriy qadamni taşlab yuborib keyingi qadamga ötiş operatori:",
            "options": [
              "break",
              "pass",
              "continue",
              "skip"
            ],
            "answer": 2,
            "explanation": "continue sikl tanasidagi qolgan kodlarni taşlab keyingi iteratsiyaga ötadi."
          },
          {
            "type": "predict_output",
            "q": "do-while oxirida nuqta-vergul (;) qöyiş majburiymi?",
            "code": "do {\n    printf(\"Salom\");\n} while (x > 0)___ // oxirida nima bölişi şart?",
            "options": [
              "; qöyiş şart",
              "Faqat C++ da şart",
              "Ixtiyoriy",
              "; qöyilmaydi"
            ],
            "answer": 0,
            "explanation": "do-while sintaksisida while(...) dan söng nuqta-vergul (;) qöyiş qat'iy majburiydir."
          },
          {
            "type": "multiple_choice",
            "q": "Sikllar optimizatsiyasida Loop Unrolling nima?",
            "options": [
              "Çeksiz qiliş",
              "Siklni öçirib taşlaş",
              "Kompilyator sikl aylanmalarini ketma-ket buyruqlarga yoyib tezlikni oşirişi",
              "Xotirani tozalaş"
            ],
            "answer": 2,
            "explanation": "Kompilyator sakraşlar sonini kamaytiriş uçun sikl tanasini bir neça marta nusxalab yoyadi."
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham butun sonli böliş bilan sikl qadamini qisqartiriş:",
            "code": "int n = 16, qadam = 0;\nwhile (n > 1) {\n    n /= 2;\n    qadam++;\n}\nprintf(\"%d\", qadam);",
            "options": [
              "3",
              "16",
              "5",
              "4"
            ],
            "answer": 3,
            "explanation": "16 -> 8 -> 4 -> 2 -> 1: jami 4 marta bölinadi (log2(16) = 4)."
          },
          {
            "type": "multiple_choice",
            "q": "for (initialization; condition; increment) siklida qaysi qismlarni böş qoldiriş mumkin?",
            "options": [
              "Barça qismlarni böş qoldiriş mumkin: for (;;) çeksiz sikl hosil qiladi",
              "Faqat birinçisini",
              "Heç birini böş qoldirib bölmaydi",
              "Faqat incrementni"
            ],
            "answer": 0,
            "explanation": "C va C++ da for ning har qanday yoki barça qismlari ixtiyoriy hisoblanadi."
          },
          {
            "type": "multiple_choice",
            "q": "while va do-while ning asosiy farqi qaysi?",
            "options": [
              "do-while şart qanoatlantirilmasa ham kamida 1 marta bajariladi (post-test)",
              "while kamida 1 marta bajariladi",
              "Farqi yöq",
              "do-while da şart bölmaydi"
            ],
            "answer": 0,
            "explanation": "do-while şartni tana bajarilgandan keyin tekşiradi."
          },
          {
            "type": "multiple_choice",
            "q": "for siklida for (int i = 0; i < n; ++i) bilan i++ ning işlaş tezligi C++ iteratorlarida qanday?",
            "options": [
              "++i tezroq (vaqtinçalik nusxa olmaydi)",
              "i++ tezroq",
              "Bir xil",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "Klass va iteratorlarda prefiks ++i xotirada nusxa olmagani uçun afzal köriladi."
          },
          {
            "type": "multiple_choice",
            "q": "Çeksiz sikldan dasturni töxtatiş uçun terminalda qaysi klavişlar kombinatsiyasi bosiladi?",
            "options": [
              "Ctrl + C",
              "Ctrl + Z",
              "Alt + F4",
              "Ctrl + X"
            ],
            "answer": 0,
            "explanation": "Ctrl + C operatsion tizimda dasturni majburiy töxtatiş (SIGINT) signalidir."
          },
          {
            "type": "multiple_choice",
            "q": "int i; for (i = 0; i < 5; i++); cout << i; ekranga nima çiqaradi?",
            "options": [
              "5 (çunki qavsdan keyin ';' böş operator qöyilgan)",
              "4",
              "0 1 2 3 4",
              "0"
            ],
            "answer": 0,
            "explanation": "for dan keyin ';' qöyilsa, sikl böş aylanadi va oxirida i=5 çiqariladi."
          },
          {
            "type": "multiple_choice",
            "q": "while (--n > 0) va while (n-- > 0) ning farqi nimada?",
            "options": [
              "--n avval kamaytirib keyin tekşiradi (1 qadam kam), n-- avval tekşirib keyin kamaytiradi",
              "Bir xil",
              "while da n-- işlamaydi",
              "Faqat musbat sonlar uçun"
            ],
            "answer": 0,
            "explanation": "Prefiks va postfiks dekrement sikl takrorlanişlari soniga bevosita ta'sir qiladi."
          },
          {
            "type": "multiple_choice",
            "q": "do { ... } while (şart); oxirida nuqta-vergul (;) qöyiş majburiymi?",
            "options": [
              "Ha, do-while sintaksisida ';' qöyiş qat'iy majburiydir",
              "Majburiy emas",
              "Faqat C++ da majburiy",
              "Qöyilsa xato beradi"
            ],
            "answer": 0,
            "explanation": "do { } while(cond); da nuqta-vergul sintaktik jihatdan majburiydir."
          },
          {
            "type": "multiple_choice",
            "q": "for siklida vergul operatori (comma operator) qanday qöllaniladi?",
            "options": [
              "Bir vaqtning özida bir neçta özgaruvçini boşqariş uçun: for (int i=0, j=10; i<j; i++, j--)",
              "Şartlarni birlaştiriş uçun",
              "Faqat cout da",
              "Mumkin emas"
            ],
            "answer": 0,
            "explanation": "Vergul operatori yordamida bir neçta hisoblagiçlarni birgalikda boşqariş mumkin."
          },
          {
            "type": "multiple_choice",
            "q": "C++11 da kiritilgan range-based for sikli (for (auto x : container)) qaysi holatda işlaydi?",
            "options": [
              "begin() va end() iteratorlariga ega konteynerlar va oddiy massivlar ustida",
              "Faqat raqamlar ustida",
              "Faqat fayllarda",
              "Faqat körsatkiçlarda"
            ],
            "answer": 0,
            "explanation": "Range-based for konteyner va massiv elementlari böylab avtomatik yuradi."
          },
          {
            "type": "multiple_choice",
            "q": "Sikllarda accumulator (yiğuvçi) özgaruvçi boşlanğiç qanday qiymatga ega bölişi kerak?",
            "options": [
              "Yiğindi uçun 0, köpaytma uçun 1",
              "Ikkalasi uçun ham 0",
              "Ikkalasi uçun ham 1",
              "Qiymat berilmasa ham böladi"
            ],
            "answer": 0,
            "explanation": "Yiğindida 0, faktorial yoki köpaytmada 1 neytral boşlanğiç qiymatdir."
          }
        ]
      }
    },
    {
      "id": 9,
      "moduleId": "module_09",
      "title": "9-Bosqiç: Siklni boşqariş & Içma-iç sikllar",
      "desc": "break, continue, qadamni ötkazib yuboriş va matritsali sikllar.",
      "icon": "⏹️",
      "requiredXp": 480,
      "questions": {
        "c": [
          {
            "type": "predict_output",
            "q": "C tilida break operatori natijasi:",
            "code": "for (int i = 1; i <= 5; i++) {\n    if (i == 3) break;\n    printf(\"%d\", i);\n}",
            "options": [
              "12",
              "123",
              "3",
              "1245"
            ],
            "answer": 0,
            "explanation": "i=3 bölganda break siklni butunlay töxtatadi va faqat '12' çop etiladi."
          },
          {
            "type": "predict_output",
            "q": "C tilida continue operatori natijasi:",
            "code": "for (int i = 1; i <= 4; i++) {\n    if (i == 2) continue;\n    printf(\"%d\", i);\n}",
            "options": [
              "1234",
              "1",
              "134",
              "2"
            ],
            "answer": 2,
            "explanation": "i=2 bölganda continue uni taşlab ötadi, natijada '134' çiqadi."
          },
          {
            "type": "predict_output",
            "q": "Içma-iç (nested) sikl jami neça marta işlaydi?",
            "code": "for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 4; j++) {\n        printf(\"*\");\n    }\n}",
            "options": [
              "3 marta",
              "12 marta",
              "4 marta",
              "7 marta"
            ],
            "answer": 1,
            "explanation": "Taşqi sikl 3 marta, har birida içki sikl 4 marta aylanadi: 3 * 4 = 12."
          },
          {
            "type": "predict_output",
            "q": "Içma-iç siklda içki break ta'siri:",
            "code": "for (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (j == 1) break;\n        printf(\"%d%d \", i, j);\n    }\n}",
            "options": [
              "Heç narsa",
              "00 01 10 11 ",
              "00 ",
              "00 10 "
            ],
            "answer": 3,
            "explanation": "break faqat özi turgan içki siklni töxtatadi. Şuning uçun j=0 uçun işlaydi: '00 10 '."
          },
          {
            "type": "multiple_choice",
            "q": "continue operatori while siklida qayerga sakraydi?",
            "options": [
              "Sikldan taşqariga",
              "Dastur boşiga",
              "Şart tekşiriş qismiga",
              "Sikl boşiga (initsializatsiyaga)"
            ],
            "answer": 2,
            "explanation": "while siklida continue töğridan-töğri şartni qayta tekşirişga ötadi."
          },
          {
            "type": "multiple_choice",
            "q": "continue operatori for siklida qayerga sakraydi?",
            "options": [
              "Qadamni oşiriş (inkrement) ifodasiga",
              "Sikldan taşqariga",
              "Şart tekşirişga",
              "Birinçi buyruqqa"
            ],
            "answer": 0,
            "explanation": "for siklida continue qadam (i++) ifodasiga sakraydi va uni oşirib keyin şartni tekşiradi.",
            "code": "for (int i = 0; i < 10; i++) {\n    if (i == 5) continue;\n    // qayerga sakraydi?\n}"
          },
          {
            "type": "predict_output",
            "q": "Köpaytiriş jadvali qatori natijasi:",
            "code": "for (int i = 1; i <= 2; i++) {\n    for (int j = 1; j <= 2; j++) {\n        printf(\"%d \", i * j);\n    }\n}",
            "options": [
              "1 2 3 4 ",
              "2 4 ",
              "1 4 ",
              "1 2 2 4 "
            ],
            "answer": 3,
            "explanation": "1*1=1, 1*2=2, 2*1=2, 2*2=4: '1 2 2 4 '."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida sikl teglar (labeled loops) mavjudmi?",
            "options": [
              "Ha, label: for deb yoziladi",
              "Yöq, bunday sintaksis C da yöq",
              "Faqat while da bor",
              "Faqat C++ da bor"
            ],
            "answer": 1,
            "explanation": "Java yoki boşqa tillardagi kabi nomlangan sikllar (break label;) C va C++ da mavjud emas."
          },
          {
            "type": "predict_output",
            "q": "Siklda continue va hisoblagiç xatosi:",
            "code": "int i = 0;\nwhile (i < 3) {\n    if (i == 1) continue;\n    i++;\n}",
            "options": [
              "Çeksiz sikl yuzaga keladi",
              "Kompilyator xatosi",
              "Xatosiz tugaydi",
              "0 1 2 çiqadi"
            ],
            "answer": 0,
            "explanation": "i=1 bölganda continue i++ ga yetib bormasdan yana şartga qaytadi va i abadiy 1 bölib qoladi!"
          },
          {
            "type": "multiple_choice",
            "q": "Bir neçta içma-iç sikllardan birdaniga çiqişning eng xavfsiz usuli:",
            "options": [
              "Siklni öçiriş",
              "Faqat 1 ta break",
              "Bayroqça (flag) özgaruvçisi yoki funksiyadan return qiliş",
              "continue qöyiş"
            ],
            "answer": 2,
            "explanation": "Bir neçta sikldan çiqiş uçun boolean flag işlatiladi yoki qism funksiyadan return qilinadi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 3; i++)\n        for (int j = 1; j <= 2; j++)\n            s += i * j;\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "18",
              "12",
              "15",
              "24"
            ],
            "answer": 0,
            "explanation": "i=1 da 1+2=3; i=2 da 2+4=6; i=3 da 3+6=9. Jami s = 3 + 6 + 9 = 18."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 5; i++) {\n        if (i == 3) continue;\n        s += i;\n    }\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "12",
              "15",
              "10",
              "3"
            ],
            "answer": 0,
            "explanation": "3 taşlab ketiladi: 1 + 2 + 4 + 5 = 12."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 5; i++) {\n        if (i == 3) break;\n        s += i;\n    }\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "3",
              "12",
              "15",
              "6"
            ],
            "answer": 0,
            "explanation": "i=3 da sikl töxtaydi: 1 + 2 = 3."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int count = 0;\n    for (int i = 0; i < 4; i++)\n        for (int j = i; j < 4; j++)\n            count++;\n    printf(\"%d\", count);\n    return 0;\n}",
            "options": [
              "10",
              "16",
              "12",
              "8"
            ],
            "answer": 0,
            "explanation": "i=0 da 4 ta, i=1 da 3 ta, i=2 da 2 ta, i=3 da 1 ta. Jami: 4 + 3 + 2 + 1 = 10."
          },
          {
            "type": "predict_output",
            "q": "Jami neça marta '*' belgisi çop etiladi?",
            "code": "#include <stdio.h>\nint main() {\n    int c = 0;\n    for (int i = 0; i < 5; i++)\n        for (int j = 0; j < 5; j++) {\n            if (j == 2) break;\n            c++;\n        }\n    printf(\"%d\", c);\n    return 0;\n}",
            "options": [
              "10",
              "25",
              "15",
              "5"
            ],
            "answer": 0,
            "explanation": "Har bir taşqi qadamda j=0, 1 işlaydi (2 ta). 5 x 2 = 10."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int p = 1;\n    for (int i = 1; i <= 3; i++)\n        for (int j = 1; j <= i; j++)\n            p *= 2;\n    printf(\"%d\", p);\n    return 0;\n}",
            "options": [
              "64",
              "32",
              "128",
              "16"
            ],
            "answer": 0,
            "explanation": "Qadamlar soni: 1 + 2 + 3 = 6 marta. 2^6 = 64."
          },
          {
            "type": "predict_output",
            "q": "1 dan 10 gaça bölgan juft sonlar yiğindisi:",
            "code": "#include <stdio.h>\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 10; i++) {\n        if (i % 2 != 0) continue;\n        s += i;\n    }\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "30",
              "25",
              "55",
              "20"
            ],
            "answer": 0,
            "explanation": "2 + 4 + 6 + 8 + 10 = 30."
          },
          {
            "type": "multiple_choice",
            "q": "Içma-iç sikllarda break operatori qaysi siklni töxtatadi?",
            "options": [
              "Faqat özi joylaşgan eng içki siklni",
              "Barça taşqi sikllarni",
              "Faqat eng taşqi siklni",
              "Dasturni butunlay töxtatadi"
            ],
            "answer": 0,
            "explanation": "break faqat ayni turgan eng içki sikldan çiqadi."
          },
          {
            "type": "multiple_choice",
            "q": "Içma-iç sikllarda continue operatori nima qiladi?",
            "options": [
              "Ayni içki siklning joriy qadamini tugatib, keyingi iteratsiyasiga ötadi",
              "Taşqi siklni töxtatadi",
              "Sikldan çiqadi",
              "Boşiga qaytaradi"
            ],
            "answer": 0,
            "explanation": "continue qolgan qatorlarni taşlab, keyingi iteratsiyaga ötadi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida goto operatorining qöllanilişi böyiça tavsiya qanday?",
            "options": [
              "Dastur öqilişi va tuzilmasini buzişi sababli foydalaniş tavsiya etilmaydi",
              "Har doim işlatiş kerak",
              "Faqat sikllarda ruxsat etilgan",
              "C da goto yöq"
            ],
            "answer": 0,
            "explanation": "goto 'spaghetti code' keltirib çiqargani uçun zamonaviy dasturlaşda tavsiya etilmaydi."
          }
        ],
        "cpp": [
          {
            "type": "predict_output",
            "q": "C++ da break va şart zanjiri:",
            "code": "for (int i = 0; i < 10; ++i) {\n    if (i * i > 20) break;\n    cout << i << \" \";\n}",
            "options": [
              "0 1 2 ",
              "0 1 2 3 4 ",
              "0 1 2 3 4 5 ",
              "1 2 3 4 "
            ],
            "answer": 1,
            "explanation": "i=5 da 5*5=25 > 20 bölib sikl töxtaydi: 0, 1, 2, 3, 4."
          },
          {
            "type": "predict_output",
            "q": "C++ da juft sonlarni continue bilan ötkazib yuboriş:",
            "code": "for (int i = 1; i <= 5; ++i) {\n    if (i % 2 == 0) continue;\n    cout << i;\n}",
            "options": [
              "24",
              "531",
              "12345",
              "135"
            ],
            "answer": 3,
            "explanation": "Juft sonlar (2, 4) taşlab yuborilib toq sonlar '135' çop etiladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da 2D koordinatalarni aylaniş:",
            "code": "for (int r = 0; r < 2; ++r) {\n    for (int c = 0; c < 2; ++c) {\n        cout << \"[\" << r << \",\" << c << \"]\";\n    }\n}",
            "options": [
              "[0,0][0,1][1,0][1,1]",
              "[0,0][1,1]",
              "[0,1][1,0]",
              "Xatolik"
            ],
            "answer": 0,
            "explanation": "0-qatorning 0 va 1 ustunlari, keyin 1-qatorning 0 va 1 ustunlari aylanadi."
          },
          {
            "type": "predict_output",
            "q": "C++ da tub sonni tekşiriş mantiqida break:",
            "code": "int n = 9;\nbool tub = true;\nfor (int i = 2; i * i <= n; ++i) {\n    if (n % i == 0) { tub = false; break; }\n}\ncout << boolalpha << tub;",
            "options": [
              "1",
              "0",
              "false",
              "true"
            ],
            "answer": 2,
            "explanation": "9 soni 3 ga bölinadi, tub = false bölib break işlaydi: false."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da sikllar içida goto işlatiş tavsiya etiladimi?",
            "options": [
              "Faqat int bilan mumkin",
              "Ha, doim goto işlatiş kerak",
              "Faqat while da mumkin",
              "Yöq, kod öqilişini buzgani uçun strukturaviy dasturlaşda tavsiya etilmaydi"
            ],
            "answer": 3,
            "explanation": "goto kodi spagetti kodga aylantirgani uçun zamonaviy dasturlaşda tavsiya etilmaydi."
          },
          {
            "type": "predict_output",
            "q": "C++ da range-based for va break:",
            "code": "int a[] = {3, 7, 2, 9};\nfor (int x : a) {\n    if (x < 3) break;\n    cout << x << \" \";\n}",
            "options": [
              "3 7 9 ",
              "3 7 ",
              "2 ",
              "3 7 2 "
            ],
            "answer": 1,
            "explanation": "x=2 bölganda (2 < 3) break işlab sikldan çiqadi: '3 7 '."
          },
          {
            "type": "predict_output",
            "q": "C++ da içki siklda hisoblagiç yiğindisi:",
            "code": "int cnt = 0;\nfor (int i = 1; i <= 3; ++i) {\n    for (int j = 1; j <= i; ++j) cnt++;\n}\ncout << cnt;",
            "options": [
              "6",
              "3",
              "9",
              "4"
            ],
            "answer": 0,
            "explanation": "i=1 da 1 marta, i=2 da 2 marta, i=3 da 3 marta: 1 + 2 + 3 = 6."
          },
          {
            "type": "predict_output",
            "q": "C++ da continue va ternary:",
            "code": "for (int i = 1; i <= 3; ++i) {\n    if (i == 2) continue;\n    cout << (i == 1 ? \"Bir \" : \"Uç \");\n}",
            "options": [
              "Bir Ikki Uç ",
              "Bir ",
              "Bir Uç ",
              "Uç "
            ],
            "answer": 2,
            "explanation": "i=2 taşlab ötilib 1 va 3 işlaydi: 'Bir Uç '."
          },
          {
            "type": "multiple_choice",
            "q": "break faqat qaysi boşqaruv tuzilmalari içida işlatilişi mumkin?",
            "options": [
              "Faqat if içida",
              "Sikllar (for, while, do-while) va switch içida",
              "Faqat funksiyalarda",
              "Barça joyda"
            ],
            "answer": 1,
            "explanation": "break faqat sikllar va switch tanasida qonuniydir, oddiy if içida (sikl bölmasa) xato beradi."
          },
          {
            "type": "predict_output",
            "q": "Içma-iç siklda taşqi özgaruvçini içki siklda qayta e'lon qiliş (shadowing):",
            "code": "int x = 10;\nfor (int i = 0; i < 1; i++) {\n    int x = 20;\n}\ncout << x;",
            "options": [
              "Xatolik",
              "0",
              "20",
              "10"
            ],
            "answer": 3,
            "explanation": "Içki x blok tugagaç yöqoladi, taşqi x özgarişsiz 10 bölib qoladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 3; i++)\n        for (int j = 1; j <= 2; j++)\n            s += i * j;\n    cout << s;\n    return 0;\n}",
            "options": [
              "18",
              "12",
              "15",
              "24"
            ],
            "answer": 0,
            "explanation": "s = 3 + 6 + 9 = 18."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 5; i++) {\n        if (i == 3) continue;\n        s += i;\n    }\n    cout << s;\n    return 0;\n}",
            "options": [
              "12",
              "15",
              "10",
              "3"
            ],
            "answer": 0,
            "explanation": "1 + 2 + 4 + 5 = 12."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 5; i++) {\n        if (i == 3) break;\n        s += i;\n    }\n    cout << s;\n    return 0;\n}",
            "options": [
              "3",
              "12",
              "15",
              "6"
            ],
            "answer": 0,
            "explanation": "1 + 2 = 3."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int count = 0;\n    for (int i = 0; i < 4; i++)\n        for (int j = i; j < 4; j++)\n            count++;\n    cout << count;\n    return 0;\n}",
            "options": [
              "10",
              "16",
              "12",
              "8"
            ],
            "answer": 0,
            "explanation": "Jami: 10."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int c = 0;\n    for (int i = 0; i < 5; i++)\n        for (int j = 0; j < 5; j++) {\n            if (j == 2) break;\n            c++;\n        }\n    cout << c;\n    return 0;\n}",
            "options": [
              "10",
              "25",
              "15",
              "5"
            ],
            "answer": 0,
            "explanation": "5 x 2 = 10."
          },
          {
            "type": "predict_output",
            "q": "C++ da 2 ning darajasini hisoblaş kodi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int p = 1;\n    for (int i = 1; i <= 3; i++)\n        for (int j = 1; j <= i; j++)\n            p *= 2;\n    cout << p;\n    return 0;\n}",
            "options": [
              "64",
              "32",
              "128",
              "16"
            ],
            "answer": 0,
            "explanation": "2^6 = 64."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 10; i++) {\n        if (i % 2 != 0) continue;\n        s += i;\n    }\n    cout << s;\n    return 0;\n}",
            "options": [
              "30",
              "25",
              "55",
              "20"
            ],
            "answer": 0,
            "explanation": "Juftlar yiğindisi: 30."
          },
          {
            "type": "multiple_choice",
            "q": "Bir neçta içma-iç sikllardan birdaniga çiqiş uçun eng toza C++ usuli qaysi?",
            "options": [
              "Kodni alohida funksiyaga ajratib 'return' qiliş yoki mantiqiy flag işlatiş",
              "Har biriga break qöyiş",
              "while(false) qiliş",
              "exit(0) qiliş"
            ],
            "answer": 0,
            "explanation": "Alohida funksiyaga olib return qiliş eng toza arxitekturaviy yeçimdir."
          },
          {
            "type": "multiple_choice",
            "q": "NxN matritsaning barça elementlarini aylanib çiqiş algoritmining murakkabligi qanday?",
            "options": [
              "O(N^2)",
              "O(N)",
              "O(log N)",
              "O(N^3)"
            ],
            "answer": 0,
            "explanation": "Içma-iç N ta qadam bölgani sababli O(N^2) böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da break va continue sikldan taşqarida işlatilişi mumkinmi?",
            "options": [
              "Yöq, faqat sikl (va break switch da) içida ruxsat etilgan",
              "Ha, if içida ham böladi",
              "Ha, main boşida böladi",
              "Faqat funksiyalarda"
            ],
            "answer": 0,
            "explanation": "break va continue faqat sikllar içida sintaktik jihatdan töğri."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "Taqqoslaş: break operatori C va C++ da aynan bir xil işlaydimi?",
            "options": [
              "C da break yöq",
              "Farqi katta",
              "Ha, ikkala tilda ham faqat özi joylaşgan eng yaqin bitta sikl yoki switch ni töxtatadi",
              "Yöq, C++ da barça sikllarni töxtatadi"
            ],
            "answer": 2,
            "explanation": "break ikkala tilda ham qat'iy ravişda eng yaqin bitta siklni tark etadi."
          },
          {
            "type": "multiple_choice",
            "q": "continue operatori switch blokida işlatilişi mumkinmi?",
            "options": [
              "Yöq, continue faqat sikllarda (for, while, do-while) işlaydi",
              "Faqat C++ da mumkin",
              "Ha, break örniga işlatiladi",
              "Faqat C da mumkin"
            ],
            "answer": 0,
            "explanation": "continue switch blokining özida işlamaydi (agar switch sikl içida bölmasa)."
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: C va C++ da 3 ta içma-iç sikl içidagi break neçta siklni töxtatadi?",
            "options": [
              "Barça 3 ta siklni",
              "Dasturni tugatadi",
              "2 ta siklni",
              "Faqat 1 ta (eng içki) siklni"
            ],
            "answer": 3,
            "explanation": "break har doim faqat bitta (özi bevosita turgan) sikldan çiqaradi.",
            "code": "for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        for (int k = 0; k < 3; k++) {\n            break; // neçta siklni töxtatadi?\n        }\n    }\n}"
          },
          {
            "type": "multiple_choice",
            "q": "Içma-iç sikllardan töliq çiqiş uçun qaysi usul ikkala tilda ham qöllaniladi?",
            "options": [
              "break 3 marta ketma-ket yoziş",
              "Boolean bayroqça (flag) qöyiş yoki butun kodni alohida funksiyaga olib return qiliş",
              "continue işlatiş",
              "Kompilyatorga buyruq beriş"
            ],
            "answer": 1,
            "explanation": "Eng toza arxitektura yeçimi — tekşiruvni funksiyaga çiqarib return qiliş yoki flag özgaruvçisidan foydalanişdir."
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham davom etiş zanjiri:",
            "code": "int s = 0;\nfor (int i = 0; i < 5; i++) {\n    if (i % 2 != 0) continue;\n    s += i;\n}\n// s neçaga teng?",
            "options": [
              "6",
              "0",
              "4",
              "10"
            ],
            "answer": 0,
            "explanation": "Toq sonlar (1, 3) taşlanadi, juftlar (0 + 2 + 4 = 6) qöşiladi."
          },
          {
            "type": "multiple_choice",
            "q": "Sikllar soni köpayganda vaqt murakkabligi qanday oşadi?",
            "options": [
              "Kamayadi",
              "Qöşiladi (O(2n))",
              "Köpaytma tarzida (masalan 2 ta içma-iç sikl O(n^2), 3 tasi O(n^3))",
              "Özgarmaydi O(1)"
            ],
            "answer": 2,
            "explanation": "Har bir içki sikl taşqi sikl bilan köpayib kvadratik O(n^2) yoki kubik O(n^3) murakkablikni beradi."
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham çeksiz sikl va break kombinatsiyasi:",
            "code": "int x = 1;\nwhile (1) {\n    if (x > 3) break;\n    x++;\n}\n// x ning yakuniy qiymati?",
            "options": [
              "5",
              "4",
              "Çeksiz",
              "3"
            ],
            "answer": 1,
            "explanation": "x=1,2,3 da oşadi, x=4 bölganda (4 > 3) break işlab töxtaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da sikl hisoblagiçiga sikl tanasida qölda qiymat beriş (masalan i += 2) mumkinmi?",
            "options": [
              "Faqat while da mumkin",
              "Yöq, mutlaqo taqiqlangan",
              "Kompilyator ruxsat bermaydi",
              "Ha, lekin xatoliklarga olib kelişi mumkinligi sababli ehtiyotkorlik talab etiladi"
            ],
            "answer": 3,
            "explanation": "i qiymatini tana içida özgartiriş qonuniy, lekin hisoblaş mantiqini buzib çeksiz siklga olib kelmasligi kerak."
          },
          {
            "type": "predict_output",
            "q": "break va continue operatorlari birga qöllanganda ekranga nima çiqadi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 6; i++) {\n        if (i == 2) continue;\n        if (i == 5) break;\n        s += i;\n    }\n    cout << s;\n    return 0;\n}",
            "options": [
              "8",
              "10",
              "12",
              "7"
            ],
            "answer": 0,
            "explanation": "i=1 (s=1). i=2 da continue. i=3 (s=4). i=4 (s=8). i=5 da break sikldan çiqaradi. Jami s=8."
          },
          {
            "type": "multiple_choice",
            "q": "continue buyruği for (int i=0; i<10; i++) siklida çaqirilganda i++ bajariladimi?",
            "options": [
              "Yöq, taşlab ketiladi",
              "Ha, qadam ifodasi (i++) albatta bajariladi",
              "Faqat C++ da bajariladi",
              "Faqat C da bajariladi"
            ],
            "answer": 1,
            "explanation": "for siklida continue har doim uçinçi (inkrement) qismga yönaltiradi va i oşadi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da break va return ning asosiy farqi nimada?",
            "options": [
              "break faqat joriy siklni töxtatadi, return esa butun funksiyani yakunlaydi",
              "Ikkalasi bir xil",
              "return faqat siklni töxtatadi",
              "break xotirani böşatadi"
            ],
            "answer": 0,
            "explanation": "break sikldan çiqadi, return funksiyani darhol tugatadi."
          },
          {
            "type": "multiple_choice",
            "q": "continue operatori do-while siklida uçrasa boşqaruv qayerga ötadi?",
            "options": [
              "Pastdagi while (şart) tekşiruviga ötadi",
              "do boşiga şartsiz ötadi",
              "Sikldan çiqib ketadi",
              "Dastur qotadi"
            ],
            "answer": 0,
            "explanation": "do-while da continue bevosita pastdagi şart tekşiruviga sakraydi."
          },
          {
            "type": "multiple_choice",
            "q": "Katta massivlarda qidiruvni tezlaştiriş uçun element topilişi bilan nima qiliş kerak?",
            "options": [
              "break orqali qolgan tekşiruvlarni töxtatiş",
              "continue qiliş",
              "Oxirigaça aylaniş",
              "Massivni öçiriş"
            ],
            "answer": 0,
            "explanation": "Topilişi bilan break qiliş ortiqça iteratsiyalarni bartaraf etadi."
          },
          {
            "type": "multiple_choice",
            "q": "Içma-iç 3 ta sikl (har biri 10 qadamdan) jami neça marta bajariladi?",
            "options": [
              "10 * 10 * 10 = 1000 marta",
              "30 marta",
              "100 marta",
              "300 marta"
            ],
            "answer": 0,
            "explanation": "Köpaytiriş qoidasi: 10 * 10 * 10 = 1000."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da içma-iç sikllarni parallel bajariş uçun qaysi texnologiya keng qöllaniladi?",
            "options": [
              "OpenMP (#pragma omp parallel for)",
              "Faqat break",
              "goto",
              "Ternary"
            ],
            "answer": 0,
            "explanation": "OpenMP içma-iç sikllarni oqimlarga (threads) taqsimlaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Sikllarda flag (bayroq) özgaruvçisining vazifasi nima?",
            "options": [
              "Biror hodisa röy bergan-bermaganini (masalan element topilganini) mantiqiy saqlaş",
              "Qadamlarni sanaş",
              "Vaqtni ölçaş",
              "Xotirani tozalaş"
            ],
            "answer": 0,
            "explanation": "bool found = false; kabi flaglar qidiruv natijasini bildiradi."
          },
          {
            "type": "multiple_choice",
            "q": "Içma-iç sikllarda taşqi va içki sikl hisoblagiçiga bir xil özgaruvçi (i) işlatilsa nima yuz beradi?",
            "options": [
              "Mantiqiy xato va kutilmagan çeksiz sikl yuzaga keladi",
              "Xato bermaydi",
              "Kompilyator yangi nom beradi",
              "Tezroq işlaydi"
            ],
            "answer": 0,
            "explanation": "Bir xil hisoblagiç içki sikl tomonidan buzilib mantiqiy xatoga sabab böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da çeksiz while(1) yoki for(;;) siklidan çiqişning töğri yöli qaysi?",
            "options": [
              "Içkarida ma'lum şart bajarilganda break yoki return qiliş",
              "Çiqib bölmaydi",
              "Kompyuterni öçiriş",
              "throw beriş"
            ],
            "answer": 0,
            "explanation": "Çeksiz sikl içida if(şart) break; orqali boşqariladi."
          },
          {
            "type": "multiple_choice",
            "q": "Sikllarni optimallaştirişda 'Loop Unrolling' (siklni yoziş) usuli nima?",
            "options": [
              "Sikl tekşiruvlari sonini kamaytiriş uçun qadamlarni ketma-ket yoziş",
              "Siklni öçiriş",
              "Faqat while işlatiş",
              "Rekursiyaga ötkaziş"
            ],
            "answer": 0,
            "explanation": "Loop unrolling şart tekşiriş sarfini kamaytiradi."
          },
          {
            "type": "multiple_choice",
            "q": "Sentinel value (soqçi qiymat) usuli siklda nima uçun kerak?",
            "options": [
              "Kiritiş tugaganini bildiruvçi maxsus qiymat (masalan -1 kiritilgunça öqiş)",
              "Dastur paroli",
              "Xatolik kodi",
              "Array hajmi"
            ],
            "answer": 0,
            "explanation": "Sentinel qiymat (masalan -1 yoki 0) kiritiş töxtaşini belgilaydi."
          }
        ]
      }
    },
    {
      "id": 10,
      "moduleId": "module_10",
      "title": "10-Bosqiç: Bir ölçamli massivlar (1D)",
      "desc": "Massivlar xotirada joylaşişi, 0-indekslaş va elementlar bilan işlaş.",
      "icon": "📊",
      "requiredXp": 550,
      "questions": {
        "c": [
          {
            "type": "predict_output",
            "q": "C tilida massivning birinçi elementi qaysi indeksda böladi?",
            "code": "int arr[3] = {10, 20, 30};\nprintf(\"%d\", arr[0]);",
            "options": [
              "0",
              "20",
              "30",
              "10"
            ],
            "answer": 3,
            "explanation": "C tilida indekslaş 0 dan boşlanadi, birinçi element arr[0] = 10."
          },
          {
            "type": "predict_output",
            "q": "Massivning oxirgi elementi indeksi:",
            "code": "int a[5] = {1, 2, 3, 4, 5};\nprintf(\"%d\", a[4]);",
            "options": [
              "0",
              "5",
              "Xatolik",
              "4"
            ],
            "answer": 1,
            "explanation": "5 ta elementli massivning oxirgi elementi a[4] = 5."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida massiv hajmini sizeof orqali topiş formulasi:",
            "options": [
              "arr.length",
              "sizeof(arr)",
              "sizeof(arr) / sizeof(arr[0])",
              "count(arr)"
            ],
            "answer": 2,
            "explanation": "Umumiy baytlar hajmini bitta element baytiga böliş orqali elementlar soni topiladi.",
            "code": "int arr[] = {10, 20, 30, 40};\nint n = ___; // Elementlar soni"
          },
          {
            "type": "predict_output",
            "q": "Qisman initsializatsiya qilingan massiv:",
            "code": "int a[5] = {1, 2};\nprintf(\"%d %d\", a[1], a[2]);",
            "options": [
              "2 0",
              "2 2",
              "Xatolik",
              "2 axlat"
            ],
            "answer": 0,
            "explanation": "Körsatilmagan qolgan barça elementlar avtomatik ravişda 0 ga tenglanadi: a[2] = 0."
          },
          {
            "type": "predict_output",
            "q": "Barça elementlarni 0 ga tenglab e'lon qiliş:",
            "code": "int a[10] = {0};\nprintf(\"%d\", a[7]);",
            "options": [
              "10",
              "0",
              "7",
              "axlat qiymat"
            ],
            "answer": 1,
            "explanation": "{0} sintaksisi barça elementlarni nol bilan töldiradi."
          },
          {
            "type": "multiple_choice",
            "q": "Massiv çegarasidan taşqariga çiqiş (Out of bounds) C da nima deb ataladi?",
            "options": [
              "Dastur 0 qaytaradi",
              "Avtomatik massiv kengayadi",
              "Kompilyator xatosi beradi",
              "Undefined Behavior (Noaniq xatti-harakat)"
            ],
            "answer": 3,
            "explanation": "C tili çegarani tekşirmaydi, bu jiddiy xotira xatoligi (Undefined Behavior) keltirib çiqaradi.",
            "code": "int arr[3]; arr[5] = 10; // Undefined Behavior"
          },
          {
            "type": "predict_output",
            "q": "C tilida massiv nomi körsatkiçga aylanişi (decay):",
            "code": "int a[3] = {10, 20, 30};\nprintf(\"%d\", *a);",
            "options": [
              "30",
              "Manzil",
              "10",
              "20"
            ],
            "answer": 2,
            "explanation": "*a birinçi element arr[0] ga teng kuçlidir: 10."
          },
          {
            "type": "predict_output",
            "q": "Körsatkiç arifmetikasi bilan massiv elementi:",
            "code": "int a[3] = {10, 20, 30};\nprintf(\"%d\", *(a + 2));",
            "options": [
              "30",
              "20",
              "10",
              "12"
            ],
            "answer": 0,
            "explanation": "*(a + 2) bu a[2] degani: 30."
          },
          {
            "type": "multiple_choice",
            "q": "Massivni funksiyaga uzatganda uning hajmi ham nega qöşib uzatiladi?",
            "options": [
              "Faqat xotirani tejaş uçun",
              "Şart emas",
              "Funksiya içida massiv faqat körsatkiçga aylanadi va hajmi yöqoladi",
              "Faqat C++ da kerak"
            ],
            "answer": 2,
            "explanation": "Funksiya massivni körsatkiç (int* a) sifatida qabul qiladi, şuning uçun massiv uzunligi (n) alohida uzatilişi şart.",
            "code": "void printArr(int arr[], int size);"
          },
          {
            "type": "predict_output",
            "q": "Massiv elementlari yiğindisi:",
            "code": "int a[3] = {2, 3, 5}, s = 0;\nfor (int i = 0; i < 3; i++) s += a[i];\nprintf(\"%d\", s);",
            "options": [
              "15",
              "0",
              "5",
              "10"
            ],
            "answer": 3,
            "explanation": "2 + 3 + 5 = 10."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {15, 30, 25, 10, 45, 20};\n    int s = 0;\n    for (int i = 0; i < 6; i += 2)\n        s += a[i];\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "85",
              "60",
              "145",
              "70"
            ],
            "answer": 0,
            "explanation": "i = 0, 2, 4 böladi. a[0] = 15, a[2] = 25, a[4] = 45. s = 15 + 25 + 45 = 85."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {15, 30, 25, 10, 45, 20};\n    int s = 0;\n    for (int i = 5; i >= 0; i -= 2)\n        s += a[i];\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "60",
              "85",
              "75",
              "50"
            ],
            "answer": 0,
            "explanation": "i = 5, 3, 1 böladi. a[5] = 20, a[3] = 10, a[1] = 30. s = 20 + 10 + 30 = 60."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {73, 82, 64, 55, 91, 46};\n    for (int i = 2; i < 4; i++)\n        printf(\"%d \", a[i] / 10 - a[i] % 10);\n    return 0;\n}",
            "options": [
              "2 0 ",
              "2 -2 ",
              "0 2 ",
              "-2 0 "
            ],
            "answer": 0,
            "explanation": "i=2: a[2]=64 -> 6 - 4 = 2. i=3: a[3]=55 -> 5 - 5 = 0. Natija: 2 0 ."
          },
          {
            "type": "predict_output",
            "q": "Özidan oldingi va keyingi elementdan kiçik bölgan elementlar yiğindisi:",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {15, 10, 25, 10, 45, 20};\n    int s = 0;\n    for (int i = 1; i < 5; i++)\n        if (a[i] < a[i - 1] && a[i] < a[i + 1]) s += a[i];\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "20",
              "10",
              "30",
              "0"
            ],
            "answer": 0,
            "explanation": "i=1 (10 < 15 va 10 < 25) -> s=10. i=3 (10 < 25 va 10 < 45) -> s=20. Natija: 20."
          },
          {
            "type": "predict_output",
            "q": "Lokal maksimumlar yiğindisi neçiga teng böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {-5, 4, 3, 6, 4};\n    int s = 0;\n    for (int i = 1; i < 4; i++)\n        if (a[i] > a[i - 1] && a[i] > a[i + 1]) s += a[i];\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "10",
              "4",
              "6",
              "12"
            ],
            "answer": 0,
            "explanation": "i=1 da 4 (4 > -5 va 4 > 3). i=3 da 6 (6 > 3 va 6 > 4). s = 4 + 6 = 10."
          },
          {
            "type": "predict_output",
            "q": "Yetarliça initsializatsiya qilinmagan massiv elementi:",
            "code": "#include <stdio.h>\nint main() {\n    int a[5] = {1, 2};\n    printf(\"%d\", a[3]);\n    return 0;\n}",
            "options": [
              "0",
              "1",
              "2",
              "Axlat qiymat"
            ],
            "answer": 0,
            "explanation": "Kamida bitta element initsializatsiya qilinsa, qolgan barça elementlar avtomatik 0 ga tenglaşadi."
          },
          {
            "type": "predict_output",
            "q": "Massivdagi maksimal elementni topiş kodi natijasi:",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {3, 7, 2, 9, 5};\n    int max = a[0];\n    for (int i = 1; i < 5; i++)\n        if (a[i] > max) max = a[i];\n    printf(\"%d\", max);\n    return 0;\n}",
            "options": [
              "9",
              "7",
              "5",
              "3"
            ],
            "answer": 0,
            "explanation": "Eng katta element 9."
          },
          {
            "type": "predict_output",
            "q": "Massiv va körsatkiç arifmetikasi:",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {10, 20, 30, 40, 50};\n    int *p = a;\n    printf(\"%d\", *(p + 3));\n    return 0;\n}",
            "options": [
              "40",
              "30",
              "50",
              "20"
            ],
            "answer": 0,
            "explanation": "*(p + 3) bu a[3] ga teng bölib, qiymati 40."
          },
          {
            "type": "predict_output",
            "q": "Massiv elementlari sonini hisoblaş formulasi:",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {1, 2, 3, 4, 5, 6};\n    printf(\"%zu\", sizeof(a) / sizeof(a[0]));\n    return 0;\n}",
            "options": [
              "6",
              "24",
              "4",
              "5"
            ],
            "answer": 0,
            "explanation": "sizeof(a) = 24 bayt, sizeof(a[0]) = 4 bayt. 24 / 4 = 6 ta element."
          },
          {
            "type": "predict_output",
            "q": "Massivni örnida teskari ögiriş (reverse):",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {5, 4, 3, 2, 1};\n    for (int i = 0; i < 2; i++) {\n        int t = a[i]; a[i] = a[4 - i]; a[4 - i] = t;\n    }\n    printf(\"%d\", a[0]);\n    return 0;\n}",
            "options": [
              "1",
              "5",
              "4",
              "3"
            ],
            "answer": 0,
            "explanation": "a[0] bilan a[4] almaşadi va a[0] yangi qiymati 1 böladi."
          }
        ],
        "cpp": [
          {
            "type": "predict_output",
            "q": "Massiv hajmini sizeof orqali aniqlaş kodi natijasini toping:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int nums[] = {10, 20, 30, 40, 50};\n    int len = sizeof(nums) / sizeof(nums[0]);\n    cout << len * nums[1];\n    return 0;\n}",
            "options": [
              "100",
              "250",
              "200",
              "50"
            ],
            "answer": 0,
            "explanation": "nums massivida 5 ta element bor (len = 5). nums[1] = 20. 5 * 20 = 100."
          },
          {
            "type": "predict_output",
            "q": "C++ da range-based for bilan yiğindini hisoblaş:",
            "code": "int arr[] = {4, 6, 10};\nint sum = 0;\nfor (int x : arr) sum += x;\ncout << sum;",
            "options": [
              "0",
              "10",
              "20",
              "16"
            ],
            "answer": 2,
            "explanation": "4 + 6 + 10 = 20."
          },
          {
            "type": "predict_output",
            "q": "std::array konteyneri bilan işlaş natijasini toping:",
            "code": "#include <iostream>\n#include <array>\nusing namespace std;\nint main() {\n    std::array<int, 3> a = {5, 8, 2};\n    cout << a.front() + a.back();\n    return 0;\n}",
            "options": [
              "10",
              "7",
              "15",
              "13"
            ],
            "answer": 1,
            "explanation": "a.front() birinçi element (5), a.back() oxirgi element (2). 5 + 2 = 7."
          },
          {
            "type": "predict_output",
            "q": "C++ da massiv elementini özgartiriş:",
            "code": "int a[2] = {5, 8};\na[0] = a[1] * 2;\ncout << a[0];",
            "options": [
              "8",
              "10",
              "5",
              "16"
            ],
            "answer": 3,
            "explanation": "a[0] = 8 * 2 = 16."
          },
          {
            "type": "predict_output",
            "q": "C++ da auto& bilan massiv elementlarini modifikatsiya qiliş:",
            "code": "int a[] = {1, 2};\nfor (auto& x : a) x += 5;\ncout << a[0] << a[1];",
            "options": [
              "12",
              "Xatolik",
              "67",
              "55"
            ],
            "answer": 2,
            "explanation": "Elementlar mos ravişda 1+5=6 va 2+5=7 böladi: '67'."
          },
          {
            "type": "multiple_choice",
            "q": "std::vector dinamik massivining xom massivdan afzalligi nima?",
            "options": [
              "Hajmi avtomatik kattalaşadi va öz ölçamini biladi",
              "Faqat tezroq",
              "Xotira olmaydi",
              "Heç qanday afzalligi yöq"
            ],
            "answer": 0,
            "explanation": "std::vector dinamik konteyner bölib kerak bölganda push_back orqali kengayadi.",
            "code": "std::vector<int> v = {1, 2, 3};\nv.push_back(4);"
          },
          {
            "type": "predict_output",
            "q": "C++ da massivning ölçamini körsatmasdan e'lon qiliş:",
            "code": "int a[] = {10, 20, 30, 40};\ncout << sizeof(a) / sizeof(int);",
            "options": [
              "Xatolik",
              "10",
              "16",
              "4"
            ],
            "answer": 3,
            "explanation": "Kompilyator elementlar soniga (4 ta) qarab massiv hajmini avtomatik belgilaydi."
          },
          {
            "type": "predict_output",
            "q": "C++ da massiv elementlarini teskari tartibda çiqariş:",
            "code": "int a[3] = {1, 2, 3};\nfor (int i = 2; i >= 0; --i) cout << a[i];",
            "options": [
              "Xatolik",
              "321",
              "123",
              "3210"
            ],
            "answer": 1,
            "explanation": "a[2]=3, a[1]=2, a[0]=1 bölib '321' çiqadi."
          },
          {
            "type": "multiple_choice",
            "q": "Massivlar xotirada qanday joylaşadi?",
            "options": [
              "Ketma-ket yagona uzluksiz xotira blokida (contiguous memory)",
              "Faqat qattiq diskda",
              "Tarqoq holda",
              "Tasodifiy böş kataklarda"
            ],
            "answer": 0,
            "explanation": "Massivning eng asosiy xossasi — uning barça elementlari xotirada ketma-ket yotişidir.",
            "code": "int a[3]; // a[0], a[1], a[2] ketma-ket baytlarda"
          },
          {
            "type": "predict_output",
            "q": "Massivdagi eng katta elementni topiş qadami:",
            "code": "int a[3] = {5, 12, 3};\nint max = a[0];\nfor (int x : a) if (x > max) max = x;\ncout << max;",
            "options": [
              "3",
              "5",
              "12",
              "0"
            ],
            "answer": 2,
            "explanation": "Massivdagi eng katta qiymat 12."
          },
          {
            "type": "predict_output",
            "q": "C++ da massiv juft indekslari yiğindisi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {15, 30, 25, 10, 45, 20};\n    int s = 0;\n    for (int i = 0; i < 6; i += 2)\n        s += a[i];\n    cout << s;\n    return 0;\n}",
            "options": [
              "85",
              "60",
              "145",
              "70"
            ],
            "answer": 0,
            "explanation": "15 + 25 + 45 = 85."
          },
          {
            "type": "predict_output",
            "q": "C++ da massiv toq indekslari yiğindisi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {15, 30, 25, 10, 45, 20};\n    int s = 0;\n    for (int i = 5; i >= 0; i -= 2)\n        s += a[i];\n    cout << s;\n    return 0;\n}",
            "options": [
              "60",
              "85",
              "75",
              "50"
            ],
            "answer": 0,
            "explanation": "20 + 10 + 30 = 60."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {73, 82, 64, 55, 91, 46};\n    for (int i = 2; i < 4; i++)\n        cout << a[i] / 10 - a[i] % 10 << \" \";\n    return 0;\n}",
            "options": [
              "2 0 ",
              "2 -2 ",
              "0 2 ",
              "-2 0 "
            ],
            "answer": 0,
            "explanation": "6 - 4 = 2, 5 - 5 = 0. Natija: 2 0 ."
          },
          {
            "type": "predict_output",
            "q": "C++ da lokal minimumlar yiğindisi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {15, 10, 25, 10, 45, 20};\n    int s = 0;\n    for (int i = 1; i < 5; i++)\n        if (a[i] < a[i - 1] && a[i] < a[i + 1]) s += a[i];\n    cout << s;\n    return 0;\n}",
            "options": [
              "20",
              "10",
              "30",
              "0"
            ],
            "answer": 0,
            "explanation": "10 + 10 = 20."
          },
          {
            "type": "predict_output",
            "q": "C++ da lokal maksimumlar yiğindisi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {-5, 4, 3, 6, 4};\n    int s = 0;\n    for (int i = 1; i < 4; i++)\n        if (a[i] > a[i - 1] && a[i] > a[i + 1]) s += a[i];\n    cout << s;\n    return 0;\n}",
            "options": [
              "10",
              "4",
              "6",
              "12"
            ],
            "answer": 0,
            "explanation": "4 + 6 = 10."
          },
          {
            "type": "predict_output",
            "q": "C++ da int a[5] = {1, 2}; cout << a[3]; nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[5] = {1, 2};\n    cout << a[3];\n    return 0;\n}",
            "options": [
              "0",
              "1",
              "2",
              "Garbage"
            ],
            "answer": 0,
            "explanation": "Qolgan elementlar 0 böladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da range-based for bilan yiğindi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {1, 2, 3, 4};\n    int s = 0;\n    for (int x : a) s += x;\n    cout << s;\n    return 0;\n}",
            "options": [
              "10",
              "4",
              "24",
              "15"
            ],
            "answer": 0,
            "explanation": "1 + 2 + 3 + 4 = 10."
          },
          {
            "type": "predict_output",
            "q": "C++ da std::size() funksiyasi massiv elementlari soni uçun:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {10, 20, 30, 40, 50};\n    cout << size(a);\n    return 0;\n}",
            "options": [
              "5",
              "20",
              "4",
              "10"
            ],
            "answer": 0,
            "explanation": "std::size(a) 5 ta element borligini qaytaradi."
          },
          {
            "type": "predict_output",
            "q": "C++ da pointer orqali massiv elementiga murojaat:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {10, 20, 30, 40, 50};\n    int *p = a;\n    cout << *(p + 3);\n    return 0;\n}",
            "options": [
              "40",
              "30",
              "50",
              "20"
            ],
            "answer": 0,
            "explanation": "*(p + 3) = a[3] = 40."
          },
          {
            "type": "predict_output",
            "q": "C++ da massivni teskari qiliş natijasi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {5, 4, 3, 2, 1};\n    for (int i = 0; i < 2; i++) {\n        int t = a[i]; a[i] = a[4 - i]; a[4 - i] = t;\n    }\n    cout << a[0];\n    return 0;\n}",
            "options": [
              "1",
              "5",
              "4",
              "3"
            ],
            "answer": 0,
            "explanation": "a[0] yangi qiymati 1."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "Taqqoslaş: C va C++ da massiv çegarasidan taşqariga murojaat (a[100] massiv hajmi 5 bölsa) nima beradi?",
            "options": [
              "Ikkalasida ham çiroyli xato xabari çiqadi",
              "Ikkala tilda ham runtime xatosi yöq, lekin noaniq xatti-harakat (Undefined Behavior) yuz beradi",
              "C++ da dastur avtomatik töxtaydi",
              "Bunday qiliş qonuniy"
            ],
            "answer": 1,
            "explanation": "Xom massivlarda C ham, C++ ham çegarani tekşirmaydi, bu noaniq xatti-harakatga (UB) olib keladi.",
            "code": "int a[5]; a[10] = 99; // Undefined Behavior (UB)"
          },
          {
            "type": "multiple_choice",
            "q": "C++ dagi std::vector ning C tilidagi ekvivalenti nima?",
            "options": [
              "C dagi pointer",
              "C dagi int[]",
              "C dagi struct",
              "C tilida örnatilgan ekvivalenti yöq, malloc va realloc orqali qölda dinamik massiv yasaladi"
            ],
            "answer": 3,
            "explanation": "C tilida dinamik kengayuvçi massiv yöq, uni malloc va realloc funksiyalari orqali dasturçi özi boşqaradi.",
            "code": "// C++: std::vector<int>\n// C: dinamik malloc xotira"
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: Massiv nomi funksiyaga uzatilganda:",
            "code": "void f(int a[]) {\n    // sizeof(a) ikkala tilda nimaga teng?\n}",
            "options": [
              "Körsatkiç ölçamiga (4 yoki 8 bayt)",
              "Xatolik beradi",
              "Massivning töliq hajmiga",
              "0 ga"
            ],
            "answer": 0,
            "explanation": "Ikkala tilda ham massiv funksiyaga uzatilganda körsatkiçga aylanadi (array decay), şuning uçun sizeof(a) pointer hajmini qaytaradi."
          },
          {
            "type": "predict_output",
            "q": "Massiv elementlariga körsatkiç orqali qiymat beriş natijasi:",
            "code": "#include <stdio.h>\nint main() {\n    int arr[4] = {1, 2, 3, 4};\n    int *p = arr + 2;\n    *p = 100;\n    printf(\"%d %d\", arr[2], *(arr + 3));\n    return 0;\n}",
            "options": [
              "100 100",
              "2 100",
              "100 4",
              "3 4"
            ],
            "answer": 2,
            "explanation": "p = arr + 2 indeks 2 ga körsatadi. *p = 100 bilan arr[2] = 100. *(arr + 3) esa arr[3] = 4. Natija: '100 4'."
          },
          {
            "type": "predict_output",
            "q": "C va C++ da massiv elementiga a[i] va i[a] deb murojaat qiliş:",
            "code": "int a[3] = {10, 20, 30};\n// 2[a] qiymati neçaga teng?",
            "options": [
              "20",
              "Kompilyator xatosi",
              "0",
              "30 (çunki *(2 + a) bilan *(a + 2) aynan bir xil)"
            ],
            "answer": 3,
            "explanation": "a[i] bu *(a + i) demakdir. Qöşiş kommutativ bölgani uçun *(i + a) ham a[i] bilan teng va 2[a] = 30 böladi!"
          },
          {
            "type": "multiple_choice",
            "q": "C++ dagi std::array ning oddiy C massividan afzalligi nima?",
            "options": [
              "Xotirani kam oladi",
              "Öz hajmini biladi (.size()), çegarani tekşiradi (.at()), funksiyaga qiymat böyiça uzatila oladi",
              "Farqi yöq",
              "Faqat satrlar uçun"
            ],
            "answer": 1,
            "explanation": "std::array xom massiv kabi tezkor bölib, unga konteyner xavfsizligi va metodlarini qöşadi.",
            "code": "std::array<int, 5> arr; // hajmini biladi, nusxalanadi"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham massivni töliq nusxalaş:",
            "code": "int a[2] = {1, 2};\nint b[2];\n// b = a; // bu qonuniymi?",
            "options": [
              "Yöq, massiv nomiga özlaştirib bölmaydi, memcpy yoki sikl kerak",
              "Ha, töliq nusxalanadi",
              "Faqat C++ da mumkin",
              "Faqat C da mumkin"
            ],
            "answer": 0,
            "explanation": "Massiv nomlari özgarmas körsatkiç bölgani sababli b = a qiliş taqiqlangan."
          },
          {
            "type": "multiple_choice",
            "q": "C kutubxonasidagi memcpy(b, a, sizeof(a)) funksiyasi nima qiladi?",
            "options": [
              "Xotirani böşatadi",
              "Elementlarni saralaydi",
              "a massivining barça baytlarini b massiviga tezkor nusxalaydi",
              "Massivni tozalaydi"
            ],
            "answer": 2,
            "explanation": "memcpy xotiradagi xom baytlarni bir blokdan ikkinçisiga köçiradi.",
            "code": "memcpy(dest, src, sizeof(src));"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham nol bilan initsializatsiya:",
            "code": "int a[4] = {};\n// a[3] qiymati nima?",
            "options": [
              "Xato",
              "0",
              "axlat qiymat",
              "4"
            ],
            "answer": 1,
            "explanation": "Böş qavs {} barça elementlarni 0 bilan töldiradi."
          },
          {
            "type": "multiple_choice",
            "q": "Qidiruv algoritmlaridan çiziqli qidiruv (Linear Search) ning massivdagi murakkabligi qanday?",
            "options": [
              "O(log n)",
              "O(n^2)",
              "O(1)",
              "O(n)"
            ],
            "answer": 3,
            "explanation": "Çiziqli qidiruv barça n ta elementni birma-bir tekşirgani uçun O(n) vaqt oladi.",
            "code": "for (int i = 0; i < n; i++) {\n    if (arr[i] == x) return i;\n}\n// Vaqt murakkabligi: ___"
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da massiv nomi ifodalarda qanday qoidaga köra özini tutadi?",
            "options": [
              "Array Decay: massiv nomi birinçi elementining manziliga (&a[0]) aylanadi",
              "Massiv töliq nusxalanadi",
              "Faqat uzunlikni bildiradi",
              "Funksiyaga aylanadi"
            ],
            "answer": 0,
            "explanation": "Massiv nomi körsatkiçga ötadi (decay) va &a[0] ga teng böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilidagi oddiy massiv (int a[10]) bilan C++ std::array ning asosiy farqi nima?",
            "options": [
              "std::array öz ölçamini biladi (.size()), çegarani tekşira oladi (.at()) va qiymat orqali nusxalana oladi",
              "Oddiy massiv tezroq",
              "std::array xotirani köp oladi",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "std::array C massivining töliq wrapper'i bölib xavfsiz va qulay."
          },
          {
            "type": "multiple_choice",
            "q": "Massiv çegarasidan taşqariga murojaat qiliş (a[10] 5 ölçamli massivda):",
            "options": [
              "Undefined Behavior (noaniq xatti-harakat - xotirani buziş)",
              "Dastur har doim töxtaydi",
              "Kompilyatsiya xatosi beradi",
              "0 qaytaradi"
            ],
            "answer": 0,
            "explanation": "Massiv çegarasidan çiqiş C/C++ da noaniq xatti-harakat (UB) hisoblanadi."
          },
          {
            "type": "multiple_choice",
            "q": "Funksiyaga massiv uzatilganda aslida nima uzatiladi?",
            "options": [
              "Massivning xotiradagi birinçi elementiga körsatkiç (manzil)",
              "Massivning töliq nusxasi",
              "Massivning hajmi",
              "Faqat bitta son"
            ],
            "answer": 0,
            "explanation": "Funksiyaga massiv uzatilganda nusxa olinmaydi, faqat uning xotira manzili uzatiladi."
          },
          {
            "type": "multiple_choice",
            "q": "a[i] va *(a + i) yozuvlari örtasida qanday farq bor?",
            "options": [
              "Heç qanday farq yöq, kompilyator a[i] ni aynan *(a + i) deb tuşunadi",
              "a[i] tezroq",
              "*(a + i) faqat körsatkiçda işlaydi",
              "Sintaktik xato"
            ],
            "answer": 0,
            "explanation": "C va C++ da a[i] töliq *(a + i) ning sintaktik şakaridir (syntactic sugar)."
          },
          {
            "type": "multiple_choice",
            "q": "i[a] yozuvi qonuniymi? (Masalan 2[a])",
            "options": [
              "Ha, çunki *(i + a) bilan *(a + i) mutlaqo tengdir",
              "Yöq, kompilyatsiya xatosi",
              "Faqat C++ da mumkin",
              "Faqat C99 da taqiqlangan"
            ],
            "answer": 0,
            "explanation": "Qöşiş kommutativ bölgani sababli a[2] va 2[a] aynan bir xil işlaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Statik e'lon qilingan massiv (static int a[10];) elementlari dastlab nima böladi?",
            "options": [
              "Barça elementlari avtomatik ravişda 0 ga teng böladi",
              "Axlat qiymat",
              "NULL",
              "Initsializatsiya qilinmaydi"
            ],
            "answer": 0,
            "explanation": "Static va global massivlar BSS segmentida joylaşgani uçun 0 bilan boşlanadi."
          },
          {
            "type": "multiple_choice",
            "q": "C99 da VLA (Variable Length Array - özgaruvçan uzunlikdagi massiv) nima?",
            "options": [
              "Massiv hajmi özgaruvçi bilan berilişi (int a[n]), u stekda yaratiladi",
              "Dinamik xotirada yaratiladi",
              "C++ da standart qabul qilingan",
              "Hajmi özgarib turadi"
            ],
            "answer": 0,
            "explanation": "VLA C99 da kiritilgan, lekin C++ standartiga kiritilmagan."
          },
          {
            "type": "multiple_choice",
            "q": "Massiv elementlarini qidirişda Linear Search va Binary Search qaçon qöllaniladi?",
            "options": [
              "Tartiblanmagan massivda Linear Search, tartiblangan massivda Binary Search",
              "Har doim Binary Search",
              "Har doim Linear Search",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "Binary search faqat tartiblangan massivlarda işlaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Massiv elementlarini nusxalaş uçun C va C++ da qaysi standart funksiya eng tezkor?",
            "options": [
              "memcpy(dest, src, sizeof(src))",
              "strcpy",
              "for sikli orqali",
              "assignment operator (=)"
            ],
            "answer": 0,
            "explanation": "memcpy apparat darajasida bloklab nusxalagani uçun eng tezkor usuldir."
          }
        ]
      }
    },
    {
      "id": 11,
      "moduleId": "module_11",
      "title": "11-Bosqiç: Matritsalar (2D Arrays)",
      "desc": "2D massivlar, qatorlar, ustunlar va boş/yordamçi diagonallar.",
      "icon": "🧮",
      "requiredXp": 620,
      "questions": {
        "c": [
          {
            "type": "predict_output",
            "q": "C tilida matritsa elementiga murojaat:",
            "code": "int m[2][3] = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\nprintf(\"%d\", m[1][2]);",
            "options": [
              "5",
              "2",
              "6",
              "3"
            ],
            "answer": 2,
            "explanation": "1-qator (ikkinçi qator) va 2-ustun (uçinçi ustun) elementi 6 ga teng."
          },
          {
            "type": "predict_output",
            "q": "Matritsa xotirada neçta butun son saqlaydi?",
            "code": "int a[3][4];\nprintf(\"%zu\", sizeof(a) / sizeof(int));",
            "options": [
              "12",
              "7",
              "34",
              "16"
            ],
            "answer": 0,
            "explanation": "3 qator * 4 ustun = 12 ta int element."
          },
          {
            "type": "multiple_choice",
            "q": "Kvadrat matritsada boş diagonal elementlari qaysi şartga töğri keladi?",
            "options": [
              "i + j == n - 1",
              "i > j",
              "i < j",
              "i == j"
            ],
            "answer": 3,
            "explanation": "Boş diagonalda qator indeksi ustun indeksiga teng: i == j (masalan m[0][0], m[1][1]).",
            "code": "for (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        if (___) { /* Boş diagonal */ }\n    }\n}"
          },
          {
            "type": "multiple_choice",
            "q": "Kvadrat matritsada yordamçi (ikkilamçi) diagonal şarti qaysi?",
            "options": [
              "i - j == 1",
              "i + j == n - 1",
              "i == j",
              "i * j == 0"
            ],
            "answer": 1,
            "explanation": "n ölçamli matritsada yordamçi diagonal elementlari indekslari yiğindisi n - 1 ga teng böladi.",
            "code": "for (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        if (___) { /* Yordamçi diagonal */ }\n    }\n}"
          },
          {
            "type": "predict_output",
            "q": "Boş diagonal elementlari yiğindisi (Trace):",
            "code": "int m[2][2] = {{3, 5}, {7, 9}};\nint trace = m[0][0] + m[1][1];\nprintf(\"%d\", trace);",
            "options": [
              "12",
              "14",
              "16",
              "8"
            ],
            "answer": 0,
            "explanation": "3 + 9 = 12."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida 2D massiv xotirada qanday tartibda saqlanadi?",
            "options": [
              "Tasodifiy",
              "Ustunlar böyiça (Column-major)",
              "Qatorlar böyiça (Row-major order)",
              "Diagonal böyiça"
            ],
            "answer": 2,
            "explanation": "C tili xotirada 2D massivni qatorma-qator (0-qator, keyin 1-qator...) ketma-ket joylaştiradi.",
            "code": "int m[2][3]; // Row-major order (qatorlar ketma-ket)"
          },
          {
            "type": "predict_output",
            "q": "Qisman initsializatsiya qilingan 2D massiv:",
            "code": "int m[2][2] = {{1}};\nprintf(\"%d %d\", m[0][1], m[1][0]);",
            "options": [
              "1 1",
              "0 0",
              "1 0",
              "axlat axlat"
            ],
            "answer": 1,
            "explanation": "Körsatilmagan qolgan barça kataklar avtomatik 0 böladi."
          },
          {
            "type": "multiple_choice",
            "q": "2D massivni funksiyaga uzatişda qaysi ölçamni körsatiş majburiy?",
            "code": "void f(int m[][4]);",
            "options": [
              "Qatorlar soni",
              "Ikkala ölçam ham ixtiyoriy",
              "Körsatkiç belgisi",
              "Ustunlar soni (ikkinçi ölçam)"
            ],
            "answer": 3,
            "explanation": "Kompilyator element offsetini hisoblaşi uçun içki ölçam (ustunlar soni) körsatilişi şart."
          },
          {
            "type": "predict_output",
            "q": "Matritsani qatorlar böyiça aylanişda taşqi sikl nimani ifodalaydi?",
            "code": "for (int i = 0; i < R; i++)\n    for (int j = 0; j < C; j++)",
            "options": [
              "i qatorlarni, j ustunlarni",
              "Tasodifiy",
              "Faqat diagonallarni",
              "i ustunlarni, j qatorlarni"
            ],
            "answer": 0,
            "explanation": "Standart amaliyotda taşqi sikl (i) qatorlarni, içki sikl (j) ustunlarni aylanadi."
          },
          {
            "type": "predict_output",
            "q": "Matritsani transponirlaş amali natijasini toping:",
            "code": "#include <stdio.h>\nint main() {\n    int a[2][2] = {{1, 2}, {3, 4}};\n    int b[2][2];\n    for (int i=0; i<2; i++) for (int j=0; j<2; j++) b[j][i] = a[i][j];\n    printf(\"%d %d\", b[0][1], b[1][0]);\n    return 0;\n}",
            "options": [
              "4 1",
              "3 2",
              "2 3",
              "1 4"
            ],
            "answer": 1,
            "explanation": "Transponirlaşda b[j][i] = a[i][j]. b[0][1] = a[1][0] = 3; b[1][0] = a[0][1] = 2. Natija: '3 2'."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    const int n = 3;\n    int a[3][3] = {{7,2,1}, {3,2,4}, {0,6,4}};\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += a[0][i] + a[n - 1][i];\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "20",
              "10",
              "15",
              "25"
            ],
            "answer": 0,
            "explanation": "Birinçi qator yiğindisi: 7 + 2 + 1 = 10. Oxirgi qator yiğindisi: 0 + 6 + 4 = 10. Jami s = 10 + 10 = 20."
          },
          {
            "type": "predict_output",
            "q": "Boş diagonal elementlari yiğindisi neçiga teng?",
            "code": "#include <stdio.h>\nint main() {\n    const int n = 3;\n    int a[3][3] = {{1,2,3}, {4,5,6}, {7,8,9}};\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += a[i][i];\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "15",
              "12",
              "18",
              "9"
            ],
            "answer": 0,
            "explanation": "Boş diagonal elementlari: a[0][0]=1, a[1][1]=5, a[2][2]=9. s = 1 + 5 + 9 = 15."
          },
          {
            "type": "predict_output",
            "q": "Yordamçi diagonal elementlari yiğindisi neçiga teng?",
            "code": "#include <stdio.h>\nint main() {\n    const int n = 3;\n    int a[3][3] = {{1,2,3}, {4,5,6}, {7,8,9}};\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += a[i][n - 1 - i];\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "15",
              "12",
              "18",
              "9"
            ],
            "answer": 0,
            "explanation": "Yordamçi diagonal: a[0][2]=3, a[1][1]=5, a[2][0]=7. s = 3 + 5 + 7 = 15."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    const int n = 4;\n    int a[4][4];\n    int s = 0;\n    for (int j = 0; j < n; j++) {\n        a[0][j] = 1;\n        for (int i = 1; i < n; i++)\n            a[i][j] = 2 * a[i - 1][j];\n    }\n    for (int i = 0; i < n; i++)\n        s += a[i][i] + a[i][n - 1 - i];\n    printf(\"%d\", s);\n    return 0;\n}",
            "options": [
              "30",
              "15",
              "28",
              "32"
            ],
            "answer": 0,
            "explanation": "Har bir ustunda elementlar 1, 2, 4, 8 böladi. Diagonallar böyiça: 2*(1 + 2 + 4 + 8) = 30."
          },
          {
            "type": "predict_output",
            "q": "sizeof(a) neça bayt böladi (int 4 bayt bölsa)?",
            "code": "#include <stdio.h>\nint main() {\n    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    printf(\"%zu\", sizeof(a));\n    return 0;\n}",
            "options": [
              "24",
              "12",
              "6",
              "8"
            ],
            "answer": 0,
            "explanation": "2 qator * 3 ustun = 6 ta element. 6 * 4 bayt = 24 bayt."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a[3][3] = {0};\n    a[1][2] = 5;\n    printf(\"%d\", a[1][2] + a[0][0]);\n    return 0;\n}",
            "options": [
              "5",
              "0",
              "10",
              "Axlat qiymat"
            ],
            "answer": 0,
            "explanation": "{0} barça elementlarni 0 qiladi. a[1][2] = 5, a[0][0] = 0. 5 + 0 = 5."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a[2][2] = {{1, 2}, {3, 4}};\n    printf(\"%d\", **a);\n    return 0;\n}",
            "options": [
              "1",
              "2",
              "3",
              "4"
            ],
            "answer": 0,
            "explanation": "**a bu a[0][0] elementining qiymatiga teng, ya'ni 1."
          },
          {
            "type": "predict_output",
            "q": "Birlik matritsa hosil qiliş natijasi:",
            "code": "#include <stdio.h>\nint main() {\n    int a[3][3];\n    for (int i = 0; i < 3; i++)\n        for (int j = 0; j < 3; j++)\n            a[i][j] = (i == j) ? 1 : 0;\n    printf(\"%d\", a[1][1]);\n    return 0;\n}",
            "options": [
              "1",
              "0",
              "2",
              "3"
            ],
            "answer": 0,
            "explanation": "i == j (boş diagonal) elementlari 1 böladi, a[1][1] = 1."
          },
          {
            "type": "multiple_choice",
            "q": "Kvadrat matritsada boş diagonaldan yuqoridagi elementlar qaysi şartni qanoatlantiradi?",
            "options": [
              "i < j",
              "i > j",
              "i == j",
              "i + j == n - 1"
            ],
            "answer": 0,
            "explanation": "Qator indeksi (i) ustun indeksidan (j) kiçik bölsa, element boş diagonaldan yuqorida joylaşgan böladi."
          },
          {
            "type": "multiple_choice",
            "q": "2D massiv xotirada qanday tartibda ketma-ket saqlanadi?",
            "options": [
              "Row-major order (qatorma-qator ketma-ket)",
              "Column-major order (ustunma-ustun)",
              "Diagonal tartibda",
              "Tasodifiy joylaşadi"
            ],
            "answer": 0,
            "explanation": "C va C++ da 2D massivlar xotirada birinçi qator, keyin ikkinçi qator bölib ketma-ket joylaşadi."
          }
        ],
        "cpp": [
          {
            "type": "predict_output",
            "q": "C++ da 2D massiv elementini özgartiriş:",
            "code": "int m[2][2] = {{1, 2}, {3, 4}};\nm[0][0] += m[1][1];\ncout << m[0][0];",
            "options": [
              "3",
              "4",
              "1",
              "5"
            ],
            "answer": 3,
            "explanation": "m[0][0] = 1 + 4 = 5."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da dinamik 2D massiv yaratiş uçun eng xavfsiz konteyner:",
            "options": [
              "int**",
              "std::vector<std::vector<int>>",
              "std::array",
              "int[][4]"
            ],
            "answer": 1,
            "explanation": "Vektorlar içida vektor dinamik 2D massivni oson, xavfsiz va xotirani özi tozalaydigan qilib beradi.",
            "code": "___ matrix(rows, std::vector<int>(cols));"
          },
          {
            "type": "predict_output",
            "q": "C++ da 2D massivni range-based for bilan öqiş:",
            "code": "int m[2][2] = {{5, 6}, {7, 8}};\nint sum = 0;\nfor (auto& row : m)\n    for (int x : row) sum += x;\ncout << sum;",
            "options": [
              "24",
              "13",
              "26",
              "15"
            ],
            "answer": 2,
            "explanation": "5 + 6 + 7 + 8 = 26."
          },
          {
            "type": "predict_output",
            "q": "C++ da simmetrik matritsa şarti:",
            "code": "// Matritsa simmetrik bölişi uçun:\n// m[i][j] == ___ bölişi kerak",
            "options": [
              "m[j][i]",
              "-m[i][j]",
              "m[0][0]",
              "m[i][i]"
            ],
            "answer": 0,
            "explanation": "Boş diagonalga nisbatan simmetrik matritsada m[i][j] == m[j][i] böladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da matritsa ölçami:",
            "code": "int mat[4][5];\ncout << sizeof(mat[0]) / sizeof(int);",
            "options": [
              "1",
              "5",
              "4",
              "20"
            ],
            "answer": 1,
            "explanation": "mat[0] bitta qator bölib, unda 5 ta element bor."
          },
          {
            "type": "predict_output",
            "q": "Birlik (Identity) matritsa hosil qiliş kodi natijasi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int sum = 0;\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) {\n            if (i == j) sum += 1;\n        }\n    }\n    cout << sum;\n    return 0;\n}",
            "options": [
              "1",
              "6",
              "9",
              "3"
            ],
            "answer": 3,
            "explanation": "Boş diagonalda 3 ta 1 bor, yiğindisi 3 böladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da 2D massivda qator yiğindisini topiş:",
            "code": "int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\nint r0 = 0;\nfor (int j = 0; j < 3; j++) r0 += m[0][j];\ncout << r0;",
            "options": [
              "9",
              "15",
              "6",
              "5"
            ],
            "answer": 2,
            "explanation": "0-qator: 1 + 2 + 3 = 6."
          },
          {
            "type": "multiple_choice",
            "q": "std::vector 2D massivining hajmini biliş:",
            "code": "vector<vector<int>> v(3, vector<int>(4));",
            "options": [
              "v.size() qatorlar soni, v[0].size() ustunlar soni",
              "v.length()",
              "count(v)",
              "sizeof(v)"
            ],
            "answer": 0,
            "explanation": "v.size() qatorlar (vektorlar) sonini, v[0].size() esa bitta qatordagi elementlar sonini beradi."
          },
          {
            "type": "predict_output",
            "q": "2D massivning oxirgi katagi qaysi?",
            "code": "int m[3][3];",
            "options": [
              "m[3][3]",
              "m[2][3]",
              "m[2][2]",
              "m[3][2]"
            ],
            "answer": 2,
            "explanation": "0-indekslaş tufayli 3x3 matritsaning oxirgi elementi m[2][2] dir."
          },
          {
            "type": "predict_output",
            "q": "C++ da matritsadagi manfiy sonlarni sanaş şarti:",
            "code": "if (m[i][j] < 0) count++;",
            "options": [
              "Faqat j < 0",
              "Faqat i < 0 bölişi kerak",
              "Xato şart",
              "Töğri şart"
            ],
            "answer": 3,
            "explanation": "m[i][j] element qiymati 0 dan kiçikligi manfiy son ekanligini töğri tekşiradi."
          },
          {
            "type": "predict_output",
            "q": "C++ da matritsaning birinçi va oxirgi qatorlari yiğindisi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    const int n = 3;\n    int a[3][3] = {{7,2,1}, {3,2,4}, {0,6,4}};\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += a[0][i] + a[n - 1][i];\n    cout << s;\n    return 0;\n}",
            "options": [
              "20",
              "10",
              "15",
              "25"
            ],
            "answer": 0,
            "explanation": "10 + 10 = 20."
          },
          {
            "type": "predict_output",
            "q": "C++ da boş diagonal yiğindisi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    const int n = 3;\n    int a[3][3] = {{1,2,3}, {4,5,6}, {7,8,9}};\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += a[i][i];\n    cout << s;\n    return 0;\n}",
            "options": [
              "15",
              "12",
              "18",
              "9"
            ],
            "answer": 0,
            "explanation": "1 + 5 + 9 = 15."
          },
          {
            "type": "predict_output",
            "q": "C++ da yordamçi diagonal yiğindisi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    const int n = 3;\n    int a[3][3] = {{1,2,3}, {4,5,6}, {7,8,9}};\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += a[i][n - 1 - i];\n    cout << s;\n    return 0;\n}",
            "options": [
              "15",
              "12",
              "18",
              "9"
            ],
            "answer": 0,
            "explanation": "3 + 5 + 7 = 15."
          },
          {
            "type": "predict_output",
            "q": "C++ da 4x4 matritsada diagonallar yiğindisi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    const int n = 4;\n    int a[4][4];\n    int s = 0;\n    for (int j = 0; j < n; j++) {\n        a[0][j] = 1;\n        for (int i = 1; i < n; i++)\n            a[i][j] = 2 * a[i - 1][j];\n    }\n    for (int i = 0; i < n; i++)\n        s += a[i][i] + a[i][n - 1 - i];\n    cout << s;\n    return 0;\n}",
            "options": [
              "30",
              "15",
              "28",
              "32"
            ],
            "answer": 0,
            "explanation": "Natija 30."
          },
          {
            "type": "predict_output",
            "q": "C++ da sizeof(a) natijasi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    cout << sizeof(a);\n    return 0;\n}",
            "options": [
              "24",
              "12",
              "6",
              "8"
            ],
            "answer": 0,
            "explanation": "2 * 3 * 4 = 24."
          },
          {
            "type": "predict_output",
            "q": "C++ da dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[3][3] = {0};\n    a[1][2] = 5;\n    cout << a[1][2] + a[0][0];\n    return 0;\n}",
            "options": [
              "5",
              "0",
              "10",
              "Axlat qiymat"
            ],
            "answer": 0,
            "explanation": "5 + 0 = 5."
          },
          {
            "type": "predict_output",
            "q": "C++ da qöş körsatkiç dereferensiyasi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[2][2] = {{1, 2}, {3, 4}};\n    cout << **a;\n    return 0;\n}",
            "options": [
              "1",
              "2",
              "3",
              "4"
            ],
            "answer": 0,
            "explanation": "**a = 1."
          },
          {
            "type": "predict_output",
            "q": "C++ da birlik matritsa elementi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[3][3];\n    for (int i = 0; i < 3; i++)\n        for (int j = 0; j < 3; j++)\n            a[i][j] = (i == j) ? 1 : 0;\n    cout << a[1][1];\n    return 0;\n}",
            "options": [
              "1",
              "0",
              "2",
              "3"
            ],
            "answer": 0,
            "explanation": "a[1][1] = 1."
          },
          {
            "type": "multiple_choice",
            "q": "Kvadrat matritsada boş diagonaldan pastdagi elementlar şarti:",
            "options": [
              "i > j",
              "i < j",
              "i == j",
              "i + j >= n"
            ],
            "answer": 0,
            "explanation": "i > j bölsa element boş diagonaldan pastda joylaşgan böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da dinamik 2D massivni töğri tozalaş tartibi qanday?",
            "options": [
              "Har bir qatorni alohida delete[] qilib, keyin asosiy körsatkiçni delete[] qiliş",
              "Faqat delete a;",
              "delete[] a;",
              "free(a)"
            ],
            "answer": 0,
            "explanation": "Avval har bir qator delete[] qilinişi şart, aks holda memory leak böladi."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "Taqqoslaş: C va C++ da 2D massivlar xotirada qanday joylaşadi?",
            "options": [
              "Ikkala tilda ham Row-major (qatorma-qator) tartibda ketma-ket yagona blokda",
              "Tarqoq xotirada",
              "Xotirada saqlanmaydi",
              "C da qator, C++ da ustun böyiça"
            ],
            "answer": 0,
            "explanation": "C va C++ ikkalasi ham 2D massivni xotirada ketma-ket bir qatorga yoyib (row-major) saqlaydi.",
            "code": "int m[2][3]; // C va C++ da Row-major tartibida"
          },
          {
            "type": "multiple_choice",
            "q": "Nega funksiya parametrida int m[][4] deb ustun soni yozilişi şart?",
            "options": [
              "C++ talab qiladi lekin C da şart emas",
              "Faqat çiroyli köriniş uçun",
              "Kompilyator keyingi qatorga ötiş uçun neça bayt sakraşni (stride) bilişi kerak",
              "Bu xato sintaksis"
            ],
            "answer": 2,
            "explanation": "m[i][j] manzilini hisoblaş formulasi: base + (i * USTUNLAR + j) * sizeof(T). Ustunlar soni bölmasa manzil hisoblab bölmaydi.",
            "code": "void printMat(int m[][4], int rows); // ustun soni şart"
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: C va C++ da massiv xotira adresi arifmetikasi:",
            "code": "int m[2][3];\n// m[1][0] manzilining m[0][0] dan farqi neçta int ga teng?",
            "options": [
              "1 ta int ga",
              "3 ta int ga",
              "6 ta int ga",
              "2 ta int ga"
            ],
            "answer": 1,
            "explanation": "Har bir qatorda 3 ta ustun bölgani uçun 1-qator 0-qatordan aynan 3 ta int uzoqlikda boşlanadi."
          },
          {
            "type": "multiple_choice",
            "q": "C da dinamik 2D massiv qanday ajratiladi, C++ da-çi?",
            "options": [
              "Ikkalasida ham faqat vector",
              "C++ da 2D dinamik massiv yöq",
              "Ikkalasida ham realloc",
              "C da malloc bilan körsatkiçlar massivi, C++ da std::vector<vector<int>> yoki new"
            ],
            "answer": 3,
            "explanation": "C tilida dinamik 2D massiv int** ptr va malloc zanjiri orqali oçiladi, C++ da vector bilan juda qulay.",
            "code": "// C: int **m = malloc(r * sizeof(int*));\n// C++: auto m = new int[r][c];"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham 2D massivni tozalaş (0 qiliş):",
            "code": "int m[3][3] = {0};\n// m[1][1] qiymati nima?",
            "options": [
              "Xato",
              "1",
              "0",
              "axlat qiymat"
            ],
            "answer": 2,
            "explanation": "{0} matritsaning barça kataklarini töliq 0 bilan töldiradi."
          },
          {
            "type": "multiple_choice",
            "q": "Kvadrat matritsaning determinanti (determinant) nima?",
            "options": [
              "Matritsani xarakterlovçi maxsus sonli körsatkiç",
              "Ustunlar yiğindisi",
              "Matritsaning ölçami",
              "Boş diagonal elementlari soni"
            ],
            "answer": 0,
            "explanation": "Determinant matritsaning çiziqli algebraik muhim xossasini ifodalovçi sonli qiymatdir.",
            "code": "det = a*d - b*c; // 2x2 matritsa determinanti"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham 2D massiv xotira hajmi:",
            "code": "char c[2][4];\n// sizeof(c) neçaga teng?",
            "options": [
              "4",
              "2",
              "6",
              "8"
            ],
            "answer": 3,
            "explanation": "2 * 4 = 8 ta element, har biri 1 bayt: 8 bayt."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da massivlar 0-indekslaş qoidasi qayerdan kelib çiqqan?",
            "options": [
              "Faqat birinçi element 0 bölişi kerakligi uçun",
              "Xotira manzilining boşlaniş nuqtasidan siljiş masofasi (offset = 0) bölgani uçun",
              "Tasodif",
              "Al-Xorazmiy qoidasi"
            ],
            "answer": 1,
            "explanation": "Indeks bu boşlanğiç manzildan qança element nariga siljişni bildiradi: birinçi element siljimaydi (offset = 0).",
            "code": "m[i][j] = *(m + i * cols + j); // siljiş 0 dan boşlanadi"
          },
          {
            "type": "predict_output",
            "q": "C++ da kiritilgan vector 2D massivini tozalaş funksiyasi:",
            "code": "v.clear();",
            "options": [
              "Barça qatorlarni öçiradi va hajmni 0 qiladi",
              "Faqat elementlarni 0 qiladi",
              "Xato",
              "Xotirani yoqib yuboradi"
            ],
            "answer": 0,
            "explanation": "clear() metodi barça elementlarni tozalab vector hajmini 0 ga tenglaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Matritsalarni köpaytiriş (Matrix Multiplication) algoritmining standart murakkabligi:",
            "options": [
              "O(n^2)",
              "O(n)",
              "O(n^3)",
              "O(1)"
            ],
            "answer": 2,
            "explanation": "Standart 3 ta içma-iç sikl bilan matritsalarni köpaytiriş O(n^3) vaqt oladi.",
            "code": "for (int i = 0; i < n; i++)\n    for (int j = 0; j < n; j++)\n        for (int k = 0; k < n; k++)\n            C[i][j] += A[i][k] * B[k][j];\n// Murakkabligi: ___"
          },
          {
            "type": "multiple_choice",
            "q": "Matritsani transponirlaş (transpose) amali nima qiladi?",
            "options": [
              "Matritsaning qatorlari va ustunlarining örnini almaştiradi (a[i][j] <-> a[j][i])",
              "Faqat birinçi qatorni özgartiradi",
              "Elementlarni teskari qiladi",
              "Boş diagonalni nolga aylantiradi"
            ],
            "answer": 0,
            "explanation": "Transponirlaşda satrlar ustunlarga aylanadi."
          },
          {
            "type": "multiple_choice",
            "q": "Funksiyaga 2D massiv uzatilganda qaysi ölçamni körsatiş majburiy?",
            "code": "void func(int a[][COLS]);",
            "options": [
              "Ikkinçi (ustunlar soni COLS) ölçamini körsatiş şart",
              "Birinçi ölçamni körsatiş şart",
              "Ikkalasini ham körsatiş şart emas",
              "Faqat int** deb uzatiladi"
            ],
            "answer": 0,
            "explanation": "Kompilyator keyingi qatorga ötiş manzilini hisoblaşi uçun ustunlar soni şart."
          },
          {
            "type": "multiple_choice",
            "q": "Matritsani qatorma-qator aylanib çiqiş (Row-major) nima uçun ustunma-ustun aylanib çiqişdan tezroq işlaydi?",
            "options": [
              "CPU keş xotirasi (Cache locality) sababli: qatorlar xotirada ketma-ket yotadi",
              "Heç qanday farqi yöq",
              "Kompilyator faqat qatorlarni tuşunadi",
              "Ustunlar sekinroq"
            ],
            "answer": 0,
            "explanation": "Keş xotira xotiradagi ketma-ket bloklarni bir vaqtda yuklaydi (Spatial locality)."
          },
          {
            "type": "multiple_choice",
            "q": "Simmetrik matritsa nima?",
            "options": [
              "Boş diagonaliga nisbatan simmetrik bölgan: a[i][j] == a[j][i] şartni qanoatlantiruvçi matritsa",
              "Barça elementlari bir xil bölgan matritsa",
              "Faqat nollardan iborat",
              "Birlik matritsa"
            ],
            "answer": 0,
            "explanation": "Simmetrik matritsada a[i][j] har doim a[j][i] ga teng böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da vector<vector<int>> bilan int a[M][N] ning asosiy farqi qaysi?",
            "options": [
              "vector xotirada dinamik (heap)da yaratiladi va har xil uzunlikdagi qatorlarga (jagged array) ega bölişi mumkin",
              "int a[M][N] xotirani köp oladi",
              "Farqi yöq",
              "vector sekin işlaydi"
            ],
            "answer": 0,
            "explanation": "vector dinamik kengayuvçan va har bir qatori alohida ölçamga ega bölişi mumkin."
          },
          {
            "type": "multiple_choice",
            "q": "Jagged Array (tişli massiv) nima?",
            "options": [
              "Har bir qatoridagi elementlar soni turliça bölgan köp ölçamli massiv",
              "Kvadrat matritsa",
              "Birlik matritsa",
              "Böş massiv"
            ],
            "answer": 0,
            "explanation": "Jagged arrayda qatorlar har xil ölçamga ega böladi."
          },
          {
            "type": "multiple_choice",
            "q": "Matritsada ikkita qator örnini almaştiriş qanday amalga oşiriladi?",
            "options": [
              "Ustunma-ustun mos elementlarni uçinçi özgaruvçi (swap) yordamida almaştiriş",
              "a[0] = a[1] deb yoziş",
              "Matritsani öçiriş",
              "Mumkin emas"
            ],
            "answer": 0,
            "explanation": "Elementlar sikl orqali bittalab almaştiriladi."
          },
          {
            "type": "multiple_choice",
            "q": "N x N kvadrat matritsada jami neça dona boş va yordamçi diagonal elementi bor (N toq son bölsa)?",
            "options": [
              "2*N - 1 ta (çunki markaziy element ikkalasida ham umumiy)",
              "2*N ta",
              "N ta",
              "N^2 ta"
            ],
            "answer": 0,
            "explanation": "Toq ölçamli matritsada markaziy element bitta bölgani uçun 2*N - 1 ta böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da 3D massiv (int a[2][3][4]) xotirada jami neça ta int element saqlaydi?",
            "options": [
              "2 * 3 * 4 = 24 ta",
              "9 ta",
              "12 ta",
              "48 ta"
            ],
            "answer": 0,
            "explanation": "Köp ölçamli massiv hajmi barça ölçamlarning köpaytmasiga teng: 24."
          },
          {
            "type": "multiple_choice",
            "q": "Matritsalarni köpaytiriş (Matrix Multiplication) mumkin bölişining zaruriy şarti qaysi?",
            "options": [
              "Birinçi matritsaning ustunlar soni ikkinçi matritsaning qatorlar soniga teng bölişi şart",
              "Ikkalasi kvadrat bölişi şart",
              "Ölçamlari mutlaqo bir xil bölişi şart",
              "Faqat bir xil sonlar bölişi şart"
            ],
            "answer": 0,
            "explanation": "Matritsa köpaytirişda A(M x K) va B(K x N) bölişi talab etiladi."
          }
        ]
      }
    },
    {
      "id": 12,
      "moduleId": "module_12",
      "title": "12-Bosqiç: Körsatkiçlar (Pointers)",
      "desc": "Xotira manzili (&), körsatkiç (*), NULL va nullptr tuşunçalari.",
      "icon": "🎯",
      "requiredXp": 690,
      "questions": {
        "c": [
          {
            "type": "multiple_choice",
            "q": "C tilida özgaruvçining operativ xotiradagi manzilini oliş operatori qaysi?",
            "options": [
              "#",
              "& (Address-of operator)",
              "* (Dereference)",
              "%"
            ],
            "answer": 1,
            "explanation": "& ampersand belgisi özgaruvçining xotiradagi boşlanğiç manzilini oladi.",
            "code": "int x = 10; int *p = &x; // & operatori manzilni oladi"
          },
          {
            "type": "predict_output",
            "q": "Körsatkiç orqali qiymatni özgartiriş (dereferencing):",
            "code": "int x = 10;\nint* p = &x;\n*p = 25;\nprintf(\"%d\", x);",
            "options": [
              "Manzil qiymati",
              "0",
              "10",
              "25"
            ],
            "answer": 3,
            "explanation": "*p = 25 x özgaruvçisi turgan xotira katagiga töğridan-töğri 25 qiymatini yozadi."
          },
          {
            "type": "multiple_choice",
            "q": "Körsatkiç (Pointer) özgaruvçisi özida nima saqlaydi?",
            "options": [
              "Boşqa özgaruvçining operativ xotiradagi manzilini (hex formatda)",
              "Faqat butun son",
              "Faqat matn",
              "Faqat musbat qiymat"
            ],
            "answer": 0,
            "explanation": "Körsatkiçning qiymati — bu operativ xotiradagi (RAM) aniq bayt manzilidir.",
            "code": "int *p; // xotira manzilini (masalan 0x7ffd...) saqlaydi"
          },
          {
            "type": "multiple_choice",
            "q": "C tilida heç qayerga körsatmayotgan xavfsiz körsatkiç nima deb ataladi?",
            "options": [
              "Void pointer",
              "Wild pointer",
              "NULL körsatkiç (NULL pointer)",
              "Dangling pointer"
            ],
            "answer": 2,
            "explanation": "NULL körsatkiç heç qanday xotiraga murojaat qilmaslikni bildiradi (manzili 0).",
            "code": "int *p = NULL; // xavfsiz nol körsatkiç"
          },
          {
            "type": "predict_output",
            "q": "Körsatkiç arifmetikasi: int* p ga 1 qöşilsa xotirada neça bayt suriladi?",
            "code": "int x = 5;\nint* p = &x;\n// p + 1 neça bayt suriladi?",
            "options": [
              "1 bayt",
              "8 bayt",
              "0 bayt",
              "4 bayt (çunki sizeof(int) == 4)"
            ],
            "answer": 3,
            "explanation": "Körsatkiç arifmetikasida p + 1 körsatayotgan toifaning hajmiga (sizeof(T)) qarab suriladi."
          },
          {
            "type": "predict_output",
            "q": "Körsatkiç hajmi (sizeof(p)) 64-bitli tizimda neçaga teng?",
            "code": "int* p;\nprintf(\"%zu\", sizeof(p));",
            "options": [
              "16 bayt",
              "8 bayt",
              "2 bayt",
              "4 bayt"
            ],
            "answer": 1,
            "explanation": "64-bitli arxitekturada har qanday körsatkiç xotirada 8 bayt joy egallaydi."
          },
          {
            "type": "multiple_choice",
            "q": "void* umumiy körsatkiçi (generic pointer) nima?",
            "options": [
              "Har qanday toifadagi manzilni saqlay oluvçi toifasiz körsatkiç",
              "Faqat char uçun",
              "Heç narsa saqlamaydigan xato",
              "Faqat 0 saqlovçi"
            ],
            "answer": 0,
            "explanation": "void* har qanday toifaning manzilini qabul qila oladi, lekin uni dereference qilişdan oldin toifaga ötkaziş şart.",
            "code": "void *p; // har qanday toifa manzilini saqlovçi körsatkiç"
          },
          {
            "type": "predict_output",
            "q": "Körsatkiç va massiv boğliqligi:",
            "code": "int a[] = {10, 20, 30};\nint* p = a;\nprintf(\"%d\", *(p + 1));",
            "options": [
              "30",
              "11",
              "20",
              "10"
            ],
            "answer": 2,
            "explanation": "*(p + 1) massivning ikkinçi elementi a[1] ni beradi: 20."
          },
          {
            "type": "multiple_choice",
            "q": "Xotirasi böşatilgan, lekin özi hali ham öşa manzilni körsatib turgan körsatkiç:",
            "options": [
              "Smart pointer",
              "Dangling pointer (Muallaq körsatkiç)",
              "NULL pointer",
              "Const pointer"
            ],
            "answer": 1,
            "explanation": "Dangling pointer xotira free() qilinganidan keyin pointer NULL qilib qöyilmasa paydo böladi.",
            "code": "free(p); // p endi Dangling pointer bölib qoladi"
          },
          {
            "type": "predict_output",
            "q": "Körsatkiçning körsatkiçini e'lon qiliş:",
            "code": "int x = 5;\nint* p = &x;\nint** pp = &p;\nprintf(\"%d\", **pp);",
            "options": [
              "Manzil",
              "0",
              "Xatolik",
              "5"
            ],
            "answer": 3,
            "explanation": "**pp ikki marta dereference qilib x ning qiymatini oladi: 5."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int x = 25;\n    int *ptr = &x;\n    *ptr += 15;\n    printf(\"%d %d\", x, *ptr);\n    return 0;\n}",
            "options": [
              "40 40",
              "25 40",
              "40 25",
              "25 25"
            ],
            "answer": 0,
            "explanation": "ptr körsatkiçi x ning xotira manziliga işora qiladi. *ptr orqali qiymatni 15 ga oşiriş töğridan-töğri x ning özini 40 ga özgartiradi."
          },
          {
            "type": "predict_output",
            "q": "Dastur kodi bajarilgaç ekranda nima çiqadi?",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {10, 20, 30, 40, 50};\n    int *p = a;\n    p += 3;\n    printf(\"%d\", *p - *(p - 2));\n    return 0;\n}",
            "options": [
              "20",
              "30",
              "10",
              "40"
            ],
            "answer": 0,
            "explanation": "p a[0] ga işora qilardi. p += 3 dan söng p a[3] ga (40 ga) teng. *(p - 2) esa a[1] (20 ga) teng. Natija: 40 - 20 = 20."
          },
          {
            "type": "concept",
            "q": "C tilida dinamik xotiradan joy ajratiş uçun qaysi funksiya işlatiladi va ajratilgan xotira qanday böşatiladi?",
            "code": "int *ptr = (int*)malloc(10 * sizeof(int));",
            "options": [
              "malloc() bilan ajratiladi va free() bilan böşatiladi",
              "new bilan ajratiladi va delete bilan böşatiladi",
              "alloc() bilan ajratiladi va clear() bilan böşatiladi",
              "create() bilan ajratiladi va remove() bilan böşatiladi"
            ],
            "answer": 0,
            "explanation": "C tilida dinamik xotira ajratiş stdlib.h kutubxonasidagi malloc() (yoki calloc, realloc) orqali bajariladi va free() funksiyasi orqali tizimga qaytariladi."
          },
          {
            "type": "predict_output",
            "q": "Quyidagi C dasturi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int val = 100;\n    int *p1 = &val;\n    int **p2 = &p1;\n    **p2 = 250;\n    printf(\"%d\", val);\n    return 0;\n}",
            "options": [
              "250",
              "100",
              "0",
              "Kompilyatsiya xatosi"
            ],
            "answer": 0,
            "explanation": "p2 - bu körsatkiçga körsatkiç (double pointer). **p2 orqali murojaat qilinganda töğridan-töğri asl özgaruvçi val ning qiymati 250 ga özgaradi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int a[4] = {5, 15, 25, 35};\n    printf(\"%d\", *(a + 2) + 1);\n    return 0;\n}",
            "options": [
              "26",
              "25",
              "16",
              "36"
            ],
            "answer": 0,
            "explanation": "*(a + 2) ifodasi massivning 2-indeksdagi elementini (25) oladi. Unga 1 qöşilsa 26 hosil böladi."
          },
          {
            "type": "concept",
            "q": "C tilida körsatkiç heç qayerga işora qilmayotganini bildiriş uçun qanday qiymat beriladi?",
            "code": "int *ptr = NULL;",
            "options": [
              "NULL (yoki 0)",
              "nullptr",
              "void",
              "-1"
            ],
            "answer": 0,
            "explanation": "Klassik C tilida böş körsatkiç NULL makrosi orqali ifodalanadi (stddef.h yoki stdio.h). nullptr esa C++11 da kiritilgan."
          },
          {
            "type": "predict_output",
            "q": "Dastur natijasini toping:",
            "code": "#include <stdio.h>\nint main() {\n    int x = 12;\n    int *p = &x;\n    int y = *p * 2;\n    *p = y + 5;\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
            "options": [
              "29 24",
              "24 29",
              "29 29",
              "24 24"
            ],
            "answer": 0,
            "explanation": "y = 12 * 2 = 24 böladi. Keyin *p = 24 + 5 = 29 böladi (demak x ham 29 ga aylanadi). Çiqiş: 29 24."
          },
          {
            "type": "concept",
            "q": "64-bitli arxitekturada körsatkiç (pointer) özgaruvçisi xotirada qança joy egallaydi?",
            "code": "int *p1; char *p2; double *p3;",
            "options": [
              "8 bayt (barça ma'lumot turlari körsatkiçlari uçun bir xil)",
              "int uçun 4 bayt, char uçun 1 bayt, double uçun 8 bayt",
              "4 bayt",
              "16 bayt"
            ],
            "answer": 0,
            "explanation": "64-bitli tizimlarda barça körsatkiçlar (ma'lumot turidan qat'i nazar) xotira manzilini saqlagani sababli 8 bayt (64 bit) joy egallaydi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int arr[] = {3, 6, 9, 12};\n    int *p = arr;\n    int sum = 0;\n    for (int i = 0; i < 4; i++) {\n        sum += *p++;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
            "options": [
              "30",
              "12",
              "9",
              "27"
            ],
            "answer": 0,
            "explanation": "*p++ ifodasi avval joriy elementni olib, söng körsatkiçni keyingi elementga suradi. Barça elementlar yiğindisi: 3 + 6 + 9 + 12 = 30."
          },
          {
            "type": "debug",
            "q": "Quyidagi kodda xatolik sababi nimada?",
            "code": "int *p;\n*p = 50;",
            "options": [
              "Körsatkiç initsializatsiya qilinmagan (yovvoyi/wild pointer), unga qiymat yoziş xavfli",
              "int oldiga & belgisi qöyilmagan",
              "50 soni körsatkiçga siğmaydi",
              "Kodda sintaktik xato yöq, xatosiz işlaydi"
            ],
            "answer": 0,
            "explanation": "p körsatkiçi heç qanday xotira manziliga boğlanmagan. Boşlanğiç manzilsiz körsatkiçga qiymat yoziş xotira buzilişiga (Segmentation fault) olib keladi."
          }
        ],
        "cpp": [
          {
            "type": "predict_output",
            "q": "Körsatkiç qiymatini özgartiriş kodi nima natija beradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int val = 25;\n    int *ptr = &val;\n    *ptr += 15;\n    cout << val;\n    return 0;\n}",
            "options": [
              "Kompilyatsiya xatosi",
              "15",
              "40",
              "25"
            ],
            "answer": 2,
            "explanation": "*ptr körsatkiç orqali val ning qiymatini 15 ga oşiradi (25 + 15 = 40). val çop etilganda 40 çiqadi."
          },
          {
            "type": "predict_output",
            "q": "C++ da nullptr bilan tekşiriş:",
            "code": "int* p = nullptr;\nif (p == nullptr) cout << \"Böş\";\nelse cout << \"Bor\";",
            "options": [
              "Böş",
              "0",
              "Bor",
              "Xatolik"
            ],
            "answer": 0,
            "explanation": "p haqiqatan ham nullptr bölgani uçun 'Böş' çop etiladi."
          },
          {
            "type": "multiple_choice",
            "q": "const int* p va int* const p farqi:",
            "options": [
              "const int* xato sintaksis",
              "int* const faqat C da bor",
              "Ikkalasi aynan bir xil",
              "const int* qiymatni özgartirişni taqiqlaydi, int* const esa körsatkiç manzilini özgartirişni taqiqlaydi"
            ],
            "answer": 3,
            "explanation": "Yulduzçadan çapdagi const qiymatni özgarmas qiladi, öngdagi const körsatkiçning özini özgarmas qiladi.",
            "code": "const int *p; // qiymat özgarmas\nint * const p = &x; // manzil özgarmas"
          },
          {
            "type": "predict_output",
            "q": "C++ da körsatkiç orqali çiqariş:",
            "code": "int a = 15;\nint* ptr = &a;\ncout << *ptr * 2;",
            "options": [
              "Manzil",
              "30",
              "15",
              "Xatolik"
            ],
            "answer": 1,
            "explanation": "*ptr 15 ni oladi va 15 * 2 = 30 çiqadi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da aqlli körsatkiçlar (Smart Pointers) qaysi kutubxonada joylaşgan?",
            "options": [
              "<memory>",
              "<pointer>",
              "<stdlib.h>",
              "<utility>"
            ],
            "answer": 0,
            "explanation": "<memory> kutubxonasida std::unique_ptr, std::shared_ptr va std::weak_ptr mavjud.",
            "code": "#include ___\nstd::unique_ptr<int> p = std::make_unique<int>(10);"
          },
          {
            "type": "predict_output",
            "q": "C++ da yangi xotira ajratiş (new) va böşatiş (delete):",
            "code": "int* p = new int(42);\ncout << *p;\ndelete p;",
            "options": [
              "Manzil",
              "0",
              "42",
              "Xatolik"
            ],
            "answer": 2,
            "explanation": "new int(42) heap xotirada 42 qiymatini oçadi, delete uni xotiradan tozalaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da new [] orqali massiv oçilganda qanday tozalanişi şart?",
            "options": [
              "clean(p);",
              "delete[] p;",
              "free(p);",
              "delete p;"
            ],
            "answer": 1,
            "explanation": "Massivlar new[] bilan oçilsa, har bir element destruktori çaqirilişi uçun delete[] bilan öçirilişi şart.",
            "code": "int *arr = new int[5];\ndelete[] arr; // delete[] bilan tozalaş şart"
          },
          {
            "type": "predict_output",
            "q": "C++ da körsatkiçlarni soliştiriş:",
            "code": "int x = 10, y = 10;\nint* p1 = &x;\nint* p2 = &y;\ncout << (p1 == p2);",
            "options": [
              "Xatolik",
              "1",
              "true",
              "0 (çunki manzillari har xil)"
            ],
            "answer": 3,
            "explanation": "x va y qiymati teng bölsa ham xotirada alohida joyda turadi, şuning uçun p1 != p2 (0 çiqadi)."
          },
          {
            "type": "multiple_choice",
            "q": "std::unique_ptr ning asosiy xususiyati nima?",
            "options": [
              "Xotiradagi obyektga faqat yagona egalik (ownership) huquqini ta'minlaydi va avtomatik delete qiladi",
              "Faqat int saqlaydi",
              "Qölda delete talab qiladi",
              "Nusxalanadi"
            ],
            "answer": 0,
            "explanation": "unique_ptr xotira sizib çiqişi (memory leak) xavfini butunlay bartaraf etuvçi avtomatik aqlli körsatkiçdir.",
            "code": "std::unique_ptr<int> p1 = std::make_unique<int>(5);\n// p1 nusxalanmaydi, faqat köçiriladi (move)"
          },
          {
            "type": "predict_output",
            "q": "C++ da havolani körsatkiç bilan boğlaş:",
            "code": "int x = 50;\nint& ref = x;\nint* p = &ref;\ncout << *p;",
            "options": [
              "ref",
              "50",
              "Manzil",
              "0"
            ],
            "answer": 1,
            "explanation": "ref x ning özi bölgani uçun &ref x ning manzilini beradi va *p 50 ni oladi."
          },
          {
            "type": "predict_output",
            "q": "C++ dasturi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 15;\n    int *ptr = &a;\n    *ptr = *ptr * 3;\n    cout << a << \" \" << *ptr;\n    return 0;\n}",
            "options": [
              "45 45",
              "15 45",
              "45 15",
              "15 15"
            ],
            "answer": 0,
            "explanation": "ptr özgaruvçi a ning manzilini uşlab turibdi. *ptr orqali qiymat 3 ga köpaytirilib yana öşa manzilga yozildi. a ham 45 böladi."
          },
          {
            "type": "concept",
            "q": "C++11 standartidan boşlab böş körsatkiçni xavfsiz ifodalaş uçun qaysi kalit söz kiritilgan?",
            "code": "int *ptr = nullptr;",
            "options": [
              "nullptr",
              "NULL",
              "void_ptr",
              "nil"
            ],
            "answer": 0,
            "explanation": "C++11 da NULL (0 soni) örniga tur xavfsizligiga (type safety) ega nullptr kalit sözi kiritildi. U integral turlar bilan adaşmaydi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int *p = new int(77);\n    cout << *p << \" \";\n    *p = 99;\n    cout << *p;\n    delete p;\n    return 0;\n}",
            "options": [
              "77 99",
              "77 77",
              "99 99",
              "0 99"
            ],
            "answer": 0,
            "explanation": "new int(77) xotiradan bitta int ajratib, unga 77 qiymatini yozadi. Keyin qiymat 99 ga almaştiriladi va delete orqali tozalanadi."
          },
          {
            "type": "predict_output",
            "q": "Dinamik massiv bilan işlaş kodi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int *arr = new int[3]{10, 20, 30};\n    cout << arr[1] + *(arr + 2);\n    delete[] arr;\n    return 0;\n}",
            "options": [
              "50",
              "30",
              "40",
              "60"
            ],
            "answer": 0,
            "explanation": "arr[1] = 20, *(arr + 2) esa arr[2] = 30. Natija: 20 + 30 = 50. Dinamik massiv delete[] orqali töğri öçirilgan."
          },
          {
            "type": "concept",
            "q": "C++ da 'const int *p' va 'int *const p' örtasidagi farq nima?",
            "code": "const int *p1 = &a;\nint *const p2 = &b;",
            "options": [
              "p1 körsatgan qiymatni özgartirib bölmaydi; p2 ning özi özgarmas körsatkiç (boşqa manzilga ötib bölmaydi)",
              "Ikkalasi ham mutlaqo bir xil ma'noni bildiradi",
              "p1 massivlar uçun, p2 esa oddiy özgaruvçilar uçun",
              "p1 xotirani böşatadi, p2 esa ajratadi"
            ],
            "answer": 0,
            "explanation": "const int *p - qiymati özgarmas (pointer to const). int *const p - manzilning özi özgarmas (const pointer) böladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int nums[] = {2, 4, 6, 8, 10};\n    int *p = nums + 4;\n    cout << *p - *(p - 3);\n    return 0;\n}",
            "options": [
              "6",
              "8",
              "4",
              "2"
            ],
            "answer": 0,
            "explanation": "p nums[4] ga (10 ga) işora qilmoqda. *(p - 3) esa nums[1] (4 ga) işora qiladi. 10 - 4 = 6."
          },
          {
            "type": "debug",
            "q": "C++ da quyidagi xato qanday nomlanadi?",
            "code": "int *p = new int(10);\ndelete p;\ncout << *p; // Xato!",
            "options": [
              "Dangling pointer (osilib qolgan körsatkiç)",
              "Memory leak (xotira sizib çiqişi)",
              "Stack overflow (stek tölib ketişi)",
              "Syntax error"
            ],
            "answer": 0,
            "explanation": "Xotira delete orqali ozod qilingandan keyin ham körsatkiç öşa bekor qilingan manzilga işora qilib turişi 'Dangling pointer' deb ataladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int val = 5;\n    int *p = &val;\n    int &ref = *p;\n    ref += 10;\n    cout << val;\n    return 0;\n}",
            "options": [
              "15",
              "5",
              "10",
              "Xatolik beradi"
            ],
            "answer": 0,
            "explanation": "ref havolasi *p (ya'ni val) ga boğlangan. ref ga 10 qöşilişi töğridan-töğri val ni 15 ga tenglaştiradi."
          },
          {
            "type": "concept",
            "q": "C++ da 'delete[]' operatori nima uçun işlatiladi?",
            "code": "int *arr = new int[100];\n// ...\ndelete[] arr;",
            "options": [
              "new[] orqali ajratilgan dinamik massiv xotirasini töliq ozod qiliş uçun",
              "Massivning faqat birinçi elementini öçiriş uçun",
              "Faqat körsatkiç nomini tozalaş uçun",
              "Massiv elementlarini nolga tenglaştiriş uçun"
            ],
            "answer": 0,
            "explanation": "new[] yordamida ajratilgan xotirani ozod qilişda albatta delete[] qöllanilişi kerak, aks holda barça elementlar destruktori çaqirilmaydi va xotira oqadi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 8;\n    int *p1 = &a;\n    int *p2 = p1;\n    *p2 = *p1 + 4;\n    cout << a;\n    return 0;\n}",
            "options": [
              "12",
              "8",
              "16",
              "4"
            ],
            "answer": 0,
            "explanation": "p1 ham, p2 ham a ning manziliga işora qiladi. *p1 (8) ga 4 qöşilib 12 böladi va *p2 orqali a ga yoziladi."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "Taqqoslaş: NULL (C) va nullptr (C++) örtasidagi eng asosiy xavfsizlik farqi:",
            "options": [
              "Heç qanday farqi yöq",
              "nullptr C tilida ham bor",
              "NULL C++ da taqiqlangan",
              "NULL bu oddiy 0 (butun son), nullptr esa alohida xavfsiz körsatkiç toifasidir (funksiya overloadda adaşmaydi)"
            ],
            "answer": 3,
            "explanation": "f(int) va f(int*) overloadi bölsa, f(NULL) f(int) ni çaqirib yuborişi mumkin! f(nullptr) esa faqat f(int*) ni çaqiradi.",
            "code": "// C: NULL (void*)0 yoki 0\n// C++: nullptr (std::nullptr_t)"
          },
          {
            "type": "multiple_choice",
            "q": "C tilida void* ni boşqa toifaga özlaştiriş mumkin, lekin C++ da nega xatolik beradi?",
            "options": [
              "Kompilyator farqi yöq",
              "C++ toifalarni qat'iy tekşiradi va void* dan boşqa pointerga faqat majburiy static_cast talab qiladi",
              "C tilida xato beradi",
              "C++ da void* yöq"
            ],
            "answer": 1,
            "explanation": "C da: int* p = malloc(4); qonuniy. C++ da esa qat'iy cast şart: int* p = (int*)malloc(4) yoki static_cast.",
            "code": "void *vp = malloc(sizeof(int));\nint *ip = (int*)vp; // C++ da kasting şart!"
          },
          {
            "type": "multiple_choice",
            "q": "Dinamik xotira: C dagi malloc/free va C++ dagi new/delete farqi:",
            "options": [
              "delete faqat C da işlaydi",
              "Ikkalasi bir xil",
              "new obyekt konstruktorini çaqiradi va toifani biladi, malloc esa faqat xom baytlarni ajratadi",
              "malloc tezroq konstruktor çaqiradi"
            ],
            "answer": 2,
            "explanation": "new toifani özi hisoblaydi va konstruktorni işga tuşiradi, malloc esa şunçaki operativ xotiradan söralgan baytni ajratadi.",
            "code": "// C: malloc / free\n// C++: new / delete (konstruktor / destruktor çaqiradi)"
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: Körsatkiç (Pointer) va C++ Havolasi (Reference) farqi:",
            "options": [
              "Körsatkiç NULL bölişi va qayta yönaltirilişi mumkin, Havola esa NULL bölolmaydi va qayta yönaltirilmaydi",
              "Pointer sekinroq işlaydi",
              "Farqi yöq",
              "Havola köproq xotira oladi"
            ],
            "answer": 0,
            "explanation": "Reference yaratilgaç boşqa özgaruvçiga boğlab bölmaydi va u böş (null) bölişi mumkin emas.",
            "code": "int &ref = x; // Havola (heç qaçon null bölolmaydi, qayta boğlanmaydi)"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham massiv nomi va körsatkiç tengligi:",
            "code": "int a[3] = {10, 20, 30};\n// a[1] va *(a + 1) qiymati tengmi?",
            "options": [
              "Faqat C++ da teng",
              "Ha, ikkalasi ham 20 ga teng",
              "Yöq, *(a+1) xato beradi",
              "Faqat C da teng"
            ],
            "answer": 1,
            "explanation": "Massiv indeksatsiyasi a[i] bu şunçaki *(a + i) pointer arifmetikasining qulay sintaktik şaklidir."
          },
          {
            "type": "multiple_choice",
            "q": "Xotira sizib çiqişi (Memory Leak) nima?",
            "options": [
              "Kompyuterdan suv oqişi",
              "Kompilyatsiya xatosi",
              "Xotira tölib ketişi",
              "Ajratilgan dinamik xotira böşatilmasdan unga bölgan körsatkiç yöqotilişi"
            ],
            "answer": 3,
            "explanation": "free() yoki delete qilinmagan xotira dastur tugagunça band bölib qoladi va tizim xotirasini yeb bitiradi.",
            "code": "int *p = new int[100]; // delete qilinmasa xotira oqadi (leak)"
          },
          {
            "type": "predict_output",
            "q": "Körsatkiçni xotiradan böşatgandan keyin nima qiliş eng töğri amaliyot?",
            "code": "free(p); // yoki delete p;\np = ___;",
            "options": [
              "p ni öçiriş",
              "Heç narsa qilmaslik",
              "NULL (yoki nullptr) ga tenglab qöyiş",
              "p++ qiliş"
            ],
            "answer": 2,
            "explanation": "p = NULL yoki p = nullptr qilib qöyilsa, muallaq körsatkiç (dangling pointer) xavfi bartaraf etiladi."
          },
          {
            "type": "multiple_choice",
            "q": "Funksiyaga körsatkiç (Function Pointer) C va C++ da mavjudmi?",
            "options": [
              "Ha, ikkala tilda ham funksiya manzilini körsatkiçda saqlab uni çaqiriş mumkin",
              "Ikkalasida ham yöq",
              "Faqat C++ da bor",
              "Faqat C da bor"
            ],
            "answer": 0,
            "explanation": "Funksiya körsatkiçlari (void (*fp)()) callback va hodisalarni boşqariş uçun ikkala tilda ham keng qöllaniladi.",
            "code": "int (*fp)(int, int) = add;"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham körsatkiç ayirmasi (p2 - p1) nimani beradi?",
            "code": "int a[5];\nint* p1 = &a[1];\nint* p2 = &a[4];\n// p2 - p1 neçaga teng?",
            "options": [
              "Xatolik",
              "12 baytga",
              "3 ta elementga",
              "0 ga"
            ],
            "answer": 2,
            "explanation": "Bitta massivdagi ikkita körsatkiç ayirmasi ular orasidagi elementlar sonini (4 - 1 = 3) qaytaradi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da RAII (Resource Acquisition Is Initialization) prinsipi körsatkiçlar bilan qanday boğliq?",
            "options": [
              "Körsatkiçlarni işlatmaslik",
              "Dasturni tezlaştiriş",
              "Faqat malloc işlatiş kerak",
              "Resurs (xotira) konstruktorda olinadi va destruktorda avtomatik böşatiladi (smart pointers)"
            ],
            "answer": 3,
            "explanation": "RAII tufayli C++ dasturçilari qölda delete yozmasdan, aqlli körsatkiçlar orqali xavfsiz işlaydilar.",
            "code": "// Obyekt öçganda destruktorda resurs avtomatik böşatiladi"
          },
          {
            "type": "dual_diff",
            "q": "C va C++ tillarida dinamik xotira ajratiş mexanizmlari qanday farqlanadi?",
            "code": "// C:\nint *p = (int*)malloc(sizeof(int));\nfree(p);\n\n// C++:\nint *p = new int;\ndelete p;",
            "options": [
              "C da malloc/free funksiyalari (konstruktor çaqirmaydi), C++ da new/delete operatorlari (konstruktor va destruktorlarni çaqiradi)",
              "C++ da malloc işlatiş umuman taqiqlangan",
              "C da new/delete operatorlari işlatiladi, C++ da esa malloc/free",
              "Ikkalasida ham xotirani tozalaş şart emas, avtomatik tozalanadi"
            ],
            "answer": 0,
            "explanation": "C tili standart kutubxona funksiyalari (malloc/free) orqali xom baytlarni ajratadi. C++ tili new va delete operatorlari orqali xotira ajratadi va obyektlar konstruktori/destruktorini avtomatik çaqiradi."
          },
          {
            "type": "dual_diff",
            "q": "Böş körsatkiç ifodalanişi C va C++ da qanday farq qiladi?",
            "code": "int *p1 = NULL;\nint *p2 = nullptr;",
            "options": [
              "C da NULL (0) makrosi işlatiladi, C++11 dan boşlab xavfsiz 'nullptr' kalit sözi kiritilgan",
              "C da nullptr işlatiladi, C++ da faqat NULL",
              "Har ikki tilda ham faqat nullptr işlaydi",
              "Farqi yöq, ikkalasi ham bir xil int tipidagi özgaruvçidir"
            ],
            "answer": 0,
            "explanation": "C da NULL körsatkiçi odatda ((void*)0) yoki 0 butun soni sifatida aniqlangan. C++ da esa nullptr maxsus std::nullptr_t tipiga ega."
          },
          {
            "type": "dual_diff",
            "q": "C va C++ da 'void*' turidagi körsatkiçni boşqa turga özlaştirişdagi farq nima?",
            "code": "void *vptr = &x;\nint *iptr = vptr; // C da ruxsat etilgan, C++ da xato!",
            "options": [
              "C da void* avtomatik ravişda boşqa körsatkiç turiga ötadi, C++ da esa aniq tur keltiriş (explicit cast) şart",
              "C++ da void* umuman mavjud emas",
              "C da aniq tur keltiriş talab qilinadi, C++ da avtomatik ötadi",
              "Heç qanday farqi yöq, ikkalasida ham xatolik beradi"
            ],
            "answer": 0,
            "explanation": "C tili qat'iy turlaşda erkinroq bölib void* ni avtomatik özlaştiradi. C++ esa qat'iy turlangan til bölib, static_cast<int*>(vptr) kabi aniq tur keltirişni talab qiladi."
          },
          {
            "type": "predict_output",
            "q": "C va C++ da bir xil işlaydigan quyidagi kod natijasi nima?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 10, b = 20;\n    int *p1 = &a, *p2 = &b;\n    *p1 = *p2;\n    *p2 = 30;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
            "options": [
              "20 30",
              "10 20",
              "20 20",
              "30 30"
            ],
            "answer": 0,
            "explanation": "*p1 = *p2 ifodasi a ga b ning qiymati (20) ni nusxalaydi. Keyin *p2 = 30 orqali b = 30 böladi. a esa 20 bölib qoladi."
          },
          {
            "type": "concept",
            "q": "Körsatkiçlar arifmetikasida p++ amali bajarilganda xotira manzili qançaga siljiydi?",
            "code": "int *p;\np++;",
            "options": [
              "Körsatkiç işora qilayotgan turning ölçamiga teng baytga (sizeof(*p))",
              "Har doim aniq 1 baytga",
              "Har doim aniq 4 baytga",
              "Har doim aniq 8 baytga"
            ],
            "answer": 0,
            "explanation": "Körsatkiç arifmetikasida siljiş qadami p ning turiga boğliq: int bölsa 4 bayt, double bölsa 8 bayt, char bölsa 1 bayt siljiydi."
          },
          {
            "type": "predict_output",
            "q": "Koddagi amallar ketma-ketligi natijasi nima böladi?",
            "code": "int arr[] = {100, 200, 300};\nint *p = arr;\nint res = *p++;\nres += *(++p);",
            "options": [
              "400",
              "300",
              "500",
              "200"
            ],
            "answer": 0,
            "explanation": "*p++ arr[0] (100) ni oladi va p ni arr[1] ga suradi. Keyin ++p arr[2] ga ötadi, 300 qöşiladi: 400."
          },
          {
            "type": "concept",
            "q": "Xotira sizib çiqişi (memory leak) nima?",
            "code": "// Dinamik xotira ajratildi, lekin ozod qilinmadi",
            "options": [
              "Dastur xotiradan joy ajratib olib, iş tugagaç uni tizimga qaytarmasligi va manzilni yöqotişi",
              "Xotiraga ruxsat etilmagan indeks orqali murojaat qiliş",
              "Özgaruvçi qiymati çegaradan oşib ketişi",
              "Kompilyatsiya vaqtida kodning xato yozilişi"
            ],
            "answer": 0,
            "explanation": "Dinamik xotira (heap) dan olingan joy free() yoki delete qilinmasa, dastur işlaşi davomida xotirani egallab turaveradi va xotira sizib çiqişi (leak) yuz beradi."
          },
          {
            "type": "predict_output",
            "q": "Uşbu dastur qismi ekranga nima çiqaradi?",
            "code": "int x = 50;\nint *p = &x;\n*p += *p;\nprintf(\"%d\", x);",
            "options": [
              "100",
              "50",
              "0",
              "25"
            ],
            "answer": 0,
            "explanation": "*p (50) ga uning özi qöşiladi: *p = 50 + 50 = 100. Natijada x ning qiymati 100 ga aylanadi."
          },
          {
            "type": "concept",
            "q": "Massiv nomi körsatkiçdan qaysi jihati bilan farq qiladi?",
            "code": "int arr[5];\nint *p = arr;",
            "options": [
              "Massiv nomi özgarmas (konstant) körsatkiç bölib, uning manzilini boşqa joyga özgartirib bölmaydi (arr++ mumkin emas)",
              "Heç qanday farqi yöq, massiv nomiga yangi manzil yuklaş mumkin",
              "Körsatkiç massiv elementlarini öqiy olmaydi",
              "Massiv nomi xotiradan umuman joy egallamaydi"
            ],
            "answer": 0,
            "explanation": "Massiv nomi uning 1-elementiga işora qiluvçi özgarmas manzil (constant pointer) hisoblanadi. Şuning uçun arr = p yoki arr++ deb yoziş xatolikdir."
          },
          {
            "type": "predict_output",
            "q": "Koddagi ifoda qanday qiymat qaytaradi?",
            "code": "int a[3] = {11, 22, 33};\nint *p = a;\nprintf(\"%d\", *(p + 1) * 2);",
            "options": [
              "44",
              "22",
              "66",
              "11"
            ],
            "answer": 0,
            "explanation": "*(p + 1) ifodasi a[1] ya'ni 22 ga teng. 22 * 2 = 44 böladi."
          }
        ]
      }
    },
    {
      "id": 13,
      "moduleId": "module_13",
      "title": "13-Bosqiç: Funksiyalar (Functions)",
      "desc": "Funksiya prototipi, parametrlari, void va qiymat qaytariş (return).",
      "icon": "🧩",
      "requiredXp": 760,
      "questions": {
        "c": [
          {
            "type": "multiple_choice",
            "q": "Heç qanday qiymat qaytarmaydigan funksiyaning qaytariş toifasi:",
            "options": [
              "void",
              "null",
              "int",
              "empty"
            ],
            "answer": 0,
            "explanation": "void toifasi funksiya qiymat qaytarmasligini (faqat amal bajarişini) bildiradi.",
            "code": "___ salom() {\n    printf(\"Salom\\n\");\n}"
          },
          {
            "type": "predict_output",
            "q": "C tilida funksiya çaqiruvi natijasi:",
            "code": "int qosh(int a, int b) {\n    return a + b;\n}\nint main() {\n    printf(\"%d\", qosh(7, 8));\n    return 0;\n}",
            "options": [
              "56",
              "78",
              "15",
              "0"
            ],
            "answer": 2,
            "explanation": "qoş(7, 8) 7 + 8 = 15 qaytaradi."
          },
          {
            "type": "multiple_choice",
            "q": "Funksiya prototipi (declaration) nima uçun kerak?",
            "options": [
              "Faqat izoh uçun",
              "Funksiya main() dan pastda yozilganda kompilyatorga uning nomini va parametrlarini oldindan bildiriş uçun",
              "Xotirani tozalaş uçun",
              "Dasturni tezlaştiriş uçun"
            ],
            "answer": 1,
            "explanation": "Prototip kompilyatorga funksiya mavjudligini tasdiqlab beradi va tur tekşiruvini ta'minlaydi.",
            "code": "int add(int, int); // Prototip e'loni"
          },
          {
            "type": "predict_output",
            "q": "return operatoridan keyingi kodlar:",
            "code": "int test() {\n    return 10;\n    printf(\"Salom\");\n}\n// test() çaqirilganda 'Salom' çiqadimi?",
            "options": [
              "10 marta çiqadi",
              "Ha, çiqadi",
              "Xatolik beradi",
              "Yöq, return dan keyingi kod bajarilmaydi"
            ],
            "answer": 3,
            "explanation": "return operatori bajarilgaç funksiya işi zudlik bilan yakunlanadi."
          },
          {
            "type": "multiple_choice",
            "q": "Funksiya içida e'lon qilingan özgaruvçi qanday özgaruvçi deyiladi?",
            "options": [
              "Statik özgaruvçi",
              "Taşqi özgaruvçi",
              "Lokal (mahalliy) özgaruvçi",
              "Global özgaruvçi"
            ],
            "answer": 2,
            "explanation": "Lokal özgaruvçilar faqat özlari e'lon qilingan funksiya blokida mavjud böladi.",
            "code": "void test() { int lokal = 5; }"
          },
          {
            "type": "predict_output",
            "q": "C tilida static lokal özgaruvçi xususiyati:",
            "code": "void f() {\n    static int c = 0;\n    c++;\n    printf(\"%d \", c);\n}\nint main() { f(); f(); return 0; }",
            "options": [
              "1 2 ",
              "0 1 ",
              "1 1 ",
              "2 2 "
            ],
            "answer": 0,
            "explanation": "static özgaruvçi funksiya tugasa ham qiymatini saqlab qoladi: 1, keyin 2 böladi."
          },
          {
            "type": "multiple_choice",
            "q": "Funksiya prototipi oxiriga nima qöyiladi?",
            "code": "int hisobla(int a, int b)___",
            "options": [
              "{} (jingalak qavs)",
              "Heç narsa qöyilmaydi",
              ": (ikki nuqta)",
              "; (nuqta-vergul)"
            ],
            "answer": 3,
            "explanation": "Funksiya e'loni (prototipi) tanasiz bölib nuqta-vergul (;) bilan tugaydi."
          },
          {
            "type": "predict_output",
            "q": "C tilida parametrlar qiymat böyiça uzatilganda (pass by value):",
            "code": "void inc(int x) { x++; }\nint main() {\n    int a = 5;\n    inc(a);\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "6",
              "5",
              "0",
              "Xato"
            ],
            "answer": 1,
            "explanation": "x a ning nusxasi bölib, x ning oşişi asl a ga ta'sir qilmaydi (a = 5 qoladi)."
          },
          {
            "type": "multiple_choice",
            "q": "Barça funksiyalardan taşqarida e'lon qilingan özgaruvçi:",
            "options": [
              "Global özgaruvçi",
              "Konstanta",
              "Avtomatik özgaruvçi",
              "Lokal özgaruvçi"
            ],
            "answer": 0,
            "explanation": "Global özgaruvçi butun dastur kodi davomida barça funksiyalarga körinadi.",
            "code": "int global_var = 100;\n\nvoid f() {\n    // global_var bu yerda ham körinadi\n}"
          },
          {
            "type": "predict_output",
            "q": "Funksiyada massiv parametrini özgartiriş:",
            "code": "void zero(int arr[]) { arr[0] = 99; }\nint main() {\n    int a[2] = {1, 2};\n    zero(a);\n    printf(\"%d\", a[0]);\n    return 0;\n}",
            "options": [
              "Xatolik",
              "1",
              "99",
              "0"
            ],
            "answer": 2,
            "explanation": "Massiv körsatkiç sifatida uzatilgani uçun uning haqiqiy elementi 99 ga özgaradi."
          },
          {
            "type": "predict_output",
            "q": "C dasturi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint square(int n) {\n    return n * n;\n}\nint main() {\n    printf(\"%d\", square(square(2)));\n    return 0;\n}",
            "options": [
              "16",
              "4",
              "8",
              "64"
            ],
            "answer": 0,
            "explanation": "square(2) funksiyasi 4 qaytaradi. Keyin square(4) çaqirilib 16 natijasini beradi."
          },
          {
            "type": "concept",
            "q": "C tilida funksiya tanasi main() dan keyin joylaşgan bölsa, main() dan oldin nima e'lon qilinişi şart?",
            "code": "int hisobla(int, int); // bu nima?\nint main() { ... }",
            "options": [
              "Funksiya prototipi (declaration)",
              "Funksiya çaqiruvi (call)",
              "Makros",
              "Global massiv"
            ],
            "answer": 0,
            "explanation": "Kompilyator funksiyaning parametrlari va qaytariş turini oldindan bilişi uçun funksiya tanasidan oldin uning prototipi (declaration) e'lon qilinadi."
          },
          {
            "type": "predict_output",
            "q": "Lokal statik özgaruvçi bilan işlaydigan funksiya natijasini toping:",
            "code": "#include <stdio.h>\nvoid count() {\n    static int c = 0;\n    c += 2;\n    printf(\"%d \", c);\n}\nint main() {\n    count();\n    count();\n    count();\n    return 0;\n}",
            "options": [
              "2 4 6 ",
              "2 2 2 ",
              "0 2 4 ",
              "2 4 8 "
            ],
            "answer": 0,
            "explanation": "static kalit sözi bilan e'lon qilingan lokal özgaruvçi funksiya tugagaç xotiradan öçmaydi, öz qiymatini saqlab qoladi. Har safar çaqirilganda 2 ga oşadi: 2, 4, 6."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint change(int x) {\n    x = x + 10;\n    return x;\n}\nint main() {\n    int a = 5;\n    change(a);\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "5",
              "15",
              "10",
              "0"
            ],
            "answer": 0,
            "explanation": "C tilida argumentlar funksiyaga nusxa körinişida (by value) uzatiladi. Funksiya içida x özgargani bilan asosiy dasturdagi a ning qiymati özgarmaydi (5 qoladi)."
          },
          {
            "type": "concept",
            "q": "Heç qanday qiymat qaytarmaydigan funksiya qaysi tur bilan belgilanadi?",
            "code": "void chop_et(int son) {\n    printf(\"%d\", son);\n}",
            "options": [
              "void",
              "null",
              "empty",
              "none"
            ],
            "answer": 0,
            "explanation": "C va C++ da natija qaytarmaydigan amallarni bajaruvçi funksiyalarning qaytariş turi 'void' qilib belgilanadi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint max(int a, int b) {\n    return (a > b) ? a : b;\n}\nint main() {\n    printf(\"%d\", max(15, max(25, 10)));\n    return 0;\n}",
            "options": [
              "25",
              "15",
              "10",
              "50"
            ],
            "answer": 0,
            "explanation": "Içki max(25, 10) 25 ni qaytaradi. Taşqi max(15, 25) esa 25 ni ekranga çiqaradi."
          },
          {
            "type": "concept",
            "q": "Funksiyada 'return' operatori bajarilganda nima yuz beradi?",
            "code": "int test() {\n    return 1;\n    return 2; // Bu qatorga yetib boradimi?\n}",
            "options": [
              "Funksiya darhol öz işini töxtatadi va körsatilgan qiymatni çaqirgan joyga qaytaradi",
              "Barça return qatorlari bajarilib, yiğindisi qaytadi",
              "Funksiya faqat sikl içida töxtaydi",
              "Kompilyatsiya xatoligi yuz beradi"
            ],
            "answer": 0,
            "explanation": "Birinçi uçragan return operatori bajarilişi bilanoq funksiya faoliyati yakunlanadi, undan keyingi kod satrlari e'tiborsiz qoldiriladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint calc(int a, int b) {\n    return a * 2 + b;\n}\nint main() {\n    int x = 3, y = 4;\n    printf(\"%d\", calc(y, x));\n    return 0;\n}",
            "options": [
              "11",
              "10",
              "14",
              "12"
            ],
            "answer": 0,
            "explanation": "calc(y, x) çaqirilganda a parametriga y (4), b parametriga esa x (3) tuşadi. Natija: 4 * 2 + 3 = 11."
          },
          {
            "type": "concept",
            "q": "Global özgaruvçi va lokal özgaruvçi bir xil nomga ega bölsa, funksiya içida qaysi biri ustunlik qiladi?",
            "code": "int x = 100;\nvoid test() {\n    int x = 20;\n    printf(\"%d\", x);\n}",
            "options": [
              "Lokal özgaruvçi global özgaruvçini tösib qöyadi (shadowing) va lokal qiymat (20) işlatiladi",
              "Global özgaruvçi ustunlik qiladi (100)",
              "Dastur xatolik berib töxtaydi (nomlar töqnaşuvi)",
              "Ikkala özgaruvçi bir-biriga qöşiladi"
            ],
            "answer": 0,
            "explanation": "Blok içida e'lon qilingan lokal özgaruvçi taşqi global özgaruvçini 'soya'da qoldiradi (name shadowing), şuning uçun lokal x işlatiladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint f(int n) {\n    if (n <= 1) return 1;\n    return n + f(n - 1);\n}\nint main() {\n    printf(\"%d\", f(4));\n    return 0;\n}",
            "options": [
              "10",
              "24",
              "4",
              "7"
            ],
            "answer": 0,
            "explanation": "f(4) = 4 + f(3) = 4 + 3 + f(2) = 4 + 3 + 2 + f(1) = 4 + 3 + 2 + 1 = 10."
          }
        ],
        "cpp": [
          {
            "type": "multiple_choice",
            "q": "C++ da bir xil nomli lekin har xil parametrli funksiyalar yaratiş nima deyiladi?",
            "options": [
              "Funksiyani meros oliş",
              "Funksiyalarni qayta yuklaş (Function Overloading)",
              "Funksiyani nusxalaş",
              "Funksiyani bekor qiliş"
            ],
            "answer": 1,
            "explanation": "Function Overloading C++ ning muhim imkoniyati bölib, bir xil nomli bir neçta funksiya yaratişga ruxsat beradi.",
            "code": "int add(int a, int b);\ndouble add(double a, double b); // Overloading"
          },
          {
            "type": "predict_output",
            "q": "C++ da funksiya overloadi natijasi:",
            "code": "int f(int x) { return x * 2; }\ndouble f(double x) { return x + 10.0; }\nint main() {\n    cout << f(5) << \" \" << f(2.5);\n    return 0;\n}",
            "options": [
              "10 10",
              "Xatolik",
              "12.5 12.5",
              "10 12.5"
            ],
            "answer": 3,
            "explanation": "f(5) int variantini (10), f(2.5) double variantini (12.5) çaqiradi."
          },
          {
            "type": "predict_output",
            "q": "Default argumentli C++ funksiyasi natijasini aniqlang:",
            "code": "#include <iostream>\nusing namespace std;\nint mult(int a, int b = 3, int c = 2) {\n    return a * b * c;\n}\nint main() {\n    cout << mult(4) << \" \" << mult(2, 5);\n    return 0;\n}",
            "options": [
              "24 20",
              "24 10",
              "12 20",
              "8 10"
            ],
            "answer": 0,
            "explanation": "mult(4) -> 4 * 3 * 2 = 24. mult(2, 5) -> 2 * 5 * 2 = 20. Natija: '24 20'."
          },
          {
            "type": "predict_output",
            "q": "Default argumentli funksiya çaqiruvi:",
            "code": "int add(int a, int b = 5) { return a + b; }\nint main() {\n    cout << add(10) << \" \" << add(10, 2);\n    return 0;\n}",
            "options": [
              "Xatolik",
              "10 12",
              "15 12",
              "15 15"
            ],
            "answer": 2,
            "explanation": "add(10) da b=5 olinib 15 böladi, add(10, 2) da b=2 berilib 12 böladi."
          },
          {
            "type": "multiple_choice",
            "q": "Funksiya çaqiruvini töğridan-töğri çaqirilgan joyga kod qilib yoyuvçi kalit söz:",
            "options": [
              "template",
              "static",
              "virtual",
              "inline"
            ],
            "answer": 3,
            "explanation": "inline kompilyatorga kiçik funksiyalarni çaqiruv overhead'siz töğridan-töğri yoyişni tavsiya qiladi.",
            "code": "___ int sq(int x) {\n    return x * x;\n}"
          },
          {
            "type": "predict_output",
            "q": "C++ da lambda funksiya (nomsiz funksiya):",
            "code": "auto kvadrat = [](int x) { return x * x; };\ncout << kvadrat(6);",
            "options": [
              "12",
              "36",
              "Xatolik",
              "6"
            ],
            "answer": 1,
            "explanation": "Lambda funksiya [](int x) { return x * x; } nomsiz funksiya bölib 6*6 = 36 qaytaradi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da funksiya şabloni (Function Template) qaysi kalit söz bilan boşlanadi?",
            "options": [
              "template <typename T>",
              "auto <T>",
              "generic <class T>",
              "template T"
            ],
            "answer": 0,
            "explanation": "template <typename T> har qanday toifa uçun universal işlaydigan funksiyalar yaratadi.",
            "code": "___\nT getMax(T a, T b) {\n    return (a > b) ? a : b;\n}"
          },
          {
            "type": "predict_output",
            "q": "C++ da havolani qaytaruvçi funksiya:",
            "code": "int num = 10;\nint& getNum() { return num; }\nint main() {\n    getNum() = 50;\n    cout << num;\n    return 0;\n}",
            "options": [
              "10",
              "0",
              "50",
              "Xatolik"
            ],
            "answer": 2,
            "explanation": "Funksiya havola (int&) qaytargani uçun getNum() = 50 bevosita num özgaruvçisini 50 ga özgartiradi."
          },
          {
            "type": "multiple_choice",
            "q": "Default parametrlar parametrlar röyxatida qayerda turişi şart?",
            "options": [
              "Boşida (çapda)",
              "Eng oxirida (öng tomonda)",
              "Örtada",
              "Ixtiyoriy joyda"
            ],
            "answer": 1,
            "explanation": "Standart qiymatli parametrlar har doim parametrlar röyxatining eng oxiriga joylaştirilişi şart.",
            "code": "void f(int a, int b = 10); // oxirida turişi şart"
          },
          {
            "type": "predict_output",
            "q": "Funksiya içida statik özgaruvçi:",
            "code": "int f() { static int x = 5; return ++x; }\nint main() {\n    f();\n    cout << f();\n    return 0;\n}",
            "options": [
              "8",
              "5",
              "6",
              "7"
            ],
            "answer": 3,
            "explanation": "Birinçi çaqiruvda x=6 böladi, ikkinçi çaqiruvda x=7 böladi."
          },
          {
            "type": "concept",
            "q": "C++ da funksiyalarni qayta yuklaş (Function Overloading) nima?",
            "code": "int add(int a, int b);\ndouble add(double a, double b);",
            "options": [
              "Bir xil nomli funksiyalarning parametrlari turi yoki soni bilan farqlanişi",
              "Funksiyaning öz-özini çaqirişi",
              "Funksiyaga har xil nom berib bitta amalni bajariş",
              "Faqat qaytariş turi har xil bölgan funksiyalar"
            ],
            "answer": 0,
            "explanation": "C++ da funksiyalar nomi bir xil bölib, parametrlari soni yoki ma'lumot turlari farq qilsa, bu funksiyani qayta yuklaş (overloading) deyiladi."
          },
          {
            "type": "predict_output",
            "q": "C++ dasturi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nvoid print(int x) { cout << \"Int \"; }\nvoid print(double x) { cout << \"Double \"; }\nint main() {\n    print(5);\n    print(5.5);\n    return 0;\n}",
            "options": [
              "Int Double ",
              "Int Int ",
              "Double Double ",
              "Double Int "
            ],
            "answer": 0,
            "explanation": "5 butun son (int) bölgani uçun print(int) çaqiriladi. 5.5 haqiqiy son (double) bölgani uçun print(double) çaqiriladi."
          },
          {
            "type": "concept",
            "q": "C++ da sukut böyiça parametrlar (default arguments) haqida qaysi qoida töğri?",
            "code": "int hisobla(int a, int b = 10, int c = 20);",
            "options": [
              "Sukut böyiça qiymatga ega parametrlar röyxatning oxirida (öng tomonda) bölişi şart",
              "Sukut böyiça parametrlar röyxatning boşida bölişi şart",
              "Xohlagan parametrga istalgan örinda beriş mumkin",
              "Faqat bitta parametrga sukut qiymat beriş mumkin"
            ],
            "answer": 0,
            "explanation": "C++ qoidasiga köra, agar biror parametrga boşlanğiç qiymat berilsa, undan öng tomonda turgan barça parametrlar ham boşlanğiç qiymatga ega bölişi şart."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint add(int a, int b = 5) {\n    return a + b;\n}\nint main() {\n    cout << add(10) << \" \" << add(10, 20);\n    return 0;\n}",
            "options": [
              "15 30",
              "15 15",
              "10 30",
              "Xatolik beradi"
            ],
            "answer": 0,
            "explanation": "add(10) çaqirilganda b parametri sukut böyiça 5 ni oladi: 10 + 5 = 15. add(10, 20) da esa b=20 böladi: 10 + 20 = 30."
          },
          {
            "type": "concept",
            "q": "C++ da 'inline' funksiyalarning asosiy vazifasi va afzalligi nima?",
            "code": "inline int kvadrat(int x) { return x * x; }",
            "options": [
              "Funksiya çaqiruvining stekkdagi qöşimça xarajatlarini kamaytiriş uçun kodni töğridan-töğri çaqirilgan joyga joylaştiriş taklifini beradi",
              "Funksiyani faqat bitta faylda körinadigan qiladi",
              "Funksiyani rekursiv işlaşga majburlaydi",
              "Xotiradan mutlaqo joy ajratmaydi"
            ],
            "answer": 0,
            "explanation": "inline modifikatori kompilyatorga funksiya tanasini çaqiruv nuqtasiga töğridan-töğri qöyişni taklif qiladi, bu kiçik funksiyalarda çaqiruv vaqtini tejaydi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint x = 50;\nint main() {\n    int x = 10;\n    cout << x << \" \" << ::x;\n    return 0;\n}",
            "options": [
              "10 50",
              "50 10",
              "10 10",
              "50 50"
            ],
            "answer": 0,
            "explanation": "x - bu lokal özgaruvçi (10). ::x (scope resolution operator) esa global fazodagi x (50) ga murojaat qiladi."
          },
          {
            "type": "debug",
            "q": "Quyidagi C++ kodida kompilyator nima sababdan xatolik beradi?",
            "code": "int test(int a) { return a; }\ndouble test(int a) { return a * 1.5; }",
            "options": [
              "Faqat qaytariş turi bilan farq qiluvçi funksiyalarni qayta yuklab (overload) bölmaydi",
              "Funksiya nomi 'test' bölişi mumkin emas",
              "double turi butun songa köpaytirilmaydi",
              "return operatori xato işlatilgan"
            ],
            "answer": 0,
            "explanation": "C++ da faqat funksiyaning qaytariş turiga qarab overload qilib bölmaydi. Parametrlar soni yoki turlari farq qilişi şart."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint func(int a, int b = 2, int c = 3) {\n    return a * b + c;\n}\nint main() {\n    cout << func(4, 5);\n    return 0;\n}",
            "options": [
              "23",
              "11",
              "35",
              "20"
            ],
            "answer": 0,
            "explanation": "func(4, 5) da a = 4, b = 5 böladi. c parametri körsatilmagani uçun sukut qiymatini (3) oladi. 4 * 5 + 3 = 23."
          },
          {
            "type": "concept",
            "q": "C++ da funksiya prototipi header (.h / .hpp) faylida, uning amalga oşirilişi (implementation) esa qayerda saqlanadi?",
            "code": "// hisobla.h va hisobla.cpp",
            "options": [
              ".cpp faylida",
              ".exe faylida",
              ".txt faylida",
              "Faqat bitta fayl bölişi şart, ajratib bölmaydi"
            ],
            "answer": 0,
            "explanation": "Professional C++ arxitekturasida deklaratsiyalar (prototiplar) sarlavha fayllarida (.h), ularning töliq tanasi esa .cpp manba fayllarida yoziladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nvoid step(int &val) {\n    val *= 2;\n}\nint main() {\n    int n = 7;\n    step(n);\n    step(n);\n    cout << n;\n    return 0;\n}",
            "options": [
              "28",
              "14",
              "7",
              "21"
            ],
            "answer": 0,
            "explanation": "step funksiyasi n ni havola (&) orqali oladi. Birinçi çaqiriqda 7 * 2 = 14, ikkinçi çaqiriqda 14 * 2 = 28 böladi."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "Taqqoslaş: Funksiyalarni qayta yuklaş (Overloading) C va C++ da:",
            "options": [
              "Ikkala tilda ham bor",
              "Ikkala tilda ham yöq",
              "C++ da töliq qöllab-quvvatlanadi, C tilida esa qat'iyan taqiqlangan",
              "C da bor, C++ da yöq"
            ],
            "answer": 2,
            "explanation": "C tilida har bir funksiya unikal nomga ega bölişi şart. C++ esa Name Mangling orqali overloaddan foydalanadi.",
            "code": "// C++: funksiya qayta yuklaş (overload) bor\n// C: funksiya nomlari noyob bölişi şart"
          },
          {
            "type": "multiple_choice",
            "q": "Default argumentlar (void f(int x = 10)) C tilida mavjudmi?",
            "options": [
              "Yöq, faqat C++ da mavjud",
              "C99 da kiritilgan",
              "Ha, C da ham bor",
              "Faqat makroslar orqali"
            ],
            "answer": 0,
            "explanation": "Standart argument qiymatlari C++ ning imkoniyati bölib, C tilida barça argumentlarni uzatiş şart.",
            "code": "void f(int x = 10); // C++ da bor, C da yöq"
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: C da int f() va C++ da int f() farqi:",
            "options": [
              "Ikkalasi ham xato",
              "C da parametr ololmaydi",
              "Farqi yöq",
              "C da noma'lum miqdordagi parametrlarni bildiradi, C++ da esa mutlaqo parametr olmaslikni bildiradi"
            ],
            "answer": 3,
            "explanation": "C tilida böş qavs 'har qanday parametr bölişi mumkin' degani (aniq yöqligini int f(void) deyiladi). C++ da esa f() == f(void).",
            "code": "// C da f() har qanday parametr qabul qilişi mumkin\n// C++ da f() parametr olmaydi"
          },
          {
            "type": "multiple_choice",
            "q": "C++ dasturida C funksiyasini çaqiriş uçun nima işlatiladi?",
            "options": [
              "include \"C\"",
              "extern \"C\"",
              "static \"C\"",
              "import C"
            ],
            "answer": 1,
            "explanation": "extern \"C\" C++ kompilyatoriga uşbu funksiyaning nomini buzmasdan (C linkage bilan) ulaşni buyuradi.",
            "code": "___ {\n    void c_function();\n}"
          },
          {
            "type": "predict_output",
            "q": "C++ dagi funksiya şablonining (template) C tilidagi ekvivalenti:",
            "options": [
              "C tilida şablonlar yöq, void* yoki preprotsessor makroslari işlatiladi",
              "Farqi yöq",
              "C dagi union",
              "C dagi struct"
            ],
            "answer": 0,
            "explanation": "C tilida generic dasturlaş faqat void* yoki murakkab #define makroslari yordamida amalga oşiriladi.",
            "code": "// C++: template <typename T>\n// C: void* yoki makroslar"
          },
          {
            "type": "multiple_choice",
            "q": "inline kalit sözi C va C++ da mavjudmi?",
            "options": [
              "Ikkalasida ham yöq",
              "Faqat C++ da bor",
              "Ha, ikkala tilda ham mavjud (C ga C99 da qöşilgan)",
              "Faqat C da bor"
            ],
            "answer": 2,
            "explanation": "inline dastlab C++ da paydo bölgan, keyinçalik C99 standartida C tiliga ham kiritilgan.",
            "code": "inline void helper() {\n    // Funksiya çaqirilgan joyga kodi yoyiladi\n}"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham massivni funksiyaga uzatganda:",
            "code": "void f(int* p) { *p = 99; }\nint main() {\n    int a = 1;\n    f(&a);\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "0",
              "99",
              "Xatolik",
              "1"
            ],
            "answer": 1,
            "explanation": "Körsatkiç orqali xotira manziliga murojaat ikkala tilda ham özgaruvçini 99 ga özgartiradi."
          },
          {
            "type": "predict_output",
            "q": "Funksiyada statik özgaruvçi (static variable) natijasi:",
            "code": "#include <stdio.h>\nvoid countCalls() {\n    static int c = 0;\n    c++;\n    printf(\"%d \", c);\n}\nint main() {\n    countCalls(); countCalls(); countCalls();\n    return 0;\n}",
            "options": [
              "0 1 2 ",
              "1 1 1 ",
              "3 3 3 ",
              "1 2 3 "
            ],
            "answer": 3,
            "explanation": "static özgaruvçi xotirada bitta bölib qoladi va har bir çaqiruvda avvalgi qiymatini saqlab 1 ga oşaveradi: '1 2 3 '."
          },
          {
            "type": "predict_output",
            "q": "Rekursiv funksiyalar ikkala tilda ham işlaşi:",
            "options": [
              "Ikkala tilda ham aynan bir xil qoidada stak xotirasidan foydalanib işlaydi",
              "C++ da rekursiya yöq",
              "Kompilyator farq qiladi",
              "C da rekursiya yöq"
            ],
            "answer": 0,
            "explanation": "Rekursiv çaqiruvlar ikkala tilda ham funksiya öz-özini çaqirişi orqali stak freymlari bilan bajariladi.",
            "code": "int f(int n) { if (n<=1) return 1; return n*f(n-1); }"
          },
          {
            "type": "multiple_choice",
            "q": "Funksiya bajarilganda ajratilgan mahalliy xotira qayerda saqlanadi?",
            "options": [
              "Kuyoş xotirasida (Heap)",
              "Stek xotirasida (Stack memory)",
              "Qattiq diskda",
              "Faqat registrda"
            ],
            "answer": 1,
            "explanation": "Lokal özgaruvçilar va qaytiş manzillari funksiya çaqirilganda stekda (Stack) avtomatik ajratiladi.",
            "code": "// Mahalliy özgaruvçilar Stak (Call Stack) xotirasida joylaşadi"
          },
          {
            "type": "dual_diff",
            "q": "Funksiyalarni qayta yuklaş (Function Overloading) C va C++ da qanday qöllab-quvvatlanadi?",
            "code": "void chop(int x);\nvoid chop(double x);",
            "options": [
              "C++ da qöllab-quvvatlanadi, C tilida esa bir xil nomli bir neçta funksiya yaratiş taqiqlangan",
              "C tilida qöllab-quvvatlanadi, C++ da taqiqlangan",
              "Har ikki tilda ham birdek töliq qöllab-quvvatlanadi",
              "Faqatgina massivlar uçun ikkalasida ham mumkin"
            ],
            "answer": 0,
            "explanation": "C tili funksiya nomlarini bezamaydi (no name mangling), şuning uçun bir xil nomli ikkita funksiyaga ruxsat bermaydi. C++ da esa argument turlariga qarab nom mangling qilinadi va overloading töliq işlaydi."
          },
          {
            "type": "dual_diff",
            "q": "C va C++ da böş argumentli funksiya e'lon qiliş 'void f()' nimani bildiradi?",
            "code": "void f();",
            "options": [
              "C da istalgança parametr qabul qilişi mumkin degani; C++ da esa umuman parametr olmaydi (void f(void)) degani",
              "Har ikki tilda ham umuman parametr olmaydi degani",
              "C++ da xatolik beradi",
              "C da faqat int parametr qabul qiladi degani"
            ],
            "answer": 0,
            "explanation": "Klassik C tilida 'void f()' argumentlar soni aniqlanmaganini bildiradi (aniq 0 parametr uçun 'void f(void)' yoziladi). C++ da esa 'void f()' aniq 0 parametrni anglatadi."
          },
          {
            "type": "dual_diff",
            "q": "Sukut böyiça parametrlar (default arguments) haqida qaysi taqqoslaş töğri?",
            "code": "void salom(int count = 1);",
            "options": [
              "C++ da sukut parametrlari mavjud, sof C tilida esa bu sintaksis mavjud emas",
              "C da mavjud, C++ da olib taşlangan",
              "Har ikki tilda ham mavjud",
              "Heç birida mavjud emas"
            ],
            "answer": 0,
            "explanation": "Parametrlarga sukut qiymat beriş (masalan int b = 5) C++ imkoniyati bölib, C tilida bu sintaksis qöllab-quvvatlanmaydi."
          },
          {
            "type": "predict_output",
            "q": "Har ikki tilda ham işlaydigan kod natijasi nima?",
            "code": "int kub(int n) { return n * n * n; }\nint main() {\n    int res = kub(2) + kub(3);\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "35",
              "27",
              "8",
              "45"
            ],
            "answer": 0,
            "explanation": "kub(2) = 8, kub(3) = 27. Yiğindi: 8 + 27 = 35."
          },
          {
            "type": "concept",
            "q": "Funksiyada 'static' kalit sözi funksiya darajasida (fayl doirasida) qöyilganda nima ma'noni beradi?",
            "code": "static void yashirin_funksiya() { ... }",
            "options": [
              "Funksiya faqat şu fayl (translation unit) içida körinadi va boşqa fayllardan çaqirib bölmaydi (internal linkage)",
              "Funksiya xotirada joy olmaydi",
              "Funksiya faqat bir marta çaqiriladi",
              "Funksiya barça fayllar uçun oçiq böladi"
            ],
            "answer": 0,
            "explanation": "C va C++ da global funksiya yoki özgaruvçi oldiga qöyilgan 'static' kalit sözi unga içki boğlaniş (internal linkage) beradi, ya'ni uni faqat joriy fayl içida işlatiş mumkin böladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "int a = 1;\nvoid test() {\n    a += 5;\n}\nint main() {\n    test();\n    test();\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "11",
              "6",
              "1",
              "10"
            ],
            "answer": 0,
            "explanation": "Global a özgaruvçisi har test() çaqirilganda 5 ga ortadi: 1 -> 6 -> 11."
          },
          {
            "type": "concept",
            "q": "Rekursiv funksiyaning stek tölib ketişi (Stack Overflow) sababi nima?",
            "code": "void cheksiz() { cheksiz(); }",
            "options": [
              "Funksiyada töxtaş şarti (base case) yöqligi yoki unga yetib bormasligi tufayli çaqiruvlar steki tölib ketişi",
              "Massiv hajmining kiçikligi",
              "Kompilyatorning eskirganligi",
              "Faqat double turidan foydalaniş"
            ],
            "answer": 0,
            "explanation": "Har bir funksiya çaqirilganda stekkda yangi ramka (frame) oçiladi. Töxtaş şartisiz çaqiruvlar çeksiz davom etsa, ajratilgan stek xotirasi tölib dastur qulab tuşadi."
          },
          {
            "type": "predict_output",
            "q": "Funksiya qanday qiymat qaytaradi?",
            "code": "int hisob(int x, int y) {\n    if (x > y) return x - y;\n    return y - x;\n}\n// hisob(4, 9) çaqirilsa:",
            "options": [
              "5",
              "-5",
              "13",
              "0"
            ],
            "answer": 0,
            "explanation": "4 > 9 şarti yolğon (false), şuning uçun ikkinçi şoxça return y - x bajariladi: 9 - 4 = 5."
          },
          {
            "type": "concept",
            "q": "C++ dasturida C tilida yozilgan funksiyalarni töğri ulaş uçun qanday konstruksiya işlatiladi?",
            "code": "extern \"C\" {\n    void c_funksiya();\n}",
            "options": [
              "extern \"C\"",
              "import \"C\"",
              "#pragma c",
              "using namespace c"
            ],
            "answer": 0,
            "explanation": "C++ kompilyatori funksiya nomlarini özgartirmasligi (C linkage formatida qoldirişi) uçun extern \"C\" blokidan foydalaniladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "int fun(int n) {\n    int s = 0;\n    for (int i = 1; i <= n; i++) s += i;\n    return s;\n}\nint main() {\n    printf(\"%d\", fun(5));\n    return 0;\n}",
            "options": [
              "15",
              "10",
              "20",
              "5"
            ],
            "answer": 0,
            "explanation": "1 dan 5 gaça bölgan sonlar yiğindisi: 1 + 2 + 3 + 4 + 5 = 15."
          }
        ]
      }
    },
    {
      "id": 14,
      "moduleId": "module_14",
      "title": "14-Bosqiç: Argumentlar & Rekursiya",
      "desc": "Qiymat va havola orqali uzatiş, rekursiv çaqiruv va stek xotirasi.",
      "icon": "🔄",
      "requiredXp": 830,
      "questions": {
        "c": [
          {
            "type": "multiple_choice",
            "q": "C tilida swap (örin almaştiriş) funksiyasini yoziş uçun nima işlatiladi?",
            "options": [
              "Bunday qilib bölmaydi",
              "Havolalar (References: int& a)",
              "Faqat global özgaruvçilar",
              "Körsatkiçlar (Pointers: int* a, int* b)"
            ],
            "answer": 3,
            "explanation": "C tilida havola (reference) yöqligi sababli qiymatni özgartiriş uçun faqat körsatkiçlar işlatiladi.",
            "code": "void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }"
          },
          {
            "type": "predict_output",
            "q": "C tilida swap funksiyasi kodi:",
            "code": "void swap(int* x, int* y) {\n    int t = *x; *x = *y; *y = t;\n}\nint main() {\n    int a = 3, b = 7;\n    swap(&a, &b);\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
            "options": [
              "0 0",
              "7 3",
              "Xatolik",
              "3 7"
            ],
            "answer": 1,
            "explanation": "Manzillar orqali qiymatlar örni almaştirilib a=7, b=3 böladi."
          },
          {
            "type": "multiple_choice",
            "q": "Rekursiv funksiyada töxtaş şarti (base case) nega şart?",
            "options": [
              "Çiroyli bölişi uçun",
              "Dastur tezlaşişi uçun",
              "Aks holda çeksiz çaqiruv bölib stek tölib ketadi (Stack Overflow)",
              "Şart emas"
            ],
            "answer": 2,
            "explanation": "Töxtaş şarti bölmasa, rekursiya çeksiz davom etib stak xotirasini qulatadi.",
            "code": "if (n <= 1) return 1; // Base case (töxtaş şarti)"
          },
          {
            "type": "predict_output",
            "q": "Faktorial hisoblovçi rekursiv funksiya f(3):",
            "code": "int f(int n) {\n    if (n <= 1) return 1;\n    return n * f(n - 1);\n}\n// f(3) neçaga teng?",
            "options": [
              "6",
              "3",
              "1",
              "9"
            ],
            "answer": 0,
            "explanation": "f(3) = 3 * f(2) = 3 * 2 * 1 = 6."
          },
          {
            "type": "predict_output",
            "q": "Fibonaççi ketma-ketligi rekursiyasi fib(4):",
            "code": "int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}\n// fib(4) neçaga teng?",
            "options": [
              "2",
              "3",
              "5",
              "4"
            ],
            "answer": 1,
            "explanation": "fib(0)=0, fib(1)=1, fib(2)=1, fib(3)=2, fib(4)=3."
          },
          {
            "type": "multiple_choice",
            "q": "Rekursiyaning oddiy iterativ siklga nisbatan asosiy kamçiligi nima?",
            "options": [
              "Heç qanday kamçiligi yöq",
              "Öqiş qulayligi",
              "Kamroq kod yozilişi",
              "Har bir çaqiruv stakdan joy oladi va ortiqça xotira/vaqt sarflaydi"
            ],
            "answer": 3,
            "explanation": "Rekursiya har bir qadamda yangi stek freymini yaratadi, çuqur rekursiya xotirani köp yeydi.",
            "code": "// Rekursiya stak xotirasini band qiladi va sekinroq"
          },
          {
            "type": "predict_output",
            "q": "Raqamlar yiğindisini hisoblovçi rekursiya sum(3):",
            "code": "int sum(int n) {\n    if (n == 0) return 0;\n    return n + sum(n - 1);\n}\n// sum(3) neçaga teng?",
            "options": [
              "0",
              "3",
              "6",
              "5"
            ],
            "answer": 2,
            "explanation": "3 + 2 + 1 + 0 = 6."
          },
          {
            "type": "multiple_choice",
            "q": "Dum quyruqli rekursiya (Tail Recursion) nima?",
            "options": [
              "Rekursiv çaqiruv funksiyaning eng oxirgi amali bölgan rekursiya",
              "Çeksiz rekursiya",
              "Faktorial rekursiyasi",
              "Boşida çaqirilgan rekursiya"
            ],
            "answer": 0,
            "explanation": "Tail recursion da oxirgi amal faqat çaqiruv bölgani sababli kompilyator uni siklga aylantirib optimallaştiradi.",
            "code": "return tailRec(n - 1, acc * n); // Dum rekursiya"
          },
          {
            "type": "predict_output",
            "q": "C tilida rekursiya va çop etiş tartibi:",
            "code": "void p(int n) {\n    if (n == 0) return;\n    p(n - 1);\n    printf(\"%d\", n);\n}\n// p(3) ekranga nima çiqaradi?",
            "options": [
              "3",
              "321",
              "123",
              "1"
            ],
            "answer": 2,
            "explanation": "printf çaqiruvdan keyin turgani uçun stakdan qaytişda: 1, keyin 2, keyin 3 çop etiladi."
          },
          {
            "type": "multiple_choice",
            "q": "Stak xotirasi (Call Stack) tölib ketganda qanday halokatli xato çiqadi?",
            "options": [
              "Null pointer",
              "Compiler warning",
              "Out of memory heap",
              "Stack Overflow (Segmentation fault)"
            ],
            "answer": 3,
            "explanation": "Stak xotirasi çegarasidan çiqib ketiş Stack Overflow xatosini keltirib çiqaradi.",
            "code": "// Çeksiz rekursiya -> Stack Overflow (segmentation fault)"
          },
          {
            "type": "predict_output",
            "q": "C tilida qiymatlarni almaştiriş (swap) kodi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nvoid swap(int *a, int *b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\nint main() {\n    int x = 10, y = 20;\n    swap(&x, &y);\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
            "options": [
              "20 10",
              "10 20",
              "20 20",
              "10 10"
            ],
            "answer": 0,
            "explanation": "C tilida özgaruvçilarni funksiya içida özgartiriş uçun ularning manzillari (&x, &y) körsatkiçlarga uzatiladi. Natijada x va y ning qiymatlari almaşadi."
          },
          {
            "type": "predict_output",
            "q": "Faktorialni hisoblovçi rekursiv dastur ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}\nint main() {\n    printf(\"%d\", fact(4));\n    return 0;\n}",
            "options": [
              "24",
              "12",
              "6",
              "120"
            ],
            "answer": 0,
            "explanation": "fact(4) = 4 * fact(3) = 4 * 3 * fact(2) = 4 * 3 * 2 * fact(1) = 4 * 3 * 2 * 1 = 24."
          },
          {
            "type": "predict_output",
            "q": "Raqamlar yiğindisini hisoblovçi rekursiv funksiya natijasini toping:",
            "code": "#include <stdio.h>\nint digit_sum(int n) {\n    if (n == 0) return 0;\n    return (n % 10) + digit_sum(n / 10);\n}\nint main() {\n    printf(\"%d\", digit_sum(345));\n    return 0;\n}",
            "options": [
              "12",
              "15",
              "10",
              "345"
            ],
            "answer": 0,
            "explanation": "345 % 10 = 5 + digit_sum(34) -> 5 + 4 + digit_sum(3) -> 5 + 4 + 3 + 0 = 12."
          },
          {
            "type": "concept",
            "q": "C tilida massiv funksiyaga argument sifatida uzatilganda aslida nima uzatiladi?",
            "code": "void chop(int arr[], int size);",
            "options": [
              "Massivning birinçi elementiga körsatkiç (manzil)",
              "Massivning butun nusxasi (barça elementlar qayta nusxalanadi)",
              "Faqat massivning ölçami",
              "Massivning oxirgi elementi"
            ],
            "answer": 0,
            "explanation": "Massiv funksiyaga uzatilganda u avtomatik ravişda birinçi elementiga körsatkiçga aylanadi (array decay). Şuning uçun elementlar nusxalanmaydi, asl massiv ustida işlanadi."
          },
          {
            "type": "predict_output",
            "q": "Quyidagi rekursiv funksiya ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nvoid print_nums(int n) {\n    if (n <= 0) return;\n    printf(\"%d \", n);\n    print_nums(n - 1);\n}\nint main() {\n    print_nums(3);\n    return 0;\n}",
            "options": [
              "3 2 1 ",
              "1 2 3 ",
              "3 2 1 0 ",
              "0 1 2 3 "
            ],
            "answer": 0,
            "explanation": "Har bir çaqiriqda avval n ekranga çiqariladi, söngra n-1 bilan çaqiriladi: 3 2 1."
          },
          {
            "type": "predict_output",
            "q": "Teskari tartibda çiqaruvçi rekursiv funksiya natijasini toping:",
            "code": "#include <stdio.h>\nvoid print_rev(int n) {\n    if (n <= 0) return;\n    print_rev(n - 1);\n    printf(\"%d \", n);\n}\nint main() {\n    print_rev(3);\n    return 0;\n}",
            "options": [
              "1 2 3 ",
              "3 2 1 ",
              "3 2 1 0 ",
              "0 1 2 3 "
            ],
            "answer": 0,
            "explanation": "printf rekursiv çaqiruvdan KEYIN joylaşgani sababli, ekranga çiqariş qaytiş yölida (orqaga qaytişda) bajariladi: 1 2 3."
          },
          {
            "type": "concept",
            "q": "Rekursiyaning bazaviy şarti (base case) nima?",
            "code": "if (n <= 0) return 1;",
            "options": [
              "Rekursiya öz-özini çaqirişni töxtatib, orqaga qiymat qaytarişni boşlaydigan şart",
              "Rekursiyaning eng birinçi çaqirilişi",
              "Xotira tölib ketganda işga tuşadigan qism",
              "Faqat manfiy sonlarni tekşiruvçi blok"
            ],
            "answer": 0,
            "explanation": "Bazaviy şart (base case) - bu rekursiya çuqurlaşişini töxtatuvçi va çeksiz çaqiruvdan saqlovçi çegara şartidir."
          },
          {
            "type": "predict_output",
            "q": "Darajaga oşiruvçi rekursiv kod ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint power(int a, int b) {\n    if (b == 0) return 1;\n    return a * power(a, b - 1);\n}\nint main() {\n    printf(\"%d\", power(2, 4));\n    return 0;\n}",
            "options": [
              "16",
              "8",
              "32",
              "4"
            ],
            "answer": 0,
            "explanation": "power(2, 4) = 2 * 2 * 2 * 2 * 1 = 16."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}\nint main() {\n    printf(\"%d\", fib(5));\n    return 0;\n}",
            "options": [
              "5",
              "8",
              "3",
              "13"
            ],
            "answer": 0,
            "explanation": "Fibonaççi ketma-ketligi: fib(0)=0, fib(1)=1, fib(2)=1, fib(3)=2, fib(4)=3, fib(5)=5."
          },
          {
            "type": "debug",
            "q": "Quyidagi rekursiv funksiyadagi jiddiy muammo nima?",
            "code": "int loop(int n) {\n    return loop(n - 1);\n}",
            "options": [
              "Töxtaş şarti (base case) mavjud emas, Stack Overflow xatosi beradi",
              "Return tipi notöğri tanlangan",
              "Parametr nomi n bölişi mumkin emas",
              "Kod xatosiz işlaydi"
            ],
            "answer": 0,
            "explanation": "Funksiyada çegara (töxtaş) şarti yöq, n qiymati manfiy çeksizlikka qarab ketadi va dastur stek tölib halokatga uçraydi."
          }
        ],
        "cpp": [
          {
            "type": "multiple_choice",
            "q": "C++ da özgaruvçini funksiyaga asl holiça uzatiş (Pass by Reference):",
            "code": "void swap(int& a, int& b);",
            "options": [
              "& belgisi bilan havola (reference) orqali",
              "Faqat qiymat böyiça",
              "Faqat const bilan",
              "* belgisi bilan körsatkiç orqali"
            ],
            "answer": 0,
            "explanation": "C++ da int& a sintaksisi özgaruvçini nusxalamasdan asl holiça uzatadi."
          },
          {
            "type": "predict_output",
            "q": "C++ da reference orqali qiymatni özgartiriş:",
            "code": "void oshir(int& x) { x += 10; }\nint main() {\n    int son = 5;\n    oshir(son);\n    cout << son;\n    return 0;\n}",
            "options": [
              "Xatolik",
              "5",
              "15",
              "10"
            ],
            "answer": 2,
            "explanation": "son havola orqali uzatilgani uçun uning haqiqiy qiymati 5 + 10 = 15 böladi."
          },
          {
            "type": "multiple_choice",
            "q": "Katta obyektlarni (masalan string yoki vector) funksiyaga tezkor va xavfsiz uzatiş usuli:",
            "options": [
              "Körsatkiç bilan: string* s",
              "const havola orqali: const string& s",
              "Faqat global qilib",
              "Qiymat böyiça nusxalab: string s"
            ],
            "answer": 1,
            "explanation": "const reference ortiqça nusxalaşni oldini oladi (tez işlaydi) va özgarib ketişdan himoya qiladi.",
            "code": "void process(const std::string &str); // const reference"
          },
          {
            "type": "predict_output",
            "q": "C++ da rekursiv daraja funksiyasi powRec(2, 3):",
            "code": "int powRec(int a, int b) {\n    if (b == 0) return 1;\n    return a * powRec(a, b - 1);\n}\n// powRec(2, 3) natijasi?",
            "options": [
              "9",
              "6",
              "16",
              "8"
            ],
            "answer": 3,
            "explanation": "2 * 2 * 2 = 8."
          },
          {
            "type": "predict_output",
            "q": "C++ da rekursiya va ekranga teskari çiqariş:",
            "code": "void printRev(int n) {\n    if (n == 0) return;\n    cout << n;\n    printRev(n - 1);\n}\n// printRev(3) natijasi?",
            "options": [
              "123",
              "0",
              "321",
              "3"
            ],
            "answer": 2,
            "explanation": "cout çaqiruvdan oldin bölgani uçun: 3, keyin 2, keyin 1 çop etiladi."
          },
          {
            "type": "predict_output",
            "q": "Havola (reference &) orqali qiymat almaştiriş kodi natijasi:",
            "code": "#include <iostream>\nusing namespace std;\nvoid swapVals(int &x, int &y) {\n    int t = x; x = y; y = t;\n}\nint main() {\n    int a = 10, b = 20;\n    swapVals(a, b);\n    cout << a << \"-\" << b;\n    return 0;\n}",
            "options": [
              "20-10",
              "10-20",
              "20-20",
              "10-10"
            ],
            "answer": 0,
            "explanation": "Havola orqali parametr uzatilgani sababli a va b ning qiymatlari özaro almaşadi: '20-10'."
          },
          {
            "type": "predict_output",
            "q": "std::swap funksiyasidan foydalaniş:",
            "code": "#include <utility>\nint a = 10, b = 20;\nstd::swap(a, b);\ncout << a << \" \" << b;",
            "options": [
              "0 0",
              "20 20",
              "10 20",
              "20 10"
            ],
            "answer": 3,
            "explanation": "std::swap a va b ning qiymatlarini özaro almaştiradi: 20 10."
          },
          {
            "type": "predict_output",
            "q": "C++ da const reference ga özgartiriş kiritişga uriniş:",
            "code": "void f(const int& x) {\n    // x = 10; // bu qatorda nima böladi?\n}",
            "options": [
              "x = 0 böladi",
              "Kompilyator xatosi (çunki x const)",
              "Qiymati özgaradi",
              "Xatosiz işlaydi"
            ],
            "answer": 1,
            "explanation": "const havolaga qiymat beriş taqiqlangan, u faqat öqiş uçun möljallangan."
          },
          {
            "type": "multiple_choice",
            "q": "Rekursiyada rekursiya çuqurligi (Recursion Depth) nima?",
            "options": [
              "Funksiyaning stakdagi bir vaqtdagi maksimal çaqiruvlar soni",
              "Xotira baytlari",
              "Parametrlar soni",
              "Dasturning hajmi"
            ],
            "answer": 0,
            "explanation": "Rekursiya çuqurligi eng çuqur stak qatlamidagi çaqiruvlar sonini bildiradi.",
            "code": "// Rekursiv çaqiruvlar soni çuqurlik (depth) deyiladi"
          },
          {
            "type": "predict_output",
            "q": "Quyidagi rekursiya neçta qadam bajaradi?",
            "code": "void f(int n) {\n    if (n <= 0) return;\n    f(n / 2);\n}\n// f(8) çaqirilganda:",
            "options": [
              "2 ta",
              "8 ta",
              "5 ta çaqiruv (n = 8, 4, 2, 1, 0)",
              "Çeksiz"
            ],
            "answer": 2,
            "explanation": "f(8) → f(4) → f(2) → f(1) → f(0): jami 5 ta çaqiruv, çuqurlik log2(n) tartibida."
          },
          {
            "type": "predict_output",
            "q": "C++ da havola (reference) orqali uzatiş kodi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nvoid inc(int &x) {\n    x += 10;\n}\nint main() {\n    int a = 20;\n    inc(a);\n    cout << a;\n    return 0;\n}",
            "options": [
              "30",
              "20",
              "10",
              "Xatolik beradi"
            ],
            "answer": 0,
            "explanation": "inc(int &x) parametri havoladir. x asl özgaruvçi a ning taxallusiga aylanadi va unga qöşilgan 10 töğridan-töğri a ni 30 ga oşiradi."
          },
          {
            "type": "concept",
            "q": "C++ da 'const int &x' körinişida parametr uzatişning asosiy maqsadi nima?",
            "code": "void show(const string &str);",
            "options": [
              "Katta obyektlarni nusxalaş xarajatlaridan qoçiş va ayni paytda funksiya içida özgarib ketişidan himoyalaş",
              "Obyektni öçiriş uçun",
              "Obyekt qiymatini 0 ga tenglaştiriş uçun",
              "Faqat int turlarida işlatiş uçun"
            ],
            "answer": 0,
            "explanation": "const havola (const reference) nusxalaş vaqtini tejaydi (havola orqali uzatiladi) va funksiya içida argumentni tasodifan özgartirib qöyişdan asraydi."
          },
          {
            "type": "predict_output",
            "q": "C++ rekursiv dasturi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint fun(int n) {\n    if (n <= 1) return 2;\n    return 2 * fun(n - 1);\n}\nint main() {\n    cout << fun(4);\n    return 0;\n}",
            "options": [
              "16",
              "8",
              "32",
              "4"
            ],
            "answer": 0,
            "explanation": "fun(4) = 2 * fun(3) = 2 * 2 * fun(2) = 2 * 2 * 2 * fun(1) = 2 * 2 * 2 * 2 = 16."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nvoid swap_vals(int &a, int &b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}\nint main() {\n    int p = 5, q = 9;\n    swap_vals(p, q);\n    cout << p - q;\n    return 0;\n}",
            "options": [
              "4",
              "-4",
              "14",
              "0"
            ],
            "answer": 0,
            "explanation": "swap_vals işlagaç p = 9, q = 5 böladi. p - q = 9 - 5 = 4."
          },
          {
            "type": "concept",
            "q": "C++ da quyidagi çaqiriq natijasida nima böladi?",
            "code": "void f(int &x);\n// Çaqiriq:\nf(10); // Xato!",
            "options": [
              "Kompilyatsiya xatoligi beradi, çunki oddiy havola (non-const lvalue reference) vaqtinçalik özgarmas (rvalue) 10 soniga boğlana olmaydi",
              "10 soni x ga yuklanadi va muammosiz işlaydi",
              "Dastur xotirani tozalaydi",
              "Ekranga 10 çiqadi"
            ],
            "answer": 0,
            "explanation": "Doimiy literal qiymatlarni havola orqali qabul qiliş uçun parametr 'const int &x' deb e'lon qilinişi şart."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint count_steps(int n) {\n    if (n <= 0) return 0;\n    return 1 + count_steps(n / 2);\n}\nint main() {\n    cout << count_steps(8);\n    return 0;\n}",
            "options": [
              "4",
              "3",
              "8",
              "1"
            ],
            "answer": 0,
            "explanation": "8 -> 4 (1), 4 -> 2 (2), 2 -> 1 (3), 1 -> 0 (4), 0 bölganda 0 qaytadi. Jami: 1 + 1 + 1 + 1 + 0 = 4."
          },
          {
            "type": "concept",
            "q": "Dumli rekursiya (Tail Recursion) nima?",
            "code": "int fact_tail(int n, int acc) {\n    if (n <= 1) return acc;\n    return fact_tail(n - 1, n * acc);\n}",
            "options": [
              "Rekursiv çaqiruv funksiyaning eng oxirgi amali bölib, qaytişda heç qanday qöşimça arifmetik amal bajarilmaydi",
              "Funksiya boşida turadigan rekursiya",
              "Faqat massivning oxirgi elementini hisoblovçi rekursiya",
              "Xatoli rekursiya turi"
            ],
            "answer": 0,
            "explanation": "Dumli rekursiyada oxirgi amal faqat funksiyaning özini çaqirişdir. Zamonaviy kompilyatorlar uni oddiy siklga aylantirib (tail-call optimization) stek xotirasini tejaydi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nvoid test(int x, int &y) {\n    x += 5;\n    y += 5;\n}\nint main() {\n    int a = 10, b = 10;\n    test(a, b);\n    cout << a << \" \" << b;\n    return 0;\n}",
            "options": [
              "10 15",
              "15 15",
              "15 10",
              "10 10"
            ],
            "answer": 0,
            "explanation": "a nusxa sifatida uzatildi (özgarmaydi, 10 qoladi). b esa havola (&) sifatida uzatildi (özgaradi, 15 böladi)."
          },
          {
            "type": "concept",
            "q": "C++ da körsatkiç (pointer) va havola (reference) örtasidagi asosiy farqlardan biri nima?",
            "code": "int *p = &x;\nint &r = x;",
            "options": [
              "Havolani e'lon qilingandan söng boşqa özgaruvçiga qayta boğlab bölmaydi va u NULL böla olmaydi",
              "Körsatkiç manzilni saqlay olmaydi",
              "Havola doimo yangi xotira ajratadi",
              "Ikkalasining heç qanday farqi yöq"
            ],
            "answer": 0,
            "explanation": "Havola yaratilişi bilanoq obyektga boğlanişi şart, nullptr böla olmaydi va umrining oxirigaça öşa obyektning taxallusi bölib qoladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint calc(int n) {\n    if (n <= 1) return 1;\n    if (n % 2 == 0) return 1 + calc(n / 2);\n    return 1 + calc(n - 1);\n}\nint main() {\n    cout << calc(6);\n    return 0;\n}",
            "options": [
              "4",
              "3",
              "5",
              "2"
            ],
            "answer": 0,
            "explanation": "6 juft -> 1 + calc(3); 3 toq -> 1 + calc(2); 2 juft -> 1 + calc(1); calc(1) = 1. Jami: 1 + 1 + 1 + 1 = 4."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "Taqqoslaş: C++ dagi havola (Reference: int&) va C dagi körsatkiç (Pointer: int*) farqi:",
            "options": [
              "Heç qanday farqi yöq",
              "C++ da swap(a, b) deb oddiy çaqiriladi, C tilida esa manzil uzatib swap(&a, &b) qiliş şart",
              "C da havola bor",
              "C++ da pointer yöq"
            ],
            "answer": 1,
            "explanation": "C++ havolasi sintaksisni juda toza qiladi: dasturçi &a deb manzil yozişi va funksiya içida *x deb yozişi şart emas.",
            "code": "void f_c(int *p); // C körsatkiç\nvoid f_cpp(int &ref); // C++ havola"
          },
          {
            "type": "multiple_choice",
            "q": "C tilida funksiyaga özgaruvçini haqiqiy qiymatini özgartiriş uçun nima uzatiladi?",
            "options": [
              "Faqat nusxasi",
              "Özgaruvçining qiymati",
              "Özgaruvçining nomi",
              "Özgaruvçining xotira manzili (&a)"
            ],
            "answer": 3,
            "explanation": "C tilida pass by reference yöq, u faqat körsatkiçlar orqali taqlid qilinadi (pass by address).",
            "code": "void inc(int *x) { (*x)++; } // manzil uzatiladi (&val)"
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: C da swap(a, b) deb manzil qöyilmasa:",
            "code": "void swap(int x, int y) { int t = x; x = y; y = t; }\n// Bu kod a va b ni özgartiradimi?",
            "options": [
              "Yöq, faqat mahalliy nusxalar almaşadi, a va b özgarmaydi",
              "0 böladi",
              "Ha, almaşadi",
              "Kompilyator xatosi"
            ],
            "answer": 0,
            "explanation": "Nusxa böyiça uzatilganda funksiya taşqarisidagi asl özgaruvçilar mutlaqo özgarmaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Stak xotirasi (Call Stack) hajmi operatsion tizimlarda taxminan qança böladi?",
            "options": [
              "Faqat 1 KB",
              "1 GB",
              "Çeklangan (odatda 1 MB dan 8 MB gaça)",
              "Çeksiz (butun RAM)"
            ],
            "answer": 2,
            "explanation": "Stek hajmi juda kiçik (standart 1-8 MB), şuning uçun çeksiz rekursiya uni soniyada töldirib yuboradi.",
            "code": "// Odatda 1 MB dan 8 MB gaça (Stack size)"
          },
          {
            "type": "multiple_choice",
            "q": "Xotira tejamkorligi böyiça rekursiya va oddiy sikl (loop) soliştirmasi:",
            "options": [
              "Sikl stakni töldiradi",
              "Rekursiya xotira olmaydi",
              "Ikkisi teng",
              "Sikl O(1) qöşimça xotira oladi, rekursiya esa har bir qadam uçun stakda O(n) xotira yeydi"
            ],
            "answer": 3,
            "explanation": "Sikllar özgarmas O(1) xotirada işlaydi, rekursiya esa stakda barça çaqiruv freymlarini saqlab turişi şart.",
            "code": "// Sikl O(1) qöşimça xotira, oddiy rekursiya O(N) stak oladi"
          },
          {
            "type": "predict_output",
            "q": "Ikkilik qidiruv (Binary Search) algoritmining vaqt murakkabligi qanday?",
            "code": "int bsearch(int arr[], int l, int r, int x) {\n    if (r >= l) {\n        int m = l + (r - l) / 2;\n        if (arr[m] == x) return m;\n        if (arr[m] > x) return bsearch(arr, l, m - 1, x);\n        return bsearch(arr, m + 1, r, x);\n    }\n    return -1;\n}",
            "options": [
              "O(n)",
              "O(log n)",
              "O(1)",
              "O(n^2)"
            ],
            "answer": 1,
            "explanation": "Har qadamda massiv 2 ga bölinadi, şuning uçun vaqt murakkabligi O(log n) böladi."
          },
          {
            "type": "multiple_choice",
            "q": "Qaysi masalalarni rekursiyasiz yoziş juda murakkab hisoblanadi?",
            "options": [
              "Daraxtlarni (Trees) va graflarni aylanib çiqiş (DFS), Hanoi minoralari",
              "Sonlarni qöşiş",
              "Faqat 2 ta sonni soliştiriş",
              "Salom çop etiş"
            ],
            "answer": 0,
            "explanation": "Ierarxik tuzilmalar (daraxtlar, kataloglar tizimi) rekursiv tabiatga ega bölgani uçun rekursiya bilan juda qulay yeçiladi.",
            "code": "// Daraxtlar (Trees) va Graf (DFS) aylanib çiqiş masalalari"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham töxtaş şartsiz faktorial kodi oqibati:",
            "code": "int badFact(int n) { return n * badFact(n - 1); }",
            "options": [
              "Xatosiz işlaydi",
              "0 qaytaradi",
              "Stack Overflow tufayli dastur kutilmaganda qulab tuşadi (Crash)",
              "Çeksiz natija çiqaradi"
            ],
            "answer": 2,
            "explanation": "Töxtaş şarti bölmagani sababli stak xotirasi tugab operatsion tizim dasturni majburiy töxtatadi."
          },
          {
            "type": "predict_output",
            "q": "Funksiyada körsatkiç arifmetikasi va rekursiya yiğindisi:",
            "code": "#include <stdio.h>\nint arrSum(int *a, int n) {\n    if (n <= 0) return 0;\n    return *a + arrSum(a + 1, n - 1);\n}\nint main() {\n    int nums[] = {2, 4, 6};\n    printf(\"%d\", arrSum(nums, 3));\n    return 0;\n}",
            "options": [
              "14",
              "12",
              "6",
              "10"
            ],
            "answer": 1,
            "explanation": "2 + 4 + 6 = 12."
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham rekursiyada return natijasi yiğilişi:",
            "code": "int f(int n) { if(n==1) return 2; return 2 * f(n-1); }\n// f(3) neçaga teng?",
            "options": [
              "4",
              "2",
              "6",
              "8"
            ],
            "answer": 3,
            "explanation": "f(3) = 2 * f(2) = 2 * (2 * 2) = 8."
          },
          {
            "type": "dual_diff",
            "q": "Havola orqali parametr uzatiş (Pass-by-reference) C va C++ da qanday amalga oşiriladi?",
            "code": "// C:\nvoid inc(int *x) { (*x)++; }\n\n// C++:\nvoid inc(int &x) { x++; }",
            "options": [
              "C++ da töğridan-töğri havola turi (&) mavjud, sof C tilida esa bu faqat körsatkiçlar (*) orqali taqlid qilinadi",
              "C da havola (&) bor, C++ da esa faqat körsatkiçlar işlatiladi",
              "Har ikki tilda ham '&' havolasi aynan bir xil işlaydi",
              "Heç birida özgaruvçi qiymatini funksiya orqali özgartirib bölmaydi"
            ],
            "answer": 0,
            "explanation": "C tilida havola (reference) turi mavjud emas, şuning uçun 'pass-by-reference' körsatkiçlar (pointer) yordamida yoziladi. C++ da esa sintaktik jihatdan toza 'int &ref' havolasi kiritilgan."
          },
          {
            "type": "dual_diff",
            "q": "Rekursiya mexanizmi (Call Stack) C va C++ da qanday farq qiladi?",
            "code": "int f(int n) { if(n<=0) return 0; return n + f(n-1); }",
            "options": [
              "Farq qilmaydi: har ikkala tilda ham çaqiruvlar steki (call stack frame) va rekursiya tamoyili bir xil işlaydi",
              "C++ da rekursiya umuman stekdan joy olmaydi",
              "C tilida rekursiya faqat bitta çaqiriq bilan çeklangan",
              "C++ da rekursiya faqat sinflar içida işlaydi"
            ],
            "answer": 0,
            "explanation": "Rekursiyaning arxitekturaviy mexanizmi, stekkdagi activation record ramkalari va işlaş printsipi C va C++ da töliq bir xil asosga qurilgan."
          },
          {
            "type": "predict_output",
            "q": "C va C++ da bir xil natija beruvçi rekursiv dastur natijasini toping:",
            "code": "int gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n// gcd(48, 18) çaqirilganda:",
            "options": [
              "6",
              "18",
              "12",
              "3"
            ],
            "answer": 0,
            "explanation": "Evklid algoritmi: gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) = 6 (Eng katta umumiy böluvçi)."
          },
          {
            "type": "concept",
            "q": "Köp ölçamli massivni (masalan 2D) funksiyaga argument sifatida uzatişda qaysi ölçam körsatilişi şart?",
            "code": "void ishla(int arr[][4], int rows);",
            "options": [
              "Ikkinçi ölçam (ustunlar soni [4]) körsatilişi şart, aks holda kompilyator xotiradagi qator offsetini hisoblay olmaydi",
              "Birinçi ölçam şart, ikkinçisi şart emas",
              "Heç qaysi ölçamni körsatiş şart emas",
              "Faqat massiv nomi özi yetarli"
            ],
            "answer": 0,
            "explanation": "Kompilyator elementning xotiradagi örnini `i * USTUNLAR + j` formulasi orqali topişi uçun ustunlar soni prototipda aniq belgilanişi şart."
          },
          {
            "type": "predict_output",
            "q": "Uşbu rekursiv funksiya ekranga nima çiqaradi?",
            "code": "void binary(int n) {\n    if (n > 1) binary(n / 2);\n    printf(\"%d\", n % 2);\n}\n// binary(13) çaqirilsa:",
            "options": [
              "1101",
              "1011",
              "1110",
              "13"
            ],
            "answer": 0,
            "explanation": "13 sonini ikkilik sanoq sistemasiga ötkaziş: 13 = 1101_2."
          },
          {
            "type": "concept",
            "q": "Funksiya parametrlari qaysi xotira sohasida joylaşadi?",
            "code": "void calc(int a, int b) { ... }",
            "options": [
              "Stek (Stack) xotirasida (funksiya tugaşi bilan öçib ketadi)",
              "Uyum (Heap) xotirasida",
              "Statik xotirada",
              "Faqat protsessor keşida doimiy qoladi"
            ],
            "answer": 0,
            "explanation": "Funksiya parametrlari va uning lokal özgaruvçilari har bir çaqiriqda stekkda yaratiladi va funksiyadan çiqilişi bilan avtomatik öçiriladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "int fun(int x) {\n    if (x <= 0) return 0;\n    return x + fun(x - 2);\n}\n// fun(7) çaqirilsa:",
            "options": [
              "16",
              "12",
              "15",
              "7"
            ],
            "answer": 0,
            "explanation": "fun(7) = 7 + fun(5) = 7 + 5 + fun(3) = 7 + 5 + 3 + fun(1) = 7 + 5 + 3 + 1 + fun(-1) (0) = 16."
          },
          {
            "type": "concept",
            "q": "Rekursiv yondaşuvning iterativ (oddiy siklli) yondaşuvga nisbatan asosiy kamçiligi nima?",
            "code": "// Rekursiya vs For sikli",
            "options": [
              "Har bir çaqiruv stekkda joy olgani uçun köproq xotira talab qiladi va çaqiruv xarajatlari sabab sekinroq bölişi mumkin",
              "Rekursiya heç qaçon aniq natija bermaydi",
              "Rekursiyada şart tekşirib bölmaydi",
              "Rekursiya faqat bitta son bilan işlaydi"
            ],
            "answer": 0,
            "explanation": "Rekursiya kodni ixçam va matematik ifodali qilsa-da, çaqiruv steki uçun xotira sarflaydi va haddan taşqari çuqur çaqiruvda Stack Overflow xavfi böladi."
          },
          {
            "type": "predict_output",
            "q": "Quyidagi kod natijasi nima böladi?",
            "code": "int arr[] = {2, 4, 6};\nvoid mod(int *p) { *p = *p * 3; }\nint main() {\n    mod(&arr[1]);\n    printf(\"%d\", arr[1]);\n    return 0;\n}",
            "options": [
              "12",
              "4",
              "6",
              "2"
            ],
            "answer": 0,
            "explanation": "arr[1] (4) ning manzili uzatildi. U 3 ga köpaytirilib yana örniga yozildi: 4 * 3 = 12."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "int ack(int m, int n) {\n    if (m == 0) return n + 1;\n    if (m > 0 && n == 0) return ack(m - 1, 1);\n    return ack(m - 1, ack(m, n - 1));\n}\n// ack(1, 2) çaqirilsa:",
            "options": [
              "4",
              "3",
              "5",
              "2"
            ],
            "answer": 0,
            "explanation": "Akkerman funksiyasi: ack(1, 2) = ack(0, ack(1, 1)). ack(1, 1) = ack(0, ack(1, 0)) = ack(0, ack(0, 1)) = ack(0, 2) = 3. Demak ack(0, 3) = 3 + 1 = 4."
          }
        ]
      }
    },
    {
      "id": 15,
      "moduleId": "module_15",
      "title": "15-Bosqiç: Satrlar (C-strings & std::string)",
      "desc": "C-satrlar (char[] / '\\0') va C++ std::string sinfi soliştirmasi.",
      "icon": "📜",
      "requiredXp": 900,
      "questions": {
        "c": [
          {
            "type": "multiple_choice",
            "q": "C tilida satr oxiri qaysi maxsus belgi bilan belgilanadi?",
            "options": [
              "'\\n'",
              "EOF",
              "'\\0' (null-terminator)",
              "' ' (probel)"
            ],
            "answer": 2,
            "explanation": "'\\0' (ASCII kodi 0) satrning xotiradagi çegarasini bildiradi.",
            "code": "char s[] = \"KIUT\"; // 'K','I','U','T','\\0'"
          },
          {
            "type": "predict_output",
            "q": "C tilida \"Salom\" satri xotirada neça bayt joy egallaydi?",
            "code": "char s[] = \"Salom\";\nprintf(\"%zu\", sizeof(s));",
            "options": [
              "6 bayt (5 ta harf + 1 ta '\\0')",
              "5 bayt",
              "4 bayt",
              "8 bayt"
            ],
            "answer": 0,
            "explanation": "\"Salom\" 5 ta harf va oxiridagi yaşirin '\\0' bilan jami 6 bayt joy egallaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida satr uzunligini ölçovçi funksiya qaysi?",
            "options": [
              "count()",
              "size()",
              "length()",
              "strlen() (<string.h>)"
            ],
            "answer": 3,
            "explanation": "strlen() null-terminatorgaça bölgan haqiqiy belgilar sonini hisoblaydi.",
            "code": "size_t len = strlen(\"Salom\"); // 5"
          },
          {
            "type": "predict_output",
            "q": "strlen funksiyasi natijasi:",
            "code": "#include <string.h>\nchar s[] = \"KIUT\";\nprintf(\"%zu\", strlen(s));",
            "options": [
              "0",
              "4",
              "5",
              "3"
            ],
            "answer": 1,
            "explanation": "strlen('\\0') ni hisobga olmaydi, faqat 'K','I','U','T' ni sanaydi: 4."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida bitta satrni ikkinçisiga nusxalaş funksiyasi:",
            "options": [
              "strcpy(dest, src)",
              "copystr()",
              "memcpy() faqat",
              "strcopy()"
            ],
            "answer": 0,
            "explanation": "strcpy() (string copy) src satrini dest massiviga köçiradi.",
            "code": "char dest[50], src[] = \"KIUT\";\n___; // src ni dest ga nusxalaş"
          },
          {
            "type": "multiple_choice",
            "q": "C tilida ikkita satrni taqqoslaş funksiyasi:",
            "options": [
              "compare(s1, s2)",
              "s1 == s2",
              "strcmp(s1, s2)",
              "strequal()"
            ],
            "answer": 2,
            "explanation": "strcmp() ikkala satr bir xil bölsa 0 qiymatini qaytaradi.",
            "code": "int cmp = strcmp(\"olma\", \"anor\");"
          },
          {
            "type": "predict_output",
            "q": "strcmp teng satrlarni soliştirganda:",
            "code": "#include <string.h>\nprintf(\"%d\", strcmp(\"olma\", \"olma\"));",
            "options": [
              "1",
              "0",
              "true",
              "-1"
            ],
            "answer": 1,
            "explanation": "Satrlar teng bölsa strcmp har doim 0 qaytaradi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida ikkita satrni bir-biriga ulaş (konkatenatsiya) funksiyasi:",
            "options": [
              "s1 + s2",
              "append(s1, s2)",
              "stradd()",
              "strcat(s1, s2)"
            ],
            "answer": 3,
            "explanation": "strcat() s2 satrini s1 satrining oxiriga ulaydi.",
            "code": "strcat(dest, \" qo'shimcha\");"
          },
          {
            "type": "predict_output",
            "q": "C tilida s1 == s2 deb tekşiriş nimani bildiradi?",
            "code": "char s1[] = \"A\";\nchar s2[] = \"A\";\nprintf(\"%d\", s1 == s2);",
            "options": [
              "0 (çunki ular har xil xotira manzillarini taqqoslaydi)",
              "Xatolik",
              "true",
              "1"
            ],
            "answer": 0,
            "explanation": "C tilida s1 == s2 satr matnini emas, ularning xotira manzillarini soliştiradi (ular alohida xotirada bölgani uçun 0 çiqadi)."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida xavfsizroq nusxalaş (bufer tölib ketişini oldini oluvçi) funksiya:",
            "options": [
              "scanfs()",
              "strncpy(dest, src, n)",
              "strcpy()",
              "gets()"
            ],
            "answer": 1,
            "explanation": "strncpy() maksimal n ta belgini köçiradi va bufer tölib ketişining (buffer overflow) oldini oladi.",
            "code": "strncpy(dest, src, sizeof(dest) - 1);"
          },
          {
            "type": "predict_output",
            "q": "C satrlari bilan işlaş kodi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\n#include <string.h>\nint main() {\n    char s[] = \"Salom\";\n    printf(\"%zu %zu\", strlen(s), sizeof(s));\n    return 0;\n}",
            "options": [
              "5 6",
              "5 5",
              "6 6",
              "6 5"
            ],
            "answer": 0,
            "explanation": "strlen(s) satr belgilar sonini (5) hisoblaydi (null-terminator sanalmaydi). sizeof(s) esa xotiradagi barça baytlarni, şu jumladan '\\0' belgisini ham hisoblaydi (6)."
          },
          {
            "type": "concept",
            "q": "C tilida satr (string) oxiri qaysi maxsus belgi bilan tugaşi şart?",
            "code": "char str[] = {'C', '+', '+', '\\0'};",
            "options": [
              "'\\0' (null-terminator, kodi 0)",
              "'\\n' (yangi qator)",
              "' ' (böş joy)",
              "EOF"
            ],
            "answer": 0,
            "explanation": "C tilidagi barça satrlar null-terminator ('\\0') bilan yakunlanadi. Barça satr funksiyalari (strlen, printf va h.k.) satr tugaganini şu belgi orqali biladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\n#include <string.h>\nint main() {\n    char s1[20] = \"C++\";\n    char s2[] = \" Dasturlash\";\n    strcat(s1, s2);\n    printf(\"%s\", s1);\n    return 0;\n}",
            "options": [
              "C++ Dasturlaş",
              "Dasturlaş C++",
              "C++",
              "Dasturlash"
            ],
            "answer": 0,
            "explanation": "strcat(s1, s2) funksiyasi s2 satrini s1 ning oxiriga ulaydi (satrlar birlaşişi). Natija: 'C++ Dasturlaş'."
          },
          {
            "type": "predict_output",
            "q": "strcmp funksiyasi qanday natija beradi?",
            "code": "#include <stdio.h>\n#include <string.h>\nint main() {\n    char a[] = \"olma\";\n    char b[] = \"olma\";\n    if (strcmp(a, b) == 0)\n        printf(\"Teng\");\n    else\n        printf(\"Farqli\");\n    return 0;\n}",
            "options": [
              "Teng",
              "Farqli",
              "0",
              "Xatolik beradi"
            ],
            "answer": 0,
            "explanation": "strcmp() ikkita satr leksikografik jihatdan töliq mos kelsa 0 qaytaradi. Şu sababli ekranga 'Teng' çiqadi."
          },
          {
            "type": "predict_output",
            "q": "ASCII hisob-kitobiga asoslangan kod ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    char c = 'a';\n    char res = c - 32;\n    printf(\"%c\", res);\n    return 0;\n}",
            "options": [
              "A",
              "a",
              "B",
              "b"
            ],
            "answer": 0,
            "explanation": "ASCII jadvalida kiçik 'a' kodi 97, katta 'A' kodi 65 ga teng. 97 - 32 = 65 bölib, katta 'A' harfi hosil böladi."
          },
          {
            "type": "debug",
            "q": "Quyidagi C kodidagi xavfli xatolik nima?",
            "code": "char str[5];\nstrcpy(str, \"Toshkent\");",
            "options": [
              "Bufer tölib ketişi (Buffer Overflow): 'Toshkent' 8 ta belgi + '\\0' = 9 bayt, str esa atigi 5 bayt",
              "strcpy funksiyasiga string kutubxonasi kerak emas",
              "Massiv nomi katta harf bilan yozilmagan",
              "Kod xatosiz bajariladi"
            ],
            "answer": 0,
            "explanation": "str massivida atigi 5 ta katak bor. 9 baytli 'Toshkent' satrini unga nusxalaş xotiraning boşqa sohasini buzadi (buffer overflow)."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    char s[] = \"KIUT\";\n    char *p = s;\n    p += 2;\n    printf(\"%s\", p);\n    return 0;\n}",
            "options": [
              "UT",
              "IUT",
              "U",
              "KIUT"
            ],
            "answer": 0,
            "explanation": "p körsatkiçi 2 ta pozitsiya oldinga surilgaç, u 2-indeksdagi 'U' harfiga işora qiladi. %s bilan çop qilinganda şu joydan oxirigaça çiqaradi: 'UT'."
          },
          {
            "type": "concept",
            "q": "C tilida böş joy (probel) bilan birga butun qatorni xavfsiz öqiş uçun qaysi funksiya tavsiya etiladi?",
            "code": "fgets(str, sizeof(str), stdin);",
            "options": [
              "fgets()",
              "gets() (eskirgan va taqiqlangan)",
              "scanf(\"%s\")",
              "cin >> str"
            ],
            "answer": 0,
            "explanation": "gets() xavfli bölgani uçun standartdan olib taşlangan. scanf(\\\"%s\\\") esa probelda töxtaydi. Xavfsiz qator öqiş uçun fgets() işlatiladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    char s[] = \"1234\";\n    int sum = 0;\n    for (int i = 0; s[i] != '\\0'; i++) {\n        sum += s[i] - '0';\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
            "options": [
              "10",
              "4",
              "1234",
              "0"
            ],
            "answer": 0,
            "explanation": "s[i] - '0' ifodasi belgini özining sonli qiymatiga aylantiradi. 1 + 2 + 3 + 4 = 10."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    char s[] = \"dastur\";\n    s[0] -= 32;\n    printf(\"%s\", s);\n    return 0;\n}",
            "options": [
              "Dastur",
              "dastur",
              "DASTUR",
              "astur"
            ],
            "answer": 0,
            "explanation": "s[0] bu 'd' harfi. Undan 32 ayrilsa boş harf 'D' ga aylanadi. Satr: 'Dastur'."
          }
        ],
        "cpp": [
          {
            "type": "multiple_choice",
            "q": "C++ da zamonaviy dinamik satrlar bilan işlaş sinfi qaysi?",
            "options": [
              "String",
              "char[]",
              "text",
              "std::string (<string>)"
            ],
            "answer": 3,
            "explanation": "std::string avtomatik xotira boşqaruvi bilan ta'minlangan qulay satr sinfidir.",
            "code": "#include <string>\nstd::string s = \"Salom\";"
          },
          {
            "type": "predict_output",
            "q": "C++ da satrlarni + operatori bilan ulaş:",
            "code": "string a = \"Salom \";\nstring b = \"Dunyo\";\nstring c = a + b;\ncout << c;",
            "options": [
              "SalomDunyo",
              "Salom Dunyo",
              "Salom",
              "Xatolik"
            ],
            "answer": 1,
            "explanation": "C++ da + operatori satrlarni oson va xavfsiz ulaydi (konkatenatsiya)."
          },
          {
            "type": "predict_output",
            "q": "std::string uzunligini oliş:",
            "code": "string s = \"Dasturlash\";\ncout << s.length();",
            "options": [
              "11",
              "9",
              "10",
              "0"
            ],
            "answer": 2,
            "explanation": "s.length() va s.size() satrdagi belgilar sonini (10) qaytaradi."
          },
          {
            "type": "predict_output",
            "q": "C++ da satr belgilariga murojaat qiliş:",
            "code": "string s = \"Coders\";\ncout << s[0] << s[s.length() - 1];",
            "options": [
              "Cs",
              "Xatolik",
              "C",
              "Co"
            ],
            "answer": 0,
            "explanation": "s[0] birinçi belgi 'C', s[5] oxirgi belgi 's': 'Cs'."
          },
          {
            "type": "multiple_choice",
            "q": "Probel (böşliq) bilan birga butun qatorni öqiş funksiyasi:",
            "options": [
              "scanf(\"%s\", s)",
              "getline(cin, s)",
              "cin >> s",
              "cin.get(s)"
            ],
            "answer": 1,
            "explanation": "getline() qator oxirigaça (Enter tugmaçasigaça) probellari bilan birga töliq öqiydi.",
            "code": "std::string line;\ngetline(std::cin, line);"
          },
          {
            "type": "predict_output",
            "q": "C++ da satrlarni == operatori bilan soliştiriş:",
            "code": "string s1 = \"test\";\nstring s2 = \"test\";\ncout << boolalpha << (s1 == s2);",
            "options": [
              "1",
              "0",
              "false",
              "true"
            ],
            "answer": 3,
            "explanation": "std::string da == operatori matnlarni töğridan-töğri soliştiradi va 'true' beradi."
          },
          {
            "type": "predict_output",
            "q": "std::string metodlari: s.substr(1, 3):",
            "code": "string s = \"Salomat\";\ncout << s.substr(1, 3);",
            "options": [
              "alom",
              "Sal",
              "alo",
              "lom"
            ],
            "answer": 2,
            "explanation": "s.substr(start, count) 1-indeksdan boşlab 3 ta belgini qirqib oladi: 'alo'."
          },
          {
            "type": "multiple_choice",
            "q": "std::string dan C-uslubidagi const char* oliş metodi:",
            "options": [
              "s.c_str()",
              "s.to_char()",
              "(char*)s",
              "s.cstr()"
            ],
            "answer": 0,
            "explanation": "s.c_str() C++ satrini C funksiyalariga uzatiş uçun null-terminated const char* ga aylantiradi.",
            "code": "std::string s = \"Test\";\nconst char *c_str = ___;"
          },
          {
            "type": "predict_output",
            "q": "Satr böşligini tekşiriş metodi:",
            "code": "string s = \"\";\ncout << boolalpha << s.empty();",
            "options": [
              "false",
              "0",
              "true",
              "1"
            ],
            "answer": 2,
            "explanation": "s.empty() satr böş bölsa true qaytaradi."
          },
          {
            "type": "predict_output",
            "q": "Satr oxiriga belgi qöşiş (push_back):",
            "code": "string s = \"AB\";\ns.push_back('C');\ncout << s;",
            "options": [
              "Xatolik",
              "C",
              "AB C",
              "ABC"
            ],
            "answer": 3,
            "explanation": "push_back satr oxiriga bitta 'C' belgisini ulaydi: 'ABC'."
          },
          {
            "type": "concept",
            "q": "C++ da 'std::string' sinfining C char massividan asosiy afzalligi nima?",
            "code": "#include <string>\nstd::string s = \"Salom\";",
            "options": [
              "Xotirani avtomatik boşqaradi (kerak bölsa özi kattalaşadi), xavfsiz va qulay metodlarga ega",
              "Faqat bitta belgi saqlay oladi",
              "Massivlarga qaraganda 100 baravar sekin işlaydi",
              "Heç qanday afzalligi yöq, ikkalasi bir xil"
            ],
            "answer": 0,
            "explanation": "std::string dinamik ölçamga ega bölib, bufer tölib ketişidan saqlaydi, xotirani özi boşqaradi va boy operatorlar (+, ==, <) töplamiga ega."
          },
          {
            "type": "predict_output",
            "q": "C++ dasturi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s1 = \"Toshkent\";\n    string s2 = s1.substr(0, 4);\n    cout << s2;\n    return 0;\n}",
            "options": [
              "Tosh",
              "Toshk",
              "kent",
              "shke"
            ],
            "answer": 0,
            "explanation": "substr(0, 4) 0-indeksdan boşlab 4 ta belgini qirqib oladi. Natija: 'Tosh'."
          },
          {
            "type": "predict_output",
            "q": "Satrlarni birlaştiriş kodi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string a = \"Hello\";\n    string b = \"World\";\n    string c = a + \" \" + b;\n    cout << c.length();\n    return 0;\n}",
            "options": [
              "11",
              "10",
              "12",
              "5"
            ],
            "answer": 0,
            "explanation": "c = 'Hello World'. Belgilar soni: 5 ('Hello') + 1 (' ') + 5 ('World') = 11 ta."
          },
          {
            "type": "concept",
            "q": "C++ da probel (böş joy) bilan birga kiritilgan butun satrni öqiş uçun nima işlatiladi?",
            "code": "string line;\ngetline(cin, line);",
            "options": [
              "getline(cin, line)",
              "cin >> line",
              "cin.get(line)",
              "scanf(line)"
            ],
            "answer": 0,
            "explanation": "cin >> line faqat birinçi probelgaça bölgan sözni öqiydi. Butun qatorni probellari bilan birga öqiş uçun getline(cin, line) işlatiladi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"Samarqand\";\n    cout << (s.find(\"mar\") != string::npos ? \"Topildi\" : \"Yo'q\");\n    return 0;\n}",
            "options": [
              "Topildi",
              "Yo'q",
              "3",
              "Xatolik beradi"
            ],
            "answer": 0,
            "explanation": "'Samarqand' içida 'mar' mavjud (2-indeksdan boşlanadi). Şuning uçun find() string::npos qaytarmaydi va 'Topildi' çiqadi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"abcde\";\n    s.pop_back();\n    s.push_back('z');\n    cout << s;\n    return 0;\n}",
            "options": [
              "abcdz",
              "abcde",
              "abcd",
              "abcz"
            ],
            "answer": 0,
            "explanation": "pop_back() oxirgi 'e' ni olib taşlaydi ('abcd'). push_back('z') esa oxiriga 'z' qöşadi ('abcdz')."
          },
          {
            "type": "concept",
            "q": "C++ 'std::string' obyektining s[i] va s.at(i) murojaatlari orasidagi farq nima?",
            "code": "s[10];\ns.at(10);",
            "options": [
              "s.at(i) indeks çegarasini tekşiradi va oşib ketsa std::out_of_range istisnosi (exception) beradi, s[i] esa tekşirmaydi",
              "s[i] sekinroq işlaydi",
              "s.at(i) faqat belgining ASCII kodini qaytaradi",
              "Heç qanday farqi yöq"
            ],
            "answer": 0,
            "explanation": "s.at(i) xavfsiz murojaat bölib, indeks satr uzunligidan çiqib ketgan taqdirda istisno (exception) taşlaydi. s[i] esa tez işlaydi, ammo çegara tekşirmaydi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"KIUT\";\n    for (char &c : s) {\n        c = tolower(c);\n    }\n    cout << s;\n    return 0;\n}",
            "options": [
              "kiut",
              "KIUT",
              "Kiut",
              "K"
            ],
            "answer": 0,
            "explanation": "Range-based for sikli havola (&c) orqali satrning har bir harfini tolower yordamida kiçik harfga özgartiradi: 'kiut'."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"Buxoro\";\n    s.replace(0, 3, \"Nav\");\n    cout << s;\n    return 0;\n}",
            "options": [
              "Navoro",
              "NavBuxoro",
              "BuxNav",
              "Nav"
            ],
            "answer": 0,
            "explanation": "replace(0, 3, \\\"Nav\\\") 0-indeksdan boşlab dastlabki 3 ta belgini ('Bux') 'Nav' bilan almaştiradi: 'Navoro'."
          },
          {
            "type": "concept",
            "q": "C++ 'std::string' obyektini C uslubidagi 'const char*' körsatkiçiga aylantiriş uçun qaysi metod işlatiladi?",
            "code": "string s = \"test\";\nconst char *cstr = s.c_str();",
            "options": [
              ".c_str()",
              ".to_char()",
              ".char_array()",
              ".pointer()"
            ],
            "answer": 0,
            "explanation": "Eski C kutubxonalari bilan moslikni ta'minlaş uçun string sinfida null-terminator bilan tugovçi körsatkiçni qaytaruvçi .c_str() (yoki .data()) metodi mavjud."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "Taqqoslaş: C dagi char[] va C++ dagi std::string ning eng katta afzalligi nima?",
            "options": [
              "std::string xotirani avtomatik boşqaradi va kengaytiradi, char[] da esa bufer tölib ketiş xavfi bor",
              "std::string xotira olmaydi",
              "Farqi yöq",
              "char[] zamonaviyroq"
            ],
            "answer": 0,
            "explanation": "std::string dinamik kengayadi va xotirani özi boşqaradi, C-satrlarda esa xotira çegarasini dasturçi qat'iy nazorat qilişi şart.",
            "code": "// std::string dinamik ösadi, xotirani özi boşqaradi"
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: Satr matnini soliştiriş ikkala tilda qanday yoziladi?",
            "options": [
              "Ikkalasida ham strcmp",
              "Ikkalasida ham s1 == s2",
              "C++ da: s1 == s2, C tilida: strcmp(s1, s2) == 0",
              "C da s1 = s2"
            ],
            "answer": 2,
            "explanation": "C++ da == operatori satr matnini soliştiradi, C tilida esa faqat strcmp() funksiyasi işlatiladi.",
            "code": "// C: strcmp(s1, s2) == 0\n// C++: s1 == s2"
          },
          {
            "type": "multiple_choice",
            "q": "C++ satrini C tilidagi funksiyaga (masalan printf(\"%s\")) qanday uzatiladi?",
            "code": "string s = \"Test\";\nprintf(\"%s\", ___);",
            "options": [
              "s",
              "s.c_str()",
              "*s",
              "&s"
            ],
            "answer": 1,
            "explanation": "printf %s formati uçun const char* talab qiladi, şuning uçun s.c_str() yozilişi şart."
          },
          {
            "type": "predict_output",
            "q": "C da gets() funksiyasi nega taqiqlangan va C++ da uning örniga nima işlatiladi?",
            "options": [
              "gets() sekin işlaydi",
              "Faqat Linux da taqiqlangan",
              "Farqi yöq",
              "gets() bufer çegarasini tekşirmaydi va xavfli, C++ da getline() işlatiladi"
            ],
            "answer": 3,
            "explanation": "gets() bufer overflow sababli C11 da standartdan butunlay olib taşlangan, örniga fgets() yoki C++ da getline() işlatiladi.",
            "code": "// C: fgets(buf, sizeof(buf), stdin)\n// C++: getline(cin, s)"
          },
          {
            "type": "multiple_choice",
            "q": "Uzunlikni ölçaş: strlen(s) va s.length() tezlik farqi:",
            "options": [
              "s.length() sekinroq",
              "Ikkisi teng",
              "s.length() O(1) vaqt oladi (çunki hajmni saqlab turadi), strlen(s) esa '\\0' gaça O(n) aylanadi",
              "strlen O(1) işlaydi"
            ],
            "answer": 2,
            "explanation": "std::string öz uzunligini özgaruvçida saqlab turadi (O(1)), C-satr esa har safar oxirgi belgini qidirib çiqadi (O(n)).",
            "code": "// strlen(s) -> O(N) belgini sanaydi\n// s.length() -> O(1) tayyor saqlanadi"
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham belgini özgartiriş:",
            "code": "char s1[] = \"Salom\";\ns1[0] = 'K';\n// s1 ning qiymati nima böladi?",
            "options": [
              "Kalom",
              "K",
              "Salom",
              "Xatolik"
            ],
            "answer": 0,
            "explanation": "Massiv körinişidagi satrning birinçi belgisi 'K' ga özgarib 'Kalom' böladi."
          },
          {
            "type": "multiple_choice",
            "q": "const char* str = \"Test\"; satr literali xotiraning qaysi qismida saqlanadi?",
            "options": [
              "Heapda",
              "Keşda",
              "Stekda",
              "Faqat öqiş uçun möljallangan matn segmentida (Read-Only Data Section)"
            ],
            "answer": 3,
            "explanation": "Satr literallari read-only xotirada saqlanadi, şuning uçun uning belgilarini özgartirişga uriniş crash beradi.",
            "code": "const char *str = \"Read Only\"; // .rodata (Read Only Data)"
          },
          {
            "type": "predict_output",
            "q": "Satr metodlari ketma-ketligi natijasi qanday böladi?",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"Dasturlash\";\n    s.replace(0, 6, \"Web\");\n    cout << s;\n    return 0;\n}",
            "options": [
              "DasturWeb",
              "Weblash",
              "WebDasturlash",
              "Web"
            ],
            "answer": 1,
            "explanation": "s.replace(0, 6, \"Web\") boşidagi 6 ta belgini (Dastur) Web ga almaştiradi: Weblash."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida satrni butun songa aylantiriş funksiyasi qaysi (<stdlib.h>)?",
            "options": [
              "atoi(str)",
              "stoi(str)",
              "int(str)",
              "to_int(str)"
            ],
            "answer": 0,
            "explanation": "C tilida atoi (ASCII to Integer), C++ da esa std::stoi funksiyasi işlatiladi.",
            "code": "int n = atoi(\"1234\"); // 1234 butun soni"
          },
          {
            "type": "predict_output",
            "q": "C++ da sonni satrga aylantiriş funksiyasi:",
            "code": "int son = 123;\nstring s = to_string(son);\ncout << s + \"4\";",
            "options": [
              "127",
              "123",
              "1234",
              "Xatolik"
            ],
            "answer": 2,
            "explanation": "std::to_string(123) \"123\" satrini hosil qiladi, unga \"4\" qöşilsa \"1234\" böladi."
          },
          {
            "type": "dual_diff",
            "q": "Satrlarni taqqoslaş C va C++ tillarida qanday bajariladi?",
            "code": "// C:\nif (strcmp(s1, s2) == 0)\n\n// C++:\nif (s1 == s2)",
            "options": [
              "C da strcmp() funksiyasi işlatiladi, C++ da esa '==' operatori satr obyektlari uçun qayta yuklangan (overload)",
              "C da '==' işlatiladi, C++ da strcmp() majburiy",
              "Har ikki tilda ham faqat '==' operatori işlaydi",
              "Satrlarni umuman taqqoslab bölmaydi"
            ],
            "answer": 0,
            "explanation": "C tilida char massivlarini '==' bilan taqqoslasangiz, satr qiymatlari emas, ularning xotira manzillari soliştiriladi (şuning uçun strcmp şart). C++ ning std::string sinfida esa '==' operatori belgilar tengligini tekşiradi."
          },
          {
            "type": "dual_diff",
            "q": "Satrlarni birlaştiriş (konkatenatsiya) C va C++ da qanday farq qiladi?",
            "code": "// C:\nstrcat(dest, src);\n\n// C++:\ns = s1 + s2;",
            "options": [
              "C da xavfsizlik va bufer hajmini hisobga olib strcat/strncat işlatiladi, C++ da esa '+' operatori avtomatik xotira kengaytiradi",
              "C++ da satrlarni birlaştiriş mumkin emas",
              "C da '+' operatori satrlar uçun işlaydi",
              "Heç qanday farqi yöq"
            ],
            "answer": 0,
            "explanation": "C tilida strcat() işlatilganda qabul qiluvçi massiv yetarliça katta bölmasa xotira buziladi. C++ da '+' operatori yangi dinamik xotirani özi xavfsiz boşqaradi."
          },
          {
            "type": "predict_output",
            "q": "C va C++ da harflar registrini özgartiriş natijasi nima böladi?",
            "code": "char ch = 'M';\nprintf(\"%c\", ch + ('a' - 'A'));",
            "options": [
              "m",
              "M",
              "n",
              "N"
            ],
            "answer": 0,
            "explanation": "('a' - 'A') farqi 32 ga teng. Katta harf kodiga 32 qöşilsa uning kiçik körinişi 'm' hosil böladi."
          },
          {
            "type": "concept",
            "q": "Satr uzunligini aniqlaş tezligi (Time Complexity) C va C++ da qanday farqlanadi?",
            "code": "size_t len1 = strlen(c_str);\nsize_t len2 = cpp_str.length();",
            "options": [
              "strlen O(N) vaqt oladi (null-terminatorgaça sanaydi); std::string.length() esa O(1) vaqt oladi (uzunlik saqlab boriladi)",
              "Har ikkalasi ham O(N) vaqt oladi",
              "strlen tezroq O(1), length() esa O(N)",
              "Har ikkalasi ham O(N^2) vaqt oladi"
            ],
            "answer": 0,
            "explanation": "strlen() satrning oxiridagi '\\0' belgisigaça bittalab sanab çiqadi O(N). C++ ning std::string sinfi esa uzunlikni alohida a'zoda saqlagani uçun O(1) konstant vaqtda javob beradi."
          },
          {
            "type": "predict_output",
            "q": "Koddagi amallar natijasi ekranga nima çiqaradi?",
            "code": "char s[] = \"Algoritm\";\nprintf(\"%c%c\", s[0], s[strlen(s) - 1]);",
            "options": [
              "Am",
              "Al",
              "At",
              "Ag"
            ],
            "answer": 0,
            "explanation": "s[0] - birinçi belgi 'A'. strlen(s) = 8, s[7] esa oxirgi belgi 'm'. Natija: 'Am'."
          },
          {
            "type": "concept",
            "q": "C-style satr literali (masalan \"Salom\") xotiraning qaysi qismida saqlanadi?",
            "code": "char *p = \"Salom\";\n// p[0] = 'X'; // Xato!",
            "options": [
              "Faqat öqiş uçun möljallangan (Read-Only) doimiy ma'lumotlar sohasida",
              "Stekda (Stack) erkin özgartiriladigan sohada",
              "Uyumda (Heap)",
              "Faqat keş xotirada"
            ],
            "answer": 0,
            "explanation": "Qöştirnoqdagi satr literallari kompilyator tomonidan doimiy xotirada (read-only data segment) joylaştiriladi. Ularni körsatkiç orqali özgartirişga uriniş segmentation fault beradi."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "char s[] = \"2026\";\nint val = 0;\nfor (int i = 0; i < 4; i++) {\n    val = val * 10 + (s[i] - '0');\n}\nprintf(\"%d\", val + 4);",
            "options": [
              "2030",
              "2026",
              "20264",
              "14"
            ],
            "answer": 0,
            "explanation": "Satr siklda töliq butun songa (2026) aylantirildi (atoi kabi). 2026 + 4 = 2030."
          },
          {
            "type": "dual_diff",
            "q": "Quyidagi qaysi satr kiritiş usuli bufer tölib ketiş xavfi (Buffer Overflow) sababli zamonaviy C va C++ da butunlay man etilgan?",
            "code": "gets(str);",
            "options": [
              "gets() funksiyasi",
              "fgets() funksiyasi",
              "getline() funksiyasi",
              "scanf_s() funksiyasi"
            ],
            "answer": 0,
            "explanation": "gets() qabul qiluvçi massiv ölçamini bilmagani sababli C11 standartidan boşlab tildan butunlay olib taşlangan va uning örniga fgets() işlatilişi majburiy qilingan."
          },
          {
            "type": "predict_output",
            "q": "Dastur qismi ekranga nima çiqaradi?",
            "code": "char s[] = \"AbCdEf\";\nint count = 0;\nfor (int i = 0; s[i] != '\\0'; i++) {\n    if (s[i] >= 'A' && s[i] <= 'Z') count++;\n}\nprintf(\"%d\", count);",
            "options": [
              "3",
              "6",
              "2",
              "4"
            ],
            "answer": 0,
            "explanation": "Katta harflar: 'A', 'C', 'E' - jami 3 ta."
          },
          {
            "type": "concept",
            "q": "C++ da 'std::string_view' (C++17) nima uçun kiritilgan?",
            "code": "void process(std::string_view sv);",
            "options": [
              "Satr nusxasini yaratmasdan (0 ta xotira ajratiş bilan) satrning xohlagan qismiga faqat öqiş uçun havola qiliş",
              "Satrni teskari ögiriş uçun",
              "Satrni faylga yoziş uçun",
              "Faqat sonli satrlar uçun"
            ],
            "answer": 0,
            "explanation": "std::string_view satr xotirasiga yengil körsatkiç va ölçam juftligi bölib, har qanday satrni nusxalaşsiz juda tez uzatiş imkonini beradi."
          }
        ]
      }
    },
    {
      "id": 16,
      "moduleId": "module_16",
      "title": "16-Bosqiç: Strukturalar, enum va union",
      "desc": "struct, typedef, -> operatori, strukturalar massivi, enum va union.",
      "icon": "🧱",
      "requiredXp": 970,
      "questions": {
        "c": [
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "14",
              "7",
              "13",
              "Kompilyatsiya xatosi"
            ],
            "answer": 0,
            "explanation": "`q->a = 10` asl `p` ni özgartiradi: 10 + 4 = 14.",
            "code": "typedef struct { int a, b; } P;\nint main() {\n    P p = {3, 4};\n    P *q = &p;\n    q->a = 10;\n    printf(\"%d\", p.a + p.b);\n    return 0;\n}"
          },
          {
            "type": "multiple_choice",
            "q": "C tilida struktura turidagi özgaruvçini `typedef` siz qanday e'lon qilinadi?",
            "options": [
              "struct Talaba t;",
              "Talaba t;",
              "new Talaba t;",
              "class Talaba t;"
            ],
            "answer": 0,
            "explanation": "C da `typedef` bölmasa, tur nomi `struct Talaba` deb töliq yoziladi.",
            "code": "struct Talaba { int yosh; };"
          },
          {
            "type": "debug",
            "q": "Bu kodda qanday xato bor?",
            "options": [
              "Struktura e'lonidan keyin ; yöq",
              "x, y bir qatorda e'lon qilinmaydi",
              "main da struct sözi ortiqça",
              "Xato yöq"
            ],
            "answer": 0,
            "explanation": "Struktura e'loni `};` bilan tugaşi şart.",
            "code": "struct Nuqta {\n    int x, y;\n}\nint main() { struct Nuqta n; return 0; }"
          },
          {
            "type": "debug",
            "q": "Satr maydoniga qiymat berişning töğri usuli qaysi?",
            "options": [
              "strcpy(t.ism, \"Ali\");",
              "t.ism = \"Ali\";",
              "t->ism = \"Ali\";",
              "*t.ism = \"Ali\";"
            ],
            "answer": 0,
            "explanation": "C da massivga `=` bilan satr berib bölmaydi — `strcpy` kerak.",
            "code": "struct T { char ism[20]; } t;"
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "0 11",
              "1 11",
              "0 2",
              "0 10"
            ],
            "answer": 0,
            "explanation": "A = 0, B = 10, C = 11.",
            "code": "enum { A, B = 10, C };\nint main() {\n    printf(\"%d %d\", A, C);\n    return 0;\n}"
          },
          {
            "type": "concept",
            "q": "`union` ning hajmi qanday aniqlanadi?",
            "options": [
              "Eng katta maydon hajmiga teng (tekislaş bilan)",
              "Barça maydonlar yiğindisiga teng",
              "Doim 8 bayt",
              "Eng kiçik maydon hajmiga teng"
            ],
            "answer": 0,
            "explanation": "Union maydonlari bitta xotira joyini böliş oladi."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "1",
              "99",
              "0",
              "Aniqlanmagan"
            ],
            "answer": 0,
            "explanation": "Struktura qiymat böyiça uzatildi — funksiya nusxani özgartirdi, asl `a.x` 1 bölib qoldi.",
            "code": "typedef struct { int x; } N;\nvoid f(N n) { n.x = 99; }\nint main() {\n    N a = {1};\n    f(a);\n    printf(\"%d\", a.x);\n    return 0;\n}"
          },
          {
            "type": "multiple_choice",
            "q": "`p` struktura körsatkiçi bölsa, `p->x` qaysi yozuvga teng?",
            "options": [
              "(*p).x",
              "*p.x",
              "&p.x",
              "p.x"
            ],
            "answer": 0,
            "explanation": "`->` — körsatkiçni oçib (`*p`), maydonga (`.x`) murojaat qiliş."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "B",
              "A",
              "C",
              "95"
            ],
            "answer": 0,
            "explanation": "Eng katta ball 95 — \"B\" da.",
            "code": "typedef struct { char nom[10]; int ball; } T;\nint main() {\n    T g[3] = {{\"A\", 70}, {\"B\", 95}, {\"C\", 80}};\n    int k = 0;\n    for (int i = 1; i < 3; i++)\n        if (g[i].ball > g[k].ball) k = i;\n    printf(\"%s\", g[k].nom);\n    return 0;\n}"
          },
          {
            "type": "concept",
            "q": "C99 da strukturani nomli maydonlar bilan boşlaş qanday yoziladi?",
            "options": [
              "T t = { .yosh = 19, .ball = 90 };",
              "T t = { yosh: 19, ball: 90 };",
              "T t(yosh = 19, ball = 90);",
              "T t = [19, 90];"
            ],
            "answer": 0,
            "explanation": "C99 dagi designated initializer: `.maydon = qiymat`."
          }
        ],
        "cpp": [
          {
            "type": "multiple_choice",
            "q": "C++ da struktura özgaruvçisini e'lon qilişda `struct` sözi kerakmi?",
            "options": [
              "Yöq: Talaba t; yetarli",
              "Ha, doim şart",
              "Faqat global özgaruvçilar uçun",
              "Faqat massivlar uçun"
            ],
            "answer": 0,
            "explanation": "C++ da struktura nomi töğridan-töğri tur nomi böladi.",
            "code": "struct Talaba { string ism; };"
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "56",
              "66",
              "55",
              "65"
            ],
            "answer": 0,
            "explanation": "`b` — `a` ning nusxasi. a.x = 5, b.x = 6.",
            "code": "struct S { int x = 5; };\nint main() {\n    S a;\n    S b = a;\n    b.x++;\n    cout << a.x << b.x;\n}"
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "14",
              "7",
              "0",
              "Kompilyatsiya xatosi"
            ],
            "answer": 0,
            "explanation": "Havola orqali uzatilgan — asl obyekt özgaradi: 14.",
            "code": "struct P { int v; };\nvoid f(P &p) { p.v *= 2; }\nint main() {\n    P a{7};\n    f(a);\n    cout << a.v;\n}"
          },
          {
            "type": "concept",
            "q": "C++ da `struct` va `class` ning asosiy farqi nimada?",
            "options": [
              "struct da a'zolar standart holda public, class da private",
              "struct da metod bölmaydi",
              "class meros ololmaydi",
              "Heç qanday farq yöq"
            ],
            "answer": 0,
            "explanation": "Yagona farq — standart kiriş huquqi (va standart meros turi)."
          },
          {
            "type": "multiple_choice",
            "q": "`enum class Rang { QIZIL, KOK };` qiymatiga töğri murojaat:",
            "options": [
              "Rang::QIZIL",
              "QIZIL",
              "Rang.QIZIL",
              "enum::QIZIL"
            ],
            "answer": 0,
            "explanation": "`enum class` nomlari faqat tur nomi bilan yoziladi."
          },
          {
            "type": "debug",
            "q": "Bu qator nima uçun xato?",
            "options": [
              "enum class int ga öz-özidan aylanmaydi — static_cast<int> kerak",
              "Kun::SESH mavjud emas",
              "enum class da qiymat bölmaydi",
              "Xato yöq"
            ],
            "answer": 0,
            "explanation": "`int n = static_cast<int>(Kun::SESH);` deb yoziş kerak.",
            "code": "enum class Kun { DUSH, SESH };\nint n = Kun::SESH;"
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "170",
              "90",
              "80",
              "2"
            ],
            "answer": 0,
            "explanation": "80 + 90 = 170.",
            "code": "struct T { string ism; int ball; };\nint main() {\n    T g[] = {{\"Ali\", 80}, {\"Vali\", 90}};\n    int s = 0;\n    for (const T &t : g) s += t.ball;\n    cout << s;\n}"
          },
          {
            "type": "concept",
            "q": "Katta strukturani funksiyaga özgartirmasdan uzatişning eng yaxşi usuli:",
            "options": [
              "const T &",
              "T (qiymat böyiça)",
              "T *",
              "T &&"
            ],
            "answer": 0,
            "explanation": "`const &` nusxa olmaydi va özgartirişdan himoya qiladi."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "4",
              "5",
              "1",
              "8"
            ],
            "answer": 0,
            "explanation": "Union hajmi eng katta maydonga (int — 4 bayt) teng.",
            "code": "union U { int i; char c; };\nint main() {\n    cout << sizeof(U);\n}"
          },
          {
            "type": "multiple_choice",
            "q": "C++ strukturasi içida nima bölişi mumkin?",
            "options": [
              "Maydonlar, metodlar va konstruktorlar",
              "Faqat maydonlar",
              "Faqat int maydonlar",
              "Faqat static maydonlar"
            ],
            "answer": 0,
            "explanation": "C++ da struct — deyarli klassning özi."
          }
        ],
        "dual": [
          {
            "type": "dual_diff",
            "q": "Satr maydoniga qiymat beriş: C va C++ farqi",
            "options": [
              "C da strcpy, C++ string da oddiy = işlaydi",
              "Ikkalasida ham = işlaydi",
              "Ikkalasida ham strcpy kerak",
              "C++ da satr maydoni bölmaydi"
            ],
            "answer": 0,
            "explanation": "C massivlariga `=` bilan satr berib bölmaydi, `std::string` esa bunga ruxsat beradi.",
            "code": "// C:   char ism[20];  strcpy(t.ism, \"Ali\");\n// C++: string ism;    t.ism = \"Ali\";"
          },
          {
            "type": "dual_diff",
            "q": "Struktura özgaruvçisini e'lon qiliş",
            "options": [
              "C: struct Talaba t;  C++: Talaba t;",
              "Ikkalasida: Talaba t;",
              "Ikkalasida: struct t;",
              "C: Talaba t;  C++: struct Talaba t;"
            ],
            "answer": 0,
            "explanation": "C da `typedef` bölmasa `struct` sözi şart, C++ da esa yöq.",
            "code": "struct Talaba { int yosh; };"
          },
          {
            "type": "dual_diff",
            "q": "Funksiya strukturani özgartirişi uçun nima uzatiladi?",
            "options": [
              "C: körsatkiç (T *p, f(&t));  C++: havola ham bölişi mumkin (T &p, f(t))",
              "Ikkalasida faqat qiymat",
              "C da havola, C++ da körsatkiç",
              "Ikkalasida faqat global özgaruvçi"
            ],
            "answer": 0,
            "explanation": "C da havola yöq, şuning uçun manzil uzatiladi."
          },
          {
            "type": "multiple_choice",
            "q": "`typedef struct { ... } Nuqta;` nima qiladi?",
            "options": [
              "Nomsiz strukturaga Nuqta degan qisqa nom beradi",
              "Yangi özgaruvçi yaratadi",
              "Strukturani öçiradi",
              "Faqat C++ da işlaydi"
            ],
            "answer": 0,
            "explanation": "Endi C da ham `Nuqta n;` yoziş mumkin."
          },
          {
            "type": "dual_diff",
            "q": "enum farqi",
            "options": [
              "C++ enum class uçun static_cast<int>(Rang::QIZIL) kerak",
              "Ikkalasida int x = QIZIL;",
              "C++ da enum yöq",
              "C da enum class bor"
            ],
            "answer": 0,
            "explanation": "`enum class` qat'iy turli, C enum esa oddiy int.",
            "code": "// C:   enum Rang { QIZIL };      int x = QIZIL;\n// C++: enum class Rang { QIZIL };  int x = ???;"
          },
          {
            "type": "concept",
            "q": "`p->x` va `(*p).x` haqida töğri gap:",
            "options": [
              "Ikkala tilda ham bir xil ma'noda",
              "Faqat C++ da işlaydi",
              "Faqat C da işlaydi",
              "Ular har xil natija beradi"
            ],
            "answer": 0,
            "explanation": "`->` C va C++ da bir xil."
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham kod nima çiqaradi?",
            "options": [
              "12",
              "9",
              "6",
              "8"
            ],
            "answer": 0,
            "explanation": "Tekislaş (padding): 4 + 1 (+3) + 4 = 12.",
            "code": "struct S { int a; char b; int c; };\n// sizeof(int) == 4\nprintf(\"%zu\", sizeof(struct S));   // C++: cout << sizeof(S);"
          },
          {
            "type": "dual_diff",
            "q": "C++ strukturasi C strukturasidan nimasi bilan boy?",
            "options": [
              "Metodlar, konstruktorlar va kiriş huquqlari (private/public) bölişi mumkin",
              "Faqat köproq maydon siğadi",
              "Heç narsasi bilan",
              "Faqat enum saqlaydi"
            ],
            "answer": 0,
            "explanation": "C++ da struct klass imkoniyatlariga ega."
          },
          {
            "type": "concept",
            "q": "Tegli union (tagged union) nima?",
            "options": [
              "Qaysi maydon faolligini bildiruvçi enum + union juftligi",
              "Faqat bitta maydonli union",
              "Nomli union",
              "Massivli union"
            ],
            "answer": 0,
            "explanation": "Teg (enum) union içida hozir qaysi ma'lumot borligini aytadi."
          },
          {
            "type": "dual_diff",
            "q": "Strukturalar massivini aylanib çiqiş",
            "options": [
              "C++ da range-for bilan nusxasiz yuriş mumkin",
              "C da ham range-for bor",
              "C++ da indeks bilan yurib bölmaydi",
              "Ikkalasi ham xato"
            ],
            "answer": 0,
            "explanation": "Range-for C++11 dan beri bor, C da faqat indeksli sikl.",
            "code": "// C:   for (int i = 0; i < n; i++) g[i].ball\n// C++: for (const T &t : g) t.ball"
          }
        ]
      }
    },
    {
      "id": 17,
      "moduleId": "module_17",
      "title": "17-Bosqiç: Dinamik xotira",
      "desc": "malloc, calloc, realloc, free, new/delete, vector, xotira oqişi.",
      "icon": "🧠",
      "requiredXp": 1040,
      "questions": {
        "c": [
          {
            "type": "multiple_choice",
            "q": "`malloc` qaysi sarlavha faylida e'lon qilingan?",
            "options": [
              "<stdlib.h>",
              "<stdio.h>",
              "<string.h>",
              "<math.h>"
            ],
            "answer": 0,
            "explanation": "malloc, calloc, realloc va free — `<stdlib.h>` da."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "12",
              "6",
              "246",
              "Aniqlanmagan"
            ],
            "answer": 0,
            "explanation": "2 + 4 + 6 = 12.",
            "code": "int *a = malloc(3 * sizeof(int));\na[0] = 2; a[1] = 4; a[2] = 6;\nint s = 0;\nfor (int i = 0; i < 3; i++) s += a[i];\nprintf(\"%d\", s);\nfree(a);"
          },
          {
            "type": "concept",
            "q": "`malloc` xotira ajrata olmasa nima qaytaradi?",
            "options": [
              "NULL",
              "0 baytli blok",
              "-1",
              "Dasturni töxtatadi"
            ],
            "answer": 0,
            "explanation": "Natijani doim `NULL` bilan tekşiriş kerak."
          },
          {
            "type": "multiple_choice",
            "q": "`calloc(5, sizeof(int))` va `malloc(5 * sizeof(int))` farqi:",
            "options": [
              "calloc xotirani 0 bilan töldiradi",
              "malloc 0 bilan töldiradi",
              "calloc 5 bayt ajratadi",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "malloc dagi qiymatlar tasodifiy, calloc dagi — nol."
          },
          {
            "type": "debug",
            "q": "Bu kodda qanday xato bor?",
            "options": [
              "10 ta int emas, 10 bayt ajratilgan — sizeof(int) ga köpaytiriş kerak",
              "malloc 10 dan katta bölmaydi",
              "a[i] = i notöğri",
              "Xato yöq"
            ],
            "answer": 0,
            "explanation": "Töğrisi: `malloc(10 * sizeof(int))`.",
            "code": "int *a = malloc(10);\nfor (int i = 0; i < 10; i++) a[i] = i;"
          },
          {
            "type": "debug",
            "q": "Bu kodda qanday xavf bor?",
            "options": [
              "realloc NULL qaytarsa, eski xotira manzili yöqoladi (oqiş)",
              "realloc kiçraytirib bölmaydi",
              "realloc ma'lumotni öçiradi",
              "Xavf yöq"
            ],
            "answer": 0,
            "explanation": "Natijani avval vaqtinçalik özgaruvçiga olib, keyin tekşiriş kerak.",
            "code": "p = realloc(p, 1000 * sizeof(int));"
          },
          {
            "type": "concept",
            "q": "Xotira oqişi (memory leak) nima?",
            "options": [
              "Ajratilgan xotira free qilinmasdan unga yöl yöqolişi",
              "Stek töliq tölişi",
              "Massiv çegarasidan çiqiş",
              "Fayl yopilmasligi"
            ],
            "answer": 0,
            "explanation": "Bunday xotira dastur tugagunça band qoladi."
          },
          {
            "type": "debug",
            "q": "`free(p);` dan keyin `p` bilan nima qiliş tavsiya etiladi?",
            "options": [
              "p = NULL; qiliş",
              "*p = 0; qiliş",
              "Yana free(p) qiliş",
              "Heç narsa"
            ],
            "answer": 0,
            "explanation": "Osilib qolgan körsatkiçdan himoya: `p = NULL`."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "0 5",
              "5 5",
              "0 0",
              "Tasodifiy"
            ],
            "answer": 0,
            "explanation": "calloc nol beradi: a[0] = 0, a[2] = 0 + 5.",
            "code": "int *a = calloc(3, sizeof(int));\na[2] += 5;\nprintf(\"%d %d\", a[0], a[2]);\nfree(a);"
          },
          {
            "type": "concept",
            "q": "Stek va uyum (heap) farqi:",
            "options": [
              "Stekdagi lokal özgaruvçilar avtomatik tozalanadi, heap xotirasi qölda qaytariladi",
              "Heap avtomatik tozalanadi",
              "Stek faqat global özgaruvçilar uçun",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "Heap xotirasining umri free çaqirilgunça davom etadi."
          }
        ],
        "cpp": [
          {
            "type": "multiple_choice",
            "q": "`int *p = new int[5];` bilan olingan xotira qanday qaytariladi?",
            "options": [
              "delete[] p;",
              "delete p;",
              "free(p);",
              "p.clear();"
            ],
            "answer": 0,
            "explanation": "new[] ↔ delete[]."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "4 16",
              "4 9",
              "3 16",
              "16 4"
            ],
            "answer": 0,
            "explanation": "4 ta element: 1, 4, 9, 16; v[3] = 16.",
            "code": "vector<int> v;\nfor (int i = 1; i <= 4; i++) v.push_back(i * i);\ncout << v.size() << \" \" << v[3];"
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "10",
              "7",
              "3",
              "Manzil"
            ],
            "answer": 0,
            "explanation": "`new int(7)` — 7 qiymatli bitta int.",
            "code": "int *p = new int(7);\n*p += 3;\ncout << *p;\ndelete p;"
          },
          {
            "type": "concept",
            "q": "`new int[5]()` va `new int[5]` farqi:",
            "options": [
              "() bölsa elementlar 0 bilan boşlanadi",
              "() bölsa 6 ta element",
              "Farqi yöq",
              "() — xato"
            ],
            "answer": 0,
            "explanation": "Qavslar qiymat bilan boşlaşni (value-initialization) bildiradi."
          },
          {
            "type": "multiple_choice",
            "q": "Qaysi aqlli körsatkiç xotirani avtomatik qaytaradi va nusxalanmaydi?",
            "options": [
              "unique_ptr",
              "int*",
              "void*",
              "nullptr"
            ],
            "answer": 0,
            "explanation": "`unique_ptr` doiradan çiqqanda delete ni özi çaqiradi."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "93",
              "73",
              "94",
              "63"
            ],
            "answer": 0,
            "explanation": "7 olib taşlandi, 9 qöşildi: {5, 6, 9}.",
            "code": "vector<int> v = {5, 6, 7};\nv.pop_back();\nv.push_back(9);\ncout << v.back() << v.size();"
          },
          {
            "type": "debug",
            "q": "Bu kodda qanday xato bor?",
            "options": [
              "Massiv uçun delete[] bölişi kerak",
              "new int[10] notöğri",
              "delete kerak emas",
              "Xato yöq"
            ],
            "answer": 0,
            "explanation": "new[] bilan olingan xotira delete[] bilan qaytariladi.",
            "code": "int *a = new int[10];\n// ...\ndelete a;"
          },
          {
            "type": "concept",
            "q": "`vector` ning `size()` va `capacity()` farqi:",
            "options": [
              "size — elementlar soni, capacity — ajratilgan joy",
              "Ikkalasi bir xil",
              "capacity — elementlar soni",
              "size — baytlar soni"
            ],
            "answer": 0,
            "explanation": "capacity ≥ size; joy tugasa vector kattalaşadi."
          },
          {
            "type": "multiple_choice",
            "q": "`vector` xotirasini kim qaytaradi?",
            "options": [
              "vector özi (destruktorida)",
              "Dasturçi delete[] bilan",
              "Dasturçi free bilan",
              "Heç kim — oqadi"
            ],
            "answer": 0,
            "explanation": "vector — RAII: obyekt yöq bölganda xotira qaytariladi."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "42 yöq",
              "42 bor",
              "0 yöq",
              "Kompilyatsiya xatosi"
            ],
            "answer": 0,
            "explanation": "`reset()` xotirani qaytaradi va körsatkiçni böşatadi.",
            "code": "auto p = make_unique<int>(42);\ncout << *p << \" \";\np.reset();\ncout << (p ? \"bor\" : \"yöq\");"
          }
        ],
        "dual": [
          {
            "type": "dual_diff",
            "q": "Dinamik massiv: C va C++",
            "options": [
              "C da malloc/free, C++ da new/delete[]",
              "Ikkalasida new/delete",
              "Ikkalasida malloc/free majburiy",
              "C++ da dinamik massiv yöq"
            ],
            "answer": 0,
            "explanation": "C++ da malloc ham işlaydi, lekin new/delete (yoki vector) afzal.",
            "code": "// C:   int *a = malloc(n * sizeof(int));  free(a);\n// C++: int *a = new int[n];               delete[] a;"
          },
          {
            "type": "dual_diff",
            "q": "C++ dagi `vector` ning C dagi eng yaqin muqobili:",
            "options": [
              "malloc + realloc bilan qölda boşqariladigan massiv",
              "Oddiy statik massiv",
              "union",
              "enum"
            ],
            "answer": 0,
            "explanation": "C da ösuvçi massivni realloc bilan özimiz yasaymiz."
          },
          {
            "type": "concept",
            "q": "`malloc` bilan olingan xotirani `delete` bilan qaytariş mumkinmi?",
            "options": [
              "Yöq: malloc ↔ free, new ↔ delete juftligi buzilmasligi kerak",
              "Ha, farqi yöq",
              "Faqat C da",
              "Faqat massivlar uçun"
            ],
            "answer": 0,
            "explanation": "Ajratiş va qaytariş usullarini aralaştiriş aniqlanmagan xatti-harakat."
          },
          {
            "type": "dual_diff",
            "q": "Bitta strukturani dinamik yaratiş",
            "options": [
              "new xotira ajratadi va konstruktorni çaqiradi, malloc faqat bayt ajratadi",
              "Ikkalasi bir xil",
              "malloc konstruktorni çaqiradi",
              "new faqat massiv uçun"
            ],
            "answer": 0,
            "explanation": "Şuning uçun C++ obyektlari uçun new işlatiladi.",
            "code": "// C:   T *p = malloc(sizeof(T));\n// C++: T *p = new T{...};"
          },
          {
            "type": "dual_diff",
            "q": "Xotira yetmasa nima böladi?",
            "options": [
              "C malloc NULL qaytaradi, C++ new esa bad_alloc istisnosini otadi",
              "Ikkalasi NULL qaytaradi",
              "Ikkalasi istisno otadi",
              "Ikkalasida dastur jim davom etadi"
            ],
            "answer": 0,
            "explanation": "C++ da `new (nothrow)` deb yozilsa ham nullptr qaytaradi."
          },
          {
            "type": "predict_output",
            "q": "C dagi bu kod nima çiqaradi? (C++ da vector bilan xuddi şunday)",
            "options": [
              "5 8",
              "5 5",
              "5 4",
              "4 8"
            ],
            "answer": 0,
            "explanation": "Siğim 2 → 4 → 8, elementlar 5 ta.",
            "code": "int cap = 2, n = 0;\nint *a = malloc(cap * sizeof(int));\nfor (int x = 1; x <= 5; x++) {\n    if (n == cap) { cap *= 2; a = realloc(a, cap * sizeof(int)); }\n    a[n++] = x;\n}\nprintf(\"%d %d\", n, cap);"
          },
          {
            "type": "concept",
            "q": "Osilib qolgan körsatkiç (dangling pointer) nima?",
            "options": [
              "Qaytarilgan (free/delete) xotirani körsatib turgan körsatkiç",
              "NULL körsatkiç",
              "Hali ajratilmagan körsatkiç",
              "Massiv nomi"
            ],
            "answer": 0,
            "explanation": "Unga murojaat qiliş aniqlanmagan xatti-harakat."
          },
          {
            "type": "dual_diff",
            "q": "Xotirani avtomatik qaytariş vositasi:",
            "options": [
              "C da yöq (qölda free); C++ da unique_ptr, vector, destruktorlar",
              "C da garbage collector bor",
              "Ikkalasida ham yöq",
              "C++ da faqat free"
            ],
            "answer": 0,
            "explanation": "C++ RAII tamoyili tufayli xotira obyekt bilan birga qaytariladi."
          },
          {
            "type": "multiple_choice",
            "q": "Ikki marta `free(p)` qiliş (double free) nimaga olib keladi?",
            "options": [
              "Dastur buzilişi yoki xavfsizlik zaifligi",
              "Heç narsa",
              "Xotira 2 marta böşaydi",
              "p NULL böladi"
            ],
            "answer": 0,
            "explanation": "Şuning uçun free dan keyin p = NULL qilinadi (free(NULL) xavfsiz)."
          },
          {
            "type": "dual_diff",
            "q": "Hajmni aniqlaş: C da `n * sizeof(int)`, C++ da `new int[n]` — nima uçun C++ da sizeof yozilmaydi?",
            "options": [
              "new turni biladi va hajmni özi hisoblaydi",
              "C++ da int 1 bayt",
              "sizeof C++ da yöq",
              "new doim 1 bayt ajratadi"
            ],
            "answer": 0,
            "explanation": "new — operator, u T turining hajmini özi qöyadi."
          }
        ]
      }
    },
    {
      "id": 18,
      "moduleId": "module_18",
      "title": "18-Bosqiç: Fayllar bilan işlaş",
      "desc": "fopen rejimlari, fprintf/fscanf/fgets, fstream, ikkilik fayllar, fseek.",
      "icon": "📁",
      "requiredXp": 1110,
      "questions": {
        "c": [
          {
            "type": "multiple_choice",
            "q": "Faylni öqiş uçun qaysi rejim işlatiladi?",
            "options": [
              "r",
              "w",
              "a",
              "x"
            ],
            "answer": 0,
            "explanation": "\"r\" — read (öqiş).",
            "code": "FILE *f = fopen(\"a.txt\", \"___\");"
          },
          {
            "type": "concept",
            "q": "`\"w\"` rejimida mavjud fayl oçilsa nima böladi?",
            "options": [
              "Eski mazmuni öçirilib, fayl böş holda oçiladi",
              "Oxiriga qöşiladi",
              "Xato beradi",
              "Faqat öqiş mumkin"
            ],
            "answer": 0,
            "explanation": "Qöşiş uçun \"a\" kerak."
          },
          {
            "type": "debug",
            "q": "Bu kodda nima yetişmaydi?",
            "options": [
              "f == NULL tekşiruvi",
              "fclose oldin çaqirilişi",
              "& belgisi ortiqça",
              "Heç narsa"
            ],
            "answer": 0,
            "explanation": "Fayl oçilmasa f = NULL va fscanf dasturni yiqitadi.",
            "code": "FILE *f = fopen(\"data.txt\", \"r\");\nfscanf(f, \"%d\", &n);"
          },
          {
            "type": "multiple_choice",
            "q": "Faylga formatlangan matn yozadigan funksiya:",
            "options": [
              "fprintf",
              "printf",
              "fscanf",
              "fopen"
            ],
            "answer": 0,
            "explanation": "fprintf(f, ...) — printf ning fayl versiyasi."
          },
          {
            "type": "predict_output",
            "q": "`fscanf` muvaffaqiyatli 2 ta qiymat öqisa nima qaytaradi?",
            "options": [
              "2",
              "1",
              "0",
              "EOF"
            ],
            "answer": 0,
            "explanation": "fscanf öqilgan qiymatlar sonini qaytaradi; fayl tugasa EOF.",
            "code": "int k = fscanf(f, \"%s %d\", ism, &ball);"
          },
          {
            "type": "concept",
            "q": "`fgets(q, 100, f)` qanday işlaydi?",
            "options": [
              "Qatorni (\\n bilan birga) köpi bilan 99 belgigaça öqiydi",
              "Faqat bitta sözni öqiydi",
              "100 ta qatorni öqiydi",
              "Faylni öçiradi"
            ],
            "answer": 0,
            "explanation": "Oxiriga '\\0' qöşadi; fayl tugasa NULL qaytaradi."
          },
          {
            "type": "multiple_choice",
            "q": "Ikkilik faylga struktura yozadigan funksiya:",
            "options": [
              "fwrite",
              "fprintf",
              "fputs",
              "fputc"
            ],
            "answer": 0,
            "explanation": "fwrite(manzil, hajm, soni, f) baytlarni bevosita yozadi."
          },
          {
            "type": "predict_output",
            "q": "Har bir yozuv 12 bayt. `fseek(f, 2 * 12, SEEK_SET)` dan keyin `fread` qaysi yozuvni öqiydi?",
            "options": [
              "3-yozuvni (indeks 2)",
              "2-yozuvni",
              "1-yozuvni",
              "Oxirgisini"
            ],
            "answer": 0,
            "explanation": "24 bayt — oldindagi 2 ta yozuv ötkazib yuborildi."
          },
          {
            "type": "debug",
            "q": "Bu sikl nima uçun oxirgi qatorni ikki marta çiqarişi mumkin?",
            "options": [
              "feof faqat öqiş muvaffaqiyatsiz bölgandan keyin rost böladi — fgets natijasini tekşiriş kerak",
              "fgets 2 marta öqiydi",
              "printf xato",
              "Bunday bölmaydi"
            ],
            "answer": 0,
            "explanation": "Töğrisi: `while (fgets(q, 100, f) != NULL)`.",
            "code": "while (!feof(f)) {\n    fgets(q, 100, f);\n    printf(\"%s\", q);\n}"
          },
          {
            "type": "multiple_choice",
            "q": "Faylni yopadigan funksiya:",
            "options": [
              "fclose",
              "fend",
              "close",
              "fstop"
            ],
            "answer": 0,
            "explanation": "fclose buferdagi ma'lumotni yozib, faylni yopadi."
          }
        ],
        "cpp": [
          {
            "type": "multiple_choice",
            "q": "Faylga yoziş uçun qaysi C++ oqim klassi işlatiladi?",
            "options": [
              "ofstream",
              "ifstream",
              "istream",
              "cin"
            ],
            "answer": 0,
            "explanation": "o — output (çiqiş), i — input (kiriş)."
          },
          {
            "type": "multiple_choice",
            "q": "Fayl oxiriga qöşiş uçun bayroq:",
            "options": [
              "ios::app",
              "ios::in",
              "ios::trunc",
              "ios::end"
            ],
            "answer": 0,
            "explanation": "app — append.",
            "code": "ofstream f(\"log.txt\", ___);"
          },
          {
            "type": "predict_output",
            "q": "Fayl \"5 7 9\" ni saqlaydi. Kod nima çiqaradi?",
            "options": [
              "21",
              "5",
              "9",
              "579"
            ],
            "answer": 0,
            "explanation": "Sikl barça sonlarni öqiydi: 5 + 7 + 9.",
            "code": "ifstream in(\"s.txt\");\nint x, s = 0;\nwhile (in >> x) s += x;\ncout << s;"
          },
          {
            "type": "concept",
            "q": "`ofstream` obyektini yopiş uçun nima qiliş kerak?",
            "options": [
              "Doiradan çiqqanda özi yopiladi (xohlasa close())",
              "Albatta fclose çaqiriş",
              "delete qiliş",
              "Heç qaçon yopilmaydi"
            ],
            "answer": 0,
            "explanation": "Destruktor faylni yopadi — RAII."
          },
          {
            "type": "multiple_choice",
            "q": "Fayldan butun qatorni öqiş:",
            "options": [
              "getline(in, qator)",
              "in >> qator",
              "in.get(qator)",
              "fgets(in, qator)"
            ],
            "answer": 0,
            "explanation": "`>>` faqat bitta sözni (probelgaça) öqiydi."
          },
          {
            "type": "debug",
            "q": "Fayl oçilganini qanday tekşiramiz?",
            "options": [
              "if (!in) { ... }",
              "if (in == NULL)",
              "if (in.size() == 0)",
              "Tekşirib bölmaydi"
            ],
            "answer": 0,
            "explanation": "Oqim xato holatida bölsa `!in` rost böladi.",
            "code": "ifstream in(\"yoq.txt\");"
          },
          {
            "type": "multiple_choice",
            "q": "Ikkilik rejimda oçiş bayroği:",
            "options": [
              "ios::binary",
              "ios::bin",
              "ios::raw",
              "ios::byte"
            ],
            "answer": 0,
            "explanation": "Masalan: `ofstream out(\"a.bin\", ios::binary);`."
          },
          {
            "type": "concept",
            "q": "`out.write(...)` qanday turdagi manzil oladi?",
            "options": [
              "const char* (reinterpret_cast bilan aylantiriladi)",
              "int*",
              "string",
              "void"
            ],
            "answer": 0,
            "explanation": "`out.write(reinterpret_cast<const char*>(&obj), sizeof obj);`."
          },
          {
            "type": "multiple_choice",
            "q": "fstream da öqiş joyini siljituvçi metod:",
            "options": [
              "seekg",
              "seekp",
              "tellp",
              "move"
            ],
            "answer": 0,
            "explanation": "g — get (öqiş), p — put (yoziş)."
          },
          {
            "type": "debug",
            "q": "Nima uçun `std::string` maydonli strukturani `write` bilan bayt-bayt yoziş notöğri?",
            "options": [
              "string içida matnga körsatkiç saqlanadi — faylga matn emas, manzil yoziladi",
              "string yozib bölmaydi",
              "write faqat int yozadi",
              "Notöğri emas"
            ],
            "answer": 0,
            "explanation": "Bunday holatda maydonlarni alohida, matn sifatida yoziş kerak."
          }
        ],
        "dual": [
          {
            "type": "dual_diff",
            "q": "Faylga yoziş: C va C++",
            "options": [
              "C++ da oqim operatori << va avtomatik yopiliş",
              "Ikkalasi bir xil sintaksis",
              "C++ da faylga yozib bölmaydi",
              "C da << işlaydi"
            ],
            "answer": 0,
            "explanation": "C++ oqimlari cout bilan bir xil işlaydi.",
            "code": "// C:   FILE *f = fopen(\"a.txt\", \"w\"); fprintf(f, \"%d\", x); fclose(f);\n// C++: ofstream f(\"a.txt\"); f << x;"
          },
          {
            "type": "dual_diff",
            "q": "Qatorni öqiş: C dagi `fgets` ning C++ muqobili:",
            "options": [
              "getline",
              "cin >>",
              "read",
              "gets"
            ],
            "answer": 0,
            "explanation": "getline qatorni \\n siz öqiydi, fgets esa \\n ni ham saqlaydi."
          },
          {
            "type": "dual_diff",
            "q": "Fayl oçilmaganini tekşiriş",
            "options": [
              "C: if (f == NULL);  C++: if (!in)",
              "Ikkalasida: if (f == NULL)",
              "Ikkalasida: if (!f.open)",
              "Tekşiriş kerak emas"
            ],
            "answer": 0,
            "explanation": "Ikkala tilda ham tekşiriş muhim."
          },
          {
            "type": "concept",
            "q": "Matnli va ikkilik fayl farqi:",
            "options": [
              "Matnli — inson öqiydigan belgilar, ikkilik — xotiradagi baytlar",
              "Ikkilik faqat 0 va 1 harflari",
              "Farqi yöq",
              "Matnli fayl kattaroq bölmaydi"
            ],
            "answer": 0,
            "explanation": "Ikkilik yoziş tez va ixçam, lekin matn muharririda öqib bölmaydi."
          },
          {
            "type": "dual_diff",
            "q": "Qöşiş rejimi",
            "options": [
              "C: \"a\"; C++: ios::app",
              "C: \"w\"; C++: ios::out",
              "C: \"r+\"; C++: ios::in",
              "C: \"x\"; C++: ios::ate"
            ],
            "answer": 0,
            "explanation": "Ikkalasi ham faylning oxiriga yozadi."
          },
          {
            "type": "dual_diff",
            "q": "Ikkilik yoziş: C `fwrite` ning C++ muqobili:",
            "options": [
              "ostream::write",
              "operator<<",
              "getline",
              "put"
            ],
            "answer": 0,
            "explanation": "`out.write(ptr, n)` — n baytni yozadi."
          },
          {
            "type": "predict_output",
            "q": "Ikkala tilda ham: \"10 20 x 30\" faylidan sonlarni öqiş sikli neçta sonni öqiydi?",
            "options": [
              "2",
              "3",
              "4",
              "0"
            ],
            "answer": 0,
            "explanation": "\"x\" son emas — öqiş töxtaydi; faqat 10 va 20 öqiladi.",
            "code": "// C:   while (fscanf(f, \"%d\", &n) == 1) k++;\n// C++: while (in >> n) k++;"
          },
          {
            "type": "dual_diff",
            "q": "Faylni yopiş",
            "options": [
              "C da fclose qölda, C++ oqimi destruktorida özi yopiladi",
              "Ikkalasida qölda",
              "Ikkalasida avtomatik",
              "C++ da yopiş mumkin emas"
            ],
            "answer": 0,
            "explanation": "C++ da RAII tufayli faylni yopiş unutilmaydi."
          },
          {
            "type": "concept",
            "q": "Fayl içida joy siljitiş:",
            "options": [
              "C: fseek; C++: seekg / seekp",
              "C: seekg; C++: fseek",
              "Ikkalasida rewind faqat",
              "Siljitib bölmaydi"
            ],
            "answer": 0,
            "explanation": "fseek(f, siljiş, SEEK_SET) ↔ in.seekg(siljiş)."
          },
          {
            "type": "dual_diff",
            "q": "Faylga yozilgan ma'lumot qaçon diskka tuşadi?",
            "options": [
              "Bufer tölganda, fflush / flush yoki yopilganda",
              "Har bir belgi darhol",
              "Faqat dastur tugaganda",
              "Heç qaçon"
            ],
            "answer": 0,
            "explanation": "Şuning uçun faylni yopiş (yoki flush) muhim."
          }
        ]
      }
    },
    {
      "id": 19,
      "moduleId": "module_19",
      "title": "19-Bosqiç: OOP — Klass va Obyekt",
      "desc": "class, obyekt, private/public, getter/setter, konstruktor, destruktor, this, static.",
      "icon": "🏛️",
      "requiredXp": 1180,
      "questions": {
        "c": [
          {
            "type": "concept",
            "q": "C tilida klass (class) bormi?",
            "options": [
              "Yöq — OOP ğoyasi struct + funksiyalar bilan taqlid qilinadi",
              "Ha, C99 dan beri",
              "Ha, faqat C11 da",
              "Ha, lekin metodsiz"
            ],
            "answer": 0,
            "explanation": "class — C++ tuşunçasi."
          },
          {
            "type": "multiple_choice",
            "q": "C da \"metod\"ni taqlid qiliş usuli:",
            "options": [
              "void hisob_deposit(Hisob *h, double s);",
              "void Hisob::deposit(double s);",
              "h.deposit(s);",
              "Hisob->deposit(s);"
            ],
            "answer": 0,
            "explanation": "Birinçi parametr sifatida strukturaga körsatkiç uzatiladi.",
            "code": "typedef struct { double balans; } Hisob;"
          },
          {
            "type": "concept",
            "q": "C strukturasida maydonni yaşiriş (private) mumkinmi?",
            "options": [
              "Töğridan-töğri yöq — istalgan kod maydonga tega oladi",
              "Ha, private kalit sözi bilan",
              "Ha, static bilan",
              "Ha, const bilan"
            ],
            "answer": 0,
            "explanation": "C da kiriş huquqlari yöq; yaşiriş faqat \"opaque pointer\" kabi usullar bilan."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "21",
              "33",
              "12",
              "11"
            ],
            "answer": 0,
            "explanation": "Har bir struktura öz `n` iga ega.",
            "code": "typedef struct { int n; } Sanagich;\nvoid bos(Sanagich *s) { s->n++; }\nint main() {\n    Sanagich a = {0}, b = {0};\n    bos(&a); bos(&a); bos(&b);\n    printf(\"%d%d\", a.n, b.n);\n}"
          },
          {
            "type": "multiple_choice",
            "q": "C da konstruktor vazifasini nima bajaradi?",
            "options": [
              "Qölda çaqiriladigan init funksiyasi",
              "Kompilyator yaratadigan maxsus funksiya",
              "main funksiyasi",
              "typedef"
            ],
            "answer": 0,
            "explanation": "Masalan `vaqt_init(&v, 9, 30);` — uni unutmaslik dasturçi zimmasida."
          },
          {
            "type": "concept",
            "q": "C++ dagi `this` ning C dagi muqobili:",
            "options": [
              "Funksiyaga aniq uzatiladigan struktura körsatkiçi (self)",
              "Global özgaruvçi",
              "static özgaruvçi",
              "Muqobili yöq"
            ],
            "answer": 0,
            "explanation": "C++ kompilyatori ham ički tomonda this ni yaşirin parametr qiladi."
          },
          {
            "type": "multiple_choice",
            "q": "C da barça \"obyektlar\" uçun umumiy hisoblagiç qanday yasaladi?",
            "options": [
              "Fayl darajasidagi static özgaruvçi bilan",
              "Struktura maydoni bilan",
              "Lokal özgaruvçi bilan",
              "Mumkin emas"
            ],
            "answer": 0,
            "explanation": "`static int jami = 0;` — C++ dagi static a'zoning muqobili."
          },
          {
            "type": "debug",
            "q": "Bu C kodida nima xavfli?",
            "options": [
              "bufer_free çaqirilmagan — xotira oqadi",
              "malloc notöğri",
              "struct içida körsatkiç bölmaydi",
              "Heç narsa"
            ],
            "answer": 0,
            "explanation": "C da destruktor yöq, tozalaş qölda.",
            "code": "typedef struct { int *data; } Bufer;\nvoid bufer_init(Bufer *b) { b->data = malloc(100 * sizeof(int)); }\nint main() { Bufer b; bufer_init(&b); return 0; }"
          },
          {
            "type": "concept",
            "q": "OOP ning tört asosiy tamoyili:",
            "options": [
              "Inkapsulyatsiya, meros, polimorfizm, abstraksiya",
              "Sikl, şart, funksiya, massiv",
              "Stek, heap, fayl, körsatkiç",
              "C, C++, Java, Python"
            ],
            "answer": 0,
            "explanation": "Bu tamoyillar tildan qat'i nazar bir xil."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "2 3",
              "1 3",
              "3 3",
              "2 2"
            ],
            "answer": 0,
            "explanation": "a = 1, b = 2, c = 3; jami = 3.",
            "code": "static int jami = 0;\ntypedef struct { int id; } T;\nvoid init(T *t) { t->id = ++jami; }\nint main() {\n    T a, b, c;\n    init(&a); init(&b); init(&c);\n    printf(\"%d %d\", b.id, jami);\n}"
          }
        ],
        "cpp": [
          {
            "type": "multiple_choice",
            "q": "`class` da a'zolarning standart kiriş huquqi:",
            "options": [
              "private",
              "public",
              "protected",
              "static"
            ],
            "answer": 0,
            "explanation": "struct da esa public."
          },
          {
            "type": "debug",
            "q": "Qaysi qator xato?",
            "options": [
              "(2) — x private",
              "(1) — set private",
              "Ikkalasi",
              "Heç biri"
            ],
            "answer": 0,
            "explanation": "x ga taşqaridan murojaat qilib bölmaydi.",
            "code": "class A {\n    int x;\npublic:\n    void set(int v) { x = v; }\n};\nint main() {\n    A a;\n    a.set(5);   // (1)\n    a.x = 7;    // (2)\n}"
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "++-|-",
              "++|--",
              "+-+|-",
              "+|+--"
            ],
            "answer": 0,
            "explanation": "b içki blokda: yaratiladi va blok tugaşi bilan öçadi; a esa main oxirida.",
            "code": "class T {\npublic:\n    T()  { cout << \"+\"; }\n    ~T() { cout << \"-\"; }\n};\nint main() {\n    T a;\n    { T b; }\n    cout << \"|\";\n}"
          },
          {
            "type": "multiple_choice",
            "q": "Konstruktor haqida qaysi gap töğri?",
            "options": [
              "Nomi klass nomi bilan bir xil va qaytariş turi yöq",
              "void qaytaradi",
              "Faqat bitta bölişi mumkin",
              "Qölda çaqirilişi şart"
            ],
            "answer": 0,
            "explanation": "Konstruktorlar yuklanişi (bir neçta bölişi) mumkin."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "3",
              "1",
              "0",
              "Kompilyatsiya xatosi"
            ],
            "answer": 0,
            "explanation": "static a'zo barça obyektlar uçun bitta.",
            "code": "class A {\n    inline static int n = 0;\npublic:\n    A() { n++; }\n    static int soni() { return n; }\n};\nint main() {\n    A a, b, c;\n    cout << A::soni();\n}"
          },
          {
            "type": "concept",
            "q": "`this` nima?",
            "options": [
              "Metod çaqirilgan joriy obyektning manzili",
              "Klass nomi",
              "Asos klass",
              "Yangi obyekt"
            ],
            "answer": 0,
            "explanation": "`this->x` — joriy obyektning x maydoni."
          },
          {
            "type": "multiple_choice",
            "q": "Initsializatsiya röyxati qanday yoziladi?",
            "options": [
              "A(int v) : x(v) {}",
              "A(int v) { : x(v) }",
              "A(int v) -> x(v) {}",
              "A(int v) = x(v) {}"
            ],
            "answer": 0,
            "explanation": "Ikki nuqtadan keyin maydon(qiymat) juftliklari."
          },
          {
            "type": "debug",
            "q": "Bu kodda nima bölyapti?",
            "options": [
              "A a(); — funksiya e'loni, obyekt yaratilmaydi, heç narsa çiqmaydi",
              "\"A\" çiqadi",
              "Kompilyatsiya xatosi",
              "Ikki marta \"A\""
            ],
            "answer": 0,
            "explanation": "\"Most vexing parse\": obyekt uçun `A a;` yoki `A a{};`.",
            "code": "class A { public: A() { cout << \"A\"; } };\nint main() {\n    A a();\n}"
          },
          {
            "type": "concept",
            "q": "`int getX() const` dagi `const` nimani bildiradi?",
            "options": [
              "Metod obyekt maydonlarini özgartirmaydi",
              "Qaytarilgan qiymat özgarmas",
              "Metod static",
              "Metod virtual"
            ],
            "answer": 0,
            "explanation": "const obyektlar uçun faqat const metodlarni çaqiriş mumkin."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "20",
              "-180",
              "70",
              "100"
            ],
            "answer": 0,
            "explanation": "100 − 30 = 70; 200 rad etiladi; 70 − 50 = 20.",
            "code": "class Hisob {\n    double b = 100;\npublic:\n    bool yech(double s) { if (s > b) return false; b -= s; return true; }\n    double qoldiq() const { return b; }\n};\nint main() {\n    Hisob h;\n    h.yech(30); h.yech(200); h.yech(50);\n    cout << h.qoldiq();\n}"
          }
        ],
        "dual": [
          {
            "type": "dual_diff",
            "q": "Metod çaqiriş: C va C++",
            "options": [
              "C++ da obyekt manzili (this) yaşirin uzatiladi",
              "C da this bor",
              "C++ da manzil uzatib bölmaydi",
              "Ikkalasi bir xil"
            ],
            "answer": 0,
            "explanation": "C dagi birinçi parametr — C++ ning this i.",
            "code": "// C:   hisob_deposit(&h, 500);\n// C++: h.deposit(500);"
          },
          {
            "type": "dual_diff",
            "q": "Inkapsulyatsiya",
            "options": [
              "C++ da private bilan majburiy; C da faqat kelişuv asosida",
              "Ikkalasida private bor",
              "C da kuçliroq",
              "Ikkalasida yöq"
            ],
            "answer": 0,
            "explanation": "C++ kompilyatori private maydonga murojaatni taqiqlaydi."
          },
          {
            "type": "dual_diff",
            "q": "Obyekt yaratiş va tozalaş",
            "options": [
              "C++ da konstruktor/destruktor avtomatik; C da init/free qölda",
              "Ikkalasida avtomatik",
              "Ikkalasida qölda",
              "C da avtomatik"
            ],
            "answer": 0,
            "explanation": "Bu RAII ning asosi."
          },
          {
            "type": "concept",
            "q": "C++ obyektining xotiradagi körinişi qanday?",
            "options": [
              "Oddiy C strukturasiga öxşaş: faqat maydonlar (+ virtual bölsa vtable körsatkiçi)",
              "Har bir obyektda metodlar kodi nusxalanadi",
              "Faqat metodlar saqlanadi",
              "Heap da saqlanadi doim"
            ],
            "answer": 0,
            "explanation": "Metodlar kodi bitta, obyektlarda faqat ma'lumot."
          },
          {
            "type": "dual_diff",
            "q": "Umumiy hisoblagiç",
            "options": [
              "C: fayl darajasidagi static özgaruvçi; C++: static a'zo",
              "Ikkalasida global özgaruvçi majburiy",
              "C da static a'zo bor",
              "C++ da imkoni yöq"
            ],
            "answer": 0,
            "explanation": "C++ da u klass içida, nomlar fazosi toza qoladi."
          },
          {
            "type": "dual_diff",
            "q": "Getter/setter",
            "options": [
              "C da ham funksiya sifatida yoziladi, lekin maydonni töğridan-töğri özgartirişni taqiqlab bölmaydi",
              "C da yozib bölmaydi",
              "C++ da kerak emas",
              "Faqat C da bor"
            ],
            "answer": 0,
            "explanation": "C++ private bilan setterni majburiy yöl qiladi."
          },
          {
            "type": "multiple_choice",
            "q": "OOP ning qaysi tamoyili ma'lumotni yaşiriş bilan boğliq?",
            "options": [
              "Inkapsulyatsiya",
              "Meros",
              "Polimorfizm",
              "Rekursiya"
            ],
            "answer": 0,
            "explanation": "Ma'lumot va uni boşqaruvçi metodlar bitta kapsulada."
          },
          {
            "type": "dual_diff",
            "q": "Struktura bilan klass: qaysi biri C da ham bor?",
            "options": [
              "Faqat struct",
              "Faqat class",
              "Ikkalasi",
              "Heç biri"
            ],
            "answer": 0,
            "explanation": "class — faqat C++ da."
          },
          {
            "type": "predict_output",
            "q": "Ikkala variant ham nima çiqaradi?",
            "options": [
              "6",
              "5",
              "23",
              "Xato"
            ],
            "answer": 0,
            "explanation": "Hisob bir xil, faqat C++ da u metod içida.",
            "code": "// C:   typedef struct { int a, b; } T;  T t = {2, 3};  printf(\"%d\", t.a * t.b);\n// C++: class T { public: int a, b; int kop() const { return a * b; } };  T t{2, 3}; cout << t.kop();"
          },
          {
            "type": "concept",
            "q": "Nima uçun C++ da OOP afzal?",
            "options": [
              "Kompilyator qoidalarni (private, konstruktor, destruktor) majburlaydi va xatolar kamayadi",
              "C++ har doim tezroq",
              "C da struct bölmaydi",
              "C da funksiya bölmaydi"
            ],
            "answer": 0,
            "explanation": "Ğoya bir xil, lekin C++ da uni buziş qiyin."
          }
        ]
      }
    },
    {
      "id": 20,
      "moduleId": "module_20",
      "title": "20-Bosqiç: Meros va Polimorfizm",
      "desc": "public meros, protected, konstruktorlar zanjiri, virtual, override, abstrakt klass.",
      "icon": "🧬",
      "requiredXp": 1250,
      "questions": {
        "c": [
          {
            "type": "concept",
            "q": "C tilida merosni qanday taqlid qilinadi?",
            "options": [
              "Asos strukturani hosila strukturaning birinçi maydoni qilib",
              "extends kalit sözi bilan",
              ": public bilan",
              "Taqlid qilib bölmaydi"
            ],
            "answer": 0,
            "explanation": "`struct It { Hayvon asos; ... };`."
          },
          {
            "type": "multiple_choice",
            "q": "C da polimorfizm (dinamik tanlov) nima bilan yasaladi?",
            "options": [
              "Funksiya körsatkiçlari bilan",
              "virtual kalit sözi bilan",
              "Makroslar bilan",
              "goto bilan"
            ],
            "answer": 0,
            "explanation": "Strukturada funksiya körsatkiçi — qölda yasalgan vtable."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "10 25",
              "25 10",
              "10 10",
              "5 5"
            ],
            "answer": 0,
            "explanation": "Har bir obyekt öz funksiyasini çaqiradi.",
            "code": "typedef struct { int (*f)(int); } Op;\nint ikki(int x) { return 2 * x; }\nint kvadrat(int x) { return x * x; }\nint main() {\n    Op a = {ikki}, b = {kvadrat};\n    printf(\"%d %d\", a.f(5), b.f(5));\n}"
          },
          {
            "type": "multiple_choice",
            "q": "Funksiya körsatkiçi maydonini töğri e'lon qiliş:",
            "options": [
              "double (*yuza)(const Shakl *s);",
              "double *yuza(const Shakl *s);",
              "double yuza*(Shakl s);",
              "function yuza;"
            ],
            "answer": 0,
            "explanation": "Qavs içidagi `*yuza` — körsatkiç ekanini bildiradi."
          },
          {
            "type": "concept",
            "q": "Nima uçun asos struktura aynan BIRINÇI maydon qilib qöyiladi?",
            "options": [
              "Şunda hosila strukturaning manzili asos strukturaning manziliga teng böladi va (Asos*) ga aylantiriş xavfsiz",
              "Kompilyator talab qiladi",
              "Xotira tejaladi",
              "Farqi yöq"
            ],
            "answer": 0,
            "explanation": "Bu C da \"meros\"ning poydevori."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "3",
              "9",
              "12",
              "Aniqlanmagan"
            ],
            "answer": 0,
            "explanation": "Muşukning boşida Hayvon joylaşgan.",
            "code": "typedef struct { int yosh; } Hayvon;\ntypedef struct { Hayvon asos; int jon; } Mushuk;\nint main() {\n    Mushuk m = {{3}, 9};\n    Hayvon *h = (Hayvon *)&m;\n    printf(\"%d\", h->yosh);\n}"
          },
          {
            "type": "debug",
            "q": "Bu kodda nima xato?",
            "options": [
              "Funksiya körsatkiçi boşlanğiç qiymat olmagan — tasodifiy manzil çaqiriladi",
              "ovoz void bölmaydi",
              "h.ovoz() sintaksisi xato",
              "Xato yöq"
            ],
            "answer": 0,
            "explanation": "Körsatkiçni avval funksiyaga boğlaş kerak.",
            "code": "typedef struct { void (*ovoz)(void); } Hayvon;\nint main() {\n    Hayvon h;\n    h.ovoz();\n}"
          },
          {
            "type": "concept",
            "q": "Statik va dinamik boğlaniş farqi:",
            "options": [
              "Statik — kompilyatsiyada, dinamik — dastur işlayotganda tanlanadi",
              "Ikkalasi bir xil",
              "Dinamik tezroq",
              "Statik faqat C++ da"
            ],
            "answer": 0,
            "explanation": "C da oddiy çaqiruv statik, funksiya körsatkiçi orqali — dinamik."
          },
          {
            "type": "multiple_choice",
            "q": "Qaysi standart C funksiyasi funksiya körsatkiçini parametr qilib oladi?",
            "options": [
              "qsort",
              "printf",
              "malloc",
              "strlen"
            ],
            "answer": 0,
            "explanation": "qsort ga soliştiruvçi funksiya beriladi."
          },
          {
            "type": "concept",
            "q": "C da \"vtable\" ğoyasi nima?",
            "options": [
              "Har bir tur uçun funksiya körsatkiçlari jadvali",
              "Massivlar jadvali",
              "Özgaruvçilar röyxati",
              "Fayl jadvali"
            ],
            "answer": 0,
            "explanation": "C++ kompilyatori aynan şuni avtomatik yasaydi."
          }
        ],
        "cpp": [
          {
            "type": "multiple_choice",
            "q": "`It` klassi `Hayvon` dan public meros olişi:",
            "options": [
              "class It : public Hayvon {};",
              "class It extends Hayvon {};",
              "class It(Hayvon) {};",
              "class It < Hayvon {};"
            ],
            "answer": 0,
            "explanation": "C++ sintaksisi: ikki nuqta va kiriş turi."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "1342",
              "3124",
              "1324",
              "3142"
            ],
            "answer": 0,
            "explanation": "Yaratiş: A, B (1, 3). Öçiriş: B, A (4, 2).",
            "code": "struct A { A() { cout << 1; } ~A() { cout << 2; } };\nstruct B : A { B() { cout << 3; } ~B() { cout << 4; } };\nint main() { B b; }"
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "B",
              "A",
              "AB",
              "Kompilyatsiya xatosi"
            ],
            "answer": 0,
            "explanation": "f virtual — haqiqiy tur (B) versiyasi işlaydi.",
            "code": "struct A { virtual void f() { cout << \"A\"; } };\nstruct B : A { void f() override { cout << \"B\"; } };\nint main() {\n    B b;\n    A &r = b;\n    r.f();\n}"
          },
          {
            "type": "concept",
            "q": "`virtual void f() = 0;` nima?",
            "options": [
              "Sof virtual funksiya — klassni abstrakt qiladi",
              "f ni 0 qaytaradigan qiladi",
              "f ni öçiradi",
              "Standart qiymat"
            ],
            "answer": 0,
            "explanation": "Bunday klassdan obyekt yaratib bölmaydi."
          },
          {
            "type": "debug",
            "q": "Bu kodda qanday muammo bor?",
            "options": [
              "Asos destruktori virtual emas — ~Hosila çaqirilmaydi, xotira oqadi",
              "new Hosila xato",
              "delete a kerak emas",
              "Muammo yöq"
            ],
            "answer": 0,
            "explanation": "Asos klass destruktori virtual bölişi kerak.",
            "code": "struct Asos { ~Asos() {} };\nstruct Hosila : Asos { int *p = new int[100]; ~Hosila() { delete[] p; } };\nint main() {\n    Asos *a = new Hosila;\n    delete a;\n}"
          },
          {
            "type": "multiple_choice",
            "q": "`override` kalit sözining vazifasi:",
            "options": [
              "Metod asos virtual metodini almaştirişini kompilyatorga tekşirtiradi",
              "Metodni tezlaştiradi",
              "Metodni yaşiradi",
              "Metodni static qiladi"
            ],
            "answer": 0,
            "explanation": "Nomi yoki parametri xato bölsa, kompilyator xato beradi."
          },
          {
            "type": "concept",
            "q": "`protected` a'zo:",
            "options": [
              "Klass va undan meros olganlarga oçiq, taşqaridan yaşirin",
              "Hammaga oçiq",
              "Faqat klassning özi uçun",
              "Faqat main uçun"
            ],
            "answer": 0,
            "explanation": "private va public orasidagi daraja."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "13",
              "5",
              "25",
              "Kompilyatsiya xatosi"
            ],
            "answer": 0,
            "explanation": "4 + 9 = 13.",
            "code": "struct S { virtual int y() const = 0; virtual ~S() = default; };\nstruct K : S { int a; K(int a) : a(a) {} int y() const override { return a * a; } };\nint main() {\n    vector<unique_ptr<S>> v;\n    v.push_back(make_unique<K>(2));\n    v.push_back(make_unique<K>(3));\n    int s = 0;\n    for (auto &p : v) s += p->y();\n    cout << s;\n}"
          },
          {
            "type": "multiple_choice",
            "q": "Asos klass metodini hosila klassdan aniq çaqiriş:",
            "options": [
              "Asos::metod()",
              "super.metod()",
              "base->metod()",
              "this::metod()"
            ],
            "answer": 0,
            "explanation": "Masalan `Xodim::maosh()`."
          },
          {
            "type": "debug",
            "q": "Qiymat böyiça nusxalaşda nima yöqoladi?",
            "options": [
              "Hosila qismi kesiladi (slicing) — \"A\" çiqadi",
              "\"B\" çiqadi",
              "Kompilyatsiya xatosi",
              "Dastur yiqiladi"
            ],
            "answer": 0,
            "explanation": "Polimorfizm uçun körsatkiç yoki havola kerak.",
            "code": "struct A { virtual void f() { cout << \"A\"; } };\nstruct B : A { void f() override { cout << \"B\"; } };\nint main() { B b; A a = b; a.f(); }"
          }
        ],
        "dual": [
          {
            "type": "dual_diff",
            "q": "Meros: C va C++",
            "options": [
              "C da asos struktura maydon sifatida kiritiladi; C++ da til darajasida meros bor",
              "Ikkalasida : public",
              "C da extends",
              "C++ da meros yöq"
            ],
            "answer": 0,
            "explanation": "Ğoya bir xil — xotira körinişi ham öxşaş.",
            "code": "// C:   struct It { struct Hayvon asos; char zoti[20]; };\n// C++: class It : public Hayvon { string zoti; };"
          },
          {
            "type": "dual_diff",
            "q": "Polimorfizm: C va C++",
            "options": [
              "C da funksiya körsatkiçlari, C++ da virtual funksiyalar",
              "Ikkalasida virtual",
              "Ikkalasida switch",
              "C da imkoni yöq"
            ],
            "answer": 0,
            "explanation": "virtual — kompilyator yasaydigan funksiya körsatkiçlari jadvali."
          },
          {
            "type": "concept",
            "q": "vtable qaysi tilda avtomatik yasaladi?",
            "options": [
              "C++ (virtual metodlar bölsa)",
              "C",
              "Ikkalasida",
              "Heç birida"
            ],
            "answer": 0,
            "explanation": "C da uni qölda yasaymiz."
          },
          {
            "type": "dual_diff",
            "q": "Asos qismini boşlaş",
            "options": [
              "C: asos_init(&h->asos, ...) qölda; C++: : Asos(...) initsializatsiya röyxatida",
              "Ikkalasida avtomatik",
              "C++ da qölda çaqiriladi",
              "C da kerak emas"
            ],
            "answer": 0,
            "explanation": "C++ asos konstruktorini kafolatlab çaqiradi."
          },
          {
            "type": "dual_diff",
            "q": "Hosila obyektni asos körsatkiçiga beriş",
            "options": [
              "C da aniq tur aylantiriş kerak, C++ da public merosda avtomatik",
              "Ikkalasida aylantiriş kerak",
              "C++ da mumkin emas",
              "C da avtomatik"
            ],
            "answer": 0,
            "explanation": "C++ kompilyatori meros munosabatini biladi.",
            "code": "// C:   Hayvon *h = (Hayvon *)&mushuk;\n// C++: Hayvon *h = &mushuk;"
          },
          {
            "type": "concept",
            "q": "Abstrakt klass nima uçun kerak?",
            "options": [
              "Umumiy interfeysni belgilaş uçun — hosila klasslar uni amalga oşiradi",
              "Xotira tejaş uçun",
              "Tezlik uçun",
              "Fayllar uçun"
            ],
            "answer": 0,
            "explanation": "Masalan Şakl: yuza() bor, lekin har bir şakl özi hisoblaydi."
          },
          {
            "type": "dual_diff",
            "q": "Destruktorni dinamik tanlaş",
            "options": [
              "C da destroy funksiya körsatkiçi; C++ da virtual destruktor",
              "Ikkalasida avtomatik",
              "C da virtual destruktor",
              "Kerak emas"
            ],
            "answer": 0,
            "explanation": "Asos körsatkiçi orqali öçirişda muhim."
          },
          {
            "type": "multiple_choice",
            "q": "\"is-a\" munosabati qaysi?",
            "options": [
              "It — bu Hayvon",
              "Maşinada dvigatel bor",
              "Kitobda sahifa bor",
              "Talabada daftar bor"
            ],
            "answer": 0,
            "explanation": "\"has-a\" munosabati meros emas, maydon bilan ifodalanadi."
          },
          {
            "type": "predict_output",
            "q": "Ikkala variant ham nima çiqaradi?",
            "options": [
              "7",
              "5",
              "4",
              "3"
            ],
            "answer": 0,
            "explanation": "3·1·1 + 2·2 = 7.",
            "code": "// C:   şakllar[i].yuza(&şakllar[i])  — doira(r=1), kvadrat(a=2)\n// C++: s->yuza()                      — Doira(1), Kvadrat(2)\n// pi = 3, jami yuza = ?"
          },
          {
            "type": "concept",
            "q": "Polimorfizmning asosiy foydasi:",
            "options": [
              "Yangi tur qöşilganda umumiy kod özgarmaydi",
              "Kod tezroq işlaydi",
              "Xotira kamroq",
              "Kompilyatsiya tezlaşadi"
            ],
            "answer": 0,
            "explanation": "Bitta sikl barça şakllar uçun işlaydi."
          }
        ]
      }
    },
    {
      "id": 21,
      "moduleId": "module_21",
      "title": "21-Bosqiç: Overloading, Şablonlar va STL",
      "desc": "Funksiya va operator yuklaş, template, vector, map, sort, accumulate.",
      "icon": "🧰",
      "requiredXp": 1320,
      "questions": {
        "c": [
          {
            "type": "concept",
            "q": "C tilida funksiya yuklaş (overloading) bormi?",
            "options": [
              "Yöq — har bir variantga alohida nom beriladi",
              "Ha",
              "Ha, faqat int uçun",
              "Ha, C99 dan"
            ],
            "answer": 0,
            "explanation": "Masalan `maks_int`, `maks_double`."
          },
          {
            "type": "multiple_choice",
            "q": "C da umumiy (generic) saralaş funksiyasi:",
            "options": [
              "qsort",
              "sort",
              "std::sort",
              "order"
            ],
            "answer": 0,
            "explanation": "qsort `void*` va element hajmi bilan istalgan turni saralaydi."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "9",
              "5",
              "7",
              "3"
            ],
            "answer": 0,
            "explanation": "Qavslar tufayli ((2 + 1) * (2 + 1)) = 9.",
            "code": "#define KV(x) ((x) * (x))\nint main() {\n    printf(\"%d\", KV(2 + 1));\n}"
          },
          {
            "type": "debug",
            "q": "Bu makrosda nima xavfli?",
            "options": [
              "Qavs yöq: 2 + 1 * 2 + 1 = 5 böladi",
              "Makros bölmaydi",
              "x int emas",
              "Xavf yöq"
            ],
            "answer": 0,
            "explanation": "Makros parametrlarini doim qavsga oling.",
            "code": "#define KV(x) x * x\nint a = KV(2 + 1);"
          },
          {
            "type": "multiple_choice",
            "q": "`qsort` ning soliştiruvçi funksiyasi qanday turda?",
            "options": [
              "int (*)(const void *, const void *)",
              "bool (*)(int, int)",
              "void (*)(void)",
              "int (*)(int)"
            ],
            "answer": 0,
            "explanation": "Manfiy / 0 / musbat qaytaradi."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "9 3 1",
              "1 3 9",
              "3 9 1",
              "9 1 3"
            ],
            "answer": 0,
            "explanation": "b − a — kamayiş tartibida saralaydi.",
            "code": "int cmp(const void *a, const void *b) { return *(int*)b - *(int*)a; }\nint main() {\n    int a[] = {3, 9, 1};\n    qsort(a, 3, sizeof(int), cmp);\n    printf(\"%d %d %d\", a[0], a[1], a[2]);\n}"
          },
          {
            "type": "concept",
            "q": "C da şablon (template) örniga nima işlatiladi?",
            "options": [
              "void* + sizeof yoki makroslar",
              "template kalit sözi",
              "class",
              "Heç narsa"
            ],
            "answer": 0,
            "explanation": "Bular tur tekşiruvisiz, şuning uçun xavfliroq."
          },
          {
            "type": "multiple_choice",
            "q": "C dasturida `int maks(int,int)` va `double maks(double,double)` ikkalasi bölsa:",
            "options": [
              "Kompilyatsiya xatosi",
              "Ikkalasi işlaydi",
              "Oxirgisi qoladi",
              "Ogohlantiriş xolos"
            ],
            "answer": 0,
            "explanation": "C da nom takrorlanmasligi kerak."
          },
          {
            "type": "concept",
            "q": "C da \"lug'at\" (söz → son) qanday yasaladi?",
            "options": [
              "Struktura massivi + qölda qidiriş (yoki xeş jadval)",
              "map turi bilan",
              "dict bilan",
              "Mumkin emas"
            ],
            "answer": 0,
            "explanation": "C standart kutubxonasida tayyor konteyner yöq."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "9",
              "6",
              "4",
              "19"
            ],
            "answer": 0,
            "explanation": "maks(4, 9) = 9, maks(9, 6) = 9.",
            "code": "int maks_int(int a, int b) { return a > b ? a : b; }\nint main() {\n    printf(\"%d\", maks_int(maks_int(4, 9), 6));\n}"
          }
        ],
        "cpp": [
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "cid",
              "iid",
              "ccd",
              "cdi"
            ],
            "answer": 0,
            "explanation": "char, int, double versiyalari mos ravişda.",
            "code": "void f(int)    { cout << \"i\"; }\nvoid f(double) { cout << \"d\"; }\nvoid f(char)   { cout << \"c\"; }\nint main() { f('x'); f(2); f(2.0); }"
          },
          {
            "type": "multiple_choice",
            "q": "`cout << obj` işlaşi uçun qaysi funksiya yoziladi?",
            "options": [
              "ostream &operator<<(ostream &, const T &)",
              "void print(T)",
              "T::operator cout()",
              "string toString()"
            ],
            "answer": 0,
            "explanation": "ostream qaytarilişi zanjir uçun kerak."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "12 3",
              "12 3.0",
              "7 3.5",
              "Kompilyatsiya xatosi"
            ],
            "answer": 0,
            "explanation": "int uçun 12, double uçun 3 (cout 3.0 ni 3 deb çiqaradi).",
            "code": "template <typename T>\nT kop(T a, T b) { return a * b; }\nint main() {\n    cout << kop(3, 4) << \" \" << kop(1.5, 2.0);\n}"
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "18",
              "58",
              "81",
              "21"
            ],
            "answer": 0,
            "explanation": "Saralangan: 1, 2, 5, 8.",
            "code": "vector<int> v = {5, 2, 8, 1};\nsort(v.begin(), v.end());\ncout << v[0] << v[3];"
          },
          {
            "type": "multiple_choice",
            "q": "Sözlarni alifbo tartibida, takrorlanmasdan saqlaydigan konteyner:",
            "options": [
              "set<string>",
              "vector<string>",
              "string[]",
              "queue<string>"
            ],
            "answer": 0,
            "explanation": "set elementlarni saralangan va noyob holda saqlaydi."
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "223",
              "212",
              "323",
              "225"
            ],
            "answer": 0,
            "explanation": "a — 2, n — 2, harflar: a, b, n — 3.",
            "code": "map<char, int> m;\nfor (char c : string(\"banan\")) m[c]++;\ncout << m['a'] << m['n'] << m.size();"
          },
          {
            "type": "concept",
            "q": "Faqat qaytariş turi bilan farq qiladigan funksiyalarni yuklaş mumkinmi?",
            "options": [
              "Yöq — parametrlar farq qilişi kerak",
              "Ha",
              "Faqat class içida",
              "Faqat template bilan"
            ],
            "answer": 0,
            "explanation": "Kompilyator çaqiruvdan qaytariş turini bilmaydi."
          },
          {
            "type": "multiple_choice",
            "q": "`accumulate` qaysi sarlavha faylida?",
            "options": [
              "<numeric>",
              "<algorithm>",
              "<vector>",
              "<cmath>"
            ],
            "answer": 0,
            "explanation": "sort, find, count — <algorithm> da, accumulate — <numeric> da."
          },
          {
            "type": "debug",
            "q": "Bu qator nima uçun xato beradi?",
            "options": [
              "int va double aralaş — qaysi versiya ekanini kompilyator tanlay olmaydi (ambiguous)",
              "maks yuklanmaydi",
              "4.5 xato son",
              "Xato bermaydi"
            ],
            "answer": 0,
            "explanation": "Yeçim: maks(3.0, 4.5) yoki aniq tur aylantiriş.",
            "code": "int maks(int a, int b);\ndouble maks(double a, double b);\nmaks(3, 4.5);"
          },
          {
            "type": "predict_output",
            "q": "Kod ekranga nima çiqaradi?",
            "options": [
              "3 1",
              "3 7",
              "1 3",
              "4 1"
            ],
            "answer": 0,
            "explanation": "4 lar soni — 3, 7 ning indeksi — 1.",
            "code": "vector<int> v = {4, 7, 4, 1, 4};\ncout << count(v.begin(), v.end(), 4) << \" \"\n     << (find(v.begin(), v.end(), 7) - v.begin());"
          }
        ],
        "dual": [
          {
            "type": "dual_diff",
            "q": "Bir xil nomli funksiyalar",
            "options": [
              "C++ da overloading bor, C da yöq",
              "Ikkalasida bor",
              "Faqat C da bor",
              "Ikkalasida yöq"
            ],
            "answer": 0,
            "explanation": "C da nomga tur qöşiladi."
          },
          {
            "type": "dual_diff",
            "q": "Saralaş: C va C++",
            "options": [
              "C++ sort turni biladi va odatda tezroq; C qsort void* bilan işlaydi",
              "Ikkalasi bir xil",
              "C da saralaş yöq",
              "C++ da qsort yöq"
            ],
            "answer": 0,
            "explanation": "sort şablon bölgani uçun soliştiriş inline qilinadi.",
            "code": "// C:   qsort(a, n, sizeof(int), cmp);\n// C++: sort(v.begin(), v.end());"
          },
          {
            "type": "dual_diff",
            "q": "Umumiy kod yoziş",
            "options": [
              "C: makros / void*; C++: template",
              "Ikkalasida template",
              "C: template; C++: makros",
              "Ikkalasida mumkin emas"
            ],
            "answer": 0,
            "explanation": "Şablon tur xavfsiz."
          },
          {
            "type": "concept",
            "q": "Makros va şablon farqi:",
            "options": [
              "Makros matnni almaştiradi (tur tekşirilmaydi), şablon kompilyator tomonidan tur bilan tekşiriladi",
              "Farqi yöq",
              "Şablon C da ham bor",
              "Makros tezroq va xavfsizroq"
            ],
            "answer": 0,
            "explanation": "`KV(i++)` kabi holatlarda makros ikki marta hisoblaydi."
          },
          {
            "type": "dual_diff",
            "q": "Luğat (söz → son)",
            "options": [
              "C da struktura massivi va qölda qidiriş; C++ da map<string, int>",
              "Ikkalasida map",
              "C da map, C++ da yöq",
              "Ikkalasida mumkin emas"
            ],
            "answer": 0,
            "explanation": "STL tayyor, sinalgan konteynerlar beradi."
          },
          {
            "type": "dual_diff",
            "q": "Operatorlarni yuklaş",
            "options": [
              "Faqat C++ da operator+ yoziş mumkin",
              "Ikkalasida a + b işlaydi",
              "C da operator yuklaş bor",
              "C++ da ham funksiya kerak"
            ],
            "answer": 0,
            "explanation": "C da struktura uçun + operatori aniqlanmaydi.",
            "code": "// C:   Kasr c = kasr_qoş(a, b);\n// C++: Kasr c = a + b;"
          },
          {
            "type": "predict_output",
            "q": "Ikkala variant ham nima çiqaradi?",
            "options": [
              "123",
              "312",
              "321",
              "6"
            ],
            "answer": 0,
            "explanation": "Saralangan: 1, 2, 3.",
            "code": "// C:   int a[] = {3, 1, 2}; qsort(...ösiş...); printf(\"%d\", a[0] * 100 + a[1] * 10 + a[2]);\n// C++: vector<int> v = {3, 1, 2}; sort(...); cout << v[0] * 100 + v[1] * 10 + v[2];"
          },
          {
            "type": "concept",
            "q": "STL nima?",
            "options": [
              "C++ ning şablonlar asosidagi standart kutubxonasi: konteynerlar, iteratorlar, algoritmlar",
              "C kutubxonasi",
              "Kompilyator",
              "Fayl formati"
            ],
            "answer": 0,
            "explanation": "Standard Template Library."
          },
          {
            "type": "dual_diff",
            "q": "Ösuvçi massiv",
            "options": [
              "C: malloc/realloc qölda; C++: vector",
              "Ikkalasida vector",
              "C da avtomatik",
              "C++ da yöq"
            ],
            "answer": 0,
            "explanation": "vector — STL konteyneri."
          },
          {
            "type": "concept",
            "q": "Iterator nima?",
            "options": [
              "Konteyner elementlari böyiça yuruvçi \"körsatkiç\"ga öxşaş obyekt",
              "Sikl özgaruvçisi",
              "Massiv ölçami",
              "Funksiya nomi"
            ],
            "answer": 0,
            "explanation": "v.begin() — birinçi element, v.end() — oxirgisidan keyingi joy."
          }
        ]
      }
    },
    {
      "id": 99,
      "moduleId": "module_final_exam",
      "title": "Yakuniy: Yakuniy Imtihon (Final Comprehensive Exam)",
      "desc": "1-semestr böyiça barça 21 ta modul mavzularini töliq qamrab oluvçi 50 ta maxsus saralangan kodli test va amaliy savollar majmui.",
      "icon": "🎓",
      "requiredXp": 0,
      "isFinalExam": true,
      "questions": {
        "c": [
          {
            "type": "predict_output",
            "q": "Uşbu C kodi bajarilgaç ekranga nima çiqadi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 10 + 5 * 2;\n    printf(\"%d\", a);\n    return 0;\n}",
            "options": [
              "20",
              "30",
              "25",
              "15"
            ],
            "answer": 0,
            "explanation": "Köpaytiriş amali qöşişdan yuqori ustunlikka ega: 5 * 2 = 10, söngra 10 + 10 = 20."
          },
          {
            "type": "predict_output",
            "q": "Inkrement amallari bajarilgaç konsolda nima hosil böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int x = 5;\n    int y = ++x;\n    y = y + x++;\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
            "options": [
              "7 13",
              "6 11",
              "6 12",
              "7 12"
            ],
            "answer": 3,
            "explanation": "++x avval x ni 6 qiladi va y = 6. Keyin y = 6 + x++: x ning eski qiymati (6) qöşiladi, y = 12, söng x = 7. Natija: '7 12'."
          },
          {
            "type": "multiple_choice",
            "q": "Butun son özgaruvçisiga qiymat kiritiş uçun qaysi kod bölagi töğri?",
            "code": "int num;\nscanf(\"%d\", ___);",
            "options": [
              "&num",
              "num",
              "*num",
              "num&"
            ],
            "answer": 0,
            "explanation": "scanf funksiyasiga qiymat yoziladigan xotira katagining manzili (&num) uzatilişi şart."
          },
          {
            "type": "predict_output",
            "q": "Quyidagi formatlangan float soni ekranga qanday çiqadi?",
            "code": "#include <stdio.h>\nint main() {\n    float pi = 3.14159f;\n    printf(\"%.2f\", pi);\n    return 0;\n}",
            "options": [
              "3.141",
              "3.1",
              "3.14",
              "3.14159"
            ],
            "answer": 2,
            "explanation": "'%.2f' format spetsifikatori nuqtadan keyin aniq 2 ta xonani yaxlitlab körsatadi: '3.14'."
          },
          {
            "type": "predict_output",
            "q": "Bit amallari (bitwise AND) natijasi nima böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 12; // 1100\n    int b = 10; // 1010\n    printf(\"%d\", a & b);\n    return 0;\n}",
            "options": [
              "12",
              "8",
              "14",
              "10"
            ],
            "answer": 1,
            "explanation": "12 (1100) va 10 (1010) sonlarining bitwise AND amali: 1000 hosil qiladi, bu 8 ga teng."
          },
          {
            "type": "predict_output",
            "q": "Bit amallari (bitwise OR) natijasini toping:",
            "code": "#include <stdio.h>\nint main() {\n    int a = 5; // 0101\n    int b = 3; // 0011\n    printf(\"%d\", a | b);\n    return 0;\n}",
            "options": [
              "7",
              "8",
              "6",
              "5"
            ],
            "answer": 0,
            "explanation": "0101 | 0011 = 0111 (ikkilikda), bu önlik sanoq sistemasida 7 böladi."
          },
          {
            "type": "predict_output",
            "q": "Bit amallari (bitwise XOR) natijasini hisoblang:",
            "code": "#include <stdio.h>\nint main() {\n    int a = 6; // 0110\n    int b = 3; // 0011\n    printf(\"%d\", a ^ b);\n    return 0;\n}",
            "options": [
              "5",
              "7",
              "4",
              "3"
            ],
            "answer": 0,
            "explanation": "0110 ^ 0011 = 0101 (turli bitlar 1 böladi), bu önlikda 5 ga teng."
          },
          {
            "type": "predict_output",
            "q": "Çapga bit suriş (bit shift left) natijasi nima böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int n = 5;\n    printf(\"%d\", n << 3);\n    return 0;\n}",
            "options": [
              "15",
              "8",
              "35",
              "40"
            ],
            "answer": 3,
            "explanation": "n << 3 amali sonni 2^3 = 8 ga köpaytiriş bilan teng: 5 * 8 = 40."
          },
          {
            "type": "predict_output",
            "q": "Öngga bit suriş (bit shift right) natijasini toping:",
            "code": "#include <stdio.h>\nint main() {\n    int n = 64;\n    printf(\"%d\", n >> 2);\n    return 0;\n}",
            "options": [
              "32",
              "8",
              "16",
              "4"
            ],
            "answer": 2,
            "explanation": "64 >> 2 amali sonni 2^2 = 4 ga butun böliş demakdir: 64 / 4 = 16."
          },
          {
            "type": "predict_output",
            "q": "Ternar şart operatori natijasi nima böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 15, b = 20;\n    int res = (a > b) ? a * 2 : b / 2;\n    printf(\"%d\", res);\n    return 0;\n}",
            "options": [
              "30",
              "20",
              "10",
              "15"
            ],
            "answer": 2,
            "explanation": "(15 > 20) şarti yolğon (false), şuning uçun ikkinçi ifoda 'b / 2' (20 / 2 = 10) hisoblanadi."
          },
          {
            "type": "predict_output",
            "q": "Switch-case da break tuşirib qoldirilganda (fallthrough) natija nima çiqadi?",
            "code": "#include <stdio.h>\nint main() {\n    int val = 2, total = 0;\n    switch(val) {\n        case 1: total += 10;\n        case 2: total += 20;\n        case 3: total += 30; break;\n        default: total += 40;\n    }\n    printf(\"%d\", total);\n    return 0;\n}",
            "options": [
              "20",
              "30",
              "90",
              "50"
            ],
            "answer": 3,
            "explanation": "val=2 case 2 ga tuşadi (total=20), break yöqligi sababli case 3 ga ötadi (total += 30) va break bilan töxtaydi. Natija: 50."
          },
          {
            "type": "predict_output",
            "q": "Uşbu while sikli neça marta aylanadi va nima çiqaradi?",
            "code": "#include <stdio.h>\nint main() {\n    int i = 0;\n    while(i < 3) {\n        printf(\"%d\", i++);\n    }\n    return 0;\n}",
            "options": [
              "123",
              "0123",
              "012",
              "000"
            ],
            "answer": 2,
            "explanation": "i=0, i=1, i=2 qiymatlarida ekranga çiqariladi va post-inkrement tufayli ketma-ket '012' hosil böladi."
          },
          {
            "type": "predict_output",
            "q": "Do-while siklining öziga xosligi böyiça natija nima böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int k = 10;\n    do {\n        k += 5;\n    } while(k < 10);\n    printf(\"%d\", k);\n    return 0;\n}",
            "options": [
              "10",
              "20",
              "0",
              "15"
            ],
            "answer": 3,
            "explanation": "Do-while şart yolğon bölsa ham kamida 1 marta bajariladi: k = 10 + 5 = 15, söngra (15 < 10) yolğon bölib çiqadi."
          },
          {
            "type": "predict_output",
            "q": "Continue operatori işlaganda qanday natija hosil böladi?",
            "code": "#include <stdio.h>\nint main() {\n    for(int i = 1; i <= 5; i++) {\n        if(i == 3) continue;\n        printf(\"%d\", i);\n    }\n    return 0;\n}",
            "options": [
              "12345",
              "12",
              "1245",
              "345"
            ],
            "answer": 2,
            "explanation": "i == 3 bölganda continue çaqirilib, qadam ötkazib yuboriladi. Natija: '1245'."
          },
          {
            "type": "predict_output",
            "q": "Içma-iç (nested) for sikli natijasini toping:",
            "code": "#include <stdio.h>\nint main() {\n    int count = 0;\n    for(int i = 0; i < 3; i++) {\n        for(int j = 0; j < 2; j++) {\n            count++;\n        }\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
            "options": [
              "5",
              "6",
              "9",
              "3"
            ],
            "answer": 1,
            "explanation": "Taşqi sikl 3 marta, içki sikl 2 marta aylanadi: 3 * 2 = 6 marta count oşadi."
          },
          {
            "type": "multiple_choice",
            "q": "Çeksiz sikl hosil qiliş uçun qaysi ifoda töğri keladi?",
            "code": "for (___) {\n    // çeksiz takrorlanadi\n}",
            "options": [
              "1",
              "; ;",
              "true",
              "i = 0"
            ],
            "answer": 1,
            "explanation": "C tilida 'for(;;)' barça uç parametr böş qoldirilganda çeksiz siklni (infinite loop) bildiradi."
          },
          {
            "type": "predict_output",
            "q": "Mantiqiy qisqa tutaşuv (short-circuit evaluation) böyiça natija nima?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 0, b = 10;\n    if (a && ++b) {}\n    printf(\"%d\", b);\n    return 0;\n}",
            "options": [
              "10",
              "11",
              "0",
              "1"
            ],
            "answer": 0,
            "explanation": "Mantiqiy AND (&&) birinçi operand (a = 0) yolğon bölgaç, ikkinçi qismni (++b) hisoblamaydi. Şuning uçun b = 10 qoladi."
          },
          {
            "type": "predict_output",
            "q": "Mantiqiy OR (||) dagi qisqa tutaşuv natijasini aniqlang:",
            "code": "#include <stdio.h>\nint main() {\n    int a = 1, b = 20;\n    if (a || ++b) {}\n    printf(\"%d\", b);\n    return 0;\n}",
            "options": [
              "21",
              "1",
              "22",
              "20"
            ],
            "answer": 3,
            "explanation": "Mantiqiy OR (||) birinçi operand (a = 1) rost bölgaç, ikkinçi operand hisoblanmaydi. b özgarmasdan 20 bölib qoladi."
          },
          {
            "type": "predict_output",
            "q": "Butun sonlar bölinişi (integer division) natijasi qanday böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int a = 7, b = 2;\n    printf(\"%d\", a / b);\n    return 0;\n}",
            "options": [
              "3.5",
              "4",
              "3.0",
              "3"
            ],
            "answer": 3,
            "explanation": "Ikkala operand butun son (int) bölgani uçun qoldiq qismi taşlab yuboriladi: 7 / 2 = 3."
          },
          {
            "type": "multiple_choice",
            "q": "Quyidagi kodda haqiqiy (kasr) natija oliş uçun tuşib qolgan tur özgartirişni töldiring:",
            "code": "int a = 7, b = 2;\ndouble res = (___)a / b;",
            "options": [
              "float*",
              "double",
              "int",
              "char"
            ],
            "answer": 1,
            "explanation": "Özgaruvçi oldiga '(double)' yozilganda a qiymati 7.0 ga ögirilib, natija 3.5 böladi."
          },
          {
            "type": "predict_output",
            "q": "Massiv elementlariga murojaat natijasini toping:",
            "code": "#include <stdio.h>\nint main() {\n    int arr[5] = {10, 20, 30, 40, 50};\n    printf(\"%d\", arr[2] + arr[4]);\n    return 0;\n}",
            "options": [
              "80",
              "70",
              "90",
              "60"
            ],
            "answer": 0,
            "explanation": "arr[2] = 30 va arr[4] = 50. 30 + 50 = 80."
          },
          {
            "type": "multiple_choice",
            "q": "Massivdagi elementlar sonini hisoblaş formulasini töldiring:",
            "code": "int arr[] = {4, 8, 15, 16, 23, 42};\nint n = sizeof(arr) / sizeof(___);",
            "options": [
              "arr",
              "int*",
              "6",
              "arr[0]"
            ],
            "answer": 3,
            "explanation": "Massivning umumiy bayt hajmini bitta elementining hajmiga (arr[0]) böliş orqali elementlar soni aniqlanadi."
          },
          {
            "type": "predict_output",
            "q": "Ikki ölçovli massiv (2D array) elementini toping:",
            "code": "#include <stdio.h>\nint main() {\n    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    printf(\"%d\", m[1][1]);\n    return 0;\n}",
            "options": [
              "4",
              "5",
              "2",
              "6"
            ],
            "answer": 1,
            "explanation": "m[1][1] 1-indeksdagi qatorning 1-indeksdagi ustuni bölib, qiymati 5 ga teng."
          },
          {
            "type": "predict_output",
            "q": "Satr (string) uzunligi va sizeof örtasidagi farq natijasi nima?",
            "code": "#include <stdio.h>\n#include <string.h>\nint main() {\n    char s[] = \"KIUT\";\n    printf(\"%zu %zu\", strlen(s), sizeof(s));\n    return 0;\n}",
            "options": [
              "4 4",
              "4 5",
              "5 5",
              "5 4"
            ],
            "answer": 1,
            "explanation": "strlen belgilar sonini (4) hisoblaydi, sizeof esa satr oxiridagi '\\0' terminal belgisini ham qöşib 5 bayt çiqaradi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida satrlarni soliştiriş uçun qaysi funksiya işlatiladi?",
            "code": "char s1[] = \"abc\", s2[] = \"abc\";\nif (___(s1, s2) == 0) {\n    printf(\"Teng!\");\n}",
            "options": [
              "equals",
              "strcopy",
              "strcmp",
              "streq"
            ],
            "answer": 2,
            "explanation": "strcmp(s1, s2) funksiyasi ikkita satr bir xil bölsa 0 qiymat qaytaradi."
          },
          {
            "type": "predict_output",
            "q": "Körsatkiç (pointer) orqali qiymat özgartirilganda natija qanday böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int val = 50;\n    int *ptr = &val;\n    *ptr = 120;\n    printf(\"%d\", val);\n    return 0;\n}",
            "options": [
              "120",
              "50",
              "0",
              "ptr manzil"
            ],
            "answer": 0,
            "explanation": "*ptr dereference amali orqali val saqlangan xotiradagi qiymat töğridan-töğri 120 ga özgartirildi."
          },
          {
            "type": "predict_output",
            "q": "Körsatkiçlar arifmetikasi (pointer arithmetic) natijasini hisoblang:",
            "code": "#include <stdio.h>\nint main() {\n    int a[] = {100, 200, 300, 400};\n    int *p = a;\n    printf(\"%d\", *(p + 2));\n    return 0;\n}",
            "options": [
              "200",
              "400",
              "102",
              "300"
            ],
            "answer": 3,
            "explanation": "*(p + 2) ifodasi massivning 2-indeksdagi elementini (300) körsatadi."
          },
          {
            "type": "multiple_choice",
            "q": "Körsatkiç körsatib turgan manzilidagi qiymatni oliş amali nima deyiladi?",
            "code": "int x = 10;\nint *p = &x;\nprintf(\"%d\", ___p);",
            "options": [
              "&",
              "->",
              ".",
              "*"
            ],
            "answer": 3,
            "explanation": "'*' belgisi körsatkiçni dereferensiyalaş (qiymatini öqiş) operatoridir."
          },
          {
            "type": "predict_output",
            "q": "Belgilar (char) arifmetikasi böyiça ekranga nima çiqadi?",
            "code": "#include <stdio.h>\nint main() {\n    char ch = 'A';\n    ch += 3;\n    printf(\"%c\", ch);\n    return 0;\n}",
            "options": [
              "C",
              "B",
              "D",
              "A3"
            ],
            "answer": 2,
            "explanation": "'A' belgisi ASCII kodi 65 ga teng. 65 + 3 = 68 bölib, bu 'D' belgisidir."
          },
          {
            "type": "predict_output",
            "q": "Parametr qiymat böyiça (call by value) uzatilganda taşqi özgaruvçi qanday özgaradi?",
            "code": "#include <stdio.h>\nvoid increment(int x) {\n    x += 10;\n}\nint main() {\n    int n = 5;\n    increment(n);\n    printf(\"%d\", n);\n    return 0;\n}",
            "options": [
              "15",
              "10",
              "5",
              "0"
            ],
            "answer": 2,
            "explanation": "C tilida parametrlar qiymat nusxasi (by value) böyiça uzatiladi, funksiya içidagi özgariş taşqi n ga ta'sir qilmaydi."
          },
          {
            "type": "predict_output",
            "q": "Parametr körsatkiç orqali (call by reference) uzatilganda natija nima?",
            "code": "#include <stdio.h>\nvoid update(int *p) {\n    *p += 25;\n}\nint main() {\n    int x = 10;\n    update(&x);\n    printf(\"%d\", x);\n    return 0;\n}",
            "options": [
              "35",
              "10",
              "25",
              "x manzil"
            ],
            "answer": 0,
            "explanation": "x ning manzili uzatilgani uçun *p amali x ni töğridan-töğri 10 + 25 = 35 ga aylantiradi."
          },
          {
            "type": "predict_output",
            "q": "Statik özgaruvçi (static variable) funksiya içida çaqirilganda natija nima?",
            "code": "#include <stdio.h>\nvoid counter() {\n    static int count = 0;\n    printf(\"%d\", ++count);\n}\nint main() {\n    counter();\n    counter();\n    return 0;\n}",
            "options": [
              "11",
              "12",
              "22",
              "01"
            ],
            "answer": 1,
            "explanation": "Statik özgaruvçi çaqiruvlar oraliğida öz qiymatini saqlab qoladi: 1-çaqiruvda 1, 2-çaqiruvda 2 bölib '12' çiqadi."
          },
          {
            "type": "predict_output",
            "q": "Rekursiv faktorial funksiyasi natijasini hisoblang:",
            "code": "#include <stdio.h>\nint fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}\nint main() {\n    printf(\"%d\", fact(4));\n    return 0;\n}",
            "options": [
              "12",
              "6",
              "24",
              "120"
            ],
            "answer": 2,
            "explanation": "fact(4) = 4 * 3 * 2 * 1 = 24."
          },
          {
            "type": "predict_output",
            "q": "Rekursiv darajaga kötariş funksiyasi natijasini toping:",
            "code": "#include <stdio.h>\nint power(int base, int exp) {\n    if (exp == 0) return 1;\n    return base * power(base, exp - 1);\n}\nint main() {\n    printf(\"%d\", power(2, 4));\n    return 0;\n}",
            "options": [
              "8",
              "32",
              "16",
              "64"
            ],
            "answer": 2,
            "explanation": "2^4 = 2 * 2 * 2 * 2 = 16."
          },
          {
            "type": "multiple_choice",
            "q": "Rekursiv funksiyada çeksiz çaqiruvni töxtatuvçi asosiy şart nima deb ataladi?",
            "code": "int sum(int n) {\n    if (n <= 0) return 0; // Bu şart nima?\n    return n + sum(n - 1);\n}",
            "options": [
              "Sikl holati (Loop case)",
              "Bazaviy holat (Base case)",
              "Pauza (Break case)",
              "Default şart"
            ],
            "answer": 1,
            "explanation": "Rekursiyaning töxtaş şarti 'Base case' (bazaviy holat) deyiladi."
          },
          {
            "type": "predict_output",
            "q": "Rekursiv raqamlar yiğindisi funksiyasi natijasi nima böladi?",
            "code": "#include <stdio.h>\nint sumDigits(int n) {\n    if (n == 0) return 0;\n    return (n % 10) + sumDigits(n / 10);\n}\nint main() {\n    printf(\"%d\", sumDigits(254));\n    return 0;\n}",
            "options": [
              "10",
              "9",
              "25",
              "11"
            ],
            "answer": 3,
            "explanation": "254 ning raqamlari yiğindisi: 4 + 5 + 2 = 11."
          },
          {
            "type": "predict_output",
            "q": "Blok içidagi özgaruvçining köriniş sohasi (shadowing) natijasi nima?",
            "code": "#include <stdio.h>\nint main() {\n    int x = 10;\n    {\n        int x = 99;\n    }\n    printf(\"%d\", x);\n    return 0;\n}",
            "options": [
              "10",
              "99",
              "Xatolik",
              "0"
            ],
            "answer": 0,
            "explanation": "Içki blokdagi x taşqi blok tugaşi bilan yöqoladi, taşqi x özgarmasdan 10 ligiça qoladi."
          },
          {
            "type": "predict_output",
            "q": "Preprocessor makrosi (#define) böyiça hisob-kitob natijasini toping:",
            "code": "#include <stdio.h>\n#define MULT(a, b) ((a) * (b))\nint main() {\n    printf(\"%d\", MULT(2 + 3, 4));\n    return 0;\n}",
            "options": [
              "20",
              "14",
              "24",
              "18"
            ],
            "answer": 0,
            "explanation": "((2 + 3) * (4)) = 5 * 4 = 20."
          },
          {
            "type": "multiple_choice",
            "q": "Preprocessor direktivasi orqali özgarmas qiymat belgilaş sintaksisini toping:",
            "code": "___ PI 3.14159",
            "options": [
              "const",
              "#include",
              "typedef",
              "#define"
            ],
            "answer": 3,
            "explanation": "C tilida '#define IDENTIFIER VALUE' orqali makro özgarmaslar e'lon qilinadi."
          },
          {
            "type": "predict_output",
            "q": "Enum (sanab ötiladigan tur) qiymati qanday böladi?",
            "code": "#include <stdio.h>\nenum Status { PENDING, ACTIVE = 5, COMPLETED };\nint main() {\n    printf(\"%d\", COMPLETED);\n    return 0;\n}",
            "options": [
              "6",
              "2",
              "5",
              "7"
            ],
            "answer": 0,
            "explanation": "PENDING=0, ACTIVE=5 bölsa, undan keyingi element avtomatik 1 ga oşadi: COMPLETED = 6."
          },
          {
            "type": "predict_output",
            "q": "Struktura maydonlariga murojaat natijasini aniqlang:",
            "code": "#include <stdio.h>\nstruct Student {\n    int id;\n    int score;\n};\nint main() {\n    struct Student s = {101, 95};\n    printf(\"%d:%d\", s.id, s.score);\n    return 0;\n}",
            "options": [
              "95:101",
              "101:95",
              "101",
              "95"
            ],
            "answer": 1,
            "explanation": "s.id = 101 va s.score = 95 bölib, '101:95' körinişida çop etiladi."
          },
          {
            "type": "multiple_choice",
            "q": "Struktura körsatkiçi orqali uning a'zolariga murojaat qiliş operatorini toping:",
            "code": "struct Student s = {1, 80};\nstruct Student *ptr = &s;\nprintf(\"%d\", ptr___score);",
            "options": [
              ".",
              "->",
              "::",
              "*"
            ],
            "answer": 1,
            "explanation": "Struktura körsatkiçi (pointer) orqali maydonga murojaat qilişda '->' (strelka) operatori qöllaniladi."
          },
          {
            "type": "multiple_choice",
            "q": "Yangi tur nomini hosil qiliş uçun qaysi kalit söz işlatiladi?",
            "code": "___ struct {\n    int x, y;\n} Point;",
            "options": [
              "using",
              "type",
              "define",
              "typedef"
            ],
            "answer": 3,
            "explanation": "'typedef' kalit sözi mavjud turlarga yangi qisqa nom beriş uçun işlatiladi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida dinamik xotira ajratiş funksiyasi qaysi kutubxonada joylaşgan?",
            "code": "#include <___>\nint *p = (int*)malloc(sizeof(int));",
            "options": [
              "stdlib.h",
              "stdio.h",
              "string.h",
              "math.h"
            ],
            "answer": 0,
            "explanation": "malloc, calloc, realloc va free funksiyalari <stdlib.h> sarlavha faylida e'lon qilingan."
          },
          {
            "type": "multiple_choice",
            "q": "Dinamik xotiradan ajratilgan joyni qaytarib beriş uçun qaysi funksiya çaqiriladi?",
            "code": "int *arr = (int*)malloc(10 * sizeof(int));\n// amallar bajarildi\n___(arr);",
            "options": [
              "delete",
              "free",
              "clear",
              "remove"
            ],
            "answer": 1,
            "explanation": "C tilida dinamik ajratilgan xotirani ozod qiliş uçun 'free(ptr)' çaqiriladi."
          },
          {
            "type": "multiple_choice",
            "q": "5 ta butun son uçun dinamik xotira ajratiş kodini töldiring:",
            "code": "int *arr = (int*)malloc(5 * sizeof(___));",
            "options": [
              "int*",
              "int",
              "arr",
              "5"
            ],
            "answer": 1,
            "explanation": "Har bir element hajmiga köpaytiriş kerak: '5 * sizeof(int)'."
          },
          {
            "type": "multiple_choice",
            "q": "Faylni öqiş rejimida oçiş sintaksisini töldiring:",
            "code": "FILE *fp = fopen(\"data.txt\", ___);",
            "options": [
              "\"r\"",
              "\"w\"",
              "\"read\"",
              "\"open\""
            ],
            "answer": 0,
            "explanation": "Faylni öqiş (read) rejimida oçiş uçun \"r\" rejimi uzatiladi."
          },
          {
            "type": "multiple_choice",
            "q": "Oçilgan faylni yopiş uçun qaysi funksiya işlatiladi?",
            "code": "FILE *f = fopen(\"test.txt\", \"r\");\n// fayl bilan işlaş\n___(f);",
            "options": [
              "close",
              "file_close",
              "fclose",
              "finish"
            ],
            "answer": 2,
            "explanation": "Fayl oqimini xavfsiz yopiş uçun 'fclose(f)' işlatiladi."
          },
          {
            "type": "predict_output",
            "q": "Union (birlaşma) xotirani umumiy işlatiş xususiyati böyiça natija nima?",
            "code": "#include <stdio.h>\nunion Test {\n    int a;\n    char b;\n};\nint main() {\n    union Test t;\n    t.a = 65;\n    printf(\"%c\", t.b);\n    return 0;\n}",
            "options": [
              "65",
              "0",
              "A",
              "Boş joy"
            ],
            "answer": 2,
            "explanation": "Union a'zolari bir xil xotira baytini bölişadi. 65 ASCII kodda 'A' belgisiga töğri keladi."
          },
          {
            "type": "predict_output",
            "q": "Massiv nomi körsatkiç sifatida işlatilganda natija qanday böladi?",
            "code": "#include <stdio.h>\nint main() {\n    int arr[3] = {7, 14, 21};\n    printf(\"%d\", *arr);\n    return 0;\n}",
            "options": [
              "14",
              "7",
              "21",
              "Manzil"
            ],
            "answer": 1,
            "explanation": "Massiv nomi birinçi elementining manziliga teng (&arr[0]). Şuning uçun *arr birinçi element (7) qiymatini beradi."
          }
        ],
        "cpp": [
          {
            "type": "predict_output",
            "q": "Uşbu C++ kodi bajarilgaç ekranga nima çiqadi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int x = 10, y = 3;\n    cout << x * y + x / y;\n    return 0;\n}",
            "options": [
              "30",
              "33.3",
              "34",
              "33"
            ],
            "answer": 3,
            "explanation": "10 * 3 = 30, butun sonli böliş 10 / 3 = 3. Jami: 30 + 3 = 33."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da yangi qatorga ötiş manipulyatori tuşib qolgan joyni töldiring:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << \"Salom\" << ___;\n    return 0;\n}",
            "options": [
              "newline",
              "\\n()",
              "endl",
              "endline"
            ],
            "answer": 2,
            "explanation": "'std::endl' oqimga yangi qator belgisini çiqaradi va buferni tozalaydi (flush)."
          },
          {
            "type": "multiple_choice",
            "q": "Foydalanuvçidan ma'lumot qabul qiliş operatori töğri yozilgan qatorni toping:",
            "code": "int age;\ncin ___ age;",
            "options": [
              "<<",
              "->",
              "=>",
              ">>"
            ],
            "answer": 3,
            "explanation": "cin bilan kiritiş oqimi operatori '>>' (extraction operator) işlatiladi."
          },
          {
            "type": "predict_output",
            "q": "Havola (reference) orqali özgaruvçi qiymati özgarganda nima çiqadi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 15;\n    int &ref = a;\n    ref = 40;\n    cout << a;\n    return 0;\n}",
            "options": [
              "15",
              "0",
              "40",
              "Manzil"
            ],
            "answer": 2,
            "explanation": "ref bu 'a' özgaruvçisining muqobil nomi (taxallusi). ref özgarsa, 'a' ham bevosita 40 böladi."
          },
          {
            "type": "predict_output",
            "q": "Standart parametrli (default parameter) funksiya natijasini toping:",
            "code": "#include <iostream>\nusing namespace std;\nint calc(int a, int b = 5) {\n    return a * b;\n}\nint main() {\n    cout << calc(6);\n    return 0;\n}",
            "options": [
              "30",
              "6",
              "5",
              "0"
            ],
            "answer": 0,
            "explanation": "Faqat birinçi argument (6) uzatildi, b parametriga esa standart 5 qiymati olindi: 6 * 5 = 30."
          },
          {
            "type": "predict_output",
            "q": "Funksiyalarni qayta yuklaş (function overloading) natijasi nima böladi?",
            "code": "#include <iostream>\nusing namespace std;\nvoid print(int x) { cout << \"int\"; }\nvoid print(double x) { cout << \"double\"; }\nint main() {\n    print(5.5);\n    return 0;\n}",
            "options": [
              "int",
              "intdouble",
              "double",
              "Xatolik"
            ],
            "answer": 2,
            "explanation": "5.5 kasr soni double turiga mos kelgani uçun 'print(double)' funksiyasi çaqiriladi."
          },
          {
            "type": "multiple_choice",
            "q": "Özgaruvçi turini kompilyator avtomatik aniqlaşi uçun qaysi kalit söz işlatiladi?",
            "code": "___ pi = 3.14159;\n// pi ning turi avtomatik double böladi",
            "options": [
              "auto",
              "var",
              "dynamic",
              "let"
            ],
            "answer": 0,
            "explanation": "C++11 dan boşlab 'auto' kalit sözi initsializatsiya qilinayotgan qiymat asosida turni avtomatik aniqlaydi."
          },
          {
            "type": "predict_output",
            "q": "Range-based for sikli natijasini aniqlang:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int nums[] = {2, 4, 6};\n    int sum = 0;\n    for(int x : nums) {\n        sum += x;\n    }\n    cout << sum;\n    return 0;\n}",
            "options": [
              "6",
              "10",
              "12",
              "14"
            ],
            "answer": 2,
            "explanation": "Sikl nums massivining har bir elementini ketma-ket qöşib çiqadi: 2 + 4 + 6 = 12."
          },
          {
            "type": "predict_output",
            "q": "Range-based for siklida havola (&) işlatilganda massiv qanday özgaradi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {1, 2, 3};\n    for(int &x : a) {\n        x *= 2;\n    }\n    cout << a[0] << a[1] << a[2];\n    return 0;\n}",
            "options": [
              "123",
              "222",
              "246",
              "666"
            ],
            "answer": 2,
            "explanation": "Havola (&x) işlatilgani tufayli massivdagi har bir element 2 ga köpayadi: {2, 4, 6}."
          },
          {
            "type": "multiple_choice",
            "q": "Dinamik xotira ajratiş uçun C++ operatorini töldiring:",
            "code": "int *p = ___ int(100);",
            "options": [
              "malloc",
              "new",
              "alloc",
              "create"
            ],
            "answer": 1,
            "explanation": "C++ da dinamik ob'ekt yaratiş uçun 'new' operatori işlatiladi."
          },
          {
            "type": "multiple_choice",
            "q": "Dinamik massivni xotiradan töğri öçiriş operatorini toping:",
            "code": "int *arr = new int[50];\n// amallar bajarildi\n___ arr;",
            "options": [
              "delete",
              "free()",
              "delete[]",
              "destroy"
            ],
            "answer": 2,
            "explanation": "Dinamik massivlar 'new[]' bilan yaratiladi va 'delete[]' operatori orqali öçiriladi."
          },
          {
            "type": "predict_output",
            "q": "std::string birlaştiriş (concatenation) natijasi nima böladi?",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s1 = \"Data \", s2 = \"Structures\";\n    string s3 = s1 + s2;\n    cout << s3;\n    return 0;\n}",
            "options": [
              "DataStructures",
              "Data",
              "Data Structures",
              "Structures"
            ],
            "answer": 2,
            "explanation": "'+' operatori std::string obyektlarini birlaştiradi: 'Data Structures'."
          },
          {
            "type": "predict_output",
            "q": "std::string ning length() metodi böyiça natijani toping:",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string text = \"KIUT University\";\n    cout << text.length();\n    return 0;\n}",
            "options": [
              "14",
              "15",
              "16",
              "4"
            ],
            "answer": 1,
            "explanation": "\"KIUT University\" satrida probel bilan birga jami 15 ta belgi mavjud."
          },
          {
            "type": "predict_output",
            "q": "std::string ning substr() metodi natijasi nima böladi?",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string str = \"Programming\";\n    cout << str.substr(0, 4);\n    return 0;\n}",
            "options": [
              "Program",
              "Pro",
              "ming",
              "Prog"
            ],
            "answer": 3,
            "explanation": "substr(0, 4) 0-indeksdan boşlab 4 ta belgini qirqib oladi: 'Prog'."
          },
          {
            "type": "predict_output",
            "q": "std::vector ga element qöşiş va hajmini aniqlaş natijasi:",
            "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v;\n    v.push_back(10);\n    v.push_back(20);\n    v.push_back(30);\n    cout << v.size() << \" \" << v[1];\n    return 0;\n}",
            "options": [
              "3 20",
              "3 10",
              "2 20",
              "3 30"
            ],
            "answer": 0,
            "explanation": "3 ta element qöşildi (size = 3). 1-indeksdagi element 20 ga teng."
          },
          {
            "type": "predict_output",
            "q": "std::vector ning pop_back() amali natijasini toping:",
            "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {5, 10, 15};\n    v.pop_back();\n    cout << v.back();\n    return 0;\n}",
            "options": [
              "15",
              "5",
              "10",
              "0"
            ],
            "answer": 2,
            "explanation": "pop_back() oxirgi elementni (15) öçiradi. Şundan söng v.back() yangi oxirgi element 10 ni qaytaradi."
          },
          {
            "type": "multiple_choice",
            "q": "Vektorning barça elementlarini öçirib taşlaş metodi qaysi?",
            "code": "vector<int> nums = {1, 2, 3};\nnums.___(); // ölçami 0 böladi",
            "options": [
              "erase",
              "clear",
              "empty",
              "remove"
            ],
            "answer": 1,
            "explanation": "nums.clear() barça elementlarni tozalab, vektorni böş holatga keltiradi."
          },
          {
            "type": "predict_output",
            "q": "std::swap funksiyasi işlaş natijasini toping:",
            "code": "#include <iostream>\n#include <utility>\nusing namespace std;\nint main() {\n    int a = 7, b = 14;\n    swap(a, b);\n    cout << a << \" \" << b;\n    return 0;\n}",
            "options": [
              "7 14",
              "14 7",
              "14 14",
              "7 7"
            ],
            "answer": 1,
            "explanation": "std::swap funksiyasi ikkala özgaruvçining qiymatlarini özaro almaştiradi."
          },
          {
            "type": "predict_output",
            "q": "std::pair strukturasidan elementlarni öqiş natijasi nima?",
            "code": "#include <iostream>\n#include <utility>\nusing namespace std;\nint main() {\n    pair<int, string> p = {101, \"Ali\"};\n    cout << p.first << \" \" << p.second;\n    return 0;\n}",
            "options": [
              "101 Ali",
              "Ali 101",
              "101",
              "Ali"
            ],
            "answer": 0,
            "explanation": "std::pair ning birinçi a'zosi p.first (101), ikkinçisi p.second (\"Ali\")."
          },
          {
            "type": "predict_output",
            "q": "std::set töplamining unikalik xususiyati natijasi nima böladi?",
            "code": "#include <iostream>\n#include <set>\nusing namespace std;\nint main() {\n    set<int> s = {3, 1, 3, 2, 1};\n    cout << s.size();\n    return 0;\n}",
            "options": [
              "5",
              "3",
              "4",
              "2"
            ],
            "answer": 1,
            "explanation": "std::set dublikatlarni saqlamaydi va saralaydi. Qolgan elementlar {1, 2, 3}, hajmi 3."
          },
          {
            "type": "multiple_choice",
            "q": "Sinf a'zolariga hamma joydan erkin kiriş imkonini beruvçi spetsifikatorni toping:",
            "code": "class Box {\n___:\n    int width;\n};",
            "options": [
              "private",
              "protected",
              "friend",
              "public"
            ],
            "answer": 3,
            "explanation": "'public' bölimidagi a'zolar sinf taşqarisidan töğridan-töğri çaqirilişi mumkin."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da sinf (class) içida sukut böyiça (default) qaysi köriniş darajasi amal qiladi?",
            "code": "class Person {\n    string name; // qaysi daraja?\n};",
            "options": [
              "private",
              "public",
              "protected",
              "internal"
            ],
            "answer": 0,
            "explanation": "class da sukut böyiça barça a'zolar private böladi (struct da esa public)."
          },
          {
            "type": "predict_output",
            "q": "Sinf konstruktori (constructor) çaqirilganda natija nima böladi?",
            "code": "#include <iostream>\nusing namespace std;\nclass Counter {\npublic:\n    int val;\n    Counter() { val = 10; }\n};\nint main() {\n    Counter c;\n    cout << c.val;\n    return 0;\n}",
            "options": [
              "0",
              "10",
              "Axlat qiymat",
              "Xatolik"
            ],
            "answer": 1,
            "explanation": "Ob'ekt yaratilganda default konstruktor avtomatik çaqirilib, val ga 10 qiymati yuklanadi."
          },
          {
            "type": "multiple_choice",
            "q": "Sinf destruktori (destructor) sintaksisidagi belgi qaysi?",
            "code": "class MyResource {\npublic:\n    ___MyResource() { /* resursni tozalaş */ }\n};",
            "options": [
              "~",
              "*",
              "!",
              "^"
            ],
            "answer": 0,
            "explanation": "Destruktor nomi sinf nomi bilan bir xil bölib, oldiga tilda '~' belgisi qöyiladi."
          },
          {
            "type": "predict_output",
            "q": "Parametrli konstruktor bilan işlaş natijasini toping:",
            "code": "#include <iostream>\nusing namespace std;\nclass Rect {\npublic:\n    int w, h;\n    Rect(int a, int b) : w(a), h(b) {}\n    int area() { return w * h; }\n};\nint main() {\n    Rect r(4, 5);\n    cout << r.area();\n    return 0;\n}",
            "options": [
              "9",
              "20",
              "45",
              "10"
            ],
            "answer": 1,
            "explanation": "r ob'ekti w=4, h=5 bilan initsializatsiya qilindi. area() = 4 * 5 = 20."
          },
          {
            "type": "multiple_choice",
            "q": "Sinf a'zosi ob'ektning öziga körsatuvçi körsatkiç qanday nomlanadi?",
            "code": "void setX(int x) {\n    ___->x = x;\n}",
            "options": [
              "self",
              "me",
              "base",
              "this"
            ],
            "answer": 3,
            "explanation": "'this' körsatkiçi joriy ob'ektning manzilini körsatadi."
          },
          {
            "type": "multiple_choice",
            "q": "Metodni sinf taşqarisida aniqlaşda qaysi operator işlatiladi?",
            "code": "class Car {\npublic:\n    void drive();\n};\nvoid Car___drive() {\n    // tanasi\n}",
            "options": [
              "->",
              ".",
              ":",
              "::"
            ],
            "answer": 3,
            "explanation": "Köriniş sohasi operatori (scope resolution operator) '::' sinf a'zolarini taşqarida aniqlaşda qöllaniladi."
          },
          {
            "type": "predict_output",
            "q": "Statik a'zo özgaruvçi (static member) qiymati qanday özgaradi?",
            "code": "#include <iostream>\nusing namespace std;\nclass Item {\npublic:\n    static int count;\n    Item() { count++; }\n};\nint Item::count = 0;\nint main() {\n    Item a, b, c;\n    cout << Item::count;\n    return 0;\n}",
            "options": [
              "3",
              "1",
              "0",
              "2"
            ],
            "answer": 0,
            "explanation": "Statik a'zo barça ob'ektlar uçun yagona xotirada saqlanadi. 3 ta ob'ekt yaratilgaç count 3 böladi."
          },
          {
            "type": "multiple_choice",
            "q": "Bitta sinfdan boşqa sinf meros oliş (inheritance) sintaksisini töldiring:",
            "code": "class Animal { };\nclass Cat ___ public Animal { };",
            "options": [
              ":",
              "->",
              "extends",
              "implements"
            ],
            "answer": 0,
            "explanation": "C++ da vorislik e'lon qilişda ikki nuqta ':' va kiriş spetsifikatori (masalan, public) qöllaniladi."
          },
          {
            "type": "predict_output",
            "q": "Merosxörlikda voris sinf metod çaqirişi natijasini aniqlang:",
            "code": "#include <iostream>\nusing namespace std;\nclass Base {\npublic:\n    int getVal() { return 100; }\n};\nclass Derived : public Base {\npublic:\n    int getDouble() { return getVal() * 2; }\n};\nint main() {\n    Derived d;\n    cout << d.getDouble();\n    return 0;\n}",
            "options": [
              "100",
              "0",
              "Xatolik",
              "200"
            ],
            "answer": 3,
            "explanation": "Derived sinfi Base dagi getVal() metodini meros qilib oladi: 100 * 2 = 200."
          },
          {
            "type": "multiple_choice",
            "q": "Dinamik polimorfizm (keç boğlaş) hosil qiliş uçun metod oldiga qaysi kalit söz yoziladi?",
            "code": "class Shape {\npublic:\n    ___ void draw();\n};",
            "options": [
              "override",
              "virtual",
              "dynamic",
              "abstract"
            ],
            "answer": 1,
            "explanation": "'virtual' kalit sözi metodni keç boğlanadigan (dinamik polimorfik) qilib belgilaydi."
          },
          {
            "type": "predict_output",
            "q": "Virtual metod orqali polimorfizm işlaşi natijasini toping:",
            "code": "#include <iostream>\nusing namespace std;\nclass A {\npublic:\n    virtual void show() { cout << \"A\"; }\n};\nclass B : public A {\npublic:\n    void show() override { cout << \"B\"; }\n};\nint main() {\n    A *ptr = new B();\n    ptr->show();\n    delete ptr;\n    return 0;\n}",
            "options": [
              "B",
              "A",
              "AB",
              "Xatolik"
            ],
            "answer": 0,
            "explanation": "ptr ob'ekti aslida B turidagi xotirani körsatgani va show virtual bölgani uçun B ning show() metodi işlaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Abstrakt sinf hosil qiliş uçun toza virtual funksiya (pure virtual function) sintaksisini toping:",
            "code": "class Abstract {\npublic:\n    virtual void run() = ___;\n};",
            "options": [
              "null",
              "nullptr",
              "0",
              "void"
            ],
            "answer": 2,
            "explanation": "'= 0;' yozuvi toza virtual funksiyani bildiradi va sinfni abstrakt sinfga aylantiradi."
          },
          {
            "type": "multiple_choice",
            "q": "Voris sinfda asosiy sinf virtual metodini töğri qayta aniqlanganini tekşiruvçi spetsifikator qaysi?",
            "code": "void show() ___ { }",
            "options": [
              "final",
              "override",
              "virtual",
              "overload"
            ],
            "answer": 1,
            "explanation": "'override' spetsifikatori metod haqiqatan ham asosiy sinfdagi virtual metodni qayta aniqlayotganini tekşiradi."
          },
          {
            "type": "predict_output",
            "q": "Funksiya şabloni (template function) natijasini hisoblang:",
            "code": "#include <iostream>\nusing namespace std;\ntemplate <typename T>\nT getMax(T a, T b) {\n    return (a > b) ? a : b;\n}\nint main() {\n    cout << getMax(12, 25);\n    return 0;\n}",
            "options": [
              "12",
              "0",
              "Xatolik",
              "25"
            ],
            "answer": 3,
            "explanation": "getMax şabloni int turi bilan çaqirilib, (12, 25) lardan kattasini (25) qaytaradi."
          },
          {
            "type": "multiple_choice",
            "q": "Şablon e'lon qiliş uçun qaysi kalit söz işlatiladi?",
            "code": "___ <typename T>\nclass Box { T data; };",
            "options": [
              "template",
              "generic",
              "typename",
              "pattern"
            ],
            "answer": 0,
            "explanation": "C++ da şablonlar 'template <typename T>' yoki 'template <class T>' orqali e'lon qilinadi."
          },
          {
            "type": "predict_output",
            "q": "Istisnolarni uşlaş (try-catch) bloki natijasi nima böladi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    try {\n        throw 404;\n    } catch(int err) {\n        cout << \"Xato: \" << err;\n    }\n    return 0;\n}",
            "options": [
              "404",
              "Xatolik",
              "Xato: 404",
              "Dastur töxtadi"
            ],
            "answer": 2,
            "explanation": "throw 404 orqali butun sonli istisno taşlandi va catch(int err) uni uşlab 'Xato: 404' çiqardi."
          },
          {
            "type": "multiple_choice",
            "q": "Barça turdagi istisnolarni uşlovçi universal catch blokini toping:",
            "code": "try { /* ... */ }\ncatch(___) {\n    cout << \"Noma'lum xatolik\";\n}",
            "options": [
              "exception",
              "any",
              "*",
              "..."
            ],
            "answer": 3,
            "explanation": "'catch(...)' har qanday turdagi uşlanmagan istisnoni (catch-all) tutib oladi."
          },
          {
            "type": "predict_output",
            "q": "Lambda funksiya natijasini aniqlang:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    auto square = [](int x) { return x * x; };\n    cout << square(6);\n    return 0;\n}",
            "options": [
              "12",
              "6",
              "0",
              "36"
            ],
            "answer": 3,
            "explanation": "Lambda funksiya sonning kvadratini hisoblaydi: 6 * 6 = 36."
          },
          {
            "type": "predict_output",
            "q": "Lambda funksiyada taşqi özgaruvçini qiymat böyiça qamrab oliş ([=]):",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int factor = 3;\n    auto mult = [=](int a) { return a * factor; };\n    cout << mult(7);\n    return 0;\n}",
            "options": [
              "21",
              "10",
              "7",
              "3"
            ],
            "answer": 0,
            "explanation": "'[=]' taşqi özgaruvçilarni qiymat böyiça oladi: 7 * 3 = 21."
          },
          {
            "type": "predict_output",
            "q": "Rekursiv Fibonaççi funksiyasi natijasi qanday böladi?",
            "code": "#include <iostream>\nusing namespace std;\nint fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}\nint main() {\n    cout << fib(5);\n    return 0;\n}",
            "options": [
              "8",
              "5",
              "3",
              "13"
            ],
            "answer": 1,
            "explanation": "Fibonaççi qatori: 0, 1, 1, 2, 3, 5, 8... 5-element 5 ga teng."
          },
          {
            "type": "predict_output",
            "q": "Rekursiv teskari çop etiş natijasini toping:",
            "code": "#include <iostream>\nusing namespace std;\nvoid printRev(int n) {\n    if (n == 0) return;\n    cout << n;\n    printRev(n - 1);\n}\nint main() {\n    printRev(3);\n    return 0;\n}",
            "options": [
              "123",
              "321",
              "333",
              "0"
            ],
            "answer": 1,
            "explanation": "Har çaqiruvda avval n çop etiladi va n-1 çaqiriladi: '321'."
          },
          {
            "type": "multiple_choice",
            "q": "Faylga ma'lumot yoziş uçun C++ da qaysi oqim klassi işlatiladi?",
            "code": "#include <fstream>\n___ outFile(\"test.txt\");\noutFile << \"Salom!\";",
            "options": [
              "ifstream",
              "fstream",
              "ofstream",
              "iostream"
            ],
            "answer": 2,
            "explanation": "'ofstream' (output file stream) faylga ma'lumot yoziş uçun ixtisoslaşgan."
          },
          {
            "type": "multiple_choice",
            "q": "Fayldan ma'lumot öqiş uçun qaysi oqim sinfi işlatiladi?",
            "code": "#include <fstream>\n___ inFile(\"test.txt\");",
            "options": [
              "ofstream",
              "fstream",
              "file",
              "ifstream"
            ],
            "answer": 3,
            "explanation": "'ifstream' (input file stream) fayldan ma'lumot öqiş uçun möljallangan."
          },
          {
            "type": "predict_output",
            "q": "std::map assotsiativ massivida qiymat oliş natijasini toping:",
            "code": "#include <iostream>\n#include <map>\nusing namespace std;\nint main() {\n    map<string, int> ages;\n    ages[\"Jasur\"] = 21;\n    ages[\"Malika\"] = 19;\n    cout << ages[\"Jasur\"];\n    return 0;\n}",
            "options": [
              "21",
              "19",
              "0",
              "Jasur"
            ],
            "answer": 0,
            "explanation": "ages[\"Jasur\"] kalit böyiça mos keluvçi qiymat 21 ni qaytaradi."
          },
          {
            "type": "multiple_choice",
            "q": "Faqat bitta egalikka ega aqlli körsatkiç (smart pointer) qaysi?",
            "code": "#include <memory>\nstd::___<int> ptr = std::make_unique<int>(42);",
            "options": [
              "unique_ptr",
              "shared_ptr",
              "weak_ptr",
              "auto_ptr"
            ],
            "answer": 0,
            "explanation": "'std::unique_ptr' ob'ekt ustidan mutlaq yagona egalikni ta'minlaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Bir neçta körsatkiçlar bitta manzilni bölişişi mumkin bölgan aqlli körsatkiç qaysi?",
            "code": "#include <memory>\nstd::___<int> p1 = std::make_shared<int>(10);",
            "options": [
              "unique_ptr",
              "shared_ptr",
              "weak_ptr",
              "raw_ptr"
            ],
            "answer": 1,
            "explanation": "'std::shared_ptr' mos yozuvlar hisoblagiçi (reference counting) bilan işlaydi."
          },
          {
            "type": "predict_output",
            "q": "Operatorlarni qayta yuklaş (operator overloading) natijasi nima böladi?",
            "code": "#include <iostream>\nusing namespace std;\nclass Point {\npublic:\n    int x, y;\n    Point(int a, int b) : x(a), y(b) {}\n    Point operator+(const Point &o) {\n        return Point(x + o.x, y + o.y);\n    }\n};\nint main() {\n    Point p1(1, 2), p2(3, 4);\n    Point p3 = p1 + p2;\n    cout << p3.x << \",\" << p3.y;\n    return 0;\n}",
            "options": [
              "3,6",
              "4,6",
              "4,5",
              "1,2"
            ],
            "answer": 1,
            "explanation": "p1 + p2 operator+ ni çaqiradi: x = 1 + 3 = 4, y = 2 + 4 = 6. Natija: '4,6'."
          },
          {
            "type": "predict_output",
            "q": "Özgarmas a'zo metod (const member function) xususiyati böyiça natija:",
            "code": "#include <iostream>\nusing namespace std;\nclass Value {\n    int v;\npublic:\n    Value(int x) : v(x) {}\n    int get() const { return v * 2; }\n};\nint main() {\n    const Value val(8);\n    cout << val.get();\n    return 0;\n}",
            "options": [
              "8",
              "0",
              "Xatolik",
              "16"
            ],
            "answer": 3,
            "explanation": "'const' deb belgilangan metodlar const ob'ektlar orqali çaqirilişi mumkin va holatni özgartirmaydi: 8 * 2 = 16."
          },
          {
            "type": "predict_output",
            "q": "std::sort algoritmi massivni qanday tartiblaydi?",
            "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v = {9, 2, 5};\n    sort(v.begin(), v.end());\n    cout << v[0] << v[1] << v[2];\n    return 0;\n}",
            "options": [
              "952",
              "925",
              "259",
              "295"
            ],
            "answer": 2,
            "explanation": "std::sort sukut böyiça elementlarni ösiş tartibida saralaydi: 2, 5, 9."
          }
        ],
        "dual": [
          {
            "type": "multiple_choice",
            "q": "C va C++ tillarida dinamik xotira ajratiş amallari qanday farqlanadi?",
            "code": "// C uslubi:\nint *a = (int*)malloc(sizeof(int));\nfree(a);\n\n// C++ uslubi:\nint *b = new int;\ndelete b;",
            "options": [
              "C da new/delete, C++ da malloc/free işlatiladi",
              "Har ikki tilda ham faqat new va delete mavjud",
              "C da malloc/free funksiyalari, C++ da new/delete operatorlari işlatiladi",
              "C tilida dinamik xotira ajratiş imkoniyati umuman yöq"
            ],
            "answer": 2,
            "explanation": "C tilida xotira malloc/free kutubxona funksiyalari orqali, C++ da esa tur xavfsizligiga ega new/delete operatorlari bilan boşqariladi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da konsolga ma'lumot çiqarişning asosiy vositalari qaysilar?",
            "code": "// C kiritiş/çiqariş:\nprintf(\"Yoş: %d\", age);\nscanf(\"%d\", &age);\n\n// C++ kiritiş/çiqariş:\ncout << \"Yoş: \" << age;\ncin >> age;",
            "options": [
              "C da cout, C++ da printf",
              "Har ikkalasida faqat System.out.print() işlatiladi",
              "C++ da printf() dan foydalaniş mutlaqo taqiqlangan",
              "C da printf() funksiyasi, C++ da esa std::cout oqimi"
            ],
            "answer": 3,
            "explanation": "C da formatlangan printf() işlatiladi, C++ da oqim operatori (<<) bilan birga std::cout qulayligi mavjud."
          },
          {
            "type": "multiple_choice",
            "q": "Strukturalar (struct) böyiça C va C++ ning muhim farqini körsating:",
            "code": "// C++ da struktura metod va konstruktorga ega böladi:\nstruct Point {\n    int x, y;\n    void show() { cout << x << y; }\n};",
            "options": [
              "C da struct faqat maydonlarni saqlaydi, C++ da esa metodlar, konstruktor va kiriş darajalariga ega bölişi mumkin",
              "C da struct metodlarga ega böladi, C++ da esa faqat özgaruvçilarga",
              "C++ tilida struct kalit sözi olib taşlangan",
              "Ikkala tilda ham struct aynan bir xil va metodlarni qöllab-quvvatlamaydi"
            ],
            "answer": 0,
            "explanation": "C++ da struct sinfga deyarli tenglaştirilgan: metodlar, konstruktorlar va vorislikni qöllab-quvvatlaydi, faqat sukut böyiça public böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C da struktura özgaruvçisini e'lon qilişda qanday talab mavjud?",
            "code": "struct Point { int x, y; };\n// C tilida özgaruvçi yaratiş:",
            "options": [
              "C da 'Point p;' deb bemalol yoziş kifoya",
              "C da 'struct Point p;' deb yozilişi şart (agar typedef qilinmagan bölsa)",
              "C da faqat new Point() deb oçiş mumkin",
              "C da strukturalar ob'ekt yarata olmaydi"
            ],
            "answer": 1,
            "explanation": "C tilida struct teg nomi töliq tur nomi hisoblanmaydi, şu sababli 'struct Point p;' yoziş yoki 'typedef struct' işlatiş şart."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ tillarida 'bool' mantiqiy turining mavjudligi qanday farq qiladi?",
            "code": "// C99 da:\n#include <stdbool.h>\nbool flag = true;\n\n// C++ da:\nbool flag = true; // töğridan-töğri işlaydi",
            "options": [
              "C da bool kalit söz, C++ da esa mavjud emas",
              "Heç qaysi tilda bool yöq, faqat int 0 va 1 bor",
              "C++ da bool örnatilgan kalit söz, C99 da esa <stdbool.h> sarlavhasi talab etiladi",
              "C++ da bool faqat 0 va 1 qabul qiladi, C da esa true/false"
            ],
            "answer": 2,
            "explanation": "C++ da bool, true va false örnatilgan (built-in) kalit sözlardir. C tilida (C99 dan) ulardan foydalaniş uçun <stdbool.h> ulanişi kerak."
          },
          {
            "type": "multiple_choice",
            "q": "Funksiyalarni qayta yuklaş (function overloading) qaysi tilda qöllab-quvvatlanadi?",
            "code": "// Nomlari bir xil, parametrlari har xil:\nvoid print(int a);\nvoid print(double a);",
            "options": [
              "Faqat C tilida",
              "Har ikki tilda ham birdek töliq qöllab-quvvatlanadi",
              "Heç birida yöq",
              "Faqat C++ da (funksiya nomlari bir xil, parametrlari har xil bölişi mumkin)"
            ],
            "answer": 3,
            "explanation": "C++ nomlarni bezaş (name mangling) orqali overloadingni qöllab-quvvatlaydi, C tilida esa har bir funksiya yagona nomga ega bölişi şart."
          },
          {
            "type": "multiple_choice",
            "q": "Havola (reference) mexanizmi qaysi tilda mavjud?",
            "code": "int x = 10;\nint &ref = x; // ref özgarsa x ham özgaradi\nref = 25;",
            "options": [
              "Faqat C tilida mavjud",
              "Ikkala tilda ham bir xil işlatiladi",
              "C++ da faqat sinflar içida işlatilişi mumkin",
              "Faqat C++ tilida mavjud"
            ],
            "answer": 3,
            "explanation": "C tilida faqat körsatkiçlar (pointers) bor, havolalar (references) esa C++ da qöşilgan qulay vositadir."
          },
          {
            "type": "multiple_choice",
            "q": "Nomlar fazosi (namespace) qaysi tilga xos imkoniyat?",
            "code": "namespace Math {\n    int add(int a, int b);\n}",
            "options": [
              "Faqat C tiliga xos",
              "Ikkala tilda ham 'namespace' kalit sözi bor",
              "C tilida barça kutubxonalar namespace içida böladi",
              "Faqat C++ ga xos (nomlar töqnaşuvini oldini oladi)"
            ],
            "answer": 3,
            "explanation": "C tilida yagona global köriniş sohasi bor, C++ da esa nomlar töqnaşuvini bartaraf etiş uçun 'namespace' kiritilgan."
          },
          {
            "type": "multiple_choice",
            "q": "C da malloc natijasini mos körsatkiç turiga ötkaziş (casting) talabi C++ da qanday?",
            "code": "int *p = (int*)malloc(sizeof(int));",
            "options": [
              "C da xatolik beradi, faqat C++ da işlaydi",
              "C da (int*) ixtiyoriy, lekin C++ da malloc işlatilsa aniq tur özgartiriş şart",
              "Har ikki tilda ham doimo ixtiyoriy",
              "C++ da malloc işlatilsa kompilyator xatolik beradi"
            ],
            "answer": 1,
            "explanation": "C da void* ixtiyoriy körsatkiç turiga avtomatik ötadi, C++ da esa qat'iy turlaş sababli void* ni boşqa turga aniq cast qiliş talab etiladi."
          },
          {
            "type": "multiple_choice",
            "q": "Böş körsatkiç (null pointer) ifodalaşda C++11 ning C dan asosiy afzalligi nima?",
            "code": "// C uslubi: int *p = NULL;\n// C++11 uslubi:\nint *p = nullptr;",
            "options": [
              "C dagi nullptr C++ dagi NULL dan kuçsizroq",
              "C dagi NULL (0) örniga C++ da tur jihatdan xavfsiz 'nullptr' kiritilgan",
              "C++ da NULL butunlay taqiqlangan",
              "Ikkala tilda ham faqat 0 işlatiladi"
            ],
            "answer": 1,
            "explanation": "nullptr bu alohida std::nullptr_t turiga ega bölib, butun sonli 0 bilan aralaşib ketmaydi va funksiyalarni qayta yuklaşda xavfsizlik beradi."
          },
          {
            "type": "predict_output",
            "q": "Quyidagi C++ kodida C uslubidagi printf işlatilganda nima çiqadi?",
            "code": "#include <cstdio>\nint main() {\n    int val = 42;\n    printf(\"Natija: %d\", val);\n    return 0;\n}",
            "options": [
              "42",
              "Natija: %d",
              "Xatolik",
              "Natija: 42"
            ],
            "answer": 3,
            "explanation": "C++ C tilining kutubxonasini <cstdio> orqali töliq qöllab-quvvatlaydi va printf odatdagidek işlaydi."
          },
          {
            "type": "predict_output",
            "q": "C++ da yangi satr (string) obyektining C satriga (char*) aylantirilişi natijasi:",
            "code": "#include <iostream>\n#include <string>\n#include <cstdio>\nusing namespace std;\nint main() {\n    string s = \"Salom\";\n    printf(\"%s\", s.c_str());\n    return 0;\n}",
            "options": [
              "Salom",
              "s",
              "c_str",
              "Xatolik"
            ],
            "answer": 0,
            "explanation": "s.c_str() metodi std::string ni C tilidagi const char* ga aylantiradi va printf orqali çop etiladi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilidagi <string.h> kutubxonasining C++ dagi standart muqobili qanday nomlanadi?",
            "code": "// C kutubxonasi:\n#include <string.h>\n// C++ muqobili:\n#include <___>",
            "options": [
              "string",
              "str.h",
              "strings",
              "cstring"
            ],
            "answer": 3,
            "explanation": "C kutubxonalari C++ da 'c' prefiksi bilan öraladi: <string.h> -> <cstring>."
          },
          {
            "type": "multiple_choice",
            "q": "C tilidagi <math.h> kutubxonasining C++ dagi muqobil sarlavhasi qaysi?",
            "code": "// C matematika kutubxonasi:\n#include <math.h>\n// C++ muqobili:\n#include <___>",
            "options": [
              "math",
              "c_math",
              "cmath",
              "math.hpp"
            ],
            "answer": 2,
            "explanation": "C dagi <math.h> C++ standartida <cmath> sifatida std nomlar fazosiga joylaştirilgan."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da özgarmas (const) özgaruvçilarning köriniş sohasi (linkage) C dan qanday farq qiladi?",
            "code": "const int MAX_LIMIT = 100;\n// C++ da sukut böyiça internal linkage",
            "options": [
              "C da const faqat funksiya içida böladi",
              "C++ da const özgaruvçi qiymatini özgartiriş mumkin",
              "C++ da const özgaruvçilar sukut böyiça internal linkage (içki), C da esa external (taşqi)",
              "Ikkala tilda ham töliq bir xil"
            ],
            "answer": 2,
            "explanation": "C++ da global const sukut böyiça static (internal) böladi va boşqa fayllarga avtomatik körinmaydi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da xatoliklarni qayta işlaşning (error handling) C dan asosiy ustunligi nima?",
            "code": "try {\n    throw runtime_error(\"Xato yuz berdi\");\n} catch(const exception &e) {\n    cout << e.what();\n}",
            "options": [
              "C da xatoliklar qaytiş kodlari orqali tekşiriladi, C++ da istisnolar (try-catch) mexanizmi mavjud",
              "C++ da xatolar umuman yuz bermaydi",
              "C tilida try-catch kuçliroq",
              "C da faqat abort() çaqiriladi"
            ],
            "answer": 0,
            "explanation": "C++ da istisnolar (exceptions) çaqiruv steki böylab töğri nuqtaga yetib boradi va resurslarni ozod qiliş (RAII) imkonini beradi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ ning RAII (Resource Acquisition Is Initialization) qoidasi nima degani?",
            "code": "class FileGuard {\n    FILE *fp;\npublic:\n    FileGuard(const char *fn) { fp = fopen(fn, \"r\"); }\n    ~FileGuard() { if(fp) fclose(fp); }\n};",
            "options": [
              "Xotira doimo dastur boşida ajratiladi",
              "Barça özgaruvçilar global bölişi kerak",
              "Resurs konstruktorda olinadi va destruktorda avtomatik ozod qilinadi",
              "Dastur xatolik bilan tugaganda qayta işga tuşadi"
            ],
            "answer": 2,
            "explanation": "RAII ob'ekt xotiradan öçganda (skopdan çiqqanda) destruktori avtomatik işga tuşib fayl/xotirani tozalaşini bildiradi."
          },
          {
            "type": "predict_output",
            "q": "C++ da funksiyaga havolali parametr (&) va C dagi körsatkiçli parametr (*) soliştirilganda:",
            "code": "#include <iostream>\nusing namespace std;\nvoid modifyCpp(int &x) { x += 10; }\nint main() {\n    int a = 20;\n    modifyCpp(a);\n    cout << a;\n    return 0;\n}",
            "options": [
              "20",
              "10",
              "Xatolik",
              "30"
            ],
            "answer": 3,
            "explanation": "C++ da havolali parametr çaqiruvçiga '&' qöymasdan tabiiy sintaksisda özgaruvçini özgartiriş imkonini beradi: 20 + 10 = 30."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ da 'void*' körsatkiçidan foydalaniş farqi qaysi javobda töğri körsatilgan?",
            "code": "void *vp = malloc(4);\n// C da mumkin: int *p = vp;\n// C++ da: int *p = (int*)vp;",
            "options": [
              "C da void* ixtiyoriy körsatkiçga avtomatik özgaradi, C++ da esa qat'iy cast talab etiladi",
              "C++ da void* umuman işlatilmaydi",
              "C da void* işlatiş xatolik beradi",
              "Ikkala tilda ham int* = void* töğridan-töğri ötadi"
            ],
            "answer": 0,
            "explanation": "C++ turlar xavfsizligiga qattiq rioya qiladi, şuning uçun 'int *p = (int*)voidPtr;' kabi aniq cast qiliş talab etiladi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da C kodini töğri çaqiriş va nomlarni bezaşni (name mangling) öçiriş uçun nima yoziladi?",
            "code": "___ {\n    #include \"c_library.h\"\n}",
            "options": [
              "extern C++",
              "using C",
              "extern \"C\"",
              "#pragma C"
            ],
            "answer": 2,
            "explanation": "extern \"C\" bloki C++ kompilyatoriga uşbu funksiyalarni C qoidasi böyiça (bezaşsiz) kompilyatsiya qilişni bildiradi."
          },
          {
            "type": "predict_output",
            "q": "C va C++ da belgi konstantalarining ('A') hajmi (sizeof) qanday farqlanadi?",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << sizeof('A');\n    return 0;\n}",
            "options": [
              "4",
              "1",
              "2",
              "8"
            ],
            "answer": 1,
            "explanation": "C++ da 'A' belgisi char turiga ega (sizeof = 1). C tilida esa belgi konstantasi int turiga ega bölib, sizeof('A') = 4 böladi!"
          },
          {
            "type": "predict_output",
            "q": "Böş strukturaning (empty struct) hajmi C++ da neça bayt böladi?",
            "code": "#include <iostream>\nusing namespace std;\nstruct Empty {};\nint main() {\n    cout << sizeof(Empty);\n    return 0;\n}",
            "options": [
              "1",
              "0",
              "4",
              "8"
            ],
            "answer": 0,
            "explanation": "C++ da har bir ob'ekt unikal xotira manziliga ega bölişi şart, şu sababli böş sinf/struktura hajmi kamida 1 bayt böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C tilida böş struktura (struct Empty {}) e'lon qiliş nima beradi?",
            "code": "struct Empty {\n    // ISO C da a'zosiz böş struktura taqiqlangan\n};",
            "options": [
              "Har doim 4 bayt böladi",
              "Standart C da böş struktura taqiqlangan (GCC kengaytmasida esa 0 bayt)",
              "C++ kabi har doim aniq 1 bayt böladi",
              "Dastur xatoliksiz kompilyatsiya böladi va 8 bayt oladi"
            ],
            "answer": 1,
            "explanation": "ISO C standartida struktura kamida 1 ta a'zoga ega bölişi şart. C++ da esa böş sinflarga ruxsat berilgan va hajmi 1 bayt."
          },
          {
            "type": "predict_output",
            "q": "C++ da statik tur özgartiriş (static_cast) natijasini toping:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    double d = 9.85;\n    int i = static_cast<int>(d);\n    cout << i;\n    return 0;\n}",
            "options": [
              "9",
              "10",
              "9.85",
              "0"
            ],
            "answer": 0,
            "explanation": "static_cast<int>(d) butun qismini (9) olib, kasr qismini xavfsiz taşlab yuboradi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da C uslubidagi (type)var örniga tavsiya etiladigan 4 ta yangi cast operatorlaridan qaysi biri töğri?",
            "code": "// C++ zamonaviy cast operatorlari:\nstatic_cast<T>(v);\ndynamic_cast<T>(v);\nconst_cast<T>(v);\nreinterpret_cast<T>(v);",
            "options": [
              "static_cast, dynamic_cast, const_cast, reinterpret_cast",
              "fast_cast, safe_cast, hard_cast, soft_cast",
              "type_cast, auto_cast, force_cast, free_cast",
              "int_cast, float_cast, char_cast, ptr_cast"
            ],
            "answer": 0,
            "explanation": "C++ aniq va xavfsiz bölişi uçun 4 xil ixtisoslaşgan cast operatorlarini taqdim etgan."
          },
          {
            "type": "predict_output",
            "q": "C++ da konstruktor orqali initsializatsiya röyxati (initializer list) natijasi:",
            "code": "#include <iostream>\nusing namespace std;\nstruct Pair {\n    int first, second;\n    Pair(int a, int b) : first(a * 2), second(b + 3) {}\n};\nint main() {\n    Pair p(4, 5);\n    cout << p.first << \" \" << p.second;\n    return 0;\n}",
            "options": [
              "4 5",
              "8 8",
              "8 5",
              "4 8"
            ],
            "answer": 1,
            "explanation": "first = 4 * 2 = 8, second = 5 + 3 = 8. Natija: '8 8'."
          },
          {
            "type": "predict_output",
            "q": "Satrlarni nusxalaş: C da strcpy, C++ da esa töğridan-töğri '=' operatori natijasi:",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string a = \"Toshkent\";\n    string b = a;\n    b[0] = 'B';\n    cout << a << \" \" << b;\n    return 0;\n}",
            "options": [
              "Toşkent Boşkent",
              "Boşkent Boşkent",
              "Toşkent Toşkent",
              "Xatolik"
            ],
            "answer": 0,
            "explanation": "std::string çuqur nusxa oladi (deep copy). b ning özgarişi a ga ta'sir qilmaydi: 'Toshkent Boşkent'."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da std::string ob'ektlarining xotirani boşqarişi C dagi char[] dan qanday afzallikka ega?",
            "code": "// C: char buf[10]; // tölib ketsa xavfli\n// C++: std::string str = \"Dinamik xotira\";",
            "options": [
              "Doimo faqat 10 bayt joy egallaydi",
              "Faqat inglizça harflarni saqlay oladi",
              "Avtomatik dinamik ölçam boşqaruvi va bufer tölib ketişidan (buffer overflow) xavfsizlik",
              "Ölçami özgarmas böladi"
            ],
            "answer": 2,
            "explanation": "std::string matn kengayganda avtomatik ravişda xotirani qayta ajratadi, char massivida esa belgilangan hajmdan oşib ketsa xotira buziladi."
          },
          {
            "type": "predict_output",
            "q": "C++ da funksiya argumenti sifatida massiv örniga std::vector uzatilganda:",
            "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nvoid addZero(vector<int> v) {\n    v.push_back(0);\n}\nint main() {\n    vector<int> myV = {1, 2};\n    addZero(myV);\n    cout << myV.size();\n    return 0;\n}",
            "options": [
              "3",
              "1",
              "2",
              "Xatolik"
            ],
            "answer": 2,
            "explanation": "Vektor qiymat böyiça (nusxasi) uzatildi (& belgisisiz). Funksiya içidagi qöşimça taşqi myV ga ta'sir qilmaydi, ölçami 2 ligiça qoladi."
          },
          {
            "type": "predict_output",
            "q": "Vektor havolali (&) uzatilganda natija qanday böladi?",
            "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nvoid addZero(vector<int> &v) {\n    v.push_back(0);\n}\nint main() {\n    vector<int> myV = {1, 2};\n    addZero(myV);\n    cout << myV.size();\n    return 0;\n}",
            "options": [
              "3",
              "2",
              "1",
              "0"
            ],
            "answer": 0,
            "explanation": "Havola (&) uzatilgani sababli funksiya töğridan-töğri myV ga element qöşadi, natijada ölçam 3 böladi."
          },
          {
            "type": "predict_output",
            "q": "Rekursiyada statik özgaruvçi iştirok etganda nima çiqadi?",
            "code": "#include <iostream>\nusing namespace std;\nint rec(int n) {\n    static int acc = 0;\n    if (n <= 0) return acc;\n    acc += n;\n    return rec(n - 1);\n}\nint main() {\n    cout << rec(4);\n    return 0;\n}",
            "options": [
              "10",
              "4",
              "0",
              "24"
            ],
            "answer": 0,
            "explanation": "acc qiymatlari ketma-ket qöşiladi: 4 + 3 + 2 + 1 = 10."
          },
          {
            "type": "predict_output",
            "q": "Funksiyaga körsatkiç (function pointer) çaqirilişi natijasini toping:",
            "code": "#include <iostream>\nusing namespace std;\nint mult(int a, int b) { return a * b; }\nint main() {\n    int (*funcPtr)(int, int) = mult;\n    cout << funcPtr(4, 5);\n    return 0;\n}",
            "options": [
              "9",
              "45",
              "20",
              "Manzil"
            ],
            "answer": 2,
            "explanation": "funcPtr mult funksiyasini körsatadi va oddiy funksiya kabi çaqiriladi: 4 * 5 = 20."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da funksiya körsatkiçlarini yanada qulay ifodalovçi STL kutubxonasi qaysi?",
            "code": "#include <___>\nstd::function<int(int, int)> op = mult;",
            "options": [
              "algorithm",
              "utility",
              "functional",
              "memory"
            ],
            "answer": 2,
            "explanation": "<functional> kutubxonasi std::function va std::bind kabi zamonaviy vositalarni taqdim etadi."
          },
          {
            "type": "predict_output",
            "q": "Taqqoslaş: C dagi massiv saralaş qsort() va C++ dagi std::sort() işlaşi:",
            "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v = {8, 1, 6};\n    sort(v.begin(), v.end(), greater<int>());\n    cout << v[0] << v[1] << v[2];\n    return 0;\n}",
            "options": [
              "168",
              "861",
              "681",
              "816"
            ],
            "answer": 1,
            "explanation": "greater<int>() komparatori elementlarni kamayiş tartibida saralaydi: 8, 6, 1."
          },
          {
            "type": "multiple_choice",
            "q": "Nima uçun C++ da qsort() örniga std::sort() tavsiya etiladi?",
            "code": "// qsort: void* va funk. körsatkiç işlatadi\nqsort(arr, n, sizeof(int), cmp);\n\n// std::sort: inline va tur xavfsiz\nsort(arr.begin(), arr.end());",
            "options": [
              "qsort() C++ da umuman işlamaydi",
              "std::sort xotiradan kam joy oladi",
              "Heç qanday farqi yöq",
              "std::sort tur xavfsiz (type-safe) va inline qilingani sababli qsort ga qaraganda ança tez işlaydi"
            ],
            "answer": 3,
            "explanation": "std::sort komparatorni töğridan-töğri inline qiladi va void* ga aylantiriş xarajatlaridan holi, şu sababli tezroq."
          },
          {
            "type": "predict_output",
            "q": "C++ da inline funksiyaning işlaşi böyiça natija:",
            "code": "#include <iostream>\nusing namespace std;\ninline int cube(int s) { return s * s * s; }\nint main() {\n    cout << cube(3);\n    return 0;\n}",
            "options": [
              "9",
              "27",
              "3",
              "81"
            ],
            "answer": 1,
            "explanation": "cube(3) çaqiruvi kompilyator tomonidan töğridan-töğri 3 * 3 * 3 = 27 ifodasi bilan almaştiriladi."
          },
          {
            "type": "multiple_choice",
            "q": "C da makro (#define CUBE(x) ((x)*(x)*(x))) bilan C++ dagi inline funksiyaning asosiy farqi nima?",
            "code": "// C makro: #define SQR(x) (x*x) -> SQR(1+2) = 1+2*1+2 = 5!\n// C++ inline: inline int sqr(int x) { return x*x; } -> sqr(1+2) = 9",
            "options": [
              "Makro har doim tezroq işlaydi",
              "Inline funksiya kompilyatorda tur tekşiruvidan (type checking) ötadi, makro esa oddiy matn almaştirişdir",
              "Inline funksiya parametr qabul qila olmaydi",
              "Ikkalasida heç qanday farq yöq"
            ],
            "answer": 1,
            "explanation": "Makrolar kutilmagan yon ta'sirlarga (side-effects) olib kelişi mumkin, inline funksiyalar esa töliq tur xavfsizligiga ega."
          },
          {
            "type": "predict_output",
            "q": "C++ da const özgaruvçining massiv ölçami sifatida işlatilişi:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    const int SIZE = 4;\n    int arr[SIZE] = {1, 2, 3, 4};\n    cout << arr[SIZE - 1];\n    return 0;\n}",
            "options": [
              "3",
              "0",
              "Xatolik",
              "4"
            ],
            "answer": 3,
            "explanation": "C++ da const int haqiqiy özgarmas (compile-time constant) hisoblanib, massiv ölçami bölişi mumkin. arr[3] = 4."
          },
          {
            "type": "multiple_choice",
            "q": "C90 standartida const özgaruvçini massiv hajmiga qöyiş (masalan: int a[SIZE];) nima uçun xatolik berar edi?",
            "code": "const int SIZE = 5;\nint arr[SIZE]; // C90 da taqiqlangan edi",
            "options": [
              "C da const kalit sözi yöq",
              "C da const özgaruvçi xotirada joy oladigan 'read-only variable' sanaladi, doimiy özgarmas emas",
              "C massivlari faqat 100 ölçamda bölişi mumkin",
              "Faqat float ölçam bölişi mumkin"
            ],
            "answer": 1,
            "explanation": "C da const 'read-only' özgaruvçi bölib, C90 da massiv ölçami böla olmas edi (C99 da esa VLA kiritildi)."
          },
          {
            "type": "predict_output",
            "q": "C++ da constexpr (compile-time constant) hisob-kitob natijasi:",
            "code": "#include <iostream>\nusing namespace std;\nconstexpr int getVal() { return 10 * 5; }\nint main() {\n    int a[getVal() / 10];\n    cout << sizeof(a) / sizeof(a[0]);\n    return 0;\n}",
            "options": [
              "5",
              "50",
              "10",
              "4"
            ],
            "answer": 0,
            "explanation": "getVal() kompilyatsiya vaqtida 50 ni hisoblaydi, 50 / 10 = 5. Massiv ölçami 5 böladi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da constexpr kalit sözining C dagi const dan ustunligi nimada?",
            "code": "constexpr int doubleVal(int x) { return x * 2; }\nint arr[doubleVal(4)]; // kompilyatsiya vaqtida 8",
            "options": [
              "Faqat satrlar bilan işlaydi",
              "Ifoda kompilyatsiya jarayonida hisoblanişini kafolatlaydi va yuqori unumdorlik beradi",
              "Dastur xotirasini 2 barobar kamaytiradi",
              "Faqat dinamik xotira uçun işlatiladi"
            ],
            "answer": 1,
            "explanation": "constexpr funksiyalar va özgaruvçilar dastur işga tuşişidan oldin, kompilyatsiya paytida hisoblanadi."
          },
          {
            "type": "predict_output",
            "q": "Özaro havolalar va qiymat özgarişi natijasini toping:",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int x = 100;\n    int *ptr = &x;\n    int &ref = *ptr;\n    ref += 50;\n    cout << x;\n    return 0;\n}",
            "options": [
              "100",
              "50",
              "Xatolik",
              "150"
            ],
            "answer": 3,
            "explanation": "ref *ptr orqali x ga boğlangan. ref ga 50 qöşilişi bevosita x ni 150 ga aylantiradi."
          },
          {
            "type": "multiple_choice",
            "q": "C++ da funksiyadan havola qaytariş (return by reference) imkoniyati nima uçun kerak?",
            "code": "int& getElement(int i) { return arr[i]; }\n// çaqiruv: getElement(0) = 99;",
            "options": [
              "Nusxa olişni sekinlaştiriş uçun",
              "Faqat void qaytariş uçun",
              "Funksiya çaqiruvini lvalue (tenglikning çap tomonida) işlatiş imkonini beradi: getElement(0) = 99;",
              "Rekursiyani taqiqlaş uçun"
            ],
            "answer": 2,
            "explanation": "Havola qaytarilganda funksiya natijasiga töğridan-töğri yangi qiymat özlaştiriş mumkin (masalan, operator[] kabi)."
          },
          {
            "type": "predict_output",
            "q": "Funksiyadan havola qaytarilganda unga qiymat özlaştiriş natijasi:",
            "code": "#include <iostream>\nusing namespace std;\nint arr[3] = {10, 20, 30};\nint& get(int idx) { return arr[idx]; }\nint main() {\n    get(1) = 99;\n    cout << arr[1];\n    return 0;\n}",
            "options": [
              "99",
              "20",
              "10",
              "30"
            ],
            "answer": 0,
            "explanation": "get(1) arr[1] ning havolasini qaytargani sababli, get(1) = 99 töğridan-töğri arr[1] ni 99 qiladi."
          },
          {
            "type": "multiple_choice",
            "q": "C va C++ dasturlaş tillari tarixan qanday boğlangan?",
            "code": "// 1979: Bjarne Stroustrup\n// \"C with Classes\" -> C++\nclass Engine { /* OOP */ };",
            "options": [
              "C tili C++ asosida soddalaştirib yaratilgan",
              "Ular mutlaqo mustaqil ikki xil guruh tomonidan yaratilgan",
              "C++ tili Bjarne Stroustrup tomonidan 'C with Classes' nomi bilan C asosida yaratilgan",
              "C++ Java tilining C dagi versiyasi"
            ],
            "answer": 2,
            "explanation": "1979-yilda Byarn Straustrup C tilining tezkorligi va samaradorligiga ob'ektga yönaltirilgan imkoniyatlarni qöşib 'C with Classes' (keyinçalik C++) ni yaratgan."
          },
          {
            "type": "predict_output",
            "q": "C va C++ da main() funksiyasining qaytariş turi qanday bölişi şart?",
            "code": "int main() {\n    return 0;\n}",
            "options": [
              "C da void, C++ da int",
              "Har ikkala standartda ham int",
              "Har ikkalasida faqat void",
              "Ixtiyoriy tur bölişi mumkin"
            ],
            "answer": 1,
            "explanation": "ISO C va ISO C++ standartlariga muvofiq main() funksiyasi albatta int turini qaytarişi (OS ga status kodi sifatida) talab etiladi."
          },
          {
            "type": "multiple_choice",
            "q": "C da satrni scanf bilan öqişda nima uçun '&' belgisi qöyilmaydi?",
            "code": "char name[50];\nscanf(\"%s\", name); // &name emas!",
            "options": [
              "scanf satrlar uçun xotira manzilini talab qilmaydi",
              "& belgisi faqat butun sonlar uçun işlaydi",
              "C++ dan farqli ölaroq C da & belgisi yöq",
              "Satr massivi nomi öz-özidan birinçi elementining manziliga (&name[0]) aylanadi"
            ],
            "answer": 3,
            "explanation": "Massiv nomi körsatkiç kabi birinçi element manzilini ifodalagani sababli, scanf(\"%s\", name) ga '&' qöyiş şart emas."
          },
          {
            "type": "predict_output",
            "q": "C++ da oqim formatlaş (iomanip) orqali kasr sonni çiqariş natijasi:",
            "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() {\n    double pi = 3.14159;\n    cout << fixed << setprecision(2) << pi;\n    return 0;\n}",
            "options": [
              "3.1",
              "3.141",
              "3.142",
              "3.14"
            ],
            "answer": 3,
            "explanation": "fixed va setprecision(2) manipulyatorlari C dagi '%.2f' kabi aniq 2 ta kasr xonasini çiqaradi: 3.14."
          },
          {
            "type": "multiple_choice",
            "q": "Xotira ozod qilingaç xavfli (dangling pointer) holatdan himoyalaniş uçun nima qilinadi?",
            "code": "free(ptr); // yoki delete ptr;\nptr = ___;",
            "options": [
              "0x01",
              "NULL (yoki nullptr)",
              "void",
              "free"
            ],
            "answer": 1,
            "explanation": "Körsatkiçni NULL yoki nullptr ga tenglab qöyiş uni 'dangling' (havoda muallaq) qolişidan va qayta notöğri çaqirilişidan saqlaydi."
          },
          {
            "type": "multiple_choice",
            "q": "Massiv çegarasidan taşqariga çiqiş (out-of-bounds) C va C++ da nima deb ataladi?",
            "code": "int arr[3] = {1, 2, 3};\nint val = arr[10]; // Noma'lum oqibat",
            "options": [
              "Aniqlanmagan xatti-harakat (Undefined Behavior)",
              "Kompilyatsiya vaqtida qat'iy xatolik (Syntax Error)",
              "Har doim 0 qiymat qaytaradi",
              "Massiv avtomatik 10 tagaça kengayadi"
            ],
            "answer": 0,
            "explanation": "C va C++ massiv çegarasini avtomatik tekşirmaydi, çegaradan taşqariga murojaat 'Undefined Behavior' ga olib keladi."
          }
        ]
      }
    }
  ],
  "badges": [
    {
      "id": "badge_first_blood",
      "title": "Ilk Qadam",
      "desc": "Birinçi savolga töğri javob berdingiz!",
      "icon": "🎯"
    },
    {
      "id": "badge_streak_3",
      "title": "Olovli Iştiyoq",
      "desc": "Ketma-ket 3 ta savolga töğri javob berildi!",
      "icon": "🔥"
    },
    {
      "id": "badge_streak_7",
      "title": "Töxtatib Bölmas",
      "desc": "Ketma-ket 7 ta töğri javob beriş zanjiri!",
      "icon": "⚡"
    },
    {
      "id": "badge_level_3",
      "title": "Algoritmik Zako",
      "desc": "Dastlabki 3 ta modulni muvaffaqiyatli yakunladingiz!",
      "icon": "🧠"
    },
    {
      "id": "badge_pointer_master",
      "title": "Xotira Hakiri",
      "desc": "12-modul (Körsatkiçlar) sinovidan ötdingiz!",
      "icon": "🎯"
    },
    {
      "id": "badge_halfway",
      "title": "Yarim Yöl",
      "desc": "8 ta modul darajasini zabt etdingiz!",
      "icon": "⛰️"
    },
    {
      "id": "badge_xp_500",
      "title": "C++ Ustasi",
      "desc": "500 dan ortiq umumiy tajriba bali (XP) töplandi!",
      "icon": "👑"
    },
    {
      "id": "badge_perfectionist",
      "title": "100% Mukammallik",
      "desc": "Biror bosqiçni bitta ham xatosiz (10/10) yakunladingiz!",
      "icon": "⭐"
    },
    {
      "id": "badge_final_exam_champ",
      "title": "🎓 Imtihon Ğolibi",
      "desc": "16-bosqiç (Yakuniy Imtihon) sinovidan muvaffaqiyatli ötdingiz!",
      "icon": "🎓"
    }
  ],
  "ranks": [
    {
      "minXp": 0,
      "title": "Boşlovçi (Novice)",
      "icon": "🟢",
      "color": "#10b981"
    },
    {
      "minXp": 100,
      "title": "Şogird (Apprentice)",
      "icon": "🔵",
      "color": "#3b82f6"
    },
    {
      "minXp": 250,
      "title": "Dasturçi (Coder)",
      "icon": "🟣",
      "color": "#8b5cf6"
    },
    {
      "minXp": 450,
      "title": "Tajribali (Specialist)",
      "icon": "🟡",
      "color": "#f59e0b"
    },
    {
      "minXp": 700,
      "title": "Muhandis (Engineer)",
      "icon": "🟠",
      "color": "#f97316"
    },
    {
      "minXp": 1000,
      "title": "Guru / Master",
      "icon": "👑",
      "color": "#ec4899"
    }
  ]
};
