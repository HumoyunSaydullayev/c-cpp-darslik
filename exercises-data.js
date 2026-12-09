/**
 * HAR BIR MAVZU UÇUN KIÇIK TEKŞIRUV SAVOLLARI (W3Schools uslubida)
 * Har bir mavzu: avval nazariya va misollar, söng şu 3 ta maşq.
 * Turlari: fill_blank (böş joyni töldiriş), predict_output (natijani topiş), multiple_choice (variant tanlaş).
 * Matndagi `kod` qismlari avtomatik <code> körinişida çiqadi.
 */
const EXERCISES_DATA = {
  "sub_1_1": [
    {
      "id": "ex_1_1_a",
      "type": "predict_output",
      "xp": 15,
      "title": "16-lik sonni önlikda çiqariş",
      "question": "Quyidagi kod ekranga nima çiqaradi?",
      "codeSnippet": "printf(\"%d\", 0x1A);",
      "options": [
        "10",
        "1A",
        "26",
        "16"
      ],
      "correctIndex": 2,
      "hint": "`0x` prefiksi 16-lik son degani. A = 10.",
      "explanation": "0x1A = 1·16 + 10 = 26. `%d` formati sonni önlikda çiqaradi."
    },
    {
      "id": "ex_1_1_b",
      "type": "fill_blank",
      "xp": 15,
      "title": "8-lik format",
      "question": "8 sonini sakkizlik (octal) körinişda çiqariş uçun format belgisini yozing (natija: 10).",
      "codeSnippet": "printf(\"%___\", 8);",
      "answers": [
        "o",
        "%o"
      ],
      "hint": "Octal sözining birinçi harfi.",
      "explanation": "`%o` sonni 8-lik sanoq sistemasida çiqaradi: 8 = 1·8 + 0 → 10."
    },
    {
      "id": "ex_1_1_c",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Sanoq sistemasi prefiksi",
      "question": "C va C++ da 16-lik (hex) son qaysi prefiks bilan yoziladi?",
      "options": [
        "0x",
        "0b",
        "0 (nol)",
        "#"
      ],
      "correctIndex": 0,
      "hint": "Masalan, 255 soni 16-likda ...FF körinişida yoziladi.",
      "explanation": "`0x` — 16-lik, boşidagi `0` — 8-lik, `0b` — ikkilik (C++14 va C23 dan boşlab). `#` faqat ranglarda (HTML/CSS) işlatiladi."
    }
  ],
  "sub_1_2": [
    {
      "id": "ex_1_2_a",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Önlikdan ikkilikka",
      "question": "13 sonining ikkilik (binary) körinişi qaysi?",
      "options": [
        "1011",
        "1101",
        "1110",
        "0111"
      ],
      "correctIndex": 1,
      "hint": "13 ni ketma-ket 2 ga bölib, qoldiqlarni pastdan yuqoriga öqing.",
      "explanation": "13:2=6 (1), 6:2=3 (0), 3:2=1 (1), 1:2=0 (1). Qoldiqlar teskari tartibda: 1101."
    },
    {
      "id": "ex_1_2_b",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Ikkilikdan önlikka",
      "question": "Ikkilik 101101 sonining önlik qiymati neça?",
      "options": [
        "43",
        "53",
        "45",
        "90"
      ],
      "correctIndex": 2,
      "hint": "Har bir 1 ning örnini 2 ning darajasi bilan baholang: 32, 16, 8, 4, 2, 1.",
      "explanation": "101101 = 32 + 8 + 4 + 1 = 45."
    },
    {
      "id": "ex_1_2_c",
      "type": "fill_blank",
      "xp": 15,
      "title": "Konvertatsiya algoritmi",
      "question": "Önlik sonni ikkilikka ötkaziş siklida navbatdagi bit (qoldiq) qaysi amal bilan olinadi?",
      "codeSnippet": "while (n > 0) {\n    int bit = n ___ 2;\n    n = n / 2;\n}",
      "answers": [
        "%"
      ],
      "hint": "Bölişdan qolgan qoldiqni beruvçi operator.",
      "explanation": "`n % 2` qoldiqni (0 yoki 1) beradi, `n / 2` esa sonni keyingi qadamga tayyorlaydi."
    }
  ],
  "sub_2_1": [
    {
      "id": "ex_2_1_a",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Ikkilik qöşiş",
      "question": "Ikkilik sonlarni qöşing: 0101 + 0011 = ?",
      "options": [
        "0110",
        "1001",
        "1000",
        "0111"
      ],
      "correctIndex": 2,
      "hint": "1 + 1 = 10 (0 yoziladi, 1 keyingi razryadga ötadi).",
      "explanation": "0101 (5) + 0011 (3) = 1000 (8). Har bir 1+1 da elde paydo böladi."
    },
    {
      "id": "ex_2_1_b",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Töldiruvçi kod (Two's Complement)",
      "question": "8 bitli töldiruvçi kodda −5 soni qanday yoziladi?",
      "options": [
        "11111010",
        "10000101",
        "00000101",
        "11111011"
      ],
      "correctIndex": 3,
      "hint": "5 = 00000101. Bitlarni teskari qiling va 1 qöşing.",
      "explanation": "00000101 → teskari: 11111010 → +1: 11111011. Bu −5 ning töldiruvçi kodi."
    },
    {
      "id": "ex_2_1_c",
      "type": "predict_output",
      "xp": 20,
      "title": "Toşib ketiş (overflow)",
      "question": "`unsigned char` 0..255 oraliğida saqlaydi. Kod nima çiqaradi?",
      "codeSnippet": "unsigned char x = 255;\nx = x + 1;\nprintf(\"%d\", x);",
      "options": [
        "0",
        "256",
        "255",
        "-1"
      ],
      "correctIndex": 0,
      "hint": "8 bitga 256 siğmaydi: 1 0000 0000 dan faqat pastki 8 bit qoladi.",
      "explanation": "255 + 1 = 256 = 1 0000 0000. 8 bitli turda pastki 8 bit saqlanadi: 0000 0000 = 0. Işorasiz turlarda bu qoida standart bilan aniqlangan."
    }
  ],
  "sub_2_2": [
    {
      "id": "ex_2_2_a",
      "type": "predict_output",
      "xp": 15,
      "title": "Belgining ASCII kodi",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "printf(\"%d\", 'A');",
      "options": [
        "97",
        "1",
        "A",
        "65"
      ],
      "correctIndex": 3,
      "hint": "Belgi xotirada son sifatida saqlanadi.",
      "explanation": "'A' ning ASCII kodi 65. `%d` belgining raqamli kodini çiqaradi ('a' esa 97)."
    },
    {
      "id": "ex_2_2_b",
      "type": "predict_output",
      "xp": 15,
      "title": "Kiçik harfdan katta harfga",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "char c = 'a' - 32;\nprintf(\"%c\", c);",
      "options": [
        "a",
        "@",
        "65",
        "A"
      ],
      "correctIndex": 3,
      "hint": "'a' = 97, 'A' = 65. Farqi 32.",
      "explanation": "97 − 32 = 65 = 'A'. Kiçik va katta harflar orasidagi farq doim 32."
    },
    {
      "id": "ex_2_2_c",
      "type": "fill_blank",
      "xp": 20,
      "title": "Raqam belgisini songa aylantiriş",
      "question": "`c` özgaruvçisida '7' belgisi bor. Undan 7 sonini oliş uçun böş joyga nima yoziladi?",
      "codeSnippet": "char c = '7';\nint n = c - ___;",
      "answers": [
        "'0'",
        "48"
      ],
      "hint": "Raqam belgilari ASCII jadvalida '0' dan boşlab ketma-ket turadi.",
      "explanation": "'7' (55) − '0' (48) = 7. `'0'` yozgan ma'qul: kod öqişga oson."
    }
  ],
  "sub_3_1": [
    {
      "id": "ex_3_1_a",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Romb bloki",
      "question": "Blok-sxemada romb (♦) şaklidagi blok nimani bildiradi?",
      "options": [
        "Boşlaniş yoki tugaş",
        "Kiritiş yoki çiqariş",
        "Şart (tarmoqlaniş)",
        "Hisoblaş amali"
      ],
      "correctIndex": 2,
      "hint": "Bu blokdan ikkita yöl çiqadi: «Ha» va «Yöq».",
      "explanation": "Romb — şart bloki. Undan «rost» va «yolğon» tarmoqlari çiqadi."
    },
    {
      "id": "ex_3_1_b",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Kiritiş/çiqariş bloki",
      "question": "Ma'lumot kiritiş va natijani çiqariş qaysi blok bilan tasvirlanadi?",
      "options": [
        "Parallelogramm",
        "Romb",
        "Oval",
        "Töğri törtburçak"
      ],
      "correctIndex": 0,
      "hint": "Qiya tomonli törtburçak.",
      "explanation": "Parallelogramm — kiritiş/çiqariş, töğri törtburçak — hisoblaş, romb — şart, oval — boşlaniş va tugaş."
    },
    {
      "id": "ex_3_1_c",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Algoritm turi",
      "question": "Qaysi masala takrorlanuvçi (siklik) algoritmga misol böladi?",
      "options": [
        "1 dan 100 gaça sonlarni qöşiş",
        "Ikki sonning kattasini topiş",
        "Uçburçak yuzini formula bilan hisoblaş",
        "Ismni ekranga çiqariş"
      ],
      "correctIndex": 0,
      "hint": "Bir xil amal köp marta bajariladigan masalani tanlang.",
      "explanation": "100 ta sonni qöşiş uçun bir xil «yiğindiga qöş» amali 100 marta takrorlanadi. Kattasini topiş — tarmoqlanuvçi, formula — çiziqli algoritm."
    }
  ],
  "sub_4_1": [
    {
      "id": "ex_4_1_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Kutubxonani ulaş",
      "question": "C tilida `printf` funksiyasidan foydalaniş uçun qaysi sarlavha fayli ulanadi?",
      "codeSnippet": "#include <___>\n\nint main() {\n    printf(\"Salom!\");\n    return 0;\n}",
      "answers": [
        "stdio.h"
      ],
      "hint": "standard input/output — qisqaça ...",
      "explanation": "`<stdio.h>` — standart kiritiş/çiqariş kutubxonasi. C++ da `<iostream>` (cout, cin) işlatiladi."
    },
    {
      "id": "ex_4_1_b",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Buyruq oxiri",
      "question": "C va C++ da har bir buyruq (statement) qaysi belgi bilan tugaydi?",
      "options": [
        ". (nuqta)",
        ", (vergul)",
        ": (ikki nuqta)",
        "; (nuqta-vergul)"
      ],
      "correctIndex": 3,
      "hint": "Bu belgi tuşib qolsa, kompilyator «expected ';'» xatosini beradi.",
      "explanation": "Nuqta-vergul buyruq tugaganini bildiradi. `#include` va `{ }` blok qavslaridan keyin esa qöyilmaydi."
    },
    {
      "id": "ex_4_1_c",
      "type": "fill_blank",
      "xp": 15,
      "title": "main dan qaytiş",
      "question": "Dastur muvaffaqiyatli tugaganini operatsion tizimga bildiriş uçun `main` qaysi qiymatni qaytaradi?",
      "codeSnippet": "int main() {\n    // ... dastur kodi ...\n    return ___;\n}",
      "answers": [
        "0"
      ],
      "hint": "«Xato yöq» degan qiymat.",
      "explanation": "`return 0;` — muvaffaqiyatli tugaş. Noldan farqli qiymat odatda xatolik kodini bildiradi."
    }
  ],
  "sub_4_2": [
    {
      "id": "ex_4_2_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "scanf va manzil belgisi",
      "question": "`scanf` butun sonni `yosh` özgaruvçisiga yoziş uçun nima kerak?",
      "codeSnippet": "int yosh;\nscanf(\"%d\", ___yosh);",
      "answers": [
        "&"
      ],
      "hint": "scanf ga özgaruvçining qiymati emas, xotiradagi manzili kerak.",
      "explanation": "`&yosh` — özgaruvçining manzili. scanf öqilgan qiymatni şu manzilga yozadi. `&` tuşib qolsa, dastur çökişi mumkin."
    },
    {
      "id": "ex_4_2_b",
      "type": "multiple_choice",
      "xp": 15,
      "title": "C++ da kiritiş",
      "question": "C++ da klaviaturadan `x` özgaruvçisiga qiymat öqişning töğri yozilişi qaysi?",
      "options": [
        "scanf >> x;",
        "cin >> x;",
        "cout << x;",
        "cin << x;"
      ],
      "correctIndex": 1,
      "hint": "Strelka ma'lumot oqimi yönalişini körsatadi: klaviaturadan özgaruvçiga.",
      "explanation": "`cin >> x;` — kiritiş (>> «içkariga»), `cout << x;` — çiqariş (<< «taşqariga»)."
    },
    {
      "id": "ex_4_2_c",
      "type": "multiple_choice",
      "xp": 20,
      "title": "Satr öqişda & yöq",
      "question": "Nima uçun `char ism[20]; scanf(\"%s\", ism);` da `&` yozilmaydi?",
      "options": [
        "char turida & umuman işlatilmaydi",
        "%s formatida & taqiqlangan",
        "Massiv nomining özi birinçi elementning manzili",
        "Bu xato, & yoziliş şart"
      ],
      "correctIndex": 2,
      "hint": "Massiv nomi ifodada körsatkiçga aylanadi.",
      "explanation": "`ism` ifodada `&ism[0]` ga teng, ya'ni u allaqaçon manzil. Şuning uçun `&` kerak emas."
    }
  ],
  "sub_5_1": [
    {
      "id": "ex_5_1_a",
      "type": "multiple_choice",
      "xp": 15,
      "title": "char hajmi",
      "question": "`sizeof(char)` har doim neçaga teng?",
      "options": [
        "2",
        "8",
        "1",
        "4"
      ],
      "correctIndex": 2,
      "hint": "Standart bu qiymatni barça kompyuterlar uçun bir xil qilib belgilagan.",
      "explanation": "`char` — 1 bayt (ta'rif böyiça). `int` odatda 4, `double` 8 bayt, lekin ular platformaga boğliq."
    },
    {
      "id": "ex_5_1_b",
      "type": "predict_output",
      "xp": 20,
      "title": "Butun sonli böliş",
      "question": "Natija `double` ga yozilsa ham, kod nima çiqaradi?",
      "codeSnippet": "double d = 7 / 2;\nprintf(\"%.1f\", d);",
      "options": [
        "3",
        "3.0",
        "3.5",
        "4.0"
      ],
      "correctIndex": 1,
      "hint": "Örnatiş amalidan oldin `7 / 2` qaysi turda hisoblanadi?",
      "explanation": "`7 / 2` ikki butun son bölinmasi — 3 (kasr qismi taşlanadi). Söng 3 `double` ga 3.0 bölib yoziladi. 3.5 oliş uçun `7.0 / 2` yozing."
    },
    {
      "id": "ex_5_1_c",
      "type": "fill_blank",
      "xp": 15,
      "title": "Konstanta e'lon qiliş",
      "question": "Qiymati özgarmaydigan PI konstantasini e'lon qiling.",
      "codeSnippet": "___ double PI = 3.14159;",
      "answers": [
        "const"
      ],
      "hint": "Inglizça «constant» sözining qisqaça şakli.",
      "explanation": "`const` bilan e'lon qilingan özgaruvçiga keyin yangi qiymat berib bölmaydi — kompilyator xato beradi."
    }
  ],
  "sub_6_1": [
    {
      "id": "ex_6_1_a",
      "type": "predict_output",
      "xp": 15,
      "title": "Qoldiqli böliş",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "printf(\"%d\", 17 % 5);",
      "options": [
        "3.4",
        "2",
        "3",
        "5"
      ],
      "correctIndex": 1,
      "hint": "17 ni 5 ga bölganda neça qoladi?",
      "explanation": "17 = 5·3 + 2. `%` operatori qoldiqni, ya'ni 2 ni qaytaradi."
    },
    {
      "id": "ex_6_1_b",
      "type": "predict_output",
      "xp": 20,
      "title": "Postfiks inkrement",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int x = 5;\nint y = x++ + 2;\nprintf(\"%d %d\", x, y);",
      "options": [
        "7 7",
        "6 7",
        "6 8",
        "5 7"
      ],
      "correctIndex": 1,
      "hint": "`x++` avval eski qiymatni beradi, keyin oşiradi.",
      "explanation": "`x++` ifodada 5 bölib qatnaşadi: y = 5 + 2 = 7. Söng x 6 ga oşadi. `++x` bölganda y = 8 bölardi."
    },
    {
      "id": "ex_6_1_c",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Mantiqiy VA",
      "question": "C tilida `(5 > 3) && (2 > 4)` ifodasining qiymati neça?",
      "options": [
        "1",
        "Kompilyatsiya xatosi",
        "0",
        "2"
      ],
      "correctIndex": 2,
      "hint": "`&&` faqat ikkala tomon rost bölganda rost.",
      "explanation": "5 > 3 rost (1), 2 > 4 yolğon (0). Rost && Yolğon = yolğon, C da bu 0."
    }
  ],
  "sub_6_2": [
    {
      "id": "ex_6_2_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Matematik kutubxona",
      "question": "C tilida `sqrt`, `pow`, `sin` funksiyalari uçun qaysi sarlavha fayli ulanadi?",
      "codeSnippet": "#include <___>",
      "answers": [
        "math.h",
        "cmath"
      ],
      "hint": "C++ da uning nomi <cmath>.",
      "explanation": "C da `<math.h>`, C++ da `<cmath>`. Linux'da gcc bilan kompilyatsiyada ba'zan `-lm` kaliti ham kerak böladi."
    },
    {
      "id": "ex_6_2_b",
      "type": "predict_output",
      "xp": 15,
      "title": "Daraja funksiyasi",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "printf(\"%.0f\", pow(2, 10));",
      "options": [
        "512",
        "1024",
        "20",
        "100"
      ],
      "correctIndex": 1,
      "hint": "pow(a, b) = a ning b-darajasi.",
      "explanation": "2¹⁰ = 1024. `pow` doim `double` qaytaradi, şuning uçun `%.0f` bilan çiqarildi."
    },
    {
      "id": "ex_6_2_c",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Trigonometrik funksiya argumenti",
      "question": "`sin(x)`, `cos(x)` funksiyalariga burçak qaysi birlikda beriladi?",
      "options": [
        "Foiz",
        "Radian",
        "Ixtiyoriy birlikda",
        "Gradus"
      ],
      "correctIndex": 1,
      "hint": "180° = π.",
      "explanation": "Argument radianda böladi. Gradusdan ötkaziş: `rad = grad * M_PI / 180`."
    }
  ],
  "sub_7_1": [
    {
      "id": "ex_7_1_a",
      "type": "predict_output",
      "xp": 15,
      "title": "else if zanjiri",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int x = 15;\nif (x > 10) printf(\"A\");\nelse if (x > 5) printf(\"B\");\nelse printf(\"C\");",
      "options": [
        "AB",
        "B",
        "A",
        "C"
      ],
      "correctIndex": 2,
      "hint": "Birinçi rost bölgan şartdan keyin qolganlari tekşirilmaydi.",
      "explanation": "15 > 10 rost — \"A\" çiqadi va zanjirning qolgan qismi ötkazib yuboriladi."
    },
    {
      "id": "ex_7_1_b",
      "type": "multiple_choice",
      "xp": 20,
      "title": "= va == farqi",
      "question": "`if (x = 5)` yozuvida nima sodir böladi?",
      "options": [
        "x ga 5 beriladi va şart doim rost böladi",
        "Kompilyatsiya xatosi beradi",
        "x ning 5 ga tengligi tekşiriladi",
        "Şart doim yolğon böladi"
      ],
      "correctIndex": 0,
      "hint": "`=` — örnatiş, `==` — taqqoslaş.",
      "explanation": "`x = 5` örnatiş amali, uning qiymati 5 (noldan farqli → rost). Tenglikni tekşiriş uçun `x == 5` yoziladi."
    },
    {
      "id": "ex_7_1_c",
      "type": "fill_blank",
      "xp": 15,
      "title": "Juft sonni aniqlaş",
      "question": "Son juft bölsa \"Juft\" çiqaradigan şartni töldiring.",
      "codeSnippet": "if (n ___ 2 == 0) {\n    printf(\"Juft\");\n}",
      "answers": [
        "%"
      ],
      "hint": "Juft son 2 ga qoldiqsiz bölinadi.",
      "explanation": "`n % 2 == 0` — 2 ga bölgandagi qoldiq nol, demak son juft."
    }
  ],
  "sub_7_2": [
    {
      "id": "ex_7_2_a",
      "type": "predict_output",
      "xp": 20,
      "title": "break unutilsa",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int k = 2;\nswitch (k) {\n    case 1: printf(\"1\");\n    case 2: printf(\"2\");\n    case 3: printf(\"3\"); break;\n    default: printf(\"D\");\n}",
      "options": [
        "2",
        "23D",
        "23",
        "123"
      ],
      "correctIndex": 2,
      "hint": "`break` bölmasa, keyingi case ham bajarilaveradi (fall-through).",
      "explanation": "k = 2 → `case 2` dan boşlanadi: \"2\" çiqadi, break yöq — `case 3` ham bajariladi: \"3\". Söng break. Natija: 23."
    },
    {
      "id": "ex_7_2_b",
      "type": "fill_blank",
      "xp": 15,
      "title": "Boşqa barça holatlar",
      "question": "Heç bir `case` mos kelmaganda bajariladigan tarmoq kalit sözini yozing.",
      "codeSnippet": "switch (kun) {\n    case 1: printf(\"Duşanba\"); break;\n    case 2: printf(\"Seşanba\"); break;\n    ___: printf(\"Notöğri kun\");\n}",
      "answers": [
        "default"
      ],
      "hint": "Inglizça «standart holat».",
      "explanation": "`default` — boşqa heç bir case mos kelmasa bajariladi. U ixtiyoriy, lekin yoziş tavsiya qilinadi."
    },
    {
      "id": "ex_7_2_c",
      "type": "multiple_choice",
      "xp": 15,
      "title": "switch qaysi tur bilan işlamaydi?",
      "question": "`switch (ifoda)` da ifoda qaysi turda bölişi MUMKIN EMAS?",
      "options": [
        "double (haqiqiy son)",
        "char",
        "enum",
        "int"
      ],
      "correctIndex": 0,
      "hint": "case qiymatlari aniq butun konstantalar bölişi kerak.",
      "explanation": "switch faqat butun turlar (int, char, enum, long ...) bilan işlaydi. Haqiqiy sonlar uçun if-else işlatiladi."
    }
  ],
  "sub_8_1": [
    {
      "id": "ex_8_1_a",
      "type": "predict_output",
      "xp": 15,
      "title": "Qadam 2 bölgan for",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "for (int i = 0; i < 5; i += 2) {\n    printf(\"%d \", i);\n}",
      "options": [
        "2 4",
        "0 1 2 3 4",
        "0 2 4 6",
        "0 2 4"
      ],
      "correctIndex": 3,
      "hint": "i: 0, keyin 2, keyin 4, keyin 6 — şart tekşiriladi.",
      "explanation": "i = 0, 2, 4 da şart rost. i = 6 bölganda 6 < 5 yolğon — sikl tugaydi."
    },
    {
      "id": "ex_8_1_b",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Takrorlanişlar soni",
      "question": "`for (int i = 1; i <= 10; i++)` sikli neça marta bajariladi?",
      "options": [
        "11",
        "9",
        "Çeksiz",
        "10"
      ],
      "correctIndex": 3,
      "hint": "1 dan 10 gaça (10 ham kiradi).",
      "explanation": "i = 1, 2, ..., 10 — jami 10 marta. `i < 10` bölganda 9 marta bölardi."
    },
    {
      "id": "ex_8_1_c",
      "type": "fill_blank",
      "xp": 15,
      "title": "Teskari sanaş",
      "question": "10 dan 1 gaça kamayib boradigan sikl qadamini yozing.",
      "codeSnippet": "for (int i = 10; i > 0; i___) {\n    printf(\"%d \", i);\n}",
      "answers": [
        "--"
      ],
      "hint": "Inkrementning teskarisi.",
      "explanation": "`i--` har qadamda i ni 1 ga kamaytiradi: 10 9 8 ... 1."
    }
  ],
  "sub_8_2": [
    {
      "id": "ex_8_2_a",
      "type": "predict_output",
      "xp": 20,
      "title": "do-while kamida bir marta",
      "question": "Şart boşidanoq yolğon. Kod nima çiqaradi?",
      "codeSnippet": "int i = 10;\ndo {\n    printf(\"%d\", i);\n} while (i < 5);",
      "options": [
        "5",
        "10",
        "Heç narsa",
        "Çeksiz sikl"
      ],
      "correctIndex": 1,
      "hint": "do-while da şart tananing OXIRIDA tekşiriladi.",
      "explanation": "Tana avval bir marta bajariladi (10 çiqadi), keyin 10 < 5 yolğon — sikl tugaydi. Oddiy while bölganda heç narsa çiqmasdi."
    },
    {
      "id": "ex_8_2_b",
      "type": "predict_output",
      "xp": 20,
      "title": "Raqamlar yiğindisi",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int n = 1234, s = 0;\nwhile (n > 0) {\n    s += n % 10;\n    n /= 10;\n}\nprintf(\"%d\", s);",
      "options": [
        "1234",
        "24",
        "10",
        "4321"
      ],
      "correctIndex": 2,
      "hint": "`n % 10` oxirgi raqamni, `n /= 10` uni taşlab yuboradi.",
      "explanation": "4 + 3 + 2 + 1 = 10. Bu — sonning raqamlari yiğindisini topişning klassik usuli."
    },
    {
      "id": "ex_8_2_c",
      "type": "multiple_choice",
      "xp": 15,
      "title": "while va do-while farqi",
      "question": "`while` va `do-while` ning asosiy farqi nimada?",
      "options": [
        "do-while da şart yozilmaydi",
        "while tezroq işlaydi",
        "do-while tanasi kamida 1 marta bajariladi",
        "Farqi yöq"
      ],
      "correctIndex": 2,
      "hint": "Şart qayerda tekşiriladi: boşida yoki oxirida?",
      "explanation": "while — şart oldin tekşiriladi (0 marta bajarilişi mumkin). do-while — şart keyin, tana kamida 1 marta. Menyu va kiritişni tekşiriş uçun qulay."
    }
  ],
  "sub_9_1": [
    {
      "id": "ex_9_1_a",
      "type": "predict_output",
      "xp": 15,
      "title": "continue",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    printf(\"%d\", i);\n}",
      "options": [
        "345",
        "12",
        "12345",
        "1245"
      ],
      "correctIndex": 3,
      "hint": "continue joriy qadamning qolgan qismini ötkazib yuboradi.",
      "explanation": "i = 3 da printf ötkazib yuboriladi, sikl esa davom etadi: 1 2 4 5."
    },
    {
      "id": "ex_9_1_b",
      "type": "predict_output",
      "xp": 15,
      "title": "break",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "for (int i = 1; i <= 5; i++) {\n    if (i == 3) break;\n    printf(\"%d\", i);\n}",
      "options": [
        "1245",
        "3",
        "12",
        "123"
      ],
      "correctIndex": 2,
      "hint": "break siklni butunlay töxtatadi.",
      "explanation": "i = 3 bölganda break sikldan çiqib ketadi. Undan oldin 1 va 2 çiqqan."
    },
    {
      "id": "ex_9_1_c",
      "type": "fill_blank",
      "xp": 15,
      "title": "Juft sonlarni ötkazib yuboriş",
      "question": "Faqat toq sonlarni çiqariş uçun böş joyga kalit söz yozing.",
      "codeSnippet": "for (int i = 1; i <= 9; i++) {\n    if (i % 2 == 0) ___;\n    printf(\"%d \", i);\n}",
      "answers": [
        "continue"
      ],
      "hint": "Sikl töxtamasligi, faqat şu qadam ötkazib yuborilişi kerak.",
      "explanation": "`continue` juft sonlarda printf ni ötkazib yuboradi: 1 3 5 7 9. `break` yozilsa, sikl 2 da töxtab qolardi."
    }
  ],
  "sub_10_1": [
    {
      "id": "ex_10_1_a",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Oxirgi indeks",
      "question": "`int a[5];` massivining oxirgi elementi qaysi?",
      "options": [
        "a[0]",
        "a[6]",
        "a[4]",
        "a[5]"
      ],
      "correctIndex": 2,
      "hint": "Indekslaş 0 dan boşlanadi.",
      "explanation": "5 ta element: a[0] ... a[4]. `a[5]` massiv çegarasidan taşqarida — bu noaniq xatti-harakat (UB)."
    },
    {
      "id": "ex_10_1_b",
      "type": "predict_output",
      "xp": 20,
      "title": "Eng katta element",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int a[] = {3, 8, 1, 9, 4};\nint mx = a[0];\nfor (int i = 1; i < 5; i++)\n    if (a[i] > mx) mx = a[i];\nprintf(\"%d\", mx);",
      "options": [
        "4",
        "9",
        "8",
        "3"
      ],
      "correctIndex": 1,
      "hint": "mx har safar kattaroq element uçrasa yangilanadi.",
      "explanation": "mx: 3 → 8 → 9. Eng katta element 9. Boşlanğiç qiymat sifatida 0 emas, a[0] olinadi — manfiy sonlar uçun ham töğri işlaydi."
    },
    {
      "id": "ex_10_1_c",
      "type": "fill_blank",
      "xp": 20,
      "title": "Elementlar soni",
      "question": "Massiv elementlari sonini `sizeof` orqali hisoblang.",
      "codeSnippet": "int a[] = {5, 10, 15, 20};\nint n = sizeof(a) / sizeof(a[___]);",
      "answers": [
        "0"
      ],
      "hint": "Bitta elementning hajmi kerak. Qaysi element doim mavjud?",
      "explanation": "sizeof(a) = 16 bayt, sizeof(a[0]) = 4 bayt → n = 4. Bu usul faqat massiv e'lon qilingan joyda işlaydi (funksiyaga uzatilgan körsatkiçda emas)."
    }
  ],
  "sub_11_1": [
    {
      "id": "ex_11_1_a",
      "type": "predict_output",
      "xp": 15,
      "title": "Matritsa elementi",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int m[2][3] = { {1, 2, 3},\n                {4, 5, 6} };\nprintf(\"%d\", m[1][2]);",
      "options": [
        "2",
        "3",
        "6",
        "5"
      ],
      "correctIndex": 2,
      "hint": "Birinçi indeks — satr, ikkinçisi — ustun. Ikkalasi ham 0 dan.",
      "explanation": "m[1] — ikkinçi satr {4, 5, 6}, uning [2] elementi — 6."
    },
    {
      "id": "ex_11_1_b",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Boş diagonal",
      "question": "n×n matritsada boş diagonal elementlari uçun qaysi şart bajariladi?",
      "options": [
        "i == j",
        "i < j",
        "i > j",
        "i + j == n - 1"
      ],
      "correctIndex": 0,
      "hint": "a[0][0], a[1][1], a[2][2] ...",
      "explanation": "Boş diagonal: i == j. Yordamçi diagonal: i + j == n − 1. i < j — diagonaldan yuqori, i > j — pastki qism."
    },
    {
      "id": "ex_11_1_c",
      "type": "predict_output",
      "xp": 20,
      "title": "Diagonal yiğindisi",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int a[3][3] = { {1, 2, 3},\n                {4, 5, 6},\n                {7, 8, 9} };\nint s = 0;\nfor (int i = 0; i < 3; i++) s += a[i][i];\nprintf(\"%d\", s);",
      "options": [
        "15",
        "45",
        "12",
        "24"
      ],
      "correctIndex": 0,
      "hint": "a[0][0] + a[1][1] + a[2][2].",
      "explanation": "1 + 5 + 9 = 15. Boş diagonal uçun bitta sikl yetarli."
    }
  ],
  "sub_12_1": [
    {
      "id": "ex_12_1_a",
      "type": "predict_output",
      "xp": 20,
      "title": "Körsatkiç orqali özgartiriş",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int x = 10;\nint *p = &x;\n*p = 25;\nprintf(\"%d\", x);",
      "options": [
        "Kompilyatsiya xatosi",
        "x ning manzili",
        "25",
        "10"
      ],
      "correctIndex": 2,
      "hint": "p — x ning manzili. `*p` — şu manzildagi qiymat.",
      "explanation": "`*p = 25` x joylaşgan xotiraga 25 ni yozadi, şuning uçun x ham 25 böladi."
    },
    {
      "id": "ex_12_1_b",
      "type": "fill_blank",
      "xp": 15,
      "title": "Manzilni oliş",
      "question": "`p` körsatkiçiga `x` özgaruvçisining manzilini bering.",
      "codeSnippet": "int x = 7;\nint *p = ___x;",
      "answers": [
        "&"
      ],
      "hint": "Manzil operatori.",
      "explanation": "`&x` — x ning xotiradagi manzili. `int *p = &x;` endi p x ni körsatadi."
    },
    {
      "id": "ex_12_1_c",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Dereferens",
      "question": "`int *p = &x;` dan keyin `*p` ifodasi nimani bildiradi?",
      "options": [
        "p körsatayotgan manzildagi qiymatni (x ni)",
        "x ning manzilini",
        "p ni 1 ga köpaytirişni",
        "p ning öz manzilini"
      ],
      "correctIndex": 0,
      "hint": "E'londagi `*` va ifodadagi `*` turli ma'noda.",
      "explanation": "Ifodada `*p` — dereferens: manzil böyiça qiymatni oliş. `p` — x ning manzili, `&p` — p ning öz manzili."
    }
  ],
  "sub_13_1": [
    {
      "id": "ex_13_1_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Qiymat qaytarmaydigan funksiya",
      "question": "Heç narsa qaytarmaydigan funksiyaning qaytiş turini yozing.",
      "codeSnippet": "___ salomBer() {\n    printf(\"Salom!\");\n}",
      "answers": [
        "void"
      ],
      "hint": "Inglizça «böşliq».",
      "explanation": "`void` — funksiya qiymat qaytarmaydi. Bunday funksiyada `return;` yozsa böladi, lekin `return 5;` xato."
    },
    {
      "id": "ex_13_1_b",
      "type": "predict_output",
      "xp": 15,
      "title": "Funksiyani çaqiriş",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int kv(int a) {\n    return a * a;\n}\n\nint main() {\n    printf(\"%d\", kv(3) + kv(4));\n    return 0;\n}",
      "options": [
        "25",
        "7",
        "49",
        "12"
      ],
      "correctIndex": 0,
      "hint": "kv(3) = 9, kv(4) = ?",
      "explanation": "kv(3) = 9, kv(4) = 16, yiğindi 25."
    },
    {
      "id": "ex_13_1_c",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Prototip nima uçun kerak?",
      "question": "Funksiya prototipi (masalan, `int kv(int a);`) nima uçun yoziladi?",
      "options": [
        "Funksiyani main dan keyin yozib, undan oldin çaqiriş uçun",
        "Funksiyani yaşiriş uçun",
        "Funksiyani tezroq işlatiş uçun",
        "Faqat C++ da kerak"
      ],
      "correctIndex": 0,
      "hint": "Kompilyator kodni yuqoridan pastga öqiydi.",
      "explanation": "Prototip kompilyatorga funksiyaning nomi, qaytiş turi va parametrlarini oldindan aytadi. Şunda funksiya tanasi main dan keyin yozilsa ham çaqiriş mumkin."
    }
  ],
  "sub_14_1": [
    {
      "id": "ex_14_1_a",
      "type": "predict_output",
      "xp": 15,
      "title": "Qiymat orqali uzatiş",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "void f(int a) {\n    a = 100;\n}\n\nint main() {\n    int x = 5;\n    f(x);\n    printf(\"%d\", x);\n    return 0;\n}",
      "options": [
        "0",
        "5",
        "100",
        "105"
      ],
      "correctIndex": 1,
      "hint": "Funksiya x ning NUSXASI bilan işlaydi.",
      "explanation": "`a` — x ning nusxasi. Nusxani özgartiriş asl x ga ta'sir qilmaydi, x = 5 qoladi."
    },
    {
      "id": "ex_14_1_b",
      "type": "predict_output",
      "xp": 20,
      "title": "Körsatkiç orqali uzatiş",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "void f(int *a) {\n    *a = 100;\n}\n\nint main() {\n    int x = 5;\n    f(&x);\n    printf(\"%d\", x);\n    return 0;\n}",
      "options": [
        "100",
        "5",
        "Kompilyatsiya xatosi",
        "x ning manzili"
      ],
      "correctIndex": 0,
      "hint": "Funksiyaga x ning manzili berildi.",
      "explanation": "`*a = 100` x ning manzili böyiça yozadi, şuning uçun asl x özgaradi: 100."
    },
    {
      "id": "ex_14_1_c",
      "type": "fill_blank",
      "xp": 20,
      "title": "C++ havolasi (reference)",
      "question": "C++ da parametrni havola (reference) orqali uzating, şunda funksiya asl özgaruvçini özgartiradi.",
      "codeSnippet": "void f(int___ a) {\n    a = 100;\n}",
      "answers": [
        "&"
      ],
      "hint": "Turdan keyin qöyiladigan belgi.",
      "explanation": "`int& a` — havola: a asl özgaruvçining ikkinçi nomi. C tilida havola yöq, u yerda körsatkiç işlatiladi."
    }
  ],
  "sub_14_2": [
    {
      "id": "ex_14_2_a",
      "type": "predict_output",
      "xp": 15,
      "title": "Rekursiv faktorial",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int fakt(int n) {\n    if (n <= 1) return 1;\n    return n * fakt(n - 1);\n}\n// ...\nprintf(\"%d\", fakt(4));",
      "options": [
        "10",
        "4",
        "120",
        "24"
      ],
      "correctIndex": 3,
      "hint": "4 · 3 · 2 · 1",
      "explanation": "fakt(4) = 4·fakt(3) = 4·3·fakt(2) = 4·3·2·fakt(1) = 4·3·2·1 = 24."
    },
    {
      "id": "ex_14_2_b",
      "type": "multiple_choice",
      "xp": 15,
      "title": "Bazaviy holat",
      "question": "Rekursiv funksiyada bazaviy (töxtaş) şarti bölmasa nima böladi?",
      "options": [
        "Kompilyator xato beradi",
        "Funksiya 0 qaytaradi",
        "Funksiya bir marta bajariladi",
        "Çeksiz çaqiruvlar, oxiri stek toşib ketadi (stack overflow)"
      ],
      "correctIndex": 3,
      "hint": "Har bir çaqiruv stekdan joy egallaydi.",
      "explanation": "Töxtaş şarti bölmasa, funksiya özini çeksiz çaqiradi. Stek xotirasi tugaydi va dastur çökib qoladi."
    },
    {
      "id": "ex_14_2_c",
      "type": "fill_blank",
      "xp": 15,
      "title": "Töxtaş qiymati",
      "question": "Faktorialning bazaviy holatida qaytariladigan qiymatni yozing.",
      "codeSnippet": "int fakt(int n) {\n    if (n <= 1) return ___;\n    return n * fakt(n - 1);\n}",
      "answers": [
        "1"
      ],
      "hint": "0! va 1! neçaga teng?",
      "explanation": "0! = 1! = 1. Agar 0 qaytarilsa, köpaytma doim 0 bölib qolardi."
    }
  ],
  "sub_15_1": [
    {
      "id": "ex_15_1_a",
      "type": "predict_output",
      "xp": 15,
      "title": "Satr uzunligi",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "char s[] = \"Salom\";\nprintf(\"%zu\", strlen(s));",
      "options": [
        "4",
        "6",
        "5",
        "20"
      ],
      "correctIndex": 2,
      "hint": "strlen '\\0' belgisini sanamaydi.",
      "explanation": "\"Salom\" da 5 ta belgi. strlen yakunlovçi '\\0' gaça sanaydi va uni hisobga olmaydi."
    },
    {
      "id": "ex_15_1_b",
      "type": "multiple_choice",
      "xp": 20,
      "title": "sizeof va strlen farqi",
      "question": "`char s[] = \"Salom\";` uçun `sizeof(s)` neçaga teng?",
      "options": [
        "4",
        "8",
        "6",
        "5"
      ],
      "correctIndex": 2,
      "hint": "Kompilyator satr oxiriga avtomatik bitta belgi qöşadi.",
      "explanation": "Massivda 5 ta harf + '\\0' = 6 bayt. strlen(s) esa 5."
    },
    {
      "id": "ex_15_1_c",
      "type": "fill_blank",
      "xp": 20,
      "title": "Satrlarni taqqoslaş",
      "question": "C tilida ikki satr tengligini tekşiradigan funksiya nomini yozing (`a == b` manzillarni taqqoslaydi!).",
      "codeSnippet": "if (___(a, b) == 0) {\n    printf(\"Teng\");\n}",
      "answers": [
        "strcmp"
      ],
      "hint": "string compare — qisqaça.",
      "explanation": "`strcmp(a, b)` satrlar teng bölsa 0 qaytaradi. `a == b` esa faqat manzillarni soliştiradi. C++ `std::string` da `==` töğri işlaydi."
    }
  ],
  "sub_16_1": [
    {
      "id": "ex_16_1_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Maydonga murojaat",
      "question": "Strukturaning `yosh` maydoniga 19 qiymatini yozing.",
      "codeSnippet": "struct Talaba t;\nt___yosh = 19;",
      "answers": [
        "."
      ],
      "hint": "Oddiy özgaruvçi uçun bitta belgi.",
      "explanation": "Struktura özgaruvçisining maydoniga nuqta (`.`) orqali murojaat qilinadi: `t.yosh`."
    },
    {
      "id": "ex_16_1_b",
      "type": "fill_blank",
      "xp": 20,
      "title": "Körsatkiç orqali murojaat",
      "question": "`p` — strukturaga körsatkiç. Uning `ball` maydonini 5 ga oşiring.",
      "codeSnippet": "Talaba *p = &t;\np___ball += 5;",
      "answers": [
        "->"
      ],
      "hint": "Ikki belgidan iborat \"strelka\".",
      "explanation": "Körsatkiç orqali maydonga `->` bilan murojaat qilinadi: `p->ball` — bu `(*p).ball` ning qisqa yozuvi."
    },
    {
      "id": "ex_16_1_c",
      "type": "predict_output",
      "xp": 20,
      "title": "Struktura nusxasi",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "typedef struct { int x; } Nuqta;\n\nint main() {\n    Nuqta a = {5};\n    Nuqta b = a;\n    b.x = 9;\n    printf(\"%d %d\", a.x, b.x);\n    return 0;\n}",
      "options": [
        "5 9",
        "9 9",
        "9 5",
        "5 5"
      ],
      "correctIndex": 0,
      "hint": "`b = a` — nusxa olinadi.",
      "explanation": "Struktura özlaştirilganda barça maydonlar nusxalanadi. `b` ni özgartiriş `a` ga ta'sir qilmaydi: 5 9."
    }
  ],
  "sub_16_2": [
    {
      "id": "ex_16_2_a",
      "type": "predict_output",
      "xp": 15,
      "title": "enum qiymatlari",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "enum Rang { QIZIL, YASHIL = 5, KOK };\n\nint main() {\n    printf(\"%d %d %d\", QIZIL, YASHIL, KOK);\n    return 0;\n}",
      "options": [
        "1 5 6",
        "0 5 2",
        "0 1 2",
        "0 5 6"
      ],
      "correctIndex": 3,
      "hint": "Birinçisi 0 dan boşlanadi, keyingisi oldingisidan +1.",
      "explanation": "QIZIL = 0, YAŞIL aniq 5 deb berilgan, KOK esa undan keyingi: 6."
    },
    {
      "id": "ex_16_2_b",
      "type": "multiple_choice",
      "xp": 20,
      "title": "union hajmi",
      "question": "`int` 4 bayt, `double` 8 bayt bölsa, bu union neçta bayt egallaydi?",
      "codeSnippet": "union Qiymat {\n    int i;\n    double d;\n    char c;\n};",
      "options": [
        "16",
        "8",
        "13",
        "4"
      ],
      "correctIndex": 1,
      "hint": "Union maydonlari bitta joyni böliş oladi.",
      "explanation": "Union hajmi eng katta maydon hajmiga teng: `double` — 8 bayt."
    },
    {
      "id": "ex_16_2_c",
      "type": "fill_blank",
      "xp": 20,
      "title": "C++ enum class",
      "question": "C++ da xavfsiz (qat'iy turli) enum e'lon qiling.",
      "codeSnippet": "enum ___ Holat { YANGI, TOLANGAN, BEKOR };\nHolat h = Holat::YANGI;",
      "answers": [
        "class",
        "struct"
      ],
      "hint": "C++11 da `enum` dan keyin qöşiladigan söz.",
      "explanation": "`enum class` qiymatlari `Holat::YANGI` deb yoziladi va int ga öz-özidan aylanmaydi."
    }
  ],
  "sub_17_1": [
    {
      "id": "ex_17_1_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "malloc hajmi",
      "question": "n ta `int` uçun xotira ajrating.",
      "codeSnippet": "int *a = malloc(n * ___(int));",
      "answers": [
        "sizeof"
      ],
      "hint": "Turning baytlardagi hajmini beradigan operator.",
      "explanation": "`malloc` bayt sonini oladi, şuning uçun n ni bitta int hajmiga — `sizeof(int)` ga köpaytiramiz."
    },
    {
      "id": "ex_17_1_b",
      "type": "multiple_choice",
      "xp": 20,
      "title": "Töğri juftlik",
      "question": "`int *p = new int[10];` bilan olingan xotira qanday qaytariladi?",
      "codeSnippet": "int *p = new int[10];\n// ...\n___",
      "options": [
        "p = nullptr;",
        "delete p;",
        "delete[] p;",
        "free(p);"
      ],
      "correctIndex": 2,
      "hint": "Massiv uçun maxsus şakl bor.",
      "explanation": "`new[]` bilan olingan massiv faqat `delete[]` bilan qaytariladi. `free` — faqat `malloc` uçun, `p = nullptr` esa xotirani qaytarmaydi."
    },
    {
      "id": "ex_17_1_c",
      "type": "predict_output",
      "xp": 20,
      "title": "calloc",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "int *a = calloc(4, sizeof(int));\na[1] = 7;\nfor (int i = 0; i < 4; i++)\n    printf(\"%d \", a[i]);\nfree(a);",
      "options": [
        "Tasodifiy sonlar",
        "0 0 0 0",
        "0 7 0 0",
        "7 0 0 0"
      ],
      "correctIndex": 2,
      "hint": "`calloc` xotirani nima bilan töldiradi?",
      "explanation": "`calloc` barça elementlarni 0 bilan boşlaydi, söng a[1] = 7 qilindi: 0 7 0 0."
    }
  ],
  "sub_17_2": [
    {
      "id": "ex_17_2_a",
      "type": "predict_output",
      "xp": 15,
      "title": "vector size",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "vector<int> v = {1, 2, 3};\nv.push_back(4);\nv.push_back(5);\nv.pop_back();\ncout << v.size() << \" \" << v.back();",
      "options": [
        "4 4",
        "4 5",
        "3 3",
        "5 5"
      ],
      "correctIndex": 0,
      "hint": "Ikki marta qöşildi, bir marta olib taşlandi.",
      "explanation": "3 + 2 − 1 = 4 ta element qoladi, oxirgisi 4 (5 olib taşlangan)."
    },
    {
      "id": "ex_17_2_b",
      "type": "multiple_choice",
      "xp": 20,
      "title": "Xotira oqişi",
      "question": "Qaysi kodda xotira oqişi (memory leak) bor?",
      "codeSnippet": "void f() {\n    int *p = malloc(100 * sizeof(int));\n    p[0] = 1;\n}",
      "options": [
        "Faqat C++ da oqiş böladi",
        "Bu kodda: free(p) çaqirilmagan",
        "Oqiş yöq: funksiya tugaşi bilan heap tozalanadi",
        "Oqiş yöq: p lokal özgaruvçi"
      ],
      "correctIndex": 1,
      "hint": "Heap xotirasi avtomatik qaytariladimi?",
      "explanation": "`p` özgaruvçisi yöqoladi, lekin u körsatgan 400 bayt heap da band qoladi — `free(p)` yozilmagani uçun bu oqiş."
    },
    {
      "id": "ex_17_2_c",
      "type": "fill_blank",
      "xp": 20,
      "title": "Massivni kattalaştiriş",
      "question": "Dinamik massivni 2 baravar kattalaştiring (eski ma'lumot saqlansin).",
      "codeSnippet": "cap *= 2;\nint *yangi = ___(a, cap * sizeof(int));",
      "answers": [
        "realloc"
      ],
      "hint": "\"re\" + \"alloc\".",
      "explanation": "`realloc` xotirani kattalaştiradi va eski elementlarni saqlab qoladi, kerak bölsa yangi joyga köçiradi."
    }
  ],
  "sub_18_1": [
    {
      "id": "ex_18_1_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Qöşiş rejimi",
      "question": "Eski ma'lumotni öçirmasdan faylning oxiriga yoziş uçun rejimni yozing.",
      "codeSnippet": "FILE *f = fopen(\"log.txt\", \"___\");",
      "answers": [
        "a"
      ],
      "hint": "append sözining birinçi harfi.",
      "explanation": "`\"a\"` (append) — faylning oxiriga qöşadi. `\"w\"` esa eski ma'lumotni öçirib yuboradi."
    },
    {
      "id": "ex_18_1_b",
      "type": "multiple_choice",
      "xp": 20,
      "title": "fopen natijasi",
      "question": "Mavjud bölmagan faylni `\"r\"` rejimida oçsak, `fopen` nima qaytaradi?",
      "codeSnippet": "FILE *f = fopen(\"yoq.txt\", \"r\");",
      "options": [
        "Dastur darhol töxtaydi",
        "NULL",
        "Böş fayl yaratadi",
        "0 baytli FILE"
      ],
      "correctIndex": 1,
      "hint": "Natijani doim nima bilan soliştiramiz?",
      "explanation": "Fayl oçilmasa `fopen` `NULL` qaytaradi, şuning uçun `if (f == NULL)` tekşiruvi şart."
    },
    {
      "id": "ex_18_1_c",
      "type": "fill_blank",
      "xp": 20,
      "title": "C++ da qatorni öqiş",
      "question": "Fayldan butun qatorni (probellari bilan) öqing.",
      "codeSnippet": "ifstream in(\"sher.txt\");\nstring qator;\nwhile (___(in, qator)) {\n    cout << qator << endl;\n}",
      "answers": [
        "getline"
      ],
      "hint": "`cin` bilan ham işlatiladigan funksiya.",
      "explanation": "`getline(in, qator)` — qatorni `\\n` gaça öqiydi va fayl tugaganda `false` qaytaradi."
    }
  ],
  "sub_18_2": [
    {
      "id": "ex_18_2_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Ikkilik yoziş",
      "question": "Ikkilik faylni yoziş uçun oçing.",
      "codeSnippet": "FILE *f = fopen(\"data.bin\", \"___\");",
      "answers": [
        "wb"
      ],
      "hint": "write + binary.",
      "explanation": "`\"wb\"` — ikkilik yoziş rejimi. Öqiş uçun `\"rb\"`."
    },
    {
      "id": "ex_18_2_b",
      "type": "multiple_choice",
      "xp": 20,
      "title": "fread natijasi",
      "question": "`fread(buf, sizeof(T), 10, f)` faylda faqat 6 ta yozuv bölsa, nima qaytaradi?",
      "codeSnippet": "size_t k = fread(buf, sizeof(T), 10, f);",
      "options": [
        "6",
        "10",
        "-1",
        "0"
      ],
      "correctIndex": 0,
      "hint": "fread nimani sanaydi?",
      "explanation": "`fread` haqiqatda öqilgan elementlar sonini qaytaradi — 6."
    },
    {
      "id": "ex_18_2_c",
      "type": "predict_output",
      "xp": 20,
      "title": "fseek siljişi",
      "question": "Har bir yozuv 8 bayt. 4-yozuvning (indeks 3) boşiga ötiş uçun nečta bayt siljiş kerak?",
      "codeSnippet": "fseek(f, 3 * sizeof(Yozuv), SEEK_SET);   // sizeof(Yozuv) == 8",
      "options": [
        "32",
        "3",
        "8",
        "24"
      ],
      "correctIndex": 3,
      "hint": "Indeks × hajm.",
      "explanation": "Oldinda 3 ta yozuv bor: 3 × 8 = 24 bayt."
    }
  ],
  "sub_19_1": [
    {
      "id": "ex_19_1_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Yaşirin maydon",
      "question": "`balans` maydoniga faqat klass içidan murojaat qilinsin.",
      "codeSnippet": "class Hisob {\n___:\n    double balans;\npublic:\n    double getBalans() const { return balans; }\n};",
      "answers": [
        "private"
      ],
      "hint": "public ning teskarisi.",
      "explanation": "`private` a'zolarga faqat klass metodlari tega oladi — bu inkapsulyatsiya."
    },
    {
      "id": "ex_19_1_b",
      "type": "multiple_choice",
      "xp": 20,
      "title": "Kompilyatsiya xatosi",
      "question": "Qaysi qator kompilyatsiya xatosini beradi?",
      "codeSnippet": "class A {\n    int x = 5;\npublic:\n    int getX() const { return x; }\n};\n\nA a;\ncout << a.getX();   // (1)\ncout << a.x;        // (2)",
      "options": [
        "(2) — x private",
        "Heç biri",
        "Ikkalasi ham",
        "(1) — getX private"
      ],
      "correctIndex": 0,
      "hint": "`class` da standart kiriş huquqi qanday?",
      "explanation": "`class` da yozilmagan a'zolar standart holda `private`. `a.x` taşqaridan körinmaydi, `getX()` esa public."
    },
    {
      "id": "ex_19_1_c",
      "type": "predict_output",
      "xp": 20,
      "title": "Ikki obyekt",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "class Sanagich {\n    int n = 0;\npublic:\n    void bos() { n++; }\n    int qiymat() const { return n; }\n};\n\nSanagich a, b;\na.bos(); a.bos(); b.bos();\ncout << a.qiymat() << b.qiymat();",
      "options": [
        "33",
        "30",
        "12",
        "21"
      ],
      "correctIndex": 3,
      "hint": "Har bir obyektning öz `n` i bor.",
      "explanation": "`a` ikki marta, `b` bir marta bosildi; ular alohida obyekt: 2 va 1 → \"21\"."
    }
  ],
  "sub_19_2": [
    {
      "id": "ex_19_2_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Destruktor",
      "question": "`Bufer` klassining destruktorini e'lon qiling.",
      "codeSnippet": "class Bufer {\npublic:\n    Bufer();\n    ___Bufer();\n};",
      "answers": [
        "~"
      ],
      "hint": "Klass nomi oldidagi bitta belgi.",
      "explanation": "Destruktor `~` belgisi va klass nomi bilan yoziladi: `~Bufer()`."
    },
    {
      "id": "ex_19_2_b",
      "type": "predict_output",
      "xp": 20,
      "title": "Yaratiş va öçiriş tartibi",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "struct T {\n    char c;\n    T(char x) : c(x) { cout << c; }\n    ~T() { cout << c; }\n};\n\nint main() {\n    T a('1'), b('2');\n    return 0;\n}",
      "options": [
        "1212",
        "2112",
        "12",
        "1221"
      ],
      "correctIndex": 3,
      "hint": "Oxirgi yaratilgan birinçi öçadi.",
      "explanation": "Konstruktorlar: 1, 2. Destruktorlar teskari tartibda: 2, 1. Natija: 1221."
    },
    {
      "id": "ex_19_2_c",
      "type": "multiple_choice",
      "xp": 20,
      "title": "static a'zo",
      "question": "`static int soni;` maydoni haqida qaysi gap töğri?",
      "codeSnippet": "class Talaba {\n    static int soni;\n};",
      "options": [
        "Barça obyektlar uçun bitta umumiy nusxa",
        "Har bir obyektda alohida nusxa",
        "Uni özgartirib bölmaydi",
        "Faqat bitta obyekt yaratiş mumkin"
      ],
      "correctIndex": 0,
      "hint": "Hisoblagiç misolini eslang.",
      "explanation": "`static` maydon klassga tegişli va barça obyektlar uçun bitta — masalan, yaratilgan obyektlar sonini sanaş uçun."
    }
  ],
  "sub_20_1": [
    {
      "id": "ex_20_1_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Meros sintaksisi",
      "question": "`It` klassi `Hayvon` dan oçiq (public) meros olsin.",
      "codeSnippet": "class It : ___ Hayvon {\n    // ...\n};",
      "answers": [
        "public"
      ],
      "hint": "Kiriş huquqi kalit sözi.",
      "explanation": "`class It : public Hayvon` — Hayvonning public a'zolari It da ham public bölib qoladi."
    },
    {
      "id": "ex_20_1_b",
      "type": "predict_output",
      "xp": 20,
      "title": "Konstruktorlar tartibi",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "struct A { A() { cout << \"A\"; } };\nstruct B : A { B() { cout << \"B\"; } };\n\nint main() {\n    B b;\n    return 0;\n}",
      "options": [
        "A",
        "B",
        "BA",
        "AB"
      ],
      "correctIndex": 3,
      "hint": "Poydevor avval quriladi.",
      "explanation": "Hosila obyekt yaratilganda avval asos klass konstruktori (A), keyin hosila (B) işlaydi."
    },
    {
      "id": "ex_20_1_c",
      "type": "multiple_choice",
      "xp": 20,
      "title": "protected",
      "question": "`protected` a'zoga kim murojaat qila oladi?",
      "codeSnippet": "class Shaxs {\nprotected:\n    string ism;\n};",
      "options": [
        "Faqat main funksiyasi",
        "Faqat klassning özi",
        "Klassning özi va undan meros olgan klasslar",
        "Hamma"
      ],
      "correctIndex": 2,
      "hint": "private va public orasidagi daraja.",
      "explanation": "`protected` taşqaridan yaşirin, lekin hosila klasslarga oçiq."
    }
  ],
  "sub_20_2": [
    {
      "id": "ex_20_2_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Virtual metod",
      "question": "Metod asos körsatkiçi orqali çaqirilganda ham hosila versiyasi işlasin.",
      "codeSnippet": "class Shakl {\npublic:\n    ___ double yuza() const { return 0; }\n};",
      "answers": [
        "virtual"
      ],
      "hint": "Dinamik boğlaniş kalit sözi.",
      "explanation": "`virtual` metod obyektning haqiqiy turiga qarab tanlanadi (dinamik boğlaniş)."
    },
    {
      "id": "ex_20_2_b",
      "type": "predict_output",
      "xp": 20,
      "title": "virtual bölmasa",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "struct A { void f() { cout << \"A\"; } };\nstruct B : A { void f() { cout << \"B\"; } };\n\nint main() {\n    B b;\n    A *p = &b;\n    p->f();\n    return 0;\n}",
      "options": [
        "Kompilyatsiya xatosi",
        "AB",
        "B",
        "A"
      ],
      "correctIndex": 3,
      "hint": "`f` virtual emas.",
      "explanation": "`f` virtual bölmagani uçun kompilyator körsatkiç turiga (A*) qaraydi — `A::f` çaqiriladi."
    },
    {
      "id": "ex_20_2_c",
      "type": "multiple_choice",
      "xp": 20,
      "title": "Abstrakt klass",
      "question": "Qaysi gap töğri?",
      "codeSnippet": "class Shakl {\npublic:\n    virtual double yuza() const = 0;\n};",
      "options": [
        "Shakl s; — xatosiz işlaydi",
        "Şakl abstrakt: undan obyekt yaratib bölmaydi",
        "= 0 metodni öçiradi",
        "yuza() doim 0 qaytaradi"
      ],
      "correctIndex": 1,
      "hint": "`= 0` — sof virtual.",
      "explanation": "Sof virtual metodi bor klass abstrakt: faqat meros olinadi, hosila klass `yuza()` ni aniqlaşi şart."
    }
  ],
  "sub_21_1": [
    {
      "id": "ex_21_1_a",
      "type": "predict_output",
      "xp": 15,
      "title": "Qaysi versiya?",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "void f(int x)    { cout << \"int \"; }\nvoid f(double x) { cout << \"double \"; }\n\nint main() {\n    f(3);\n    f(3.0);\n    return 0;\n}",
      "options": [
        "double double ",
        "int int ",
        "int double ",
        "Kompilyatsiya xatosi"
      ],
      "correctIndex": 2,
      "hint": "3 va 3.0 ning turi qanday?",
      "explanation": "`3` — int, `3.0` — double. Kompilyator argument turiga mos versiyani tanlaydi."
    },
    {
      "id": "ex_21_1_b",
      "type": "fill_blank",
      "xp": 20,
      "title": "Operator yuklaş",
      "question": "`a + b` yozişi mumkin bölişi uçun operatorni e'lon qiling.",
      "codeSnippet": "Kasr ___+(const Kasr &b) const;",
      "answers": [
        "operator"
      ],
      "hint": "Kalit söz, keyin belgining özi.",
      "explanation": "`operator+` — `+` belgisini özimizning klassimiz uçun aniqlaydi."
    },
    {
      "id": "ex_21_1_c",
      "type": "multiple_choice",
      "xp": 20,
      "title": "C da overloading",
      "question": "C tilida bir xil nomli ikkita funksiya yozsak nima böladi?",
      "codeSnippet": "int maks(int a, int b);\ndouble maks(double a, double b);",
      "options": [
        "Ikkalasi ham işlaydi",
        "Oxirgisi qoladi",
        "Birinçisi qoladi",
        "Kompilyatsiya xatosi — C da overloading yöq"
      ],
      "correctIndex": 3,
      "hint": "Bu imkoniyat qaysi tilga tegişli?",
      "explanation": "C da funksiya nomi takrorlanmasligi kerak — `maks_int`, `maks_double` kabi alohida nomlar işlatiladi."
    }
  ],
  "sub_21_2": [
    {
      "id": "ex_21_2_a",
      "type": "fill_blank",
      "xp": 15,
      "title": "Şablon",
      "question": "Istalgan tur uçun işlaydigan funksiya şablonini boşlang.",
      "codeSnippet": "template <___ T>\nT kattasi(T a, T b) { return a > b ? a : b; }",
      "answers": [
        "typename",
        "class"
      ],
      "hint": "Tur parametrini bildiruvçi söz.",
      "explanation": "`template <typename T>` (yoki `class T`) — T örniga kompilyator kerakli turni qöyadi."
    },
    {
      "id": "ex_21_2_b",
      "type": "predict_output",
      "xp": 20,
      "title": "map",
      "question": "Kod ekranga nima çiqaradi?",
      "codeSnippet": "map<string, int> m;\nm[\"olma\"] += 2;\nm[\"nok\"]++;\nm[\"olma\"]++;\ncout << m.size() << \" \" << m[\"olma\"];",
      "options": [
        "2 3",
        "3 4",
        "3 3",
        "2 2"
      ],
      "correctIndex": 0,
      "hint": "Kalitlar takrorlanmaydi.",
      "explanation": "Kalitlar: \"olma\" va \"nok\" — 2 ta. \"olma\": 0 + 2 + 1 = 3."
    },
    {
      "id": "ex_21_2_c",
      "type": "multiple_choice",
      "xp": 20,
      "title": "Algoritmlar",
      "question": "vector dagi barça sonlar yiğindisini qaysi funksiya hisoblaydi?",
      "codeSnippet": "vector<int> v = {3, 5, 8};\nint s = ___(v.begin(), v.end(), 0);",
      "options": [
        "count",
        "sort",
        "find",
        "accumulate"
      ],
      "correctIndex": 3,
      "hint": "`<numeric>` kutubxonasida.",
      "explanation": "`accumulate(boshi, oxiri, 0)` — boşlanğiç 0 ga barça elementlarni qöşadi: 16."
    }
  ]
};
