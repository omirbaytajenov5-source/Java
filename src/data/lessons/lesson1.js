const lesson1 = {
  id: 1,
  module_index: 1,
  module_title: '1-modul: Belgilar va Satrlar',
  title: 'Belgili o‘zgaruvchilar. Belgili massivlar',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE (yoki onlayn Java kompilyator)',
  labId: 'ascii-char',
  labTitle: '1-laboratoriya: ASCII & char Konvertor',
  goals: [
    'char ma’lumot turi va uning Unicode bilan bog‘liqligini o‘rganish;',
    'belgi o‘zgaruvchilarini e’lon qilish va ular ustida arifmetik amallar bajarishni mashq qilish;',
    'belgi va sonlar orasidagi yashirin bog‘lanishni (ASCII kodlar) tushunish;',
    'char[] massivini yaratish va uni tahlil qilishni o‘rganish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'char turi, ASCII/Unicode', duration: '15 daq' },
    { label: 'char[] massivi', duration: '15 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Telefoningizdagi SMS va klaviatura siri',
    story:
      'Telefoningizda do‘stingizga "Salom!" deb SMS yozganingizda, siz ekranda chiroyli harflarni ko‘rasiz. Lekin kompyuter va telefon xotirasi (RAM) ichida harflar, chizmalar yoki smayliklar degan narsa umuman yo‘q — u yerda faqat 0 va 1 lardan tuzilgan SONLAR bor! Har safar klaviaturada "A" tugmasini bosganingizda, kompyuter xotirasiga 65 soni yoziladi, ekranga chiqarishda esa kompyuter "65 — bu A harfi" deb uni harfga aylantirib ko‘rsatadi.',
    whyNeeded:
      'Dasturlashda parollar tekshirish (katta harf bormi, raqam bormi?), matnlarni shifrlash (Sezar shifri), so‘zlarni tahlil qilish va matn muharrirlarini yaratish uchun aynan belgilar (char) va ularning yashirin raqamli kodlarini bilish shart!',
  },
  theory: [
    {
      sn: '§1',
      title: 'char ma’lumot turi — takrorlash va chuqurlashtirish',
      blocks: [
        {
          type: 'p',
          text: 'I bobning 2-darsida siz `char` turi bilan yuzaki tanishgan edingiz — «bitta belgini saqlaydigan tur» sifatida. Bugun bu turni yanada chuqurroq, uning ichki «siri»ni ochib o‘rganamiz — chunki aynan shu bilim keyingi darslarda (String, satrlar bilan ishlash) muhim asos bo‘ladi.',
        },
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: '<b>char</b> (inglizcha <i>character</i> — belgi) — faqat <b>bitta belgini</b> (harf, raqam, tinish belgisi, bo‘sh joy yoki maxsus belgi) saqlovchi ma’lumot turi. Java’da `char` qiymatlari doim <b>yagona qo‘shtirnoq</b> (`\' \'`) ichida yoziladi va kompyuter xotirasida (RAM) aniq <b>2 bayt (16 bit)</b> joy egallaydi.',
        },
        {
          type: 'code',
          code: `char harf = 'A';\nchar raqam = '7';\nchar belgi = '@';\nchar boshJoy = ' '; // bo'sh joy ham bitta belgi!`,
        },
        {
          type: 'box',
          variant: 'warn',
          title: '⚠️ \' va " ni chalkashtirmang!',
          text: '`char c = "A";` — XATO! Qo‘sh tirnoq (`" "`) `String` (satr) uchun ishlatiladi. `char c = \'A\';` — TO‘G‘RI (yagona tirnoq). Shuningdek, `char c = \'AB\';` ham XATO, chunki `char` ichiga faqat 1 ta belgi sig‘adi.',
        },
      ],
    },
    {
      sn: '§2',
      title: 'Har bir belgi — aslida son! (ASCII va Unicode jadvali)',
      blocks: [
        {
          type: 'p',
          text: 'Bu darsning eng muhim va eng qiziq g‘oyasi shu: kompyuter «A» harfini «A» sifatida emas, balki muayyan bir <b>son</b> sifatida eslab qoladi. Tasavvur qiling, sinfdagi har bir o‘quvchiga jurnalda tartib raqami berilganidek, dunyodagi barcha belgilarga ham maxsus raqamli kod berilgan.',
        },
        {
          type: 'box',
          variant: 'ex',
          title: '🏛️ Unicode va ASCII jadvallari qanday ishlaydi?',
          text: '1960-yillarda yaratilgan <b>ASCII</b> (American Standard Code for Information Interchange) jadvali 0 dan 127 gacha bo‘lgan kodlarni o‘z ichiga oladi: `\'0\'` — 48, `\'A\'` — 65, `\'Z\'` — 90, `\'a\'` — 97, `\'z\'` — 122. Lekin ASCII faqat ingliz harflarini sig‘dirar edi. Shuning uchun zamonaviy Java tili <b>Unicode</b> (UTF-16) standartidan foydalanadi: u 0 dan 65 535 gacha (va undan ham ko‘p) kodlarni saqlaydi hamda o‘zbek, kirill, arab, xitoy harflari va hatto emojilarni ham qamrab oladi. Muhimi — Unicode’ning birinchi 128 ta kodi ASCII bilan 100% bir xil!',
        },
        {
          type: 'table',
          headers: ['Belgi', 'ASCII / Unicode kodi', 'Tushuntirish'],
          rows: [
            ['\'0\' .. \'9\'', '48 .. 57', 'Raqam belgilari ketma-ket joylashgan'],
            ['\'A\' .. \'Z\'', '65 .. 90', 'Katta lotin harflari (26 ta)'],
            ['\'a\' .. \'z\'', '97 .. 122', 'Kichik lotin harflari (har biridan 32 ga katta)'],
            ['\' \' (probel)', '32', 'Bo‘sh joy belgisi'],
          ],
        },
        {
          type: 'p',
          text: '<b>Type-casting (turni o‘girish) mexanizmi:</b> `char` xotirada 2 baytli musbat son sifatida saqlangani uchun uni `int` ga (4 bayt) o‘tkazish <b>avtomatik</b> bajariladi (`int kod = \'A\';` → 65). Ammo kattaroq `int` idishidan kichikroq `char` idishiga quyishda ma’lumot sig‘may qolishi mumkinligi uchun Java bizdan <b>qo‘lda casting</b> `(char)` yozishni talab qiladi: `char c = (char) 65;` → `\'A\'`.',
        },
        {
          type: 'p',
          text: 'ASCII jadvalida katta va kichik lotin harflari orasida doim <b>32</b> birlik farq bor (`\'a\' - \'A\' = 97 - 65 = 32`). Shu sababli katta harfga 32 qo‘shsak kichik harf, kichik harfdan 32 ayirsak katta harf hosil bo‘ladi!',
        },
      ],
    },
    {
      sn: '§3',
      title: 'Character sinfining tayyor yordamchi metodlari',
      blocks: [
        {
          type: 'p',
          text: 'Kod yozishda belgining raqam, harf yoki katta-kichik harf ekanligini har safar ASCII kodlar bilan tekshirish o‘rniga Java’dagi tayyor `Character` sinfidan foydalanish juda qulay:',
        },
        {
          type: 'table',
          headers: ['Metod', 'Vazifasi', 'Misol va natija'],
          rows: [
            ['`Character.isDigit(c)`', 'Belgi raqam (\'0\'-\'9\') ekanligini tekshiradi', '`Character.isDigit(\'7\')` → `true`'],
            ['`Character.isLetter(c)`', 'Belgi harf ekanligini tekshiradi', '`Character.isLetter(\'A\')` → `true`'],
            ['`Character.isUpperCase(c)`', 'Katta harf ekanligini tekshiradi', '`Character.isUpperCase(\'B\')` → `true`'],
            ['`Character.isLowerCase(c)`', 'Kichik harf ekanligini tekshiradi', '`Character.isLowerCase(\'b\')` → `true`'],
            ['`Character.toLowerCase(c)`', 'Harfni kichik ko‘rinishga o‘tkazadi', '`Character.toLowerCase(\'D\')` → `\'d\'`'],
            ['`Character.toUpperCase(c)`', 'Harfni katta ko‘rinishga o‘tkazadi', '`Character.toUpperCase(\'d\')` → `\'D\'`'],
          ],
        },
      ],
    },
    {
      sn: '§4',
      title: 'char[] — belgilar massivi va Sezar shifri mantig‘i',
      blocks: [
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: '<b>char[]</b> — bir nechta belgini xotirada ketma-ket katakchalarda saqlovchi massiv. Massiv uzunligi `.length` orqali olinadi (qavssiz!).',
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Qiziq xususiyat',
          text: '`System.out.println(char[] massiv)` chaqirilganda, Java massivning xotira manzilini emas, balki tarkibidagi harflarni ketma-ket birlashtirib chiqaradi — bu `int[]` dan farqli, o‘ziga xos qulaylik.',
        },
        {
          type: 'p',
          text: '<b>Sezar shifri mantig‘i:</b> Rim imperatori Yuliy Sezar maxfiy xatlarni yuborishda har bir harfni alifboda 3 ta o‘ringa o‘ngga siljitgan (`\'a\'` → `\'d\'`, `\'b\'` → `\'e\'`). Agar `\'z\'` ga yetib kelsak-chi? Alifbo 26 ta harfdan iborat bo‘lgani uchun qoldiqli bo‘lish (`% 26`) formulasidan foydalanamiz: `(char) (\'a\' + (c - \'a\' + 3) % 26)`. Bu formula `\'x\'`, `\'y\'`, `\'z\'` harflarini chiroyli qilib alifbo boshiga (`\'a\'`, `\'b\'`, `\'c\'`) aylantirib o‘tkazadi!',
        },
        {
          type: 'code',
          code: `char harf = 'e';\nboolean unli = (harf == 'a' || harf == 'e' || harf == 'i' ||\n                harf == 'o' || harf == 'u');`,
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. char va int orasidagi yashirin bog‘lanish (Type-Casting)',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char harf = 'A';
        int kod = harf; // avtomatik casting - char'dan int'ga
        System.out.println("'A' ning kodi: " + kod);

        char harf2 = (char) 66; // int'dan char'ga - qo'lda casting
        System.out.println("66 kodli belgi: " + harf2);

        char kichik = 'a';
        char katta = (char) (kichik - 32);
        System.out.println("'a' -> katta: " + katta);

        char keyingiHarf = (char) ('a' + 1);
        System.out.println("'a' + 1 = " + keyingiHarf);
    }
}`,
      output: `'A' ning kodi: 65
66 kodli belgi: B
'a' -> katta: A
'a' + 1 = b`,
      lineByLine: [
        '5-qator: `harf` o‘zgaruvchisiga `\'A\'` belgisi (xotirada 65) saqlandi.',
        '6-qator: `char` kichikroq (2 bayt), `int` kattaroq (4 bayt) bo‘lgani uchun 65 soni avtomatik `kod` ga ko‘chirildi.',
        '9-qator: `66` sonini `char` ga aylantirish uchun `(char)` yozdik, natijada `\'B\'` hosil bo‘ldi.',
        '13-qator: `\'a\'` (97) dan 32 ayirildi → 65, so‘ng `(char) 65` → `\'A\'` ga aylandi.',
        '16-qator: `\'a\' + 1` → 98, `(char) 98` → `\'b\'` chiqadi.',
      ],
    },
    {
      title: '2-misol. Character sinfi metodlari bilan parol tahlili',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char[] belgiToplam = {'P', 'a', 'r', '0', 'l', '!'};
        int harfSoni = 0, raqamSoni = 0, kattaSoni = 0;

        for (int i = 0; i < belgiToplam.length; i++) {
            char c = belgiToplam[i];
            if (Character.isLetter(c)) {
                harfSoni++;
                if (Character.isUpperCase(c)) {
                    kattaSoni++;
                }
            } else if (Character.isDigit(c)) {
                raqamSoni++;
            }
        }

        System.out.println("Harflar: " + harfSoni);
        System.out.println("Katta harflar: " + kattaSoni);
        System.out.println("Raqamlar: " + raqamSoni);
    }
}`,
      output: `Harflar: 4
Katta harflar: 1
Raqamlar: 1`,
      lineByLine: [
        '5-qator: 6 ta belgidan iborat `char[]` massivi yaratildi.',
        '8-qator: `for` sikli 0-indeksdan 5-indeksgacha massivni aylanadi.',
        '10-qator: `Character.isLetter(c)` belgi harf bo‘lsa `true` qaytaradi.',
        '12-qator: Harf ichida katta harf bor-yo‘qligini `isUpperCase(c)` tekshiradi.',
        '15-qator: Agar harf bo‘lmasa, `isDigit(c)` raqam ekanligini tekshiradi (`\'0\'` topiladi).',
      ],
    },
    {
      title: '3-misol. char[] massivini sikl bilan aylanish va Sezar shifri',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char[] soz = {'s', 'a', 'l', 'o', 'm'};
        System.out.print("Asl so'z: ");
        System.out.println(soz);

        for (int i = 0; i < soz.length; i++) {
            soz[i] = (char) ('a' + (soz[i] - 'a' + 3) % 26);
        }

        System.out.print("Shifrlangan (Sezar +3): ");
        System.out.println(soz);
    }
}`,
      output: `Asl so'z: salom
Shifrlangan (Sezar +3): vdorр`,
      lineByLine: [
        '5-qator: `{\'s\', \'a\', \'l\', \'o\', \'m\'}` belgilar massivi yaratildi.',
        '7-qator: `System.out.println(soz)` massivni to‘g‘ridan-to‘g‘ri matn kabi chiqaradi.',
        '10-qator: `soz[i] - \'a\'` harfning alifbodagi o‘rnini (0..25) beradi. `+ 3` siljitadi, `% 26` esa \'z\' dan oshib ketsa boshiga qaytaradi.',
        '14-qator: O‘zgargan massiv ekranga chiqariladi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Qo‘sh tirnoq (" ") va yagona tirnoq (\' \') ni adashtirish',
      wrongCode: `char harf = "A"; // XATO: String ni char ga yozib bo'lmaydi`,
      rightCode: `char harf = 'A'; // TO'G'RI: char uchun yagona tirnoq`,
      explanation: 'Java’da qo‘sh tirnoq har doim `String` obyektini, yagona tirnoq esa `char` belgisini bildiradi.',
    },
    {
      title: '2. (char) casting ni unutish',
      wrongCode: `char c = 'a';\nchar keyingi = c + 1; // XATO: possible lossy conversion from int to char`,
      rightCode: `char c = 'a';\nchar keyingi = (char) (c + 1); // TO'G'RI: natijani char ga o'girish`,
      explanation: 'Java’da `char + int` amali bajarilganda natija avtomatik `int` ga aylanadi. Uni qayta `char` ga saqlash uchun `(char)` yozish majburiy.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'char', def: 'Bitta belgini saqlovchi Java ma’lumot turi.' },
      { term: 'ASCII', def: 'Lotin harflari va belgilarga raqamli kod beruvchi eski standart.' },
      { term: 'Unicode', def: 'Dunyodagi deyarli barcha tillar belgilarini qamrab oluvchi keng standart.' },
      { term: 'char[]', def: 'Belgilar ketma-ketligini saqlovchi massiv.' },
    ],
    reviewQuestions: [
      'char va String yozuvida qanday farq bor?',
      'ASCII va Unicode orasidagi farq nima?',
      'Katta va kichik lotin harflari orasida ASCII kodda qancha farq bor?',
    ],
    homework: [
      'Berilgan harfning ASCII kodini (int’ga aylantirib) chiqaruvchi dastur tuzing.',
      '10 ta ketma-ket harfdan iborat char[] massivini «a»dan boshlab avtomatik to‘ldiruvchi dastur tuzing.',
      'Fikrlash uchun savol: «Sezar shifri» — har bir harfni 3 ta o‘ringa siljitish (\'a\' -> \'d\', \'x\' -> \'a\'). Buni arifmetika va % 26 bilan qanday yozish mumkin?',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Ismingiz harflari va ASCII kodlari',
      description: 'Scanner orqali bitta belgi (masalan `A`) kiriting va uning ASCII kodini hamda undan keyingi keladigan belgini chiqaring.',
      samples: [
        { input: 'A', output: 'Kod: 65\nKeyingi: B' },
        { input: 'x', output: 'Kod: 120\nKeyingi: y' },
      ],
      hint: '`char c = sc.next().charAt(0);` orqali belgini o‘qing. Kodini olish uchun `(int) c`, keyingi belgi uchun `(char)(c + 1)` yozing.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char c = sc.next().charAt(0);
        System.out.println("Kod: " + (int) c);
        System.out.println("Keyingi: " + (char) (c + 1));
    }
}`,
      solutionExplanation: '`(int) c` belgining raqamli kodini chiqaradi, `(char)(c + 1)` esa kodi 1 ga katta bo‘lgan keyingi belgini chiqaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni shu yerga yozing\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Kichik harfni katta harfga aylantirish',
      description: 'Berilgan kichik lotin harfini ASCII arifmetikasi (`- 32`) yordamida katta harfga aylantirib chiqaring. Agar kiritilgan belgi allaqachon katta harf bo‘lsa, o‘zini chiqaring.',
      samples: [
        { input: 'm', output: 'M' },
        { input: 'K', output: 'K' },
      ],
      hint: '`if (c >= \'a\' && c <= \'z\')` shartini tekshiring va `(char)(c - 32)` qiling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char c = sc.next().charAt(0);
        if (c >= 'a' && c <= 'z') {
            c = (char) (c - 32);
        }
        System.out.println(c);
    }
}`,
      solutionExplanation: 'Kichik harflar `97..122` oralig‘ida joylashgan. 32 ayirish orqali `65..90` oralig‘idagi mos katta harfga o‘tiladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char c = sc.next().charAt(0);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Keyingi 5 ta harf massivi',
      description: 'Sizga bitta kichik harf beriladi (masalan, `f`). Shu harfdan boshlab, alifbodagi ketma-ket 5 ta harfni `char[]` massivida hosil qiling va chiqaring.',
      samples: [
        { input: 'f', output: 'fghij' },
        { input: 'a', output: 'abcde' },
      ],
      hint: '`char[] m = new char[5];` yarating va `for (int i = 0; i < 5; i++) m[i] = (char)(bosh + i);` deb to‘ldiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char bosh = sc.next().charAt(0);
        char[] m = new char[5];
        for (int i = 0; i < 5; i++) {
            m[i] = (char) (bosh + i);
        }
        System.out.println(m);
    }
}`,
      solutionExplanation: 'Har bir sikl qadamida `bosh` harfning kodiga `i` qo‘shilib, `(char)` ga o‘giriladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char bosh = sc.next().charAt(0);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: '10 ta harfdan iborat avtomatik massiv',
      description: '`\'a\'` harfidan boshlab 10 ta ketma-ket harfdan iborat `char[]` massivini hosil qiling, so‘ngra undagi unli harflar sonini hisoblab chiqaring.',
      samples: [{ input: '', output: 'Massiv: abcdefghij\nUnlilar: 3' }],
      hint: 'Unlilar: `a, e, i, o, u`. `\'a\'` dan `\'j\'` gacha `a, e, i` unlilari bor.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char[] m = new char[10];
        int unli = 0;
        for (int i = 0; i < 10; i++) {
            m[i] = (char) ('a' + i);
            char c = m[i];
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                unli++;
            }
        }
        System.out.println("Massiv: " + new String(m));
        System.out.println("Unlilar: " + unli);
    }
}`,
      solutionExplanation: 'Sikl davomida massiv ham to‘ldiriladi, ham har bir harf unli ekanligi tekshiriladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'To‘liq Sezar shifri (aylanib o‘tish bilan)',
      description: 'Kichik lotin harflaridan iborat so‘z (Scanner orqali) va siljish soni `k` beriladi. Har bir harfni `k` ta o‘ringa siljitib chiqaring (`\'z\'` dan keyin `\'a\'` ga aylansin).',
      samples: [
        { input: 'xyz\n3', output: 'abc' },
        { input: 'salom\n1', output: 'tbmpn' },
      ],
      hint: 'Formula: `(char) (\'a\' + (c - \'a\' + k) % 26)`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] soz = sc.next().toCharArray();
        int k = sc.nextInt();
        for (int i = 0; i < soz.length; i++) {
            soz[i] = (char) ('a' + (soz[i] - 'a' + k) % 26);
        }
        System.out.println(soz);
    }
}`,
      solutionExplanation: '`soz[i] - \'a\'` 0 dan 25 gacha indeks beradi. `+ k` va `% 26` esa alifbo bo‘ylab aylanib o‘tishni ta’minlaydi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'Java’da char qiymati qanday tirnoq ichida yoziladi?',
      options: ['Qo‘sh tirnoq ("A")', 'Yagona tirnoq (\'A\')', 'Qavssiz (A)', 'Backtick (`A`)'],
      correctIndex: 1,
      explanation: 'char faqat bitta belgini saqlaydi va yagona tirnoq (\' \') ichida yoziladi.',
    },
    {
      question: 'ASCII jadvalida katta va kichik lotin harflari orasidagi kod farqi nechaga teng?',
      options: ['16', '26', '32', '64'],
      correctIndex: 2,
      explanation: 'Masalan, \'A\' = 65, \'a\' = 97. Farq: 97 - 65 = 32.',
    },
    {
      question: '`System.out.println((char) 65);` ekranga nima chiqaradi?',
      options: ['65', 'a', 'A', 'Xato beradi'],
      correctIndex: 2,
      explanation: '65 soni ASCII va Unicode jadvalida katta \'A\' harfining kodidir.',
    },
    {
      question: '`Character.isDigit(\'8\')` metodi qanday qiymat qaytaradi?',
      options: ['8', 'true', 'false', '\'8\''],
      correctIndex: 1,
      explanation: 'isDigit() metodi belgi raqam ekanligini tekshirib, boolean (true/false) qaytaradi.',
    },
    {
      question: '`char[] m = {\'U\', \'z\'}; System.out.println(m);` natijasi nima?',
      options: ['Xotira manzili', 'Uz', 'U z', 'Kompilyatsiya xatosi'],
      correctIndex: 1,
      explanation: 'System.out.println(char[]) maxsus xususiyatga ega: massiv belgilarini ketma-ket chiqaradi.',
    },
  ],
};

export default lesson1;
