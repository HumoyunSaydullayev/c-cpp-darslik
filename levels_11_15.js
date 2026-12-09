// LEVELS 11 - 15 DATA

const levels_11_15 = [
  {
    "id": 11,
    "moduleId": "module_11",
    "title": "11-Bosqiç: Matritsalar (2D Arrays)",
    "desc": "2D massivlar, qatorlar, ustunlar va bosh/yordamchi diagonallar.",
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
          "explanation": "Bosh diagonalda qator indeksi ustun indeksiga teng: i == j (masalan m[0][0], m[1][1]).",
          "code": "for (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        if (___) { /* Bosh diagonal */ }\n    }\n}"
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
          "code": "for (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        if (___) { /* Yordamchi diagonal */ }\n    }\n}"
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
          "explanation": "Transponirlashda b[j][i] = a[i][j]. b[0][1] = a[1][0] = 3; b[1][0] = a[0][1] = 2. Natija: '3 2'."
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
          "code": "// Matritsa simmetrik bölişi uçun:\n// m[i][j] == ___ bo'lishi kerak",
          "options": [
            "m[j][i]",
            "-m[i][j]",
            "m[0][0]",
            "m[i][i]"
          ],
          "answer": 0,
          "explanation": "Bosh diagonalga nisbatan simmetrik matritsada m[i][j] == m[j][i] bo'ladi."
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
          "explanation": "mat[0] bitta qator bo'lib, unda 5 ta element bor."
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
          "q": "std::vector 2D massivining hajmini bilish:",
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
          "explanation": "0-indekslash tufayli 3x3 matritsaning oxirgi elementi m[2][2] dir."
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
          "explanation": "m[i][j] element qiymati 0 dan kichikligi manfiy son ekanligini to'g'ri tekshiradi."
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
          "q": "Nega funksiya parametrida int m[][4] deb ustun soni yozilishi shart?",
          "options": [
            "C++ talab qiladi lekin C da şart emas",
            "Faqat çiroyli köriniş uçun",
            "Kompilyator keyingi qatorga ötiş uçun neça bayt sakraşni (stride) bilişi kerak",
            "Bu xato sintaksis"
          ],
          "answer": 2,
          "explanation": "m[i][j] manzilini hisoblash formulasi: base + (i * USTUNLAR + j) * sizeof(T). Ustunlar soni bo'lmasa manzil hisoblab bo'lmaydi.",
          "code": "void printMat(int m[][4], int rows); // ustun soni şart"
        },
        {
          "type": "predict_output",
          "q": "Taqqoslaş: C va C++ da massiv xotira adresi arifmetikasi:",
          "code": "int m[2][3];\n// m[1][0] manzilining m[0][0] dan farqi nechta int ga teng?",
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
            "C da malloc bilan ko'rsatkichlar massivi, C++ da std::vector<vector<int>> yoki new"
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
          "explanation": "clear() metodi barcha elementlarni tozalab vector hajmini 0 ga tenglaydi."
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
        }
      ]
    }
  },
  {
    "id": 12,
    "moduleId": "module_12",
    "title": "12-Bosqiç: Körsatkiçlar (Pointers)",
    "desc": "Xotira manzili (&), ko'rsatkich (*), NULL va nullptr tushunchalari.",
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
          "q": "Ko'rsatkich orqali qiymatni o'zgartirish (dereferencing):",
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
            "Faqat char uchun",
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
          "explanation": "*(p + 1) massivning ikkinchi elementi a[1] ni beradi: 20."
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
          "explanation": "Dangling pointer xotira free() qilinganidan keyin pointer NULL qilib qo'yilmasa paydo bo'ladi.",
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
          "q": "C++ da new [] orqali massiv ochilganda qanday tozalanishi shart?",
          "options": [
            "clean(p);",
            "delete[] p;",
            "free(p);",
            "delete p;"
          ],
          "answer": 1,
          "explanation": "Massivlar new[] bilan ochilsa, har bir element destruktori chaqirilishi uchun delete[] bilan o'chirilishi shart.",
          "code": "int *arr = new int[5];\ndelete[] arr; // delete[] bilan tozalash shart"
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
            "Xotiradagi obyektga faqat yagona egalik (ownerşip) huquqini ta'minlaydi va avtomatik delete qiladi",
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
          "explanation": "Massiv indeksatsiyasi a[i] bu shunchaki *(a + i) pointer arifmetikasining qulay sintaktik shaklidir."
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
          "explanation": "free() yoki delete qilinmagan xotira dastur tugaguncha band bo'lib qoladi va tizim xotirasini yeb bitiradi.",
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
          "explanation": "Funksiya ko'rsatkichlari (void (*fp)()) callback va hodisalarni boshqarish uchun ikkala tilda ham keng qo'llaniladi.",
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
        }
      ]
    }
  },
  {
    "id": 13,
    "moduleId": "module_13",
    "title": "13-Bosqiç: Funksiyalar (Functions)",
    "desc": "Funksiya prototipi, parametrlari, void va qiymat qaytarish (return).",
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
            "Funksiya main() dan pastda yozilganda kompilyatorga uning nomini va parametrlarini oldindan bildirish uchun",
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
          "code": "int test() {\n    return 10;\n    printf(\"Salom\");\n}\n// test() chaqirilganda 'Salom' chiqadimi?",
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
          "explanation": "Lambda funksiya [](int x) { return x * x; } nomsiz funksiya bo'lib 6*6 = 36 qaytaradi."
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
          "explanation": "template <typename T> har qanday toifa uchun universal ishlaydigan funksiyalar yaratadi.",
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
          "explanation": "Funksiya havola (int&) qaytargani uchun getNum() = 50 bevosita num o'zgaruvchisini 50 ga o'zgartiradi."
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
          "q": "Taqqoslash: C da int f() va C++ da int f() farqi:",
          "options": [
            "Ikkalasi ham xato",
            "C da parametr ololmaydi",
            "Farqi yöq",
            "C da noma'lum miqdordagi parametrlarni bildiradi, C++ da esa mutlaqo parametr olmaslikni bildiradi"
          ],
          "answer": 3,
          "explanation": "C tilida bo'sh qavs 'har qanday parametr bo'lishi mumkin' degani (aniq yo'qligini int f(void) deyiladi). C++ da esa f() == f(void).",
          "code": "// C da f() har qanday parametr qabul qilishi mumkin\n// C++ da f() parametr olmaydi"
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
        }
      ]
    }
  },
  {
    "id": 14,
    "moduleId": "module_14",
    "title": "14-Bosqiç: Argumentlar & Rekursiya",
    "desc": "Qiymat va havola orqali uzatish, rekursiv chaqiruv va stek xotirasi.",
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
          "explanation": "printf chaqiruvdan keyin turgani uchun stakdan qaytishda: 1, keyin 2, keyin 3 chop etiladi."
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
          "code": "// Cheksiz rekursiya -> Stack Overflow (segmentation fault)"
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
          "explanation": "cout chaqiruvdan oldin bo'lgani uchun: 3, keyin 2, keyin 1 chop etiladi."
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
          "q": "std::swap funksiyasidan foydalanish:",
          "code": "#include <utility>\nint a = 10, b = 20;\nstd::swap(a, b);\ncout << a << \" \" << b;",
          "options": [
            "0 0",
            "20 20",
            "10 20",
            "20 10"
          ],
          "answer": 3,
          "explanation": "std::swap a va b ning qiymatlarini o'zaro almashtiradi: 20 10."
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
            "4 ta çaqiruv (8, 4, 2, 1, 0)",
            "Çeksiz"
          ],
          "answer": 2,
          "explanation": "8 -> 4 -> 2 -> 1 -> 0 (jami 4 ta oraliq chaqiruv, log2(n) chuqurlik)."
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
            "Stack Overflow tufayli dastur kutilmaganda qulab tuşadi (Craş)",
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
        }
      ]
    }
  },
  {
    "id": 15,
    "moduleId": "module_15",
    "title": "15-Bosqich: Satrlar (C-strings & std::string)",
    "desc": "C-satrlar (char[] / '\\0') va C++ std::string sinfi solishtirmasi.",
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
          "explanation": "strlen() null-terminatorgacha bo'lgan haqiqiy belgilar sonini hisoblaydi.",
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
          "explanation": "strcpy() (string copy) src satrini dest massiviga ko'chiradi.",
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
          "explanation": "strcmp() ikkala satr bir xil bo'lsa 0 qiymatini qaytaradi.",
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
          "explanation": "strncpy() maksimal n ta belgini ko'chiradi va bufer to'lib ketishining (buffer overflow) oldini oladi.",
          "code": "strncpy(dest, src, sizeof(dest) - 1);"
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
          "explanation": "std::string avtomatik xotira boshqaruvi bilan ta'minlangan qulay satr sinfidir.",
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
          "q": "std::string uzunligini olish:",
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
          "explanation": "s[0] birinchi belgi 'C', s[5] oxirgi belgi 's': 'Cs'."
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
          "explanation": "getline() qator oxirigacha (Enter tugmachasigacha) probellari bilan birga to'liq o'qiydi.",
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
          "explanation": "std::string da == operatori matnlarni to'g'ridan-to'g'ri solishtiradi va 'true' beradi."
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
          "q": "std::string dan C-uslubidagi const char* olish metodi:",
          "options": [
            "s.c_str()",
            "s.to_char()",
            "(char*)s",
            "s.cstr()"
          ],
          "answer": 0,
          "explanation": "s.c_str() C++ satrini C funksiyalariga uzatish uchun null-terminated const char* ga aylantiradi.",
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
          "explanation": "s.empty() satr bo'sh bo'lsa true qaytaradi."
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
        }
      ],
      "dual": [
        {
          "type": "multiple_choice",
          "q": "Taqqoslash: C dagi char[] va C++ dagi std::string ning eng katta afzalligi nima?",
          "options": [
            "std::string xotirani avtomatik boshqaradi va kengaytiradi, char[] da esa bufer to'lib ketish xavfi bor",
            "std::string xotira olmaydi",
            "Farqi yöq",
            "char[] zamonaviyroq"
          ],
          "answer": 0,
          "explanation": "std::string dinamik kengayadi va xotirani o'zi boshqaradi, C-satrlarda esa xotira chegarasini dasturchi qat'iy nazorat qilishi shart.",
          "code": "// std::string dinamik o'sadi, xotirani o'zi boshqaradi"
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
          "explanation": "C++ da == operatori satr matnini solishtiradi, C tilida esa faqat strcmp() funksiyasi ishlatiladi.",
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
          "explanation": "printf %s formati uchun const char* talab qiladi, shuning uchun s.c_str() yozilishi shart."
        },
        {
          "type": "predict_output",
          "q": "C da gets() funksiyasi nega taqiqlangan va C++ da uning o'rniga nima ishlatiladi?",
          "options": [
            "gets() sekin ishlaydi",
            "Faqat Linux da taqiqlangan",
            "Farqi yöq",
            "gets() bufer chegarasini tekshirmaydi va xavfli, C++ da getline() ishlatiladi"
          ],
          "answer": 3,
          "explanation": "gets() bufer overflow sababli C11 da standartdan butunlay olib tashlangan, o'rniga fgets() yoki C++ da getline() ishlatiladi.",
          "code": "// C: fgets(buf, sizeof(buf), stdin)\n// C++: getline(cin, s)"
        },
        {
          "type": "multiple_choice",
          "q": "Uzunlikni o'lchash: strlen(s) va s.length() tezlik farqi:",
          "options": [
            "s.length() sekinroq",
            "Ikkisi teng",
            "s.length() O(1) vaqt oladi (chunki hajmni saqlab turadi), strlen(s) esa '\\0' gacha O(n) aylanadi",
            "strlen O(1) işlaydi"
          ],
          "answer": 2,
          "explanation": "std::string o'z uzunligini o'zgaruvchida saqlab turadi (O(1)), C-satr esa har safar oxirgi belgini qidirib chiqadi (O(n)).",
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
          "explanation": "Satr literallari read-only xotirada saqlanadi, şuning uçun uning belgilarini özgartirişga uriniş craş beradi.",
          "code": "const char *str = \"Read Only\"; // .rodata (Read Only Data)"
        },
        {
          "type": "predict_output",
          "q": "Satr metodlari ketma-ketligi natijasi qanday böladi?",
          "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"Dasturlash\";\n    s.replace(0, 6, \"Web\");\n    cout << s;\n    return 0;\n}",
          "options": [
            "DasturWeb",
            "Weblaş",
            "WebDasturlaş",
            "Web"
          ],
          "answer": 1,
          "explanation": "s.replace(0, 6, 'Web') 0-indeksdan 6 ta harf ('Dastur') örniga 'Web' ni qöyadi: 'Weblaş'."
        },
        {
          "type": "multiple_choice",
          "q": "C tilida satrni butun songa aylantirish funksiyasi qaysi (<stdlib.h>)?",
          "options": [
            "atoi(str)",
            "stoi(str)",
            "int(str)",
            "to_int(str)"
          ],
          "answer": 0,
          "explanation": "C tilida atoi (ASCII to Integer), C++ da esa std::stoi funksiyasi ishlatiladi.",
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
          "explanation": "std::to_string(123) \"123\" satrini hosil qiladi, unga \"4\" qo'shilsa \"1234\" bo'ladi."
        }
      ]
    }
  }
];

module.exports = { levels_11_15 };
