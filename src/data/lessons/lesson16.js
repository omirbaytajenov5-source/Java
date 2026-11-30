const lesson16 = {
  id: 16,
  module_index: 5,
  module_title: '5-modul: Qidirish, Saralash va Big O',
  title: 'Saralash algoritmlari (Insertion Sort)',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE',
  labId: 'search-sort',
  labTitle: '7-laboratoriya: Binary Search & Insertion Sort Vizualizatori',
  goals: [
    'Insertion Sort (kiritish orqali saralash) algoritmini o‘rganish;',
    'Insertion Sortning ishlash mantig‘ini qadam-baqadam jadvalda tushunish;',
    'Bubble Sort va Insertion Sort orasidagi farqni hamda Arrays.sort() ni bilib olish;',
    'saralash algoritmlarini tanlashda samaradorlikni hisobga olishni o‘rganish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'Insertion Sort tushunchasi', duration: '18 daq' },
    { label: 'Bubble vs Insertion Sort', duration: '12 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Qo‘lda o‘yin kartalarini tartiblash',
    story:
      'O‘yin kartalarini o‘ynaganingizda qo‘lingizga bittadan karta olasiz: birinchi karta qo‘lingizda turibdi (`[5]`). Keyingi karta `2` keldi — uni `5` ning chap tomoniga kiritasiz (`[2, 5]`). Keyin `4` keldi — uni `2` va `5` ning orasiga kiritasiz (`[2, 4, 5]`). Siz hayotda allaqachon **Insertion Sort** algoritmidan foydalangan ekansiz!',
    whyNeeded:
      'Deyarli saralangan ma’lumotlarni tartiblashda Insertion Sort hatto murakkab algoritmlardan ham tez ishlaydi va kichik massivlarda Java’ning o‘zi ham ichki mexanizmda Insertion Sort dan foydalanadi.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Insertion Sort — «kiritish orqali saralash»',
      blocks: [
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: '<b>Insertion Sort</b> — massivni ikki qismga (saralangan va saralanmagan) bo‘lib, saralanmagan qismdagi har bir elementni (`kalit`) saralangan qismning to‘g‘ri joyiga «kiritib» boruvchi saralash algoritmi.',
        },
        {
          type: 'table',
          headers: ['Qadam', 'Kiritilayotgan element (kalit)', 'Massiv holati ({5, 2, 4, 6, 1, 3})'],
          rows: [
            ['Boshlang‘ich', '—', '`[5]` 2, 4, 6, 1, 3'],
            ['1', '`2`', '`[2, 5]` 4, 6, 1, 3'],
            ['2', '`4`', '`[2, 4, 5]` 6, 1, 3'],
            ['3', '`6`', '`[2, 4, 5, 6]` 1, 3'],
            ['4', '`1`', '`[1, 2, 4, 5, 6]` 3'],
            ['5', '`3`', '`[1, 2, 3, 4, 5, 6]`'],
          ],
        },
      ],
    },
    {
      sn: '§2',
      title: 'Insertion Sort, Bubble Sort va `Arrays.sort()`',
      blocks: [
        {
          type: 'table',
          headers: ['Xususiyat', 'Bubble Sort', 'Insertion Sort'],
          rows: [
            ['Asosiy g‘oya', 'qo‘shni elementlarni almashtirish', 'elementlarni to‘g‘ri joyga «kiritish»'],
            ['Deyarli saralangan massivda', 'sekinroq (`O(n²)`)', 'juda tez (`O(n)` ga yaqin)'],
            ['Eng yomon holat (teskari saralangan)', '`O(n²)`', '`O(n²)`'],
          ],
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Tayyor `Arrays.sort(m)`',
          text: 'Amaliy loyihalarda massivni tez saralash uchun `Arrays.sort(m)` ishlatiladi (u `O(n log n)` tezlikda ishlaydi). Ammo algoritmning ichki mexanizmini tushunish uchun Insertion Sort va Bubble Sort ni qo‘lda yozishni bilish shart!',
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Insertion Sort to‘liq kodi',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] m = {5, 2, 4, 6, 1, 3};

        for (int i = 1; i < m.length; i++) {
            int kalit = m[i];        // kiritilayotgan element
            int j = i - 1;

            while (j >= 0 && m[j] > kalit) {
                m[j + 1] = m[j];     // o'ngga siljitish
                j--;
            }
            m[j + 1] = kalit;        // to'g'ri joyga qo'yish
        }

        for (int son : m) {
            System.out.print(son + " ");
        }
    }
}`,
      output: `1 2 3 4 5 6`,
      lineByLine: [
        '7-qator: `i = 1` dan boshlanadi, chunki 0-element `[5]` o‘z-o‘zidan saralangan.',
        '8-qator: `kalit` o‘zgaruvchisiga joriy element saqlab olinadi.',
        '11-14-qatorlar: `kalit` dan katta bo‘lgan chapdagi elementlar 1 katak o‘ngga suriladi.',
        '15-qator: Bo‘shagan `j + 1` joyga `kalit` qo‘yiladi.',
      ],
    },
    {
      title: '2-misol. Bubble Sort (Taqqoslash uchun)',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] m = {5, 2, 4, 6, 1, 3};
        for (int i = 0; i < m.length - 1; i++) {
            for (int j = 0; j < m.length - 1 - i; j++) {
                if (m[j] > m[j + 1]) {
                    int tmp = m[j];
                    m[j] = m[j + 1];
                    m[j + 1] = tmp;
                }
            }
        }
        System.out.println(Arrays.toString(m));
    }
}`,
      output: `[1, 2, 3, 4, 5, 6]`,
      lineByLine: [
        '7-12-qatorlar: Qo‘shni elementlar solishtirilib, kattasi o‘ngga (pufakcha kabi tepaga) suriladi.',
      ],
    },
    {
      title: '3-misol. String massivini (ismlarni) Insertion Sort bilan saralash',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String[] ismlar = {"Zuhra", "Ali", "Madina", "Bobur"};
        for (int i = 1; i < ismlar.length; i++) {
            String kalit = ismlar[i];
            int j = i - 1;
            while (j >= 0 && ismlar[j].compareTo(kalit) > 0) {
                ismlar[j + 1] = ismlar[j];
                j--;
            }
            ismlar[j + 1] = kalit;
        }
        System.out.println(Arrays.toString(ismlar));
    }
}`,
      output: `[Ali, Bobur, Madina, Zuhra]`,
      lineByLine: [
        '9-qator: Satrlarni alifbo bo‘yicha solishtirish uchun `compareTo()` ishlatiladi (`> 0` bo‘lsa chapdagisi alifboda keyin keladi).',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. while shartida j >= 0 dan oldin m[j] > kalit yozish',
      wrongCode: `while (m[j] > kalit && j >= 0) // j=-1 bo'lganda ArrayIndexOutOfBoundsException!`,
      rightCode: `while (j >= 0 && m[j] > kalit) // TO'G'RI: avval j >= 0 tekshiriladi`,
      explanation: 'Java chapdan o‘ngga tekshiradi: `j >= 0` false bo‘lsa, `m[j]` ga murojaat qilmaydi.',
    },
    {
      title: '2. kalit ni saqlamasdan m[i] ni ishlatish',
      wrongCode: `// m[j+1] = m[j] yozilganda m[i] o'chib ketadi!`,
      rightCode: `int kalit = m[i]; // albatta alohida o'zgaruvchiga olish kerak`,
      explanation: 'Elementlar o‘ngga siljitilganda `m[i]` katagi ustiga yozilib ketadi, shuning uchun `kalit` da saqlash shart.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Insertion Sort', def: 'Elementlarni saralangan qismga «kiritib» boruvchi saralash algoritmi.' },
      { term: 'Kalit (key)', def: 'Joriy iteratsiyada saralangan qismga kiritilayotgan element.' },
    ],
    reviewQuestions: [
      'Insertion Sort qanday ishlaydi? Uni o‘yin kartalari misolida tushuntiring.',
      'Insertion Sort va Bubble Sort orasidagi asosiy farq nima?',
      'Insertion Sort kodidagi ichki while sikli nima uchun kerak?',
    ],
    homework: [
      '10 ta sondan iborat massivni Insertion Sort yordamida saralang, so‘ng natijani Bubble Sort natijasi bilan solishtiring.',
      'Insertion Sort yordamida ismlar ro‘yxatini (String massivi) alifbo tartibida saralang.',
      'II bob (1–16-mavzular) bo‘yicha qisqacha «yodnoma» jadvalini tuzing.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: '7 ta sonni Insertion Sort bilan saralash',
      description: '7 ta butun son beriladi. Ularni Insertion Sort yordamida o‘sish tartibida saralab chiqaring.',
      samples: [{ input: '8 3 6 1 9 2 5', output: '1 2 3 5 6 8 9' }],
      hint: '`for (int i = 1; i < m.length; i++)` siklini yozing.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] m = new int[7];
        for (int i = 0; i < 7; i++) m[i] = sc.nextInt();
        for (int i = 1; i < 7; i++) {
            int k = m[i], j = i - 1;
            while (j >= 0 && m[j] > k) { m[j + 1] = m[j]; j--; }
            m[j + 1] = k;
        }
        for (int x : m) System.out.print(x + " ");
    }
}`,
      solutionExplanation: 'Har bir element chapdagi saralangan qismga joylashtiriladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Kamayish tartibida Insertion Sort',
      description: '`n` ta sonni Insertion Sort yordamida **kamayish** tartibida saralang.',
      samples: [{ input: '5\n3 9 1 7 4', output: '9 7 4 3 1' }],
      hint: '`while (j >= 0 && m[j] < kalit)` shartini o‘zgartiring!',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        for (int i = 1; i < n; i++) {
            int k = m[i], j = i - 1;
            while (j >= 0 && m[j] < k) { m[j + 1] = m[j]; j--; }
            m[j + 1] = k;
        }
        for (int x : m) System.out.print(x + " ");
    }
}`,
      solutionExplanation: 'Kichik elementlarni o‘ngga surish orqali kamayish tartibi hosil bo‘ladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Ismlarni alifbo tartibida saralash',
      description: '`n` ta ism kiritiladi. Ularni `compareTo()` va Insertion Sort yordamida alifbo tartibida chiqaring.',
      samples: [{ input: '4\nZuhra\nAli\nMadina\nBobur', output: 'Ali Bobur Madina Zuhra' }],
      hint: '`ismlar[j].compareTo(kalit) > 0`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        String[] m = new String[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextLine();
        for (int i = 1; i < n; i++) {
            String k = m[i];
            int j = i - 1;
            while (j >= 0 && m[j].compareTo(k) > 0) { m[j + 1] = m[j]; j--; }
            m[j + 1] = k;
        }
        System.out.println(String.join(" ", m));
    }
}`,
      solutionExplanation: '`compareTo()` leksikografik (alifbo) tartibda solishtiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Siljitishlar sonini hisoblash',
      description: '`n` ta son beriladi. Insertion Sort nechta marta siljitish (`m[j + 1] = m[j]`) bajarganini hisoblang.',
      samples: [{ input: '4\n4 3 2 1', output: '6' }],
      hint: '`while` sikli ichida `shifts++` qo‘shing.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        int shifts = 0;
        for (int i = 1; i < n; i++) {
            int k = m[i], j = i - 1;
            while (j >= 0 && m[j] > k) {
                m[j + 1] = m[j];
                j--;
                shifts++;
            }
            m[j + 1] = k;
        }
        System.out.println(shifts);
    }
}`,
      solutionExplanation: 'Teskari saralangan 4 ta elementda `1 + 2 + 3 = 6` ta siljitish bo‘ladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Massiv medianasini topish',
      description: 'Toq sondagi (`n`) elementlar beriladi. Massivni Insertion Sort bilan saralab, o‘rtasidagi elementni (medianani) chiqaring.',
      samples: [{ input: '5\n40 10 50 20 30', output: '30' }],
      hint: 'Saralangandan keyin `m[n / 2]` chiqariladi.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        for (int i = 1; i < n; i++) {
            int k = m[i], j = i - 1;
            while (j >= 0 && m[j] > k) { m[j + 1] = m[j]; j--; }
            m[j + 1] = k;
        }
        System.out.println(m[n / 2]);
    }
}`,
      solutionExplanation: 'Mediana — tartiblangan qatorning qoq o‘rtasidagi qiymat.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'Insertion Sort da tashqi sikl `i` nechadan boshlanadi?',
      options: ['0', '1', '2', 'm.length - 1'],
      correctIndex: 1,
      explanation: '0-element yakka o‘zi saralangan deb qaraladi, shuning uchun i = 1 dan boshlanadi.',
    },
    {
      question: 'Deyarli saralangan massivda qaysi algoritm tezroq ishlaydi?',
      options: ['Bubble Sort', 'Insertion Sort', 'Ikkalasi bir xil', 'Hech biri'],
      correctIndex: 1,
      explanation: 'Insertion Sort da ichki while sikli deyarli aylanmaydi.',
    },
    {
      question: '`while (j >= 0 && m[j] > kalit)` da nima uchun `j >= 0` birinchi yoziladi?',
      options: [
        'Chiroyli ko‘rinishi uchun',
        'j = -1 bo‘lganda ArrayIndexOutOfBoundsException chiqmasligi uchun',
        'Kompilyator talabi',
        'Farqi yo‘q',
      ],
      correctIndex: 1,
      explanation: 'Qisqa tutashuv (&&) tufayli j = -1 da m[j] tekshirilmaydi.',
    },
    {
      question: 'Teskari saralangan `{9, 7, 5, 3, 1}` massivni o‘sish tartibida saralash Insertion Sort uchun qanday holat?',
      options: ['Eng yaxshi holat', 'Eng yomon holat', 'O‘rtacha holat', 'Ishlamaydi'],
      correctIndex: 1,
      explanation: 'Har bir element eng boshigacha siljitiladi (maksimal ish).',
    },
    {
      question: 'Java’da massivni tayyor saralash metodi qaysi?',
      options: ['Arrays.order()', 'Arrays.sort()', 'Arrays.insert()', 'Arrays.binarySearch()'],
      correctIndex: 1,
      explanation: 'Arrays.sort(m) massivni tez saralaydi.',
    },
  ],
};

export default lesson16;
