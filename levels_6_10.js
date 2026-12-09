// LEVELS 6 - 10 DATA

const levels_6_10 = [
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
          "explanation": "C++ da matematik funksiyalar uchun <cmath> ishlatiladi.",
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
          "q": "C++ da qisqa tutashuvli mantiqiy baholash (short-circuit evaluation):",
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
          "explanation": "!false bu true, cout uni 1 sifatida chiqaradi."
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
        }
      ],
      "dual": [
        {
          "type": "multiple_choice",
          "q": "Taqqoslash: C dagi <math.h> va C++ dagi <cmath> o'rtasidagi asosiy farq:",
          "options": [
            "Farqi yöq",
            "<cmath> funksiyalari float, double va long double uchun qayta yuklangan (overloaded)",
            "<math.h> faqat C++ da ishlaydi",
            "<cmath> sekinroq"
          ],
          "answer": 1,
          "explanation": "<cmath> C++ da har xil toifalar uchun maxsus funksiyalar overloadi bilan boyitilgan.",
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
          "explanation": "C tilida butun sonlar uchun abs() <stdlib.h> da, haqiqiy sonlar uchun fabs() <math.h> da bo'ladi. C++ da esa std::abs() <cmath> da barcha toifalar uchun ishlaydi.",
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
            "Yo'q, faqat butun (int) toifalar bilan ishlaydi; haqiqiy sonlar uchun fmod() kerak",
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
        }
      ]
    }
  },
  {
    "id": 7,
    "moduleId": "module_07",
    "title": "7-Bosqich: Shart operatorlari (if, switch)",
    "desc": "if, else if, else, nested if va switch-case tanlash operatorlari.",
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
          "q": "switch operatorida case lar orasida to'xtash uchun nima yoziladi?",
          "options": [
            "stop;",
            "break;",
            "continue;",
            "exit;"
          ],
          "answer": 1,
          "explanation": "break joriy case tugagach switch blokidan darhol chiqib ketishni ta'minlaydi.",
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
          "q": "switch operatorida mos case topilmaganda qaysi blok ishga tushadi?",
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
          "q": "C tilida switch da qaysi toifani ishlatib bo'lmaydi?",
          "options": [
            "int",
            "float va double",
            "enum",
            "char"
          ],
          "answer": 1,
          "explanation": "switch faqat butun (integral) toifalar bilan ishlaydi, suzuvchi nuqtali haqiqiy sonlar qat'iyan taqiqlangan.",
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
          "q": "C++ da switch belgilar bilan ishlaganda:",
          "code": "char c = 'B';\nswitch (c) {\n    case 'A': cout << \"A\"; break;\n    case 'B': cout << \"B\"; break;\n    default: cout << \"D\";\n}",
          "options": [
            "B",
            "AB",
            "D",
            "A"
          ],
          "answer": 0,
          "explanation": "Belgilar butun sonli ASCII kodga ega bo'lgani uchun switch da to'liq ishlaydi: 'B'."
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
          "q": "C++ da switch da bir nechta case bir xil amal bajarsa:",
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
            "Kvadrat qavslar [shart]",
            "Dumaloq qavslar (şart)",
            "Qavssiz yoziladi"
          ],
          "answer": 2,
          "explanation": "C++ da if sharti qat'iy ravishda dumaloq qavs () ichida bo'lishi shart.",
          "code": "if (x > 0) { /* blok */ }"
        },
        {
          "type": "predict_output",
          "q": "C++ da ternary operatorini cout bilan chiqarish:",
          "code": "int a = 5;\ncout << (a > 3 ? \"Katta\" : \"Kiçik\");",
          "options": [
            "0",
            "1",
            "Kiçik",
            "Katta"
          ],
          "answer": 3,
          "explanation": "5 > 3 rost bölgani uçun 'Katta' çop etiladi."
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
          "q": "C va C++ da switch operatorida string (satr) lardan foydalanish mumkinmi?",
          "options": [
            "Ha, ikkalasida ham mumkin",
            "Yo'q, ikkala tilda ham switch da satrlar taqiqlangan (faqat butun son va belgilar)",
            "Faqat C tilida mumkin",
            "Faqat C++ da mumkin"
          ],
          "answer": 1,
          "explanation": "C va C++ da switch faqat butun (integral) qiymatlar bilan ishlaydi, satrlar (char[] yoki std::string) qabul qilinmaydi.",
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
          "code": "if (a) if (b) printf(\"1\"); else printf(\"2\"); // eng yaqin if ga tegishli"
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
          "q": "switch operatori if-else if zanjiridan qachon ustun hisoblanadi?",
          "options": [
            "Bitta özgaruvçining juda köp aniq butun qiymatlarini tekşirişda (jumptable orqali tez işlaydi)",
            "Faqat 2 ta variant bölganda",
            "Oraliq shartlarni (<, >) tekshirishda",
            "Satrlarni soliştirişda"
          ],
          "answer": 0,
          "explanation": "switch diskret butun sonlar uchun kompilyator tomonidan sakrash jadvali (jump-table) orqali juda tez O(1) vaqtda bajariladi.",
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
        }
      ]
    }
  },
  {
    "id": 8,
    "moduleId": "module_08",
    "title": "8-Bosqiç: Sikl operatorlari (for, while)",
    "desc": "for, while, do-while takrorlanish jarayonlari va hisoblagichlar.",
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
            "while(1) C va C++ da bir xil ishlaydi, while(true) esa C da <stdbool.h> talab qiladi",
            "while(1) sekinroq",
            "while(true) C da taqiqlangan",
            "Farqi yöq"
          ],
          "answer": 0,
          "explanation": "C tilida 'true' kalit so'zi bo'lmagani uchun <stdbool.h> siz while(true) xato beradi, while(1) esa ikkala tilda ham ishlaydi.",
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
          "explanation": "16 -> 8 -> 4 -> 2 -> 1: jami 4 marta bo'linadi (log2(16) = 4)."
        }
      ]
    }
  },
  {
    "id": 9,
    "moduleId": "module_09",
    "title": "9-Bosqiç: Siklni boşqariş & Içma-iç sikllar",
    "desc": "break, continue, qadamni o'tkazib yuborish va matritsali sikllar.",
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
            "Sikllar (for, while, do-while) va switch ichida",
            "Faqat funksiyalarda",
            "Barça joyda"
          ],
          "answer": 1,
          "explanation": "break faqat sikllar va switch tanasida qonuniydir, oddiy if ichida (sikl bo'lmasa) xato beradi."
        },
        {
          "type": "predict_output",
          "q": "Içma-iç siklda taşqi özgaruvçini içki siklda qayta e'lon qiliş (şadowing):",
          "code": "int x = 10;\nfor (int i = 0; i < 1; i++) {\n    int x = 20;\n}\ncout << x;",
          "options": [
            "Xatolik",
            "0",
            "20",
            "10"
          ],
          "answer": 3,
          "explanation": "Içki x blok tugagaç yöqoladi, taşqi x özgarişsiz 10 bölib qoladi."
        }
      ],
      "dual": [
        {
          "type": "multiple_choice",
          "q": "Taqqoslaş: break operatori C va C++ da aynan bir xil işlaydimi?",
          "options": [
            "C da break yöq",
            "Farqi katta",
            "Ha, ikkala tilda ham faqat o'zi joylashgan eng yaqin bitta sikl yoki switch ni to'xtatadi",
            "Yöq, C++ da barça sikllarni töxtatadi"
          ],
          "answer": 2,
          "explanation": "break ikkala tilda ham qat'iy ravişda eng yaqin bitta siklni tark etadi."
        },
        {
          "type": "multiple_choice",
          "q": "continue operatori switch blokida ishlatilishi mumkinmi?",
          "options": [
            "Yöq, continue faqat sikllarda (for, while, do-while) işlaydi",
            "Faqat C++ da mumkin",
            "Ha, break örniga işlatiladi",
            "Faqat C da mumkin"
          ],
          "answer": 0,
          "explanation": "continue switch blokining o'zida ishlamaydi (agar switch sikl ichida bo'lmasa)."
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
        }
      ]
    }
  },
  {
    "id": 10,
    "moduleId": "module_10",
    "title": "10-Bosqiç: Bir ölçamli massivlar (1D)",
    "desc": "Massivlar xotirada joylashishi, 0-indekslash va elementlar bilan ishlash.",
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
          "explanation": "C tilida indekslash 0 dan boshlanadi, birinchi element arr[0] = 10."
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
          "explanation": "Ko'rsatilmagan qolgan barcha elementlar avtomatik ravishda 0 ga tenglanadi: a[2] = 0."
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
          "explanation": "*a birinchi element arr[0] ga teng kuchlidir: 10."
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
          "q": "std::array konteyneri bilan ishlash natijasini toping:",
          "code": "#include <iostream>\n#include <array>\nusing namespace std;\nint main() {\n    std::array<int, 3> a = {5, 8, 2};\n    cout << a.front() + a.back();\n    return 0;\n}",
          "options": [
            "10",
            "7",
            "15",
            "13"
          ],
          "answer": 1,
          "explanation": "a.front() birinchi element (5), a.back() oxirgi element (2). 5 + 2 = 7."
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
          "explanation": "std::vector dinamik konteyner bo'lib kerak bo'lganda push_back orqali kengayadi.",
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
          "explanation": "a[2]=3, a[1]=2, a[0]=1 bo'lib '321' chiqadi."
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
        }
      ],
      "dual": [
        {
          "type": "multiple_choice",
          "q": "Taqqoslash: C va C++ da massiv chegarasidan tashqariga murojaat (a[100] massiv hajmi 5 bo'lsa) nima beradi?",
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
          "explanation": "p = arr + 2 indeks 2 ga ko'rsatadi. *p = 100 bilan arr[2] = 100. *(arr + 3) esa arr[3] = 4. Natija: '100 4'."
        },
        {
          "type": "predict_output",
          "q": "C va C++ da massiv elementiga a[i] va i[a] deb murojaat qilish:",
          "code": "int a[3] = {10, 20, 30};\n// 2[a] qiymati nechaga teng?",
          "options": [
            "20",
            "Kompilyator xatosi",
            "0",
            "30 (çunki *(2 + a) bilan *(a + 2) aynan bir xil)"
          ],
          "answer": 3,
          "explanation": "a[i] bu *(a + i) demakdir. Qo'shish kommutativ bo'lgani uchun *(i + a) ham a[i] bilan teng va 2[a] = 30 bo'ladi!"
        },
        {
          "type": "multiple_choice",
          "q": "C++ dagi std::array ning oddiy C massividan afzalligi nima?",
          "options": [
            "Xotirani kam oladi",
            "O'z hajmini biladi (.size()), chegarani tekshiradi (.at()), funksiyaga qiymat bo'yicha uzatila oladi",
            "Farqi yöq",
            "Faqat satrlar uçun"
          ],
          "answer": 1,
          "explanation": "std::array xom massiv kabi tezkor bo'lib, unga konteyner xavfsizligi va metodlarini qo'shadi.",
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
          "q": "Qidiruv algoritmlaridan chiziqli qidiruv (Linear Search) ning massivdagi murakkabligi qanday?",
          "options": [
            "O(log n)",
            "O(n^2)",
            "O(1)",
            "O(n)"
          ],
          "answer": 3,
          "explanation": "Çiziqli qidiruv barça n ta elementni birma-bir tekşirgani uçun O(n) vaqt oladi.",
          "code": "for (int i = 0; i < n; i++) {\n    if (arr[i] == x) return i;\n}\n// Vaqt murakkabligi: ___"
        }
      ]
    }
  }
];

module.exports = { levels_6_10 };
