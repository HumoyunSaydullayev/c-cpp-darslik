const fs = require('fs');
const path = require('path');

// Helper to clone deeply
function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// 1. Load the dumped data
const levels_1_5 = require('./levels_1_5_dump.json');
const levels_6_10 = require('./levels_6_10_dump.json');
const levels_11_15 = require('./levels_11_15_dump.json');
const level_16 = require('./level_16_dump.json');

console.log("Upgrading questions across all levels to rich code-based snippets...");

// ==========================================
// UPGRADE LEVEL 1
// ==========================================
const l1 = levels_1_5[0];
// c[9]: fill_blank -> multiple_choice
l1.questions.c[9] = {
  type: "multiple_choice",
  q: "C tilida 16-lik (Hexadecimal) son qaysi prefiks bilan belgilanadi?",
  code: "int son = ___FF; // 255 soni",
  options: ["0x", "0b", "0o", "#"],
  answer: 0,
  explanation: "C tilida 16-lik (hexadecimal) sonlar '0x' yoki '0X' prefiksi bilan yoziladi. 0xFF = 255."
};

// cpp[2]: remove C++14 trivia -> rich binary math code
l1.questions.cpp[2] = {
  type: "predict_output",
  q: "Ikkilik sonlar bilan bit amali ekranga nima chiqaradi?",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 0b1010; // 10\n    int b = 0b0101; // 5\n    cout << (a + b);\n    return 0;\n}",
  options: ["15", "10", "5", "150"],
  answer: 0,
  explanation: "0b1010 bu 10-likda 10, 0b0101 esa 5 ga teng. 10 + 5 = 15."
};

// cpp[8]: fill_blank -> predict_output
l1.questions.cpp[8] = {
  type: "predict_output",
  q: "C++ oqim manipulyatorlari bilan 10-likka qaytish kodi natijasi:",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    cout << hex << 26 << \" \" << dec << 26;\n    return 0;\n}",
  options: ["1a 26", "26 26", "1a 1a", "26 1a"],
  answer: 0,
  explanation: "hex manipulyatori 26 ni 16-likda ('1a') chiqaradi. dec manipulyatori oqimni yana 10-likka qaytarib '26' chiqaradi. Natija: '1a 26'."
};

// dual[0]: add code
l1.questions.dual[0].code = "// C: printf(\"%x\", 255);\n// C++: cout << hex << 255;";
// dual[1]: add code
l1.questions.dual[1].code = "int octVal = 052; // 8-lik (Octal) son";
// dual[3]: remove C++14/C23 trivia -> mixed bases addition code
l1.questions.dual[3] = {
  type: "predict_output",
  q: "C va C++ da turli sanoq sistemalari qo'shilganda qanday natija chiqadi?",
  code: "int a = 0x14; // 16-lik (20)\nint b = 014;  // 8-lik (12)\nprintf(\"%d\", a + b);",
  options: ["32", "28", "24", "40"],
  answer: 0,
  explanation: "0x14 = 1*16 + 4 = 20. 014 = 1*8 + 4 = 12. Ularning yig'indisi: 20 + 12 = 32."
};
l1.questions.dual[5].code = "cout << hex << 15 << \" \" << 16;";
l1.questions.dual[6].code = "// C: printf(\"%d\", 0x0A);\n// C++: cout << 0x0A;";
l1.questions.dual[7].code = "int x = -1; // 0xFFFFFFFF (Two's complement)";
l1.questions.dual[8].code = "int n; scanf(\"%x\", &n); // 16-likda o'qish";
l1.questions.dual[9].code = "unsigned char max_byte = 0xFF; // 255";

// ==========================================
// UPGRADE LEVEL 2
// ==========================================
const l2 = levels_1_5[1];
l2.questions.c[2].code = "char c = '0'; printf(\"%d\", c);";
l2.questions.c[2].options = ["48", "0", "1", "32"];
l2.questions.c[2].answer = 0;

// c[7]: remove ASCII trivia -> character offset code
l2.questions.c[7] = {
  type: "predict_output",
  q: "Quyidagi ASCII belgilar ketma-ketligi ekranga nima chiqaradi?",
  code: "#include <stdio.h>\nint main() {\n    char a = 'A';\n    printf(\"%c %c\", a, a + 32);\n    return 0;\n}",
  options: ["A a", "A B", "65 97", "A A"],
  answer: 0,
  explanation: "'A' harfining kodi 65. 65 + 32 = 97 bo'lib, bu kichik 'a' harfining kodi hisoblanadi."
};
l2.questions.c[9].code = "printf(\"%zu bayt\", sizeof(char));";
l2.questions.c[9].options = ["1 bayt", "4 bayt", "2 bayt", "8 bayt"];
l2.questions.c[9].answer = 0;

l2.questions.cpp[6].code = "cout << sizeof('A'); // C++ da 'A' char toifasida";
l2.questions.cpp[6].options = ["1 bayt", "4 bayt", "2 bayt", "8 bayt"];
l2.questions.cpp[6].answer = 0;

// cpp[9]: fill_blank -> predict_output
l2.questions.cpp[9] = {
  type: "predict_output",
  q: "C++ da boolalpha manipulyatori va mantiqiy qiymat kodi natijasi:",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    bool isActive = (10 != 20);\n    cout << boolalpha << isActive;\n    return 0;\n}",
  options: ["true", "1", "false", "0"],
  answer: 0,
  explanation: "10 != 20 sharti rost (true). boolalpha manipulyatori 1 o'rniga so'z ko'rinishida 'true' chop etadi."
};

l2.questions.dual[0].code = "// C: sizeof('A') -> 4 (int)\n// C++: sizeof('A') -> 1 (char)";
// dual[1]: remove bool trivia -> boolean logic code
l2.questions.dual[1] = {
  type: "predict_output",
  q: "Quyidagi C++ mantiqiy amali ekranga nima chiqaradi?",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    bool ok = (10 > 5) && (3 == 3);\n    cout << boolalpha << !ok;\n    return 0;\n}",
  options: ["false", "true", "0", "1"],
  answer: 0,
  explanation: "(10 > 5) rost (true), (3 == 3) rost (true). Rost && Rost = true. Inkor !ok esa false bo'ladi. boolalpha tufayli 'false' chop etiladi."
};
l2.questions.dual[3].code = "int r = (5 & 3) + (5 | 2); // 1 + 7 = 8";
l2.questions.dual[4].code = "// C: printf(\"%d\", 5 > 2);\n// C++: cout << (5 > 2);";
l2.questions.dual[5].code = "char str[] = \"KIUT\\0UZ\"; printf(\"%s\", str);";
l2.questions.dual[8].code = "isalpha('A'); // 0 bo'lmagan qiymat (rost)";
// dual[9]: remove char16_t trivia -> char math code
l2.questions.dual[9] = {
  type: "predict_output",
  q: "Belgi arifmetikasi amali natijasini aniqlang:",
  code: "char c1 = 'A';\nchar c2 = c1 + 3;\nprintf(\"%c %d\", c2, c2);",
  options: ["D 68", "C 67", "D 65", "A 68"],
  answer: 0,
  explanation: "'A' ning ASCII kodi 65. 65 + 3 = 68 bo'lib, bu 'D' harfiga to'g'ri keladi. %c harfni ('D'), %d esa kodni (68) chiqaradi."
};

// ==========================================
// UPGRADE LEVEL 3 (ALGORITMLAR & BLOK-SXEMALAR)
// ==========================================
const l3 = levels_1_5[2];
// c track
l3.questions.c[0] = {
  type: "predict_output",
  q: "Qiymatlarni uchinchi o'zgaruvchisiz almashtirish (swap) algoritmi natijasini toping:",
  code: "#include <stdio.h>\nint main() {\n    int a = 5, b = 9;\n    a = a + b;\n    b = a - b;\n    a = a - b;\n    printf(\"a=%d b=%d\", a, b);\n    return 0;\n}",
  options: ["a=9 b=5", "a=5 b=9", "a=14 b=9", "a=9 b=9"],
  answer: 0,
  explanation: "Uchinchi o'zgaruvchisiz qiymat almashtirish: a=14, b=14-9=5, a=14-5=9. Natijada a=9, b=5 bo'ladi."
};
l3.questions.c[1] = {
  type: "predict_output",
  q: "Chiziqli hisoblash algoritmi natijasi nima bo'ladi?",
  code: "#include <stdio.h>\nint main() {\n    int a = 10, b = 20, c = 30;\n    int s = a + b * 2 + c / 3;\n    printf(\"%d\", s);\n    return 0;\n}",
  options: ["60", "70", "50", "45"],
  answer: 0,
  explanation: "Chiziqli ketma-ketlik: b*2 = 40, c/3 = 10. s = 10 + 40 + 10 = 60."
};
l3.questions.c[2] = {
  type: "predict_output",
  q: "Ketma-ket hisoblash formulasi kodi qanday natija beradi?",
  code: "int x = 4;\nint y = x * x + 2 * x + 1;\nprintf(\"%d\", y);",
  options: ["25", "24", "16", "20"],
  answer: 0,
  explanation: "y = 4^2 + 2*4 + 1 = 16 + 8 + 1 = 25 (ya'ni (x + 1)^2)."
};
l3.questions.c[3] = {
  type: "predict_output",
  q: "Tarmoqlanuvchi algoritm: eng katta sonni topish kodi natijasi:",
  code: "int a = 14, b = 25;\nint max = (a > b) ? a : b;\nprintf(\"max=%d\", max);",
  options: ["max=25", "max=14", "max=39", "max=0"],
  answer: 0,
  explanation: "Tarmoqlanish sharti (a > b) yolg'on, shuning uchun b (25) tanlanadi: 'max=25'."
};
l3.questions.c[4] = {
  type: "predict_output",
  q: "Chiziqli ketma-ketlikda o'zgaruvchilar o'zgarishi natijasi:",
  code: "int x = 10;\nx = x + 5;\nx = x * 2;\nx = x - 6;\nprintf(\"%d\", x);",
  options: ["24", "30", "20", "18"],
  answer: 0,
  explanation: "10 + 5 = 15; 15 * 2 = 30; 30 - 6 = 24."
};
l3.questions.c[5] = {
  type: "predict_output",
  q: "Tarmoqlanuvchi algoritm (shart tekshirish) natijasini toping:",
  code: "int score = 75;\nif (score >= 90) printf(\"A\");\nelse if (score >= 70) printf(\"B\");\nelse printf(\"C\");",
  options: ["B", "A", "C", "AB"],
  answer: 0,
  explanation: "75 soni score >= 70 shartini qanoatlantiradi, konsolga 'B' chiqadi."
};
l3.questions.c[6] = {
  type: "predict_output",
  q: "Takrorlanuvchi algoritm (sikl) yordamida yig'indini topish:",
  code: "int sum = 0;\nfor (int i = 1; i <= 5; i++) sum += i;\nprintf(\"%d\", sum);",
  options: ["15", "10", "20", "25"],
  answer: 0,
  explanation: "1 dan 5 gacha sonlar yig'indisi: 1 + 2 + 3 + 4 + 5 = 15."
};
l3.questions.c[7] = {
  type: "predict_output",
  q: "Yordamchi algoritm (funksiya) chaqiruvi natijasi:",
  code: "int kvadrat(int n) { return n * n; }\n// main ichida:\nprintf(\"%d\", kvadrat(6) + kvadrat(8));",
  options: ["100", "28", "64", "196"],
  answer: 0,
  explanation: "6^2 = 36, 8^2 = 64. 36 + 64 = 100."
};
l3.questions.c[8] = {
  type: "predict_output",
  q: "Old shartli while sikli ko'paytmasi natijasini hisoblang:",
  code: "int p = 1, i = 1;\nwhile (i <= 4) {\n    p *= i;\n    i++;\n}\nprintf(\"%d\", p);",
  options: ["24", "12", "10", "20"],
  answer: 0,
  explanation: "4 faktorial (1*2*3*4) ko'paytmasi = 24."
};
l3.questions.c[9] = {
  type: "predict_output",
  q: "Ket shartli do-while sikli shart false bo'lsa necha marta ishlaydi?",
  code: "int count = 0;\ndo {\n    count++;\n} while (count < 0);\nprintf(\"%d\", count);",
  options: ["1", "0", "Cheksiz", "Xatolik"],
  answer: 0,
  explanation: "do-while sharti pastda tekshirilgani uchun hatto shart yolg'on bo'lsa ham kamida 1 marta bajariladi."
};

// cpp track
l3.questions.cpp[0] = {
  type: "predict_output",
  q: "Diskret qadamlar bo'yicha hisoblash kodi natijasi nima bo'ladi?",
  code: "int a = 2;\na = a * 3; // 1-qadam\na = a + 4; // 2-qadam\na = a * 2; // 3-qadam\ncout << a;",
  options: ["20", "16", "24", "18"],
  answer: 0,
  explanation: "(2 * 3 + 4) * 2 = (6 + 4) * 2 = 20."
};
l3.questions.cpp[1] = {
  type: "predict_output",
  q: "Aniq ko'rsatmali determinallik algoritmi natijasi:",
  code: "int x = 5, y = 3;\nint res = (x > y) ? (x - y) : (y - x);\ncout << res;",
  options: ["2", "8", "-2", "15"],
  answer: 0,
  explanation: "5 > 3 rost bo'lgani uchun 5 - 3 = 2 olinadi."
};
l3.questions.cpp[2] = {
  type: "predict_output",
  q: "Chekli qadamda natijaga erishuvchi algoritm natijasini toping:",
  code: "int n = 1234, sum = 0;\nwhile (n > 0) {\n    sum += n % 10;\n    n /= 10;\n}\ncout << sum;",
  options: ["10", "12", "14", "24"],
  answer: 0,
  explanation: "1234 raqamlari yig'indisi: 4 + 3 + 2 + 1 = 10."
};
l3.questions.cpp[3] = {
  type: "predict_output",
  q: "Kiritish va chiqarish oqimi kodi qanday ishlaydi?",
  code: "int a = 15, b = 4;\ncout << \"Natija: \" << (a / b) << \".\" << (a % b);",
  options: ["Natija: 3.3", "Natija: 3.75", "Natija: 3", "Natija: 4.3"],
  answer: 0,
  explanation: "15 / 4 = 3 (butun qism) va 15 % 4 = 3 (qoldiq). Ekranga 'Natija: 3.3' chiqadi."
};
l3.questions.cpp[4] = {
  type: "predict_output",
  q: "Oqimga formatlab chiqarish algoritmi natijasi:",
  code: "for (int i = 1; i <= 3; i++) cout << i * 10 << \" \";",
  options: ["10 20 30 ", "1 2 3 ", "10 20 ", "30 20 10 "],
  answer: 0,
  explanation: "Sikl 1, 2, 3 uchun 10, 20, 30 va bo'shliq chop etadi."
};
l3.questions.cpp[5] = {
  type: "predict_output",
  q: "Modifikatsiyali for sikli hisoblagich amallari:",
  code: "int cnt = 0;\nfor (int i = 0; i < 10; i += 3) cnt++;\ncout << cnt;",
  options: ["4", "3", "5", "10"],
  answer: 0,
  explanation: "i qiymatlari: 0, 3, 6, 9 (jami 4 marta sikl aylanadi)."
};
l3.questions.cpp[6] = {
  type: "predict_output",
  q: "Ketma-ket bog'langan mantiqiy bloklar natijasini aniqlang:",
  code: "int x = 7;\nif (x > 5) x += 3;\nif (x > 8) x *= 2;\ncout << x;",
  options: ["20", "10", "17", "14"],
  answer: 0,
  explanation: "7 > 5 rost -> x = 10. Keyin 10 > 8 ham rost -> x = 20."
};
l3.questions.cpp[7] = {
  type: "predict_output",
  q: "Ikki karrali ichma-ich siklning amallar soni (murakkabligi) qanday?",
  code: "int ops = 0;\nfor (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) ops++;\n}",
  options: ["O(n^2)", "O(n)", "O(log n)", "O(1)"],
  answer: 0,
  explanation: "Tashqi sikl n marta, ichki sikl n marta aylanadi: jami n * n = O(n^2)."
};
l3.questions.cpp[8] = {
  type: "multiple_choice",
  q: "Ushbu sikl nima uchun cheksiz (infinite loop) bo'lib qoladi?",
  code: "int i = 1;\nwhile (i > 0) {\n    i++;\n}",
  options: ["Hisoblagich oshadi va shart (i > 0) int to'lib ketguncha doim rost bo'ladi", "Sikl sintaktik xato", "while ichida i++ mumkin emas", "Hech qachon aylanmaydi"],
  answer: 0,
  explanation: "i doim 0 dan katta bo'lib boraveradi, to'xtash sharti berilmagani sababli cheksiz aylanadi."
};
l3.questions.cpp[9] = {
  type: "predict_output",
  q: "Ushbu kod strukturaviy dasturlashning qaysi tuzilmalarini o'z ichiga olgan?",
  code: "int s = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i % 2 == 0) s += i;\n}\ncout << s;",
  options: ["Ketma-ketlik, Tarmoqlanish (if) va Takrorlanish (for)", "Faqat chiziqli", "Faqat shartli", "Faqat siklik"],
  answer: 0,
  explanation: "Kodda ketma-ketlik (int s=0), sikl (for) va tarmoqlanish (if) birgalikda qo'llangan."
};

// dual track
l3.questions.dual[0].code = "// C: if (x > 0) { ... }\n// C++: if (x > 0) { ... }";
l3.questions.dual[1].code = "// C va C++ tarmoqlanish algoritmi";
l3.questions.dual[2].code = "do { ... } while(shart);";
l3.questions.dual[3].code = "// C: scanf(\"%d\", &a);\n// C++: cin >> a;";
l3.questions.dual[4].code = "int main() { ... }";
l3.questions.dual[5].code = "if (shart) { /* Ha */ } else { /* Yo'q */ }";
l3.questions.dual[6].code = "int a = 5, b = 10; int c = a + b;";
l3.questions.dual[7].code = "for (int i = 0; i < n; i++) { ... }";
l3.questions.dual[8].code = "int getFirst(int arr[]) { return arr[0]; } // O(1)";
l3.questions.dual[9].code = "// Vizual grafika vs Dastur kodi";

// ==========================================
// UPGRADE LEVEL 4 (KIRISH & SINTAKSIS)
// ==========================================
const l4 = levels_1_5[3];
l4.questions.c[0] = {
  type: "predict_output",
  q: "Format spetsifikatorlari bilan chiqarish natijasini toping:",
  code: "#include <stdio.h>\nint main() {\n    int x = 7;\n    float y = 2.5;\n    printf(\"%d + %.1f = %.1f\", x, y, x + y);\n    return 0;\n}",
  options: ["7 + 2.5 = 9.5", "7 + 2 = 9", "7 + 2.50 = 9.50", "Kompilyatsiya xatosi"],
  answer: 0,
  explanation: "%d butun son 7 ni, %.1f esa o'nlik kasrni 1 xona aniqlikda (2.5 va 9.5) chiqaradi."
};
l4.questions.c[1].code = "printf(\"Salom, %s!\\n\", \"KIUT\");";
l4.questions.c[4].code = "int a = 5; int b = 10; // har bir qator oxirida ';'";
l4.questions.c[5].code = "int main() {\n    return 0; // Muvaffaqiyatli yakun\n}";
l4.questions.c[6].code = "// Bu bir qatorli izoh";
l4.questions.c[7].code = "/* Bu ko'p\n   qatorli izoh */";
l4.questions.c[8].code = "#include <stdio.h>\n#define PI 3.1415";
l4.questions.c[9].code = "// main.c fayli";

l4.questions.cpp[0] = {
  type: "predict_output",
  q: "C++ oqimlari bilan qator chiqarish natijasi nima bo'ladi?",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 12, b = 4;\n    cout << a / b << \" \" << a % b << endl;\n    return 0;\n}",
  options: ["3 0", "3.0 0", "3 4", "4 0"],
  answer: 0,
  explanation: "12 / 4 = 3 (bo'linma) va 12 % 4 = 0 (qoldiq). Ekranga '3 0' chop etiladi."
};
l4.questions.cpp[3].code = "cout << \"A\" << endl; // '\\n' chiqarib buferni tozalaydi (flush)";
l4.questions.cpp[4].code = "using namespace std;\ncout << \"Prefiksiz!\";";
l4.questions.cpp[6] = {
  type: "predict_output",
  q: "Quyidagi C++ kodida chiqish oqimlari qanday ishlaydi?",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    cerr << \"Err \";\n    cout << \"OK\";\n    return 0;\n}",
  options: ["Konsolga 'Err OK' chiqadi", "Faqat 'OK' chiqadi", "Faqat 'Err' chiqadi", "Dastur to'xtaydi"],
  answer: 0,
  explanation: "cerr (unbuffered error) va cout (buffered output) ikkalasi ham konsol terminaliga ma'lumot uzatadi, ekranga 'Err OK' chiqadi."
};
l4.questions.cpp[7].code = "// main.cpp (yoki .cc, .cxx)";
l4.questions.cpp[9].code = "g++ main.cpp -o app";

l4.questions.dual[0].code = "printf(\"%d\", x); // C\ncout << x; // C++";
l4.questions.dual[1] = {
  type: "predict_output",
  q: "C++ da C kutubxonasi yordamida formatlangan satr tayyorlash kodi:",
  code: "#include <cstdio>\nint main() {\n    char buf[20];\n    sprintf(buf, \"%d-%s\", 2026, \"KIUT\");\n    printf(\"%s\", buf);\n    return 0;\n}",
  options: ["2026-KIUT", "2026 KIUT", "KIUT-2026", "buf"],
  answer: 0,
  explanation: "sprintf buferga formatlangan '2026-KIUT' matnini yozadi, printf esa uni konsolga chop etadi."
};
l4.questions.dual[2].code = "scanf(\"%d\", &x); // manzil kerak\ncin >> x; // havola (reference) orqali";
l4.questions.dual[3].code = "#include <iostream>\n#include <cstdio>\n// C++ da printf bemalol ishlaydi";
l4.questions.dual[4].code = "gcc -E main.c // Preprocessor (#include, #define)";
l4.questions.dual[5].code = "gcc main.o utils.o -o program // Linker bosqichi";
l4.questions.dual[6].code = "// void f(int); void f(double); // C++ da mumkin, C da xato!";
l4.questions.dual[7].code = "int main(void); // C da hech qanday parametr olmaydi";
l4.questions.dual[8].code = "ios_base::sync_with_stdio(false); // cout ni tezlashtirish";
l4.questions.dual[9].code = "g++ main.c // C++ qoidalari bilan yig'adi";

// ==========================================
// UPGRADE LEVEL 5 (MA'LUMOT TURLARI & O'ZGARUVCHILAR)
// ==========================================
const l5 = levels_1_5[4];
l5.questions.c[0].code = "int son = 100;";
l5.questions.c[1].code = "float f = 3.14f; printf(\"%f\", f);";
l5.questions.c[2].code = "double d; scanf(\"%lf\", &d); // %lf talab qilinadi";
l5.questions.c[5].code = "unsigned int musbat_son = 45000;";
l5.questions.c[6] = {
  type: "predict_output",
  q: "Turli toifalar hajmini hisoblash kodi natijasi:",
  code: "#include <stdio.h>\nint main() {\n    char c = 'Z';\n    int i = 100;\n    printf(\"%zu\", sizeof(c) + sizeof(i));\n    return 0;\n}",
  options: ["5", "8", "4", "2"],
  answer: 0,
  explanation: "sizeof(char) har doim 1 bayt. 32/64-bit tizimlarda sizeof(int) 4 bayt. 1 + 4 = 5."
};
l5.questions.c[7].code = "printf(\"%zu bayt\", sizeof(double)); // 8 bayt";
l5.questions.c[9].code = "signed char sc; // -128 dan 127 gacha";

l5.questions.cpp[0] = {
  type: "predict_output",
  q: "auto kalit so'zi va toifani aniqlash kodi natijasi nima bo'ladi?",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    auto x = 5.5;\n    auto y = 2;\n    cout << (sizeof(x) > sizeof(y));\n    return 0;\n}",
  options: ["1", "0", "true", "false"],
  answer: 0,
  explanation: "x double (8 bayt), y int (4 bayt). 8 > 4 rost bo'lgani uchun 1 chop etiladi."
};
l5.questions.cpp[2].code = "double pi = 3.14; int p = static_cast<int>(pi);";
l5.questions.cpp[4].code = "bool flag = true; // 1 bayt";
l5.questions.cpp[8].code = "#include <climits>\ncout << INT_MAX;";

l5.questions.dual[0].code = "// C: <stdbool.h> dagi bool\n// C++: o'rnatilgan bool toifasi";
l5.questions.dual[1].code = "// C (eski): auto int x = 10; (lokal)\n// C++: auto x = 10; (toifani aniqlash)";
l5.questions.dual[3].code = "double d = 9.9;\nint a = (int)d; // C-style\nint b = static_cast<int>(d); // C++ style";
l5.questions.dual[4].code = "printf(\"%d\", 5 / 2); // 2";
l5.questions.dual[5].code = "cout << 5 / 2; // 2";
l5.questions.dual[6].code = "sizeof(float); // 4 bayt\nsizeof(double); // 8 bayt";
l5.questions.dual[7] = {
  type: "predict_output",
  q: "Ko'rsatkich qiymatini o'zgartirish kodi natijasini toping:",
  code: "#include <stdio.h>\nint main() {\n    int val = 50;\n    int *p = &val;\n    *p += 25;\n    printf(\"%d\", val);\n    return 0;\n}",
  options: ["75", "50", "25", "100"],
  answer: 0,
  explanation: "*p ko'rsatkichi val ning qiymatini 25 ga oshiradi (50 + 25 = 75)."
};
l5.questions.dual[8].code = "unsigned int u = 4000000000U;\nsigned int s = -5;";

// ==========================================
// UPGRADE LEVEL 6 (AMAL OPERATORLARI & MATEMATIKA)
// ==========================================
const l6 = levels_6_10[0];
l6.questions.c[3] = {
  type: "predict_output",
  q: "sqrt() va pow() funksiyalari natijasi:",
  code: "#include <stdio.h>\n#include <math.h>\nint main() {\n    printf(\"%.0f\", sqrt(pow(3, 2) + pow(4, 2)));\n    return 0;\n}",
  options: ["5", "7", "25", "12"],
  answer: 0,
  explanation: "3^2 + 4^2 = 9 + 16 = 25. sqrt(25) = 5."
};
l6.questions.c[5].code = "int res = (5 > 2) && (10 > 3); // 1";
l6.questions.c[6].code = "int res = (5 < 2) || (10 > 3); // 1";
l6.questions.c[9] = {
  type: "predict_output",
  q: "Trigonometrik funksiya kodi natijasi:",
  code: "#include <stdio.h>\n#include <math.h>\nint main() {\n    printf(\"%.0f\", sin(0.0) + cos(0.0));\n    return 0;\n}",
  options: ["1", "0", "2", "-1"],
  answer: 0,
  explanation: "sin(0) = 0, cos(0) = 1. 0 + 1 = 1."
};

l6.questions.cpp[2].code = "#include <cmath>\ncout << std::sqrt(144); // 12";

l6.questions.dual[0].code = "#include <math.h> // C\n#include <cmath>  // C++";
l6.questions.dual[1].code = "#include <stdlib.h> // abs(int)\n#include <math.h>   // fabs(double)";
l6.questions.dual[2].code = "int a = 17 % 5; // 2";
l6.questions.dual[3].code = "fmod(7.5, 2.0); // 1.5 haqiqiy son qoldig'i";
l6.questions.dual[5].code = "int x = 5;\nint a = ++x; // a = 6, x = 6\nint b = x++; // b = 6, x = 7";
l6.questions.dual[7].code = "#include <iostream>\nif (true and not false) cout << \"OK\";";
l6.questions.dual[9].code = "#include <cmath>\ncout << M_PI; // 3.14159...";

// ==========================================
// UPGRADE LEVEL 7 (SHART OPERATORLARI)
// ==========================================
const l7 = levels_6_10[1];
l7.questions.c[3].code = "switch(k) {\n    case 1: printf(\"A\"); break;\n    case 2: printf(\"B\"); break;\n}";
l7.questions.c[5].code = "switch(x) {\n    default: printf(\"Boshqa\"); break;\n}";
l7.questions.c[6].code = "float f = 2.5;\n// switch(f) - Kompilyatsiya xatosi!";

l7.questions.cpp[1] = {
  type: "predict_output",
  q: "Initsializatorli if operatori natijasini toping:",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    if (int val = 15; val > 10) {\n        cout << val * 2;\n    }\n    return 0;\n}",
  options: ["30", "15", "10", "Kompilyatsiya xatosi"],
  answer: 0,
  explanation: "if qavsida val = 15 yaratiladi. val > 10 rost bo'lgani uchun val * 2 = 30 chop etiladi."
};
l7.questions.cpp[5] = {
  type: "predict_output",
  q: "Ichma-ich if (nested if) shartlar zanjiri natijasi nima bo'ladi?",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 12;\n    if (a % 2 == 0) {\n        if (a % 3 == 0) cout << \"Div6\";\n        else cout << \"Div2\";\n    }\n    return 0;\n}",
  options: ["Div6", "Div2", "Div6Div2", "Hech narsa chiqmaydi"],
  answer: 0,
  explanation: "12 soni ham 2 ga, ham 3 ga bo'linadi, shuning uchun 'Div6' chop etiladi."
};
l7.questions.cpp[8].code = "if (x > 0) { /* blok */ }";

l7.questions.dual[0].code = "if (x > 5) printf(\"Katta\"); // C va C++";
l7.questions.dual[1].code = "switch(n) { case 1: break; } // butun toifalar";
l7.questions.dual[2].code = "int a = (x > y) ? x : y;";
l7.questions.dual[3].code = "if (a) if (b) printf(\"1\"); else printf(\"2\"); // eng yaqin if ga tegishli";
l7.questions.dual[4].code = "int x = 5;\nif (x = 0) printf(\"A\"); else printf(\"B\"); // x = 0 (false)";
l7.questions.dual[5].code = "switch (val) { case 1: ...; case 2: ...; }";
l7.questions.dual[6].code = "if (shart) bir_amal(); // qavssiz mumkin";
l7.questions.dual[7].code = "if (x > 0) x++; // bitta buyruqda {} shart emas";
l7.questions.dual[9].code = "char grade = 'A';\nswitch(grade) { case 'A': printf(\"A'lo\"); break; }";

// ==========================================
// UPGRADE LEVEL 8 (SIKL OPERATORLARI)
// ==========================================
const l8 = levels_6_10[2];
l8.questions.c[0].code = "for (int i = 0; i < 3; i++) printf(\"%d \", i);";
l8.questions.c[4].code = "int i = 0; while (i < 3) i++;";
l8.questions.c[7].code = "do { ... } while(0); // kamida bir marta";
l8.questions.c[9].code = "for (;;) { break; } // cheksiz sikl";

l8.questions.cpp[0] = {
  type: "predict_output",
  q: "Range-based for sikli natijasida ekranga nima chiqadi?",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    int arr[] = {1, 2, 3, 4};\n    int sum = 0;\n    for (int x : arr) sum += x * x;\n    cout << sum;\n    return 0;\n}",
  options: ["30", "10", "20", "24"],
  answer: 0,
  explanation: "Massiv elementlari kvadratlari yig'indisi: 1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30."
};
l8.questions.cpp[3].code = "int i = 5; while (i > 0) i--;";
l8.questions.cpp[6].code = "int arr[] = {10, 20, 30};\nfor (auto &x : arr) x *= 2;";
l8.questions.cpp[9].code = "for (int i = 0, j = 10; i < j; i++, j--) { ... }";

l8.questions.dual[0] = {
  type: "predict_output",
  q: "Nuqtali vergul bilan tugagan for sikli natijasini aniqlang:",
  code: "#include <stdio.h>\nint main() {\n    int i;\n    for (i = 0; i < 5; i++);\n    printf(\"%d\", i * 2);\n    return 0;\n}",
  options: ["10", "8", "0", "4"],
  answer: 0,
  explanation: "for sikli oxiridagi ';' bo'sh buyruqdir. Sikl to'liq aylanib i=5 bo'lganda to'xtaydi. i * 2 = 10 chop etiladi."
};
l8.questions.dual[2].code = "while (shart) { ... }";
l8.questions.dual[3].code = "do { ... } while(shart);";
l8.questions.dual[5].code = "for (int i = 0; i < n; i++)";
l8.questions.dual[7].code = "while (1) { break; }";
l8.questions.dual[8].code = "for (int i = 0; i < 5; i++) printf(\"%d\", i);";
l8.questions.dual[9].code = "int i = 0;\ndo { i++; } while (i < 3);";

// ==========================================
// UPGRADE LEVEL 9 (SIKLNI BOSHQARISH & ICHMA-ICH SIKLLAR)
// ==========================================
const l9 = levels_6_10[3];
l9.questions.c[0].code = "for (int i = 0; i < 10; i++) { if (i == 3) break; }";
l9.questions.c[2].code = "for (int i = 0; i < 5; i++) { if (i % 2 == 0) continue; }";
l9.questions.c[5].code = "for (int i = 0; i < 3; i++)\n    for (int j = 0; j < 4; j++)";
l9.questions.c[7].code = "goto exit_label;";

l9.questions.cpp[1].code = "for (int i = 0; i < 5; i++) { if (i == 2) continue; }";
l9.questions.cpp[4].code = "// goto o'rniga flag yoki funksiya qaytarish";
l9.questions.cpp[8].code = "switch, for, while, do-while";

l9.questions.dual[0].code = "break; // joriy ichki siklni to'xtatadi";
l9.questions.dual[1].code = "switch (x) { case 1: continue; // xato! }";
l9.questions.dual[2].code = "for () for () for () { break; } // faqat 1 ta ichkisini";
l9.questions.dual[3].code = "bool stop = true; return; goto done;";
l9.questions.dual[5].code = "for (int i=0; i<n; i++) for (int j=0; j<n; j++) // O(n^2)";
l9.questions.dual[7].code = "for (int i = 0; i < 10; i += 2)";
l9.questions.dual[8] = {
  type: "predict_output",
  q: "break va continue operatorlari birga qo'llanganda ekranga nima chiqadi?",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 6; i++) {\n        if (i == 2) continue;\n        if (i == 5) break;\n        s += i;\n    }\n    cout << s;\n    return 0;\n}",
  options: ["8", "10", "7", "12"],
  answer: 0,
  explanation: "i=1 (s=1). i=2 da continue. i=3 (s=4). i=4 (s=8). i=5 da break sikldan chiqaradi. Jami s=8."
};
l9.questions.dual[9].code = "for (int i = 0; i < 10; i++) { if (i == 3) continue; }";

// ==========================================
// UPGRADE LEVEL 10 (1D MASSIVLAR)
// ==========================================
const l10 = levels_6_10[4];
l10.questions.c[2].code = "int n = sizeof(arr) / sizeof(arr[0]);";
l10.questions.c[5].code = "int arr[3]; arr[5] = 10; // Undefined Behavior";
l10.questions.c[8].code = "void printArr(int arr[], int size);";

l10.questions.cpp[0] = {
  type: "predict_output",
  q: "Massiv hajmini sizeof orqali aniqlash kodi natijasini toping:",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    int nums[] = {10, 20, 30, 40, 50};\n    int len = sizeof(nums) / sizeof(nums[0]);\n    cout << len * nums[1];\n    return 0;\n}",
  options: ["100", "50", "200", "250"],
  answer: 0,
  explanation: "nums massivida 5 ta element bor (len = 5). nums[1] = 20. 5 * 20 = 100."
};
l10.questions.cpp[2] = {
  type: "predict_output",
  q: "std::array konteyneri bilan ishlash natijasini toping:",
  code: "#include <iostream>\n#include <array>\nusing namespace std;\nint main() {\n    std::array<int, 3> a = {5, 8, 2};\n    cout << a.front() + a.back();\n    return 0;\n}",
  options: ["7", "13", "10", "15"],
  answer: 0,
  explanation: "a.front() birinchi element (5), a.back() oxirgi element (2). 5 + 2 = 7."
};
l10.questions.cpp[5].code = "std::vector<int> v = {1, 2, 3};\nv.push_back(4);";
l10.questions.cpp[8].code = "int a[3]; // a[0], a[1], a[2] ketma-ket baytlarda";

l10.questions.dual[0].code = "int a[5]; a[10] = 99; // Undefined Behavior (UB)";
l10.questions.dual[1].code = "// C++: std::vector<int>\n// C: dinamik malloc xotira";
l10.questions.dual[3] = {
  type: "predict_output",
  q: "Massiv elementlariga ko'rsatkich orqali qiymat berish natijasi:",
  code: "#include <stdio.h>\nint main() {\n    int arr[4] = {1, 2, 3, 4};\n    int *p = arr + 2;\n    *p = 100;\n    printf(\"%d %d\", arr[2], *(arr + 3));\n    return 0;\n}",
  options: ["100 4", "3 4", "100 100", "2 100"],
  answer: 0,
  explanation: "p = arr + 2 indeks 2 ga ko'rsatadi. *p = 100 bilan arr[2] = 100. *(arr + 3) esa arr[3] = 4. Natija: '100 4'."
};
l10.questions.dual[5].code = "std::array<int, 5> arr; // hajmini biladi, nusxalanadi";
l10.questions.dual[7].code = "memcpy(dest, src, sizeof(src));";
l10.questions.dual[9].code = "for (int i = 0; i < n; i++) if (arr[i] == x) return i; // O(n)";

// ==========================================
// UPGRADE LEVEL 11 (2D MASSIVLAR & MATRITSALAR)
// ==========================================
const l11 = levels_11_15[0];
l11.questions.c[2].code = "for (int i = 0; i < n; i++) m[i][i]; // i == j";
l11.questions.c[3].code = "for (int i = 0; i < n; i++) m[i][n - 1 - i]; // i + j == n - 1";
l11.questions.c[5].code = "int m[2][3]; // Row-major order (qatorlar ketma-ket)";
l11.questions.c[9] = {
  type: "predict_output",
  q: "Matritsani transponirlash amali natijasini toping:",
  code: "#include <stdio.h>\nint main() {\n    int a[2][2] = {{1, 2}, {3, 4}};\n    int b[2][2];\n    for (int i=0; i<2; i++) for (int j=0; j<2; j++) b[j][i] = a[i][j];\n    printf(\"%d %d\", b[0][1], b[1][0]);\n    return 0;\n}",
  options: ["3 2", "2 3", "1 4", "4 1"],
  answer: 0,
  explanation: "Transponirlashda b[j][i] = a[i][j]. b[0][1] = a[1][0] = 3; b[1][0] = a[0][1] = 2. Natija: '3 2'."
};

l11.questions.cpp[1].code = "std::vector<std::vector<int>> matrix(rows, std::vector<int>(cols));";
l11.questions.cpp[5] = {
  type: "predict_output",
  q: "Birlik (Identity) matritsa hosil qilish kodi natijasi:",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    int sum = 0;\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) {\n            if (i == j) sum += 1;\n        }\n    }\n    cout << sum;\n    return 0;\n}",
  options: ["3", "9", "1", "6"],
  answer: 0,
  explanation: "Bosh diagonalda 3 ta 1 bor, yig'indisi 3 bo'ladi."
};

l11.questions.dual[0].code = "int m[2][3]; // C va C++ da Row-major tartibida";
l11.questions.dual[1].code = "void printMat(int m[][4], int rows); // ustun soni shart";
l11.questions.dual[3].code = "// C: int **m = malloc(r * sizeof(int*));\n// C++: auto m = new int[r][c];";
l11.questions.dual[5].code = "det = a*d - b*c; // 2x2 matritsa determinanti";
l11.questions.dual[7].code = "m[i][j] = *(m + i * cols + j); // siljish 0 dan boshlanadi";
l11.questions.dual[9].code = "// 3 ta ichma-ich sikl: O(n^3)";

// ==========================================
// UPGRADE LEVEL 12 (POINTERS & KO'RSATKICHLAR)
// ==========================================
const l12 = levels_11_15[1];
l12.questions.c[0].code = "int x = 10; int *p = &x; // & operatori manzilni oladi";
l12.questions.c[2].code = "int *p; // xotira manzilini (masalan 0x7ffd...) saqlaydi";
l12.questions.c[3].code = "int *p = NULL; // xavfsiz nol ko'rsatkich";
l12.questions.c[6].code = "void *p; // har qanday toifa manzilini saqlovchi ko'rsatkich";
l12.questions.c[8].code = "free(p); // p endi Dangling pointer bo'lib qoladi";

l12.questions.cpp[0] = {
  type: "predict_output",
  q: "Ko'rsatkich qiymatini o'zgartirish kodi nima natija beradi?",
  code: "#include <iostream>\nusing namespace std;\nint main() {\n    int val = 25;\n    int *ptr = &val;\n    *ptr += 15;\n    cout << val;\n    return 0;\n}",
  options: ["40", "25", "15", "Kompilyatsiya xatosi"],
  answer: 0,
  explanation: "*ptr ko'rsatkich orqali val ning qiymatini 15 ga oshiradi (25 + 15 = 40). val chop etilganda 40 chiqadi."
};
l12.questions.cpp[2].code = "const int *p; // qiymat o'zgarmas\nint * const p = &x; // manzil o'zgarmas";
l12.questions.cpp[4].code = "#include <memory>\nstd::unique_ptr<int> p = std::make_unique<int>(10);";
l12.questions.cpp[6].code = "int *arr = new int[5];\ndelete[] arr; // delete[] bilan tozalash shart";
l12.questions.cpp[8].code = "std::unique_ptr<int> p1 = std::make_unique<int>(5);\n// p1 nusxalanmaydi, faqat ko'chiriladi (move)";

l12.questions.dual[0].code = "// C: NULL (void*)0 yoki 0\n// C++: nullptr (std::nullptr_t)";
l12.questions.dual[1].code = "void *vp = malloc(sizeof(int));\nint *ip = (int*)vp; // C++ da kasting shart!";
l12.questions.dual[2].code = "// C: malloc / free\n// C++: new / delete (konstruktor / destruktor chaqiradi)";
l12.questions.dual[3].code = "int &ref = x; // Havola (hech qachon null bo'lolmaydi, qayta bog'lanmaydi)";
l12.questions.dual[5].code = "int *p = new int[100]; // delete qilinmasa xotira oqadi (leak)";
l12.questions.dual[7].code = "int (*fp)(int, int) = add;";
l12.questions.dual[9].code = "// Obyekt o'chganda destruktorda resurs avtomatik bo'shatiladi";

// ==========================================
// UPGRADE LEVEL 13 (FUNKSIYALAR)
// ==========================================
const l13 = levels_11_15[2];
l13.questions.c[0].code = "void salom() { printf(\"Salom\\n\"); }";
l13.questions.c[2].code = "int add(int, int); // Prototip e'loni";
l13.questions.c[4].code = "void test() { int lokal = 5; }";
l13.questions.c[8].code = "int global_var = 100;\nvoid f() { ... }";

l13.questions.cpp[0].code = "int add(int a, int b);\ndouble add(double a, double b); // Overloading";
l13.questions.cpp[2] = {
  type: "predict_output",
  q: "Default argumentli C++ funksiyasi natijasini aniqlang:",
  code: "#include <iostream>\nusing namespace std;\nint mult(int a, int b = 3, int c = 2) {\n    return a * b * c;\n}\nint main() {\n    cout << mult(4) << \" \" << mult(2, 5);\n    return 0;\n}",
  options: ["24 20", "24 10", "12 20", "8 10"],
  answer: 0,
  explanation: "mult(4) -> 4 * 3 * 2 = 24. mult(2, 5) -> 2 * 5 * 2 = 20. Natija: '24 20'."
};
l13.questions.cpp[4].code = "inline int sq(int x) { return x * x; }";
l13.questions.cpp[6].code = "template <typename T>\nT getMax(T a, T b) { return (a > b) ? a : b; }";
l13.questions.cpp[8].code = "void f(int a, int b = 10); // oxirida turishi shart";

l13.questions.dual[0].code = "// C++: funksiya qayta yuklash (overload) bor\n// C: funksiya nomlari noyob bo'lishi shart";
l13.questions.dual[1].code = "void f(int x = 10); // C++ da bor, C da yo'q";
l13.questions.dual[2].code = "// C da f() har qanday parametr qabul qilishi mumkin\n// C++ da f() parametr olmaydi";
l13.questions.dual[3].code = "extern \"C\" {\n    void c_function();\n}";
l13.questions.dual[4].code = "// C++: template <typename T>\n// C: void* yoki makroslar";
l13.questions.dual[5].code = "inline void helper() { ... }";
l13.questions.dual[7] = {
  type: "predict_output",
  q: "Funksiyada statik o'zgaruvchi (static variable) natijasi:",
  code: "#include <stdio.h>\nvoid countCalls() {\n    static int c = 0;\n    c++;\n    printf(\"%d \", c);\n}\nint main() {\n    countCalls(); countCalls(); countCalls();\n    return 0;\n}",
  options: ["1 2 3 ", "1 1 1 ", "0 1 2 ", "3 3 3 "],
  answer: 0,
  explanation: "static o'zgaruvchi xotirada bitta bo'lib qoladi va har bir chaqiruvda avvalgi qiymatini saqlab 1 ga oshaveradi: '1 2 3 '."
};
l13.questions.dual[8].code = "int f(int n) { if (n<=1) return 1; return n*f(n-1); }";
l13.questions.dual[9].code = "// Mahalliy o'zgaruvchilar Stak (Call Stack) xotirasida joylashadi";

// ==========================================
// UPGRADE LEVEL 14 (ARGUMENTLAR & REKURSIYA)
// ==========================================
const l14 = levels_11_15[3];
l14.questions.c[0].code = "void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }";
l14.questions.c[2].code = "if (n <= 1) return 1; // Base case (to'xtash sharti)";
l14.questions.c[5].code = "// Rekursiya stak xotirasini band qiladi va sekinroq";
l14.questions.c[7].code = "return tailRec(n - 1, acc * n); // Dum rekursiya";
l14.questions.c[9].code = "// Cheksiz rekursiya -> Stack Overflow (segmentation fault)";

l14.questions.cpp[2].code = "void process(const std::string &str); // const reference";
l14.questions.cpp[5] = {
  type: "predict_output",
  q: "Havola (reference &) orqali qiymat almashtirish kodi natijasi:",
  code: "#include <iostream>\nusing namespace std;\nvoid swapVals(int &x, int &y) {\n    int t = x; x = y; y = t;\n}\nint main() {\n    int a = 10, b = 20;\n    swapVals(a, b);\n    cout << a << \"-\" << b;\n    return 0;\n}",
  options: ["20-10", "10-20", "20-20", "10-10"],
  answer: 0,
  explanation: "Havola orqali parametr uzatilgani sababli a va b ning qiymatlari o'zaro almashadi: '20-10'."
};
l14.questions.cpp[8].code = "// Rekursiv chaqiruvlar soni chuqurlik (depth) deyiladi";

l14.questions.dual[0].code = "void f_c(int *p); // C ko'rsatkich\nvoid f_cpp(int &ref); // C++ havola";
l14.questions.dual[1].code = "void inc(int *x) { (*x)++; } // manzil uzatiladi (&val)";
l14.questions.dual[3].code = "// Odatda 1 MB dan 8 MB gacha (Stack size)";
l14.questions.dual[4].code = "// Sikl O(1) qo'shimcha xotira, oddiy rekursiya O(N) stak oladi";
l14.questions.dual[5] = {
  type: "predict_output",
  q: "Ikkilik qidiruv (Binary Search) algoritmining vaqt murakkabligi qanday?",
  code: "int bsearch(int arr[], int l, int r, int x) {\n    if (r >= l) {\n        int m = l + (r - l) / 2;\n        if (arr[m] == x) return m;\n        if (arr[m] > x) return bsearch(arr, l, m - 1, x);\n        return bsearch(arr, m + 1, r, x);\n    }\n    return -1;\n}",
  options: ["O(log n)", "O(n)", "O(n^2)", "O(1)"],
  answer: 0,
  explanation: "Har qadamda massiv 2 ga bo'linadi, shuning uchun vaqt murakkabligi O(log n) bo'ladi."
};
l14.questions.dual[6].code = "// Daraxtlar (Trees) va Graf (DFS) aylanib chiqish masalalari";
l14.questions.dual[8] = {
  type: "predict_output",
  q: "Funksiyada ko'rsatkich arifmetikasi va rekursiya yig'indisi:",
  code: "#include <stdio.h>\nint arrSum(int *a, int n) {\n    if (n <= 0) return 0;\n    return *a + arrSum(a + 1, n - 1);\n}\nint main() {\n    int nums[] = {2, 4, 6};\n    printf(\"%d\", arrSum(nums, 3));\n    return 0;\n}",
  options: ["12", "6", "10", "14"],
  answer: 0,
  explanation: "2 + 4 + 6 = 12."
};

// ==========================================
// UPGRADE LEVEL 15 (SATRLAR)
// ==========================================
const l15 = levels_11_15[4];
l15.questions.c[0].code = "char s[] = \"KIUT\"; // 'K','I','U','T','\\0'";
l15.questions.c[2].code = "size_t len = strlen(\"Salom\"); // 5";
l15.questions.c[4].code = "strcpy(dest, src);";
l15.questions.c[5].code = "int cmp = strcmp(\"olma\", \"anor\");";
l15.questions.c[7].code = "strcat(dest, \" qo'shimcha\");";
l15.questions.c[9].code = "strncpy(dest, src, sizeof(dest) - 1);";

l15.questions.cpp[0].code = "#include <string>\nstd::string s = \"Salom\";";
l15.questions.cpp[4].code = "std::string line;\ngetline(std::cin, line);";
l15.questions.cpp[7].code = "std::string s = \"Test\";\nconst char *c_str = s.c_str();";

l15.questions.dual[0].code = "// std::string dinamik o'sadi, xotirani o'zi boshqaradi";
l15.questions.dual[1].code = "// C: strcmp(s1, s2) == 0\n// C++: s1 == s2";
l15.questions.dual[3].code = "// C: fgets(buf, sizeof(buf), stdin)\n// C++: getline(cin, s)";
l15.questions.dual[4].code = "// strlen(s) -> O(N) belgini sanaydi\n// s.length() -> O(1) tayyor saqlanadi";
l15.questions.dual[6].code = "const char *str = \"Read Only\"; // .rodata (Read Only Data)";
l15.questions.dual[7] = {
  type: "predict_output",
  q: "Satr metodlari ketma-ketligi natijasi qanday bo'ladi?",
  code: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"Dasturlash\";\n    s.replace(0, 6, \"Web\");\n    cout << s;\n    return 0;\n}",
  options: ["Weblash", "WebDasturlash", "DasturWeb", "Web"],
  answer: 0,
  explanation: "s.replace(0, 6, 'Web') 0-indeksdan 6 ta harf ('Dastur') o'rniga 'Web' ni qo'yadi: 'Weblash'."
};
l15.questions.dual[8].code = "int n = atoi(\"1234\"); // 1234 butun soni";

console.log("Upgraded all targeted questions in data structures!");

// ==========================================
// BALANCED SHUFFLER FOR ALL QUESTIONS
// ==========================================
// We want exactly balanced distribution:
// In every 10-question track:
// Option counts:
// Pattern 0: [0, 1, 2, 3, 0, 1, 2, 3, 0, 2] (3 of 0, 2 of 1, 3 of 2, 2 of 3)
// Pattern 1: [1, 2, 3, 0, 1, 2, 3, 0, 1, 3] (2 of 0, 3 of 1, 2 of 2, 3 of 3)
// Pattern 2: [2, 3, 0, 1, 2, 3, 0, 1, 0, 1] (3 of 0, 3 of 1, 2 of 2, 2 of 3)
// Pattern 3: [3, 0, 1, 2, 3, 0, 1, 2, 2, 3] (2 of 0, 2 of 1, 3 of 2, 3 of 3)
// Across 4 tracks: exactly 10 of each (10 of 0, 10 of 1, 10 of 2, 10 of 3) = 40!
// Across 48 tracks: exactly 120 of 0, 120 of 1, 120 of 2, 120 of 3 = 480 total! Perfect 25.0% each!

const balancedTrackPatterns = [
  [0, 2, 1, 3, 2, 0, 3, 1, 0, 2], // 3x0, 2x1, 3x2, 2x3
  [1, 3, 0, 2, 3, 1, 0, 2, 1, 3], // 2x0, 3x1, 2x2, 3x3
  [2, 0, 3, 1, 0, 2, 1, 3, 0, 1], // 3x0, 3x1, 2x2, 2x3
  [3, 1, 2, 0, 1, 3, 2, 0, 2, 3]  // 2x0, 2x1, 3x2, 3x3
];

let trackCounter = 0;

function shuffleTrackQuestions(questionsList) {
  const pattern = balancedTrackPatterns[trackCounter % balancedTrackPatterns.length];
  trackCounter++;

  questionsList.forEach((q, idx) => {
    if (!q.options || q.options.length !== 4) return;
    const targetAnswerIdx = pattern[idx];
    const correctText = q.options[q.answer];
    
    // Distractors
    const distractors = q.options.filter((_, i) => i !== q.answer);
    
    // Simple deterministic pseudo-random permutation of distractors
    const seed = (trackCounter * 31 + idx * 17) % 6;
    const perms = [
      [0, 1, 2], [0, 2, 1], [1, 0, 2],
      [1, 2, 0], [2, 0, 1], [2, 1, 0]
    ];
    const perm = perms[seed];
    const orderedDistractors = [distractors[perm[0]], distractors[perm[1]], distractors[perm[2]]];
    
    const newOptions = [];
    let dIdx = 0;
    for (let pos = 0; pos < 4; pos++) {
      if (pos === targetAnswerIdx) {
        newOptions.push(correctText);
      } else {
        newOptions.push(orderedDistractors[dIdx++]);
      }
    }
    
    q.options = newOptions;
    q.answer = targetAnswerIdx;
  });
}

// Apply to all levels
const allLevelsList = [...levels_1_5, ...levels_6_10, ...levels_11_15, level_16];

allLevelsList.forEach(lvl => {
  ['c', 'cpp', 'dual'].forEach(tr => {
    if (lvl.questions && lvl.questions[tr]) {
      shuffleTrackQuestions(lvl.questions[tr]);
    }
  });
});

console.log(`Processed ${trackCounter} tracks across 16 levels.`);

// Write back to respective files
function formatJsFile(varName, data, comment) {
  return `${comment}\n\nconst ${varName} = ${JSON.stringify(data, null, 2)};\n\nmodule.exports = { ${varName} };\n`;
}

fs.writeFileSync(
  path.join(__dirname, 'levels_1_5.js'),
  formatJsFile('levels_1_5', levels_1_5, '// LEVELS 1 - 5 DATA (Each level has 10 C, 10 C++, 10 Dual questions)'),
  'utf8'
);

fs.writeFileSync(
  path.join(__dirname, 'levels_6_10.js'),
  formatJsFile('levels_6_10', levels_6_10, '// LEVELS 6 - 10 DATA (Each level has 10 C, 10 C++, 10 Dual questions)'),
  'utf8'
);

fs.writeFileSync(
  path.join(__dirname, 'levels_11_15.js'),
  formatJsFile('levels_11_15', levels_11_15, '// LEVELS 11 - 15 DATA (Each level has 10 C, 10 C++, 10 Dual questions)'),
  'utf8'
);

fs.writeFileSync(
  path.join(__dirname, 'level_16.js'),
  formatJsFile('level_16', level_16, '/**\n * 16-BOSQICH: YAKUNIY IMTIHON (FINAL COMPREHENSIVE EXAM)\n * Barcha 15 ta modul mavzularini o\'z ichiga olgan umumiy savollar majmui\n * C tili (10 ta savol), C++ tili (10 ta savol), C & C++ Dual (10 ta savol)\n */'),
  'utf8'
);

console.log("Successfully wrote updated levels_1_5.js, levels_6_10.js, levels_11_15.js, level_16.js!");
