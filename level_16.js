/**
 * 16-BOSQICH: YAKUNIY IMTIHON (FINAL COMPREHENSIVE EXAM)
 * Barcha 15 ta modul mavzularini o'z ichiga olgan 50 talik umumiy savollar majmui
 * C tili (50 ta savol), C++ tili (50 ta savol), C & C++ Dual (50 ta savol)
 * Jami: 150 ta yuqori sifatli, kodli, W3Schools uslubidagi savollar to'plami!
 */

const level_16 = {
  "id": 16,
  "moduleId": "module_final_exam",
  "title": "16-Bosqiç: Yakuniy Imtihon (Final Comprehensive Exam)",
  "desc": "1-semestr bo'yicha barcha 15 ta modul mavzularini to'liq qamrab oluvchi 50 ta maxsus saralangan kodli test va amaliy savollar majmui.",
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
        "code": "#include <stdio.h>\nint main() {\n    int x = 5;\n    int y = ++x + x++;\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
        "options": [
          "7 13",
          "6 11",
          "6 12",
          "7 12"
        ],
        "answer": 3,
        "explanation": "++x amali x ni 6 qiladi, keyin 6 + 6 = 12 qiymati y ga beriladi va post-inkrement x ni 7 qiladi. Natija: '7 12'."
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
        "explanation": "scanf funksiyasiga qiymat yoziladigan xotira katagining manzili (&num) uzatilishi shart."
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
        "q": "Switch-case da break tushirib qoldirilganda (fallthrough) natija nima chiqadi?",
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
        "q": "Mantiqiy qisqa tutashuv (short-circuit evaluation) bo'yicha natija nima?",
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
        "explanation": "Massivning umumiy bayt hajmini bitta elementining hajmiga (arr[0]) bo'lish orqali elementlar soni aniqlanadi."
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
        "explanation": "m[1][1] 1-indeksdagi qatorning 1-indeksdagi ustuni bo'lib, qiymati 5 ga teng."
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
        "q": "Belgilar (char) arifmetikasi bo'yicha ekranga nima chiqadi?",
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
        "q": "Blok içidagi özgaruvçining köriniş sohasi (şadowing) natijasi nima?",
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
        "explanation": "Struktura ko'rsatkichi (pointer) orqali maydonga murojaat qilishda '->' (strelka) operatori qo'llaniladi."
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
          "finiş"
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
        "explanation": "Massiv nomi birinchi elementining manziliga teng (&arr[0]). Shuning uchun *arr birinchi element (7) qiymatini beradi."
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
        "explanation": "'std::endl' oqimga yangi qator belgisini chiqaradi va buferni tozalaydi (flush)."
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
        "explanation": "cin bilan kiritish oqimi operatori '>>' (extraction operator) ishlatiladi."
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
        "explanation": "Dinamik massivlar 'new[]' bilan yaratiladi va 'delete[]' operatori orqali o'chiriladi."
      },
      {
        "type": "predict_output",
        "q": "std::string birlashtirish (concatenation) natijasi nima bo'ladi?",
        "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s1 = \"Data \", s2 = \"Structures\";\n    string s3 = s1 + s2;\n    cout << s3;\n    return 0;\n}",
        "options": [
          "DataStructures",
          "Data",
          "Data Structures",
          "Structures"
        ],
        "answer": 2,
        "explanation": "'+' operatori std::string obyektlarini birlashtiradi: 'Data Structures'."
      },
      {
        "type": "predict_output",
        "q": "std::string ning length() metodi bo'yicha natijani toping:",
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
        "q": "std::string ning substr() metodi natijasi nima bo'ladi?",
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
        "q": "std::vector ga element qo'shish va hajmini aniqlash natijasi:",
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
        "explanation": "pop_back() oxirgi elementni (15) o'chiradi. Shundan so'ng v.back() yangi oxirgi element 10 ni qaytaradi."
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
        "explanation": "nums.clear() barcha elementlarni tozalab, vektorni bo'sh holatga keltiradi."
      },
      {
        "type": "predict_output",
        "q": "std::swap funksiyasi ishlash natijasini toping:",
        "code": "#include <iostream>\n#include <utility>\nusing namespace std;\nint main() {\n    int a = 7, b = 14;\n    swap(a, b);\n    cout << a << \" \" << b;\n    return 0;\n}",
        "options": [
          "7 14",
          "14 7",
          "14 14",
          "7 7"
        ],
        "answer": 1,
        "explanation": "std::swap funksiyasi ikkala o'zgaruvchining qiymatlarini o'zaro almashtiradi."
      },
      {
        "type": "predict_output",
        "q": "std::pair strukturasidan elementlarni o'qish natijasi nima?",
        "code": "#include <iostream>\n#include <utility>\nusing namespace std;\nint main() {\n    pair<int, string> p = {101, \"Ali\"};\n    cout << p.first << \" \" << p.second;\n    return 0;\n}",
        "options": [
          "101 Ali",
          "Ali 101",
          "101",
          "Ali"
        ],
        "answer": 0,
        "explanation": "std::pair ning birinchi a'zosi p.first (101), ikkinchisi p.second (\"Ali\")."
      },
      {
        "type": "predict_output",
        "q": "std::set to'plamining unikalik xususiyati natijasi nima bo'ladi?",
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
        "code": "class MyResource {\npublic:\n    ___MyResource() { /* resursni tozalash */ }\n};",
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
        "explanation": "Ko'rinish sohasi operatori (scope resolution operator) '::' sinf a'zolarini tashqarida aniqlashda qo'llaniladi."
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
        "explanation": "ptr ob'ekti aslida B turidagi xotirani ko'rsatgani va show virtual bo'lgani uchun B ning show() metodi ishlaydi."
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
        "explanation": "C++ da shablonlar 'template <typename T>' yoki 'template <class T>' orqali e'lon qilinadi."
      },
      {
        "type": "predict_output",
        "q": "Istisnolarni ushlash (try-catch) bloki natijasi nima bo'ladi?",
        "code": "#include <iostream>\nusing namespace std;\nint main() {\n    try {\n        throw 404;\n    } catch(int err) {\n        cout << \"Xato: \" << err;\n    }\n    return 0;\n}",
        "options": [
          "404",
          "Xatolik",
          "Xato: 404",
          "Dastur töxtadi"
        ],
        "answer": 2,
        "explanation": "throw 404 orqali butun sonli istisno tashlandi va catch(int err) uni ushlab 'Xato: 404' chiqardi."
      },
      {
        "type": "multiple_choice",
        "q": "Barcha turdagi istisnolarni ushlovchi universal catch blokini toping:",
        "code": "try { /* ... */ }\ncatch(___) {\n    cout << \"Noma'lum xatolik\";\n}",
        "options": [
          "exception",
          "any",
          "*",
          "..."
        ],
        "answer": 3,
        "explanation": "'catch(...)' har qanday turdagi ushlanmagan istisnoni (catch-all) tutib oladi."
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
        "q": "Lambda funksiyada tashqi o'zgaruvchini qiymat bo'yicha qamrab olish ([=]):",
        "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int factor = 3;\n    auto mult = [=](int a) { return a * factor; };\n    cout << mult(7);\n    return 0;\n}",
        "options": [
          "21",
          "10",
          "7",
          "3"
        ],
        "answer": 0,
        "explanation": "'[=]' tashqi o'zgaruvchilarni qiymat bo'yicha oladi: 7 * 3 = 21."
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
        "q": "std::map assotsiativ massivida qiymat olish natijasini toping:",
        "code": "#include <iostream>\n#include <map>\nusing namespace std;\nint main() {\n    map<string, int> ages;\n    ages[\"Jasur\"] = 21;\n    ages[\"Malika\"] = 19;\n    cout << ages[\"Jasur\"];\n    return 0;\n}",
        "options": [
          "21",
          "19",
          "0",
          "Jasur"
        ],
        "answer": 0,
        "explanation": "ages[\"Jasur\"] kalit bo'yicha mos keluvchi qiymat 21 ni qaytaradi."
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
        "explanation": "'std::shared_ptr' mos yozuvlar hisoblagichi (reference counting) bilan ishlaydi."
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
        "explanation": "std::sort sukut bo'yicha elementlarni o'sish tartibida saralaydi: 2, 5, 9."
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
          "Har ikkalasida faqat System.out.print() ishlatiladi",
          "C++ da printf() dan foydalanish mutlaqo taqiqlangan",
          "C da printf() funksiyasi, C++ da esa std::cout oqimi"
        ],
        "answer": 3,
        "explanation": "C da formatlangan printf() ishlatiladi, C++ da oqim operatori (<<) bilan birga std::cout qulayligi mavjud."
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
          "C da faqat new Point() deb ochish mumkin",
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
          "C++ da bool o'rnatilgan kalit so'z, C99 da esa <stdbool.h> sarlavhasi talab etiladi",
          "C++ da bool faqat 0 va 1 qabul qiladi, C da esa true/false"
        ],
        "answer": 2,
        "explanation": "C++ da bool, true va false o'rnatilgan (built-in) kalit so'zlardir. C tilida (C99 dan) ulardan foydalanish uchun <stdbool.h> ulanishi kerak."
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
        "explanation": "nullptr bu alohida std::nullptr_t turiga ega bo'lib, butun sonli 0 bilan aralashib ketmaydi va funksiyalarni qayta yuklashda xavfsizlik beradi."
      },
      {
        "type": "predict_output",
        "q": "Quyidagi C++ kodida C uslubidagi printf ishlatilganda nima chiqadi?",
        "code": "#include <cstdio>\nint main() {\n    int val = 42;\n    printf(\"Natija: %d\", val);\n    return 0;\n}",
        "options": [
          "42",
          "Natija: %d",
          "Xatolik",
          "Natija: 42"
        ],
        "answer": 3,
        "explanation": "C++ C tilining kutubxonasini <cstdio> orqali to'liq qo'llab-quvvatlaydi va printf odatdagidek ishlaydi."
      },
      {
        "type": "predict_output",
        "q": "C++ da yangi satr (string) obyektining C satriga (char*) aylantirilishi natijasi:",
        "code": "#include <iostream>\n#include <string>\n#include <cstdio>\nusing namespace std;\nint main() {\n    string s = \"Salom\";\n    printf(\"%s\", s.c_str());\n    return 0;\n}",
        "options": [
          "Salom",
          "s",
          "c_str",
          "Xatolik"
        ],
        "answer": 0,
        "explanation": "s.c_str() metodi std::string ni C tilidagi const char* ga aylantiradi va printf orqali chop etiladi."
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
        "explanation": "C kutubxonalari C++ da 'c' prefiksi bilan o'raladi: <string.h> -> <cstring>."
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
        "explanation": "C dagi <math.h> C++ standartida <cmath> sifatida std nomlar fazosiga joylashtirilgan."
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
          "C da xatoliklar qaytish kodlari orqali tekshiriladi, C++ da istisnolar (try-catch) mexanizmi mavjud",
          "C++ da xatolar umuman yuz bermaydi",
          "C tilida try-catch kuchliroq",
          "C da faqat abort() chaqiriladi"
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
        "explanation": "C++ da 'A' belgisi char turiga ega (sizeof = 1). C tilida esa belgi konstantasi int turiga ega bo'lib, sizeof('A') = 4 bo'ladi!"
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
        "explanation": "static_cast<int>(d) butun qismini (9) olib, kasr qismini xavfsiz tashlab yuboradi."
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
        "explanation": "std::string chuqur nusxa oladi (deep copy). b ning o'zgarishi a ga ta'sir qilmaydi: 'Toshkent Boshkent'."
      },
      {
        "type": "multiple_choice",
        "q": "C++ da std::string ob'ektlarining xotirani boshqarishi C dagi char[] dan qanday afzallikka ega?",
        "code": "// C: char buf[10]; // to'lib ketsa xavfli\n// C++: std::string str = \"Dinamik xotira\";",
        "options": [
          "Doimo faqat 10 bayt joy egallaydi",
          "Faqat inglizça harflarni saqlay oladi",
          "Avtomatik dinamik ölçam boşqaruvi va bufer tölib ketişidan (buffer overflow) xavfsizlik",
          "Ölçami özgarmas böladi"
        ],
        "answer": 2,
        "explanation": "std::string matn kengayganda avtomatik ravishda xotirani qayta ajratadi, char massivida esa belgilangan hajmdan oshib ketsa xotira buziladi."
      },
      {
        "type": "predict_output",
        "q": "C++ da funksiya argumenti sifatida massiv o'rniga std::vector uzatilganda:",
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
        "q": "Taqqoslash: C dagi massiv saralash qsort() va C++ dagi std::sort() ishlashi:",
        "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v = {8, 1, 6};\n    sort(v.begin(), v.end(), greater<int>());\n    cout << v[0] << v[1] << v[2];\n    return 0;\n}",
        "options": [
          "168",
          "861",
          "681",
          "816"
        ],
        "answer": 1,
        "explanation": "greater<int>() komparatori elementlarni kamayish tartibida saralaydi: 8, 6, 1."
      },
      {
        "type": "multiple_choice",
        "q": "Nima uchun C++ da qsort() o'rniga std::sort() tavsiya etiladi?",
        "code": "// qsort: void* va funk. körsatkiç işlatadi\nqsort(arr, n, sizeof(int), cmp);\n\n// std::sort: inline va tur xavfsiz\nsort(arr.begin(), arr.end());",
        "options": [
          "qsort() C++ da umuman ishlamaydi",
          "std::sort xotiradan kam joy oladi",
          "Heç qanday farqi yöq",
          "std::sort tur xavfsiz (type-safe) va inline qilingani sababli qsort ga qaraganda ancha tez ishlaydi"
        ],
        "answer": 3,
        "explanation": "std::sort komparatorni to'g'ridan-to'g'ri inline qiladi va void* ga aylantirish xarajatlaridan holi, shu sababli tezroq."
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
          "Inline funksiya kompilyatorda tur tekşiruvidan (type çecking) ötadi, makro esa oddiy matn almaştirişdir",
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
        "explanation": "C++ da const int haqiqiy o'zgarmas (compile-time constant) hisoblanib, massiv o'lchami bo'lishi mumkin. arr[3] = 4."
      },
      {
        "type": "multiple_choice",
        "q": "C90 standartida const o'zgaruvchini massiv hajmiga qo'yish (masalan: int a[SIZE];) nima uchun xatolik berar edi?",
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
        "explanation": "getVal() kompilyatsiya vaqtida 50 ni hisoblaydi, 50 / 10 = 5. Massiv o'lchami 5 bo'ladi."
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
        "explanation": "Havola qaytarilganda funksiya natijasiga to'g'ridan-to'g'ri yangi qiymat o'zlashtirish mumkin (masalan, operator[] kabi)."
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
        "explanation": "get(1) arr[1] ning havolasini qaytargani sababli, get(1) = 99 to'g'ridan-to'g'ri arr[1] ni 99 qiladi."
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
        "q": "C va C++ da main() funksiyasining qaytarish turi qanday bo'lishi shart?",
        "code": "int main() {\n    return 0;\n}",
        "options": [
          "C da void, C++ da int",
          "Har ikkala standartda ham int",
          "Har ikkalasida faqat void",
          "Ixtiyoriy tur bölişi mumkin"
        ],
        "answer": 1,
        "explanation": "ISO C va ISO C++ standartlariga muvofiq main() funksiyasi albatta int turini qaytarishi (OS ga status kodi sifatida) talab etiladi."
      },
      {
        "type": "multiple_choice",
        "q": "C da satrni scanf bilan o'qishda nima uchun '&' belgisi qo'yilmaydi?",
        "code": "char name[50];\nscanf(\"%s\", name); // &name emas!",
        "options": [
          "scanf satrlar uchun xotira manzilini talab qilmaydi",
          "& belgisi faqat butun sonlar uçun işlaydi",
          "C++ dan farqli ölaroq C da & belgisi yöq",
          "Satr massivi nomi o'z-o'zidan birinchi elementining manziliga (&name[0]) aylanadi"
        ],
        "answer": 3,
        "explanation": "Massiv nomi ko'rsatkich kabi birinchi element manzilini ifodalagani sababli, scanf(\"%s\", name) ga '&' qo'yish shart emas."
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
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { level_16 };
}
