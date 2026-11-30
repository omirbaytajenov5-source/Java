const lesson3 = {
  id: 3,
  module_index: 1,
  module_title: '1-modul: Belgilar va Satrlar',
  title: 'Satrlar bilan ishlash (String, length, charAt, toCharArray)',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE',
  labId: 'string-lab',
  labTitle: '2-laboratoriya: String Metodlari Sinovxonasi',
  goals: [
    'String sinfi va uning o‘zgarmasligi (immutability) xususiyatini o‘rganish;',
    'String’ning asosiy metodlarini (length, charAt, substring, indexOf, replace, trim, split va h.k.) o‘rganish;',
    'String Pool (xotira manzili va qiymat farqi) hamda StringBuilder bilan tanishish;',
    'satrlarni to‘g‘ri solishtirish qoidalarini (equals vs ==) bilib olish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'String metodlari', duration: '18 daq' },
    { label: 'String taqqoslash, immutability', duration: '12 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Telegramdagi qidiruv va Parol tekshiruvi',
    story:
      'Telegram’da do‘stingiz ismini qidirganingizda, bir nechta harf yozishingiz bilan dastur minglab xabarlar ichidan mosini topadi. Yoki saytga parol kiritganingizda, tizim parolingizdagi ortiqcha bo‘sh joylarni olib tashlaydi va bazadagi parol bilan solishtiradi. Agar har bir so‘zni `char[]` massivida saqlasak, uni kesish, qidirish va birlashtirish juda mashaqqatli bo‘lar edi!',
    whyNeeded:
      'Shuning uchun Java bizga tayyor "super-quti" — `String` sinfini beradi. Bugun uning barcha sirlari: xotirada qanday saqlanishi (`String Pool`), nima uchun o‘zgarmasligi (`Immutability`) va 10 dan ortiq kuchli metodlarini o‘rganamiz.',
  },
  theory: [
    {
      sn: '§1',
      title: 'String sinfi, Immutability (O‘zgarmaslik) va String Pool',
      blocks: [
        {
          type: 'p',
          text: 'O‘tgan ikki darsda siz belgi (`char`) va uning massivi (`char[]`) bilan tanishgan edingiz. <b>String</b> — aslida shu belgilar ketma-ketligini ancha qulayroq boshqarish imkonini beruvchi tayyor Java sinfi.',
        },
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: '<b>String</b> — belgilar ketma-ketligidan (matndan) iborat, Java’dagi maxsus ma’lumot turi. String’lar <b>o‘zgarmas (immutable)</b> — ya’ni bir marta yaratilgan String obyektining tarkibini xotirada o‘zgartirib bo‘lmaydi.',
        },
        {
          type: 'box',
          variant: 'ex',
          title: '🧠 Xotirada (RAM) String Pool qanday ishlaydi?',
          text: 'Java xotirani tejash uchun <b>String Pool</b> (satrlar hovuzi) deb nomlangan maxsus hudud yaratadi. Agar siz `String a = "Salom";` va `String b = "Salom";` deb yozsangiz, Java xotirada bitta `"Salom"` yaratadi va `a` ham, `b` ham o‘sha bitta manzilga ishora qiladi. Ammo `String c = new String("Salom");` desangiz, u Pool tashqarisida <b>yangi manzil</b> ochadi! Shu sababli `==` faqat manzilni solishtiradi, `equals()` esa ichidagi harflarni (qiymatni) solishtiradi.',
        },
        {
          type: 'p',
          text: '<b>Nima uchun Immutability (o‘zgarmaslik) kerak?</b> 1) String Pool xavfsiz ishlashi uchun (`a` ni o‘zgartirsangiz `b` buzilib qolmasligi uchun); 2) Parollar va fayl yo‘llari kabi muhim ma’lumotlar kutilmaganda o‘zgarib ketmasligi uchun.',
        },
      ],
    },
    {
      sn: '§2',
      title: 'String’ning barcha asosiy metodlari',
      blocks: [
        {
          type: 'table',
          headers: ['Metod', 'Vazifasi', 'Misol va natija'],
          rows: [
            ['`length()`', 'satr uzunligini qaytaradi', '`"Java".length()` → `4`'],
            ['`charAt(i)`', 'i-o‘rindagi belgini qaytaradi', '`"Java".charAt(0)` → `\'J\'`'],
            ['`substring(a, b)`', 'a dan b gacha (b kirmaydi) qismini qaytaradi', '`"Salom".substring(1, 3)` → `"al"`'],
            ['`indexOf(str)`', 'qism-satr birinchi uchragan indeksni qaytaradi (-1 topilmasa)', '`"salom".indexOf("lo")` → `2`'],
            ['`lastIndexOf(str)`', 'oxirgi uchragan indeksni qaytaradi', '`"banana".lastIndexOf("a")` → `5`'],
            ['`toUpperCase()` / `toLowerCase()`', 'katta / kichik harflarga o‘tkazadi', '`"ali".toUpperCase()` → `"ALI"`'],
            ['`equals(str)`', 'ikkita satrni mazmunan solishtiradi', '`"a".equals("a")` → `true`'],
            ['`contains(str)`', 'qism-satr mavjudligini tekshiradi', '`"salom".contains("lom")` → `true`'],
            ['`replace(old, new)`', 'belgi yoki qism-satrni almashtiradi', '`"aba".replace("a","o")` → `"obo"`'],
            ['`trim()`', 'boshi va oxiridagi bo‘sh joylarni olib tashlaydi', '`"  hi  ".trim()` → `"hi"`'],
            ['`startsWith(s)` / `endsWith(s)`', 'boshlanishi / tugashini tekshiradi', '`"app.java".endsWith(".java")` → `true`'],
            ['`split(sep)`', 'satrni ajratuvchi bo‘yicha massivga bo‘ladi', '`"a,b".split(",")` → `{"a","b"}`'],
            ['`toCharArray()`', 'satrni `char[]` massiviga aylantiradi', '`"ab".toCharArray()` → `{\'a\',\'b\'}`'],
          ],
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Diqqat: qavs bormi-yo‘qmi?',
          text: '`String` ning uzunligi `length()` — <b>qavs bilan</b> (metod). Massivning uzunligi esa `length` — <b>qavssiz</b> (maydon). Bu — kam sonli, lekin muhim nozik farq.',
        },
      ],
    },
    {
      sn: '§3',
      title: 'Tezkor StringBuilder (o‘zgaruvchan satr)',
      blocks: [
        {
          type: 'p',
          text: 'Agar sikl ichida `s += "a"` deb 10 000 marta matn qo‘shsangiz, String o‘zgarmas bo‘lgani uchun xotirada 10 000 ta keraksiz nusxa yaratiladi! Buning o‘rniga Java’da o‘zgaruvchan `StringBuilder` sinfi bor: `append()` (qo‘shish), `insert()` (o‘rtaga qo‘yish), `delete()` (o‘chirish), `reverse()` (teskari qilish) metodlari bilan bir zumda ishlaydi.',
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Asosiy String metodlarini qo‘llash',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String soz = "  Informatika  ";
        String toza = soz.trim();
        System.out.println("Uzunligi: " + toza.length());
        System.out.println("0-belgi: " + toza.charAt(0));
        System.out.println("Qism: " + toza.substring(0, 4));
        System.out.println("Oxirgi 'a' indeksi: " + toza.lastIndexOf("a"));
        System.out.println("Almashtirish: " + toza.replace("a", "@"));
    }
}`,
      output: `Uzunligi: 11
0-belgi: I
Qism: Info
Oxirgi 'a' indeksi: 10
Almashtirish: Inform@tik@`,
      lineByLine: [
        '5-qator: Boshi va oxirida bo‘sh joylari bor satr.',
        '6-qator: `trim()` bo‘sh joylarni olib tashlab, yangi `"Informatika"` satrini qaytardi.',
        '7-qator: `length()` harflar sonini (11) chiqardi.',
        '9-qator: `substring(0, 4)` 0, 1, 2, 3-indekslarni oladi (`"Info"`).',
        '11-qator: Barcha `a` harflari `@` ga almashtirildi.',
      ],
    },
    {
      title: '2-misol. String Pool: == vs equals() farqi',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String a = "Java";
        String b = "Java";
        String c = new String("Java");

        System.out.println("a == b: " + (a == b));
        System.out.println("a == c: " + (a == c));
        System.out.println("a.equals(c): " + a.equals(c));
    }
}`,
      output: `a == b: true
a == c: false
a.equals(c): true`,
      lineByLine: [
        '5-6-qatorlar: `a` va `b` String Pool’dagi bitta `"Java"` manzilini ko‘rsatadi.',
        '7-qator: `new String("Java")` xotirada alohida yangi manzil ochadi.',
        '9-10-qatorlar: `==` manzilni tekshirgani uchun `a == c` da `false` chiqadi!',
        '11-qator: `equals()` mazmunni tekshirgani uchun `true` qaytaradi.',
      ],
    },
    {
      title: '3-misol. StringBuilder bilan samarali ishlash',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Salom");
        sb.append(" Dunyo!");
        sb.insert(5, ",");
        System.out.println("Qo'shilgan: " + sb);
        sb.reverse();
        System.out.println("Teskari: " + sb);
    }
}`,
      output: `Qo'shilgan: Salom, Dunyo!
Teskari: !oynuD ,molaS`,
      lineByLine: [
        '5-qator: O‘zgaruvchan `StringBuilder` yaratildi.',
        '6-qator: `append()` oxiriga `" Dunyo!"` qo‘shdi.',
        '7-qator: `insert(5, ",")` 5-o‘ringa vergul joyladi.',
        '9-qator: `reverse()` butun satrni bitta buyruq bilan teskari qildi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. String metodining natijasini saqlab qolmaslik',
      wrongCode: `String soz = "salom";\nsoz.toUpperCase(); // natija havoda yo'qolib ketadi!\nSystem.out.println(soz); // "salom"`,
      rightCode: `String soz = "salom";\nsoz = soz.toUpperCase(); // TO'G'RI: qayta yozib olish\nSystem.out.println(soz); // "SALOM"`,
      explanation: 'String o‘zgarmas (immutable) bo‘lgani uchun metodlar asl satrni o‘zgartirmaydi, balki yangi satr qaytaradi.',
    },
    {
      title: '2. Satrlarni == bilan solishtirish',
      wrongCode: `if (parol == "12345") { ... }`,
      rightCode: `if (parol.equals("12345")) { ... }`,
      explanation: '`==` xotiradagi manzilni, `equals()` esa satr ichidagi harflarni solishtiradi.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'String', def: 'Belgilar ketma-ketligidan iborat, o‘zgarmas Java sinfi.' },
      { term: 'Immutability', def: 'Yaratilgan obyekt tarkibini o‘zgartirib bo‘lmaslik xususiyati.' },
      { term: 'equals()', def: 'Ikki obyektning mazmunini solishtiruvchi metod.' },
    ],
    reviewQuestions: [
      'String nima va u nima uchun o‘zgarmas hisoblanadi?',
      'Satrlarni solishtirishda nima uchun equals() ishlatilishi kerak?',
    ],
    homework: [
      'Foydalanuvchi kiritgan so‘zning uzunligi, birinchi va oxirgi harflarini chiqaruvchi dastur tuzing.',
      'Foydalanuvchi kiritgan email manzilida "@" belgisi mavjudligini contains() yordamida tekshiruvchi dastur tuzing.',
      'Bitta uzun satrni ikkiga bo‘lib, ikkinchi yarmini birinchi yarmi oldiga qo‘yish ("salomdunyo" -> "dunyosalom").',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Uzunlik, birinchi va oxirgi harf',
      description: 'Kiritilgan so‘zning uzunligini, birinchi va oxirgi harfini chiqaring.',
      samples: [{ input: 'Toshkent', output: 'Uzunlik: 8\nBirinchi: T\nOxirgi: t' }],
      hint: '`soz.charAt(0)` va `soz.charAt(soz.length() - 1)` ishlating.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        System.out.println("Uzunlik: " + s.length());
        System.out.println("Birinchi: " + s.charAt(0));
        System.out.println("Oxirgi: " + s.charAt(s.length() - 1));
    }
}`,
      solutionExplanation: 'Oxirgi belgi har doim `length() - 1` indeksda turadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Email manzilini tekshirish',
      description: 'Kiritilgan emailda `"@"` belgisi borligini va `".uz"` yoki `".com"` bilan tugashini tekshiring (`To\'g\'ri` / `Noto\'g\'ri`).',
      samples: [
        { input: 'ali@mail.uz', output: "To'g'ri" },
        { input: 'alimail.ru', output: "Noto'g'ri" },
      ],
      hint: '`s.contains("@") && (s.endsWith(".uz") || s.endsWith(".com"))`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String email = sc.nextLine().trim();
        if (email.contains("@") && (email.endsWith(".uz") || email.endsWith(".com"))) {
            System.out.println("To'g'ri");
        } else {
            System.out.println("Noto'g'ri");
        }
    }
}`,
      solutionExplanation: '`contains()` va `endsWith()` metodlari email formatini tekshirishda juda qulay.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Ism va familiyani ajratish',
      description: 'To‘liq ism beriladi (masalan, `"Ali Valiyev"`). `indexOf(" ")` va `substring()` yordamida Ism va Familiyani alohida qatorlarda chiqaring.',
      samples: [{ input: 'Ali Valiyev', output: 'Ism: Ali\nFamiliya: Valiyev' }],
      hint: '`int idx = s.indexOf(" ");` toping, so‘ng `s.substring(0, idx)` va `s.substring(idx + 1)` oling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        int idx = s.indexOf(" ");
        System.out.println("Ism: " + s.substring(0, idx));
        System.out.println("Familiya: " + s.substring(idx + 1));
    }
}`,
      solutionExplanation: '`substring(0, idx)` bo‘sh joygacha bo‘lgan qismni, `substring(idx + 1)` esa undan keyingi qismni oladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Satrning ikki yarmini almashtirish',
      description: 'Berilgan satrni o‘rtasidan ikkiga bo‘lib, ikkinchi yarmini birinchi yarmi oldiga qo‘ying (`"salomdunyo"` → `"dunyosalom"`).',
      samples: [{ input: 'salomdunyo', output: 'dunyosalom' }],
      hint: '`int mid = s.length() / 2; s.substring(mid) + s.substring(0, mid)`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        int mid = s.length() / 2;
        System.out.println(s.substring(mid) + s.substring(0, mid));
    }
}`,
      solutionExplanation: '`substring(mid)` o‘rtadan oxirigacha, `substring(0, mid)` esa boshidan o‘rtasigacha oladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'StringBuilder bilan satrni tahrirlash',
      description: 'Gap kiritiladi. Barcha bo‘sh joylarni olib tashlab, har bir so‘z o‘rniga teskari tartibda (butun satrni emas, `StringBuilder` yordamida) emas, balki bo‘sh joysiz teskari ko‘rinishini chiqaring.',
      samples: [{ input: 'Java zo r', output: 'rozavaJ' }],
      hint: '`s.replace(" ", "")` qilib, `new StringBuilder(...).reverse()` chaqiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().replace(" ", "");
        StringBuilder sb = new StringBuilder(s);
        System.out.println(sb.reverse().toString());
    }
}`,
      solutionExplanation: '`replace(" ", "")` barcha probellarni o‘chiradi, `reverse()` esa teskarisiga aylantiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: '`String` obyektlarining "immutable" bo‘lishi nimani anglatadi?',
      options: [
        'Ularni o‘chirib bo‘lmaydi',
        'Yaratilgandan keyin tarkibini o‘zgartirib bo‘lmaydi',
        'Faqat raqamlarni saqlaydi',
        'Uzunligi cheksiz',
      ],
      correctIndex: 1,
      explanation: 'Har bir o‘zgarish yangi String obyektini yaratadi.',
    },
    {
      question: 'Satrlarning mazmunini solishtirish uchun qaysi metod ishlatiladi?',
      options: ['==', 'equals()', 'compare()', 'length()'],
      correctIndex: 1,
      explanation: 'equals() qiymatni, == esa xotira manzilini solishtiradi.',
    },
    {
      question: '`"Salom".substring(1, 3)` natijasi nima?',
      options: ['"Sal"', '"al"', '"alo"', '"lo"'],
      correctIndex: 1,
      explanation: '1-indeks (\'a\') kiradi, 3-indeks (\'o\') kirmaydi: "al".',
    },
    {
      question: 'Massiv va String uzunligini olishdagi farq qaysi?',
      options: [
        'Ikkalasi ham length()',
        'Massivda length, String’da length()',
        'Massivda length(), String’da length',
        'Massivda size()',
      ],
      correctIndex: 1,
      explanation: 'Massivda `.length` maydon, String’da `.length()` metod.',
    },
    {
      question: 'Matn boshidagi va oxiridagi bo‘sh joylarni qaysi metod olib tashlaydi?',
      options: ['split()', 'replace()', 'trim()', 'charAt()'],
      correctIndex: 2,
      explanation: 'trim() boshi va oxiridagi ortiqcha probellarni tozalaydi.',
    },
  ],
};

export default lesson3;
