const PISTON_EXECUTE_URL = 'https://emkc.org/api/v2/piston/execute';

export function preprocessJavaCode(rawCode) {
  let code = (rawCode || '')
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'");

  // Replace `public class SomeName` with `public class Main`
  code = code.replace(/public\s+class\s+([A-Za-z_$][A-Za-z0-9_$]*)/, 'public class Main');
  return code;
}

export function detectScannerWithoutStdin(code, stdin) {
  const usesScanner = /\bScanner\b/.test(code) || /System\.in/.test(code);
  const emptyStdin = !stdin || !stdin.trim();
  return usesScanner && emptyStdin;
}

export function explainJavaErrorUz(stderr = '') {
  if (!stderr) return null;

  if (stderr.includes("';' expected")) {
    return "Izoh: Qator oxirida nuqtali vergul (;) qo‘yishni unutgansiz. Xato ko‘rsatilgan qator va undan oldingi qatorni tekshiring.";
  }
  if (stderr.includes('cannot find symbol')) {
    return "Izoh: Java e’lon qilinmagan o‘zgaruvchi, metod yoki sinf nomiga duch keldi. Nomning katta-kichik harflarini (masalan, System, String, Scanner) va import qatorini tekshiring.";
  }
  if (stderr.includes('ArrayIndexOutOfBoundsException')) {
    return "Izoh: Massiv chegarasidan tashqariga chiqib ketdingiz! Masalan, 5 ta elementli massivda indekslar 0 dan 4 gacha bo‘ladi (m.length emas, m.length - 1).";
  }
  if (stderr.includes('StringIndexOutOfBoundsException')) {
    return "Izoh: Satr (String) chegarasidan tashqaridagi indeksga murojaat qildingiz! charAt(i) yoki substring(a, b) da indeks satr uzunligidan (soz.length()) oshmasligi kerak.";
  }
  if (stderr.includes('NullPointerException')) {
    return "Izoh: Qiymati null (bo‘sh havola) bo‘lgan obyekt ustida metod chaqirdingiz. O‘zgaruvchiga qiymat berilganini tekshiring.";
  }
  if (stderr.includes('EmptyStackException')) {
    return "Izoh: Bo‘sh Stack ustida pop() yoki peek() chaqirildi! Avval if (!stek.isEmpty()) deb tekshirish kerak.";
  }
  if (stderr.includes('StackOverflowError')) {
    return "Izoh: Rekursiya cheksiz davom etib ketdi! Bazaviy holat (to‘xtash sharti) to‘g‘ri yozilganini va parametr har safar bazaviy holatga yaqinlashayotganini tekshiring.";
  }
  if (stderr.includes('InputMismatchException') || stderr.includes('NoSuchElementException')) {
    return "Izoh: Scanner kutayotgan ma’lumot (Stdin) yetishmayapti yoki turi mos emas (masalan, son o‘rniga harf kiritilgan). 'Kiruvchi ma’lumotlar (Stdin)' qutisini tekshiring.";
  }
  if (stderr.includes('reached end of file while parsing') || stderr.includes("'}' expected")) {
    return "Izoh: Ochilgan jingalak qavs '{' yopilmay qolgan. Barcha { va } qavslar juftligini tekshiring.";
  }
  if (stderr.includes('incompatible types')) {
    return "Izoh: Ma’lumot turlari mos kelmayapti (masalan, int qiymatni char ga yoki String ni int ga to‘g‘ridan-to‘g‘ri yozishga urindingiz). Kerakli joyda (char) casting ishlating.";
  }
  return null;
}

export async function runJavaCode(rawCode, stdin = '') {
  const fixedCode = preprocessJavaCode(rawCode);

  if (detectScannerWithoutStdin(fixedCode, stdin)) {
    return {
      ok: false,
      warning:
        "⚠️ Kodingizda Scanner (foydalanuvchidan ma’lumot o‘qish) ishlatilgan, lekin 'Kiruvchi ma’lumotlar (Stdin)' maydoni bo‘sh! Iltimos, dastur kutayotgan qiymatlarni Stdin qutisiga yozib, qaytadan ishga tushiring.",
      stdout: '',
      stderr: '',
      uzExplanation: null,
    };
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    const response = await fetch(PISTON_EXECUTE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        language: 'java',
        version: '15.0.2',
        files: [{ name: 'Main.java', content: fixedCode }],
        stdin: stdin || '',
      }),
    });
    clearTimeout(timer);

    if (!response.ok) {
      return {
        ok: false,
        warning: `Piston API xatoligi (HTTP ${response.status}). Server band bo‘lishi mumkin — ammo 'Javoblarni yuborish' tugmasi orqali kodingizni baribir topshirishingiz mumkin.`,
        stdout: '',
        stderr: '',
        uzExplanation: null,
      };
    }

    const data = await response.json();
    const compileStderr = data.compile?.stderr || '';
    const runStdout = data.run?.stdout || '';
    const runStderr = data.run?.stderr || '';
    const combinedStderr = [compileStderr, runStderr].filter(Boolean).join('\n');

    return {
      ok: !combinedStderr && data.run?.code === 0,
      stdout: runStdout,
      stderr: combinedStderr,
      uzExplanation: explainJavaErrorUz(combinedStderr),
      warning: null,
    };
  } catch (err) {
    return {
      ok: false,
      warning:
        "Internet yoki Piston kompilyator serveri bilan bog‘lanib bo‘lmadi (API band yoki oflayn). Shunga qaramay, kodingizni yozib 'Javoblarni yuborish' tugmasini bosishingiz mumkin!",
      stdout: '',
      stderr: err?.message || '',
      uzExplanation: null,
    };
  }
}
