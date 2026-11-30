const lesson13 = {
  id: 13,
  module_index: 4,
  module_title: '4-modul: Ma’lumotlar Tuzilmalari',
  title: 'Bog‘langan ro‘yxat (LinkedList) metodlari',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE',
  labId: 'linkedlist-node',
  labTitle: '6-laboratoriya: LinkedList Tugunlar (Node) Konstruktori',
  goals: [
    'LinkedList (bog‘langan ro‘yxat)ning ichki tuzilishini (Node: data, next, prev) chuqur o‘rganish;',
    'LinkedList’ning asosiy metodlarini (add, remove, get, indexOf, addFirst, addLast) o‘rganish;',
    'LinkedList va ArrayList orasidagi vaqt/xotira farqini amaliy tushunish;',
    'LinkedList’dan Stack va Queue sifatida foydalanish imkoniyatini bilib olish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'LinkedList tuzilishi, metodlar', duration: '18 daq' },
    { label: 'LinkedList vs ArrayList', duration: '12 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Poyezd vagonlari zanjiri va Teatr o‘rindiqlari',
    story:
      'Oddiy massiv (yoki `ArrayList`) — bu kinoteatrdagi bir qator yonma-yon o‘rindiqlar. Agar 1-o‘rindiqqa yangi odam o‘tirmoqchi bo‘lsa, qolgan 100 ta odamning hammasi bitta o‘ngga surilishi kerak! <b>LinkedList</b> esa poyezd vagonlariga o‘xshaydi: vagonlar bir-biriga ilgak (`next` va `prev`) bilan bog‘langan. O‘rtaga yoki boshiga yangi vagon ulash uchun qolganlarni surish shart emas — shunchaki ilgakni qayta ulash kifoya!',
    whyNeeded:
      'Musiqa pleyeridagi qo‘shiqlar ro‘yxati ("keyingi qo‘shiq" / "oldingi qo‘shiq"), brauzer tarixi va tezkor qo‘shish-o‘chirish talab qilinadigan tizimlar aynan `LinkedList` tugunlari (Node) asosida ishlaydi.',
  },
  theory: [
    {
      sn: '§1',
      title: 'LinkedList’ning ichki tuzilishi (Node: data, next, prev)',
      blocks: [
        {
          type: 'p',
          text: 'Shu paytgacha siz massiv (`array`) bilan ishlab keldingiz — u xotirada (RAM) <b>ketma-ket</b> joylashgan «katakchalar» to‘plami edi. <b>LinkedList</b> esa bir-biriga «zanjir» kabi bog‘langan alohida tugunlar (**Node**) to‘plami bo‘lib, elementlar RAM ning turli joylarida tarqoq joylashishi mumkin.',
        },
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: '<b>LinkedList (bog‘langan ro‘yxat)</b> — har bir tuguni (**Node**) 3 ta qismdan iborat tuzilma (Java’da ikki tomonlama — Doubly LinkedList):\n1. `data` — saqlanayotgan qiymat (masalan, `"Ali"`).\n2. `next` — keyingi tugunga havola (oxirgi tugunda `null`).\n3. `prev` — oldingi tugunga havola (birinchi tugunda `null`).',
        },
        {
          type: 'svg',
          caption: 'LinkedList’ning zanjirsimon tuzilishi — elementlar faqat havolalar orqali bog‘langan.',
          svg: `<svg viewBox="0 0 640 130" class="w-full max-w-xl mx-auto" role="img" aria-label="LinkedList tuzilishi">
            <defs>
              <marker id="gar3" markerWidth="10" markerHeight="10" refX="7.5" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="currentColor"></polygon>
              </marker>
            </defs>
            <g font-size="12.5" font-family="monospace">
              <rect x="10" y="35" width="110" height="50" fill="none" stroke-width="2" stroke="#6366f1"></rect>
              <line x1="65" y1="35" x2="65" y2="85" stroke="currentColor" stroke-width="1"></line>
              <text x="37" y="65" text-anchor="middle" fill="currentColor">Ali</text>
              <text x="92" y="65" text-anchor="middle" font-size="10" fill="currentColor">→</text>
              <line x1="120" y1="60" x2="165" y2="60" stroke="currentColor" stroke-width="1.5" marker-end="url(#gar3)"></line>
              <rect x="170" y="35" width="110" height="50" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
              <line x1="225" y1="35" x2="225" y2="85" stroke="currentColor" stroke-width="1"></line>
              <text x="197" y="65" text-anchor="middle" fill="currentColor">Vali</text>
              <text x="252" y="65" text-anchor="middle" font-size="10" fill="currentColor">→</text>
              <line x1="280" y1="60" x2="325" y2="60" stroke="currentColor" stroke-width="1.5" marker-end="url(#gar3)"></line>
              <rect x="330" y="35" width="110" height="50" fill="none" stroke-width="2" stroke="#6366f1"></rect>
              <line x1="385" y1="35" x2="385" y2="85" stroke="currentColor" stroke-width="1"></line>
              <text x="357" y="65" text-anchor="middle" fill="currentColor">Salim</text>
              <text x="412" y="65" text-anchor="middle" font-size="10" fill="currentColor">→</text>
              <line x1="440" y1="60" x2="485" y2="60" stroke="currentColor" stroke-width="1.5" marker-end="url(#gar3)"></line>
              <text x="530" y="65" text-anchor="middle" font-family="sans-serif" fill="#ef4444" font-weight="bold">null</text>
            </g>
            <text x="320" y="112" text-anchor="middle" font-size="11.5" font-family="sans-serif" fill="currentColor">Har bir «node» ma’lumot va keyingisiga havoladan iborat, oxirgisi null bilan tugaydi.</text>
          </svg>`,
        },
      ],
    },
    {
      sn: '§2',
      title: 'LinkedList’ning asosiy metodlari',
      blocks: [
        {
          type: 'table',
          headers: ['Metod', 'Vazifasi'],
          rows: [
            ['`add(element)`', 'oxiriga yangi element qo‘shadi'],
            ['`add(index, element)`', 'berilgan o‘ringa element qo‘shadi'],
            ['`get(index)`', 'berilgan indeksdagi elementni qaytaradi'],
            ['`remove(index)`', 'berilgan indeksdagi elementni o‘chiradi'],
            ['`addFirst() / addLast()`', 'boshiga / oxiriga element qo‘shadi'],
            ['`removeFirst() / removeLast()`', 'boshidan / oxiridan elementni o‘chiradi'],
            ['`indexOf(element)`', 'elementning birinchi uchragan indeksini qaytaradi'],
          ],
        },
      ],
    },
    {
      sn: '§3',
      title: 'LinkedList va ArrayList vaqt/xotira taqqoslamasi',
      blocks: [
        {
          type: 'table',
          headers: ['Xususiyat', 'ArrayList', 'LinkedList'],
          rows: [
            ['Ichki tuzilishi', 'dinamik massiv (RAM da ketma-ket)', 'bog‘langan tugunlar (Node: data, next, prev)'],
            ['Indeks orqali murojaat (`get(i)`)', 'Juda tez — O(1) (bevosita manzil)', 'Sekinroq — O(n) (boshidan yurish kerak)'],
            ['Boshiga/o‘rtasiga qo‘shish/o‘chirish', 'Sekinroq — O(n) (siljitish kerak)', 'Tezroq — O(1) (faqat havolani o‘zgartirish)'],
            ['Xotira sarfi', 'Kamroq (faqat qiymat)', 'Ko‘proq (har Node da 2 ta qo‘shimcha havola)'],
          ],
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Qachon qaysi birini tanlash kerak?',
          text: 'Agar ko‘proq <b>o‘qish</b> (`get(index)`) kerak bo‘lsa — `ArrayList`. Agar ko‘proq <b>boshiga/oxiriga qo‘shish va o‘chirish</b> kerak bo‘lsa — `LinkedList` afzalroq. Shuningdek, `LinkedList` ham Stack (`addFirst/removeFirst`), ham Queue (`addLast/removeFirst`) vazifasini bajara oladi!',
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. LinkedList asosiy metodlari',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        LinkedList<String> royxat = new LinkedList<>();
        royxat.add("Ali");
        royxat.add("Vali");
        royxat.addFirst("Salim"); // boshiga qo'shish
        royxat.addLast("Bek");     // oxiriga qo'shish

        System.out.println("Ro'yxat: " + royxat);
        royxat.removeFirst();
        System.out.println("Boshi o'chgach: " + royxat);
        System.out.println("Vali indeksi: " + royxat.indexOf("Vali"));
    }
}`,
      output: `Ro'yxat: [Salim, Ali, Vali, Bek]
Boshi o'chgach: [Ali, Vali, Bek]
Vali indeksi: 1`,
      lineByLine: [
        '8-9-qatorlar: `addFirst` boshiga, `addLast` oxiriga tugun ulaydi.',
        '12-qator: `removeFirst()` birinchi tugunni uzib tashlaydi.',
        '14-qator: `indexOf("Vali")` element o‘rnini topadi.',
      ],
    },
    {
      title: '2-misol. O‘rtasiga element qo‘shish va o‘chirish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        LinkedList<String> navbat = new LinkedList<>();
        navbat.add("1-o'quvchi");
        navbat.add("2-o'quvchi");
        navbat.add("3-o'quvchi");

        navbat.add(1, "Yangi"); // 1-indeksga qo'yish
        System.out.println(navbat);
        navbat.remove(2); // 2-indeksdagini o'chirish
        System.out.println(navbat);
    }
}`,
      output: `[1-o'quvchi, Yangi, 2-o'quvchi, 3-o'quvchi]
[1-o'quvchi, Yangi, 3-o'quvchi]`,
      lineByLine: [
        '10-qator: `add(1, "Yangi")` 1-indeksdagi tugun oldidan yangi tugun bog‘laydi.',
        '12-qator: `remove(2)` 2-indeksdagi tugunni zanjirdan uzib tashlaydi.',
      ],
    },
    {
      title: '3-misol. LinkedList elementlarini aylanish va yig‘indi',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        LinkedList<Integer> sonlar = new LinkedList<>(Arrays.asList(5, 10, 15, 20));
        int sum = 0;
        for (int s : sonlar) {
            sum += s;
        }
        System.out.println("Yig'indi: " + sum);
    }
}`,
      output: `Yig'indi: 50`,
      lineByLine: [
        '5-qator: Boshlang‘ich qiymatlar bilan LinkedList yaratildi.',
        '7-9-qatorlar: `for-each` sikli zanjir bo‘ylab barcha tugunlarni aylanadi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. remove(int) va remove(Object) ni adashtirish',
      wrongCode: `LinkedList<Integer> list = new LinkedList<>(Arrays.asList(10, 20, 30));\nlist.remove(20); // IndexOutOfBoundsException! 20-indeksni o'chirmoqchi bo'ladi!`,
      rightCode: `list.remove(Integer.valueOf(20)); // TO'G'RI: qiymati 20 bo'lgan elementni o'chirish`,
      explanation: '`Integer` ro‘yxatida `remove(20)` indeks sifatida tushuniladi. Qiymatni o‘chirish uchun `Integer.valueOf(20)` yozing.',
    },
    {
      title: '2. Mavjud bo‘lmagan indeksga murojaat',
      wrongCode: `list.get(100); // IndexOutOfBoundsException`,
      rightCode: `if (idx >= 0 && idx < list.size()) list.get(idx);`,
      explanation: 'Har doim indeks `0` va `list.size() - 1` oralig‘ida ekanligini tekshiring.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Node (tugun)', def: 'LinkedList’ning ma’lumot va keyingisiga/oldingisiga havoladan iborat bitta elementi.' },
      { term: 'addFirst() / addLast()', def: 'Ro‘yxat boshiga/oxiriga element qo‘shuvchi metodlar.' },
      { term: 'Havola (reference/link)', def: 'Bir node’ning keyingi node’ga ko‘rsatuvchi bog‘lanishi.' },
    ],
    reviewQuestions: [
      'LinkedList’ning ichki tuzilishi qanday (node nima)?',
      'ArrayList va LinkedList orasidagi asosiy farqlar nima?',
      'Qaysi holatlarda LinkedList ArrayList’dan afzalroq?',
    ],
    homework: [
      'LinkedList<Integer> ga 8 ta son qo‘shib, ularning yig‘indisini hisoblang.',
      'LinkedList’dan berilgan qiymatni topib o‘chiruvchi (agar mavjud bo‘lsa) dastur tuzing.',
      'ArrayList va LinkedList da 10 ta elementni boshiga qo‘shish va o‘chirish tezligini solishtiring.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Boshiga va oxiriga qo‘shish',
      description: '3 ta ism kiritiladi (`LinkedList`). Keyin 4-ismni boshiga (`addFirst`), 5-ismni oxiriga (`addLast`) qo‘shib ro‘yxatni chiqaring.',
      samples: [{ input: 'Ali\nVali\nSalim\nBoshi\nOxiri', output: '[Boshi, Ali, Vali, Salim, Oxiri]' }],
      hint: '`list.addFirst(...)` va `list.addLast(...)` ishlating.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<String> l = new LinkedList<>();
        for (int i = 0; i < 3; i++) l.add(sc.nextLine());
        l.addFirst(sc.nextLine());
        l.addLast(sc.nextLine());
        System.out.println(l);
    }
}`,
      solutionExplanation: '`addFirst` 0-o‘ringa, `addLast` oxiriga joylashtiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: '8 ta son yig‘indisi',
      description: '8 ta sonni `LinkedList<Integer>` ga qo‘shing va ularning yig‘indisini chiqaring.',
      samples: [{ input: '1 2 3 4 5 6 7 8', output: '36' }],
      hint: '`for (int x : list) sum += x;`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<Integer> l = new LinkedList<>();
        for (int i = 0; i < 8; i++) l.add(sc.nextInt());
        int sum = 0;
        for (int x : l) sum += x;
        System.out.println(sum);
    }
}`,
      solutionExplanation: '`for-each` zanjir bo‘ylab barcha sonlarni qo‘shadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Kechikkan o‘quvchini o‘rtaga qo‘yish',
      description: '4 ta ism ro‘yxatga kiritiladi. So‘ng 5-ismni ro‘yxatning o‘rtasiga (2-indeksga) `add(2, ism)` bilan qo‘shib chiqaring.',
      samples: [{ input: 'Ali\nVali\nOlim\nZuhra\nMadina', output: '[Ali, Vali, Madina, Olim, Zuhra]' }],
      hint: '`list.add(2, sc.nextLine());`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<String> l = new LinkedList<>();
        for (int i = 0; i < 4; i++) l.add(sc.nextLine());
        l.add(2, sc.nextLine());
        System.out.println(l);
    }
}`,
      solutionExplanation: '2-indeksdagi tugun oldidan yangi tugun ulanadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Qiymatni topib o‘chirish',
      description: '`n` ta so‘z kiritiladi va oxirida o‘chirilishi kerak bo‘lgan `target` so‘zi beriladi. Agar `target` mavjud bo‘lsa o‘chiring va ro‘yxatni chiqaring, bo‘lmasa `"Topilmadi"` chiqaring.',
      samples: [
        { input: '3\nolma\nanor\nbehi\nanor', output: '[olma, behi]' },
      ],
      hint: '`int idx = list.indexOf(target);` agar `idx != -1` bo‘lsa `list.remove(idx);`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        LinkedList<String> l = new LinkedList<>();
        for (int i = 0; i < n; i++) l.add(sc.nextLine());
        String target = sc.nextLine();
        int idx = l.indexOf(target);
        if (idx != -1) {
            l.remove(idx);
            System.out.println(l);
        } else {
            System.out.println("Topilmadi");
        }
    }
}`,
      solutionExplanation: '`indexOf()` topilmasa `-1` qaytaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'LinkedList ni teskari aylantirish (qo‘shimcha ro‘yxatsiz)',
      description: '`n` ta son beriladi. `LinkedList` dan `removeLast()` va `add()` yoki ikki chetdan almashtirish (`set`) orqali ro‘yxatni teskari tartibga keltirib chiqaring.',
      samples: [{ input: '5\n1 2 3 4 5', output: '[5, 4, 3, 2, 1]' }],
      hint: '`Collections.reverse(list);` yoki `for` siklida `set(i, ...)` ishlating.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        LinkedList<Integer> l = new LinkedList<>();
        for (int i = 0; i < n; i++) l.add(sc.nextInt());
        for (int i = 0; i < n / 2; i++) {
            int tmp = l.get(i);
            l.set(i, l.get(n - 1 - i));
            l.set(n - 1 - i, tmp);
        }
        System.out.println(l);
    }
}`,
      solutionExplanation: 'Juft-juft qilib chetdagi elementlar o‘rni almashtiriladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'LinkedList’ning bitta tuguni (Node) nimalardan iborat?',
      options: [
        'Faqat indeks va qiymat',
        'Ma’lumot (data) va keyingi/oldingi tugunga havola (next/prev)',
        'Faqat massiv',
        'Faqat String',
      ],
      correctIndex: 1,
      explanation: 'Java’da LinkedList ikki tomonlama bog‘langan tugunlardan iborat.',
    },
    {
      question: 'LinkedList’ning oxirgi tugunining `next` havolasi nimaga teng bo‘ladi?',
      options: ['0', 'Birinchi tugunga', 'null', '-1'],
      correctIndex: 2,
      explanation: 'Oxirgi tugundan keyin hech narsa yo‘q — null.',
    },
    {
      question: 'Indeks orqali tezkor o‘qish (`get(i)`) uchun qaysi biri tezroq?',
      options: ['LinkedList', 'ArrayList', 'Ikkalasi bir xil', 'Stack'],
      correctIndex: 1,
      explanation: 'ArrayList O(1) da bevosita o‘qiydi, LinkedList esa boshidan yurib keladi.',
    },
    {
      question: 'Ro‘yxatning boshiga element qo‘shishda qaysi biri tezroq?',
      options: ['ArrayList', 'LinkedList', 'Ikkalasi sekin', 'Ikkalasi O(n)'],
      correctIndex: 1,
      explanation: 'LinkedList da shunchaki havola o‘zgaradi (O(1)), ArrayList esa barcha elementlarni siljitadi.',
    },
    {
      question: '`indexOf(x)` elementni topa olmasa nima qaytaradi?',
      options: ['0', 'null', '-1', 'false'],
      correctIndex: 2,
      explanation: 'Topilmagan holatda -1 qaytariladi.',
    },
  ],
};

export default lesson13;
