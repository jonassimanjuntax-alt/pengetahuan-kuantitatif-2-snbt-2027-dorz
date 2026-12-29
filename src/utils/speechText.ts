/**
 * Converts inline math markup used in questions/explanations into natural,
 * easy-to-understand spoken Indonesian (or English) for Web Speech API narration.
 */
export function normalizeMathForSpeech(input: string, language: 'id' | 'en' = 'id'): string {
  const isId = language === 'id';
  let text = input;

  // Unwrap simple variable tags first so nested tags (root/frac/pow) match cleanly
  text = text.replace(/\{\{var:([^{}]+)\}\}/g, '$1');

  // Iteratively expand innermost math markup tags (supports nested roots & fractions)
  for (let pass = 0; pass < 4; pass += 1) {
    const prev = text;

    text = text.replace(/\{\{frac:([^|{}]+)\|([^{}]+)\}\}/g, (_, num, den) => {
      const cleanNum = num.trim();
      const cleanDen = den.trim();
      return isId ? `pecahan ${cleanNum} per ${cleanDen}` : `${cleanNum} over ${cleanDen}`;
    });

    text = text.replace(/\{\{root:([^|{}]+)\|([^{}]+)\}\}/g, (_, deg, rad) => {
      const d = deg.trim();
      const r = rad.trim();
      if (d === '2' || d === '') {
        return isId ? `akar kuadrat dari ${r}` : `square root of ${r}`;
      }
      return isId ? `akar pangkat ${d} dari ${r}` : `${d}th root of ${r}`;
    });

    text = text.replace(/\{\{pow:([^|{}]+)\|([^{}]+)\}\}/g, (_, base, exp) => {
      return isId ? `${base.trim()} pangkat ${exp.trim()}` : `${base.trim()} to the power of ${exp.trim()}`;
    });

    text = text.replace(/\{\{sub:([^|{}]+)\|([^{}]+)\}\}/g, (_, base, sub) => {
      return isId ? `${base.trim()} indeks ${sub.trim()}` : `${base.trim()} sub ${sub.trim()}`;
    });

    text = text.replace(/\{\{inv:([^{}]+)\}\}/g, (_, name) => {
      return isId ? `${name.trim()} invers` : `${name.trim()} inverse`;
    });

    if (text === prev) break;
  }

  // Common math Unicode symbols -> natural words
  const replacements: [RegExp, string][] = isId
    ? [
        [/∠/g, 'sudut '],
        [/△/g, 'segitiga '],
        [/⊥/g, ' tegak lurus '],
        [/∥/g, ' sejajar '],
        [/⇒|⟹/g, ' maka '],
        [/⇔|⟺/g, ' jika dan hanya jika '],
        [/≠/g, ' tidak sama dengan '],
        [/≤/g, ' kurang dari atau sama dengan '],
        [/≥/g, ' lebih dari atau sama dengan '],
        [/√/g, 'akar '],
        [/°/g, ' derajat'],
        [/±/g, ' plus minus '],
        [/×|·/g, ' kali '],
        [/÷/g, ' bagi '],
        [/⋆|\*/g, ' bintang '],
        [/⋄|◇|◊|♦|♦️|♢|⋄|◇|◈|⋄|♢/g, ' wajik '],
        [/diamondsuit/g, ' wajik '],
        [/∈/g, ' anggota dari '],
        [/²/g, ' kuadrat'],
        [/³/g, ' pangkat tiga'],
        [/⁴/g, ' pangkat empat'],
        [/⁵/g, ' pangkat lima'],
        [/⁶/g, ' pangkat enam'],
        [/⁷/g, ' pangkat tujuh'],
        [/⁻¹/g, ' invers'],
        [/%/g, ' persen'],
        [/:/g, ' dibagi '],
        [/=/g, ' sama dengan '],
        [/</g, ' kurang dari '],
        [/>/g, ' lebih dari '],
        [/−/g, ' minus '],
        [/\+/g, ' tambah '],
        [/ℓ/g, 'l'],
      ]
    : [
        [/∠/g, 'angle '],
        [/△/g, 'triangle '],
        [/⊥/g, ' perpendicular to '],
        [/∥/g, ' parallel to '],
        [/⇒|⟹/g, ' implies '],
        [/≠/g, ' is not equal to '],
        [/≤/g, ' less than or equal to '],
        [/≥/g, ' greater than or equal to '],
        [/√/g, 'root '],
        [/°/g, ' degrees'],
        [/×|·/g, ' times '],
        [/÷/g, ' divided by '],
        [/²/g, ' squared'],
        [/³/g, ' cubed'],
        [/=/g, ' equals '],
        [/</g, ' less than '],
        [/>/g, ' greater than '],
        [/%/g, ' percent'],
      ];

  for (const [pattern, replacement] of replacements) {
    text = text.replace(pattern, replacement);
  }

  // Clean extra whitespace
  return text.replace(/\s+/g, ' ').trim();
}

export function detectLanguageFromText(text: string): 'id' | 'en' {
  const lower = text.toLowerCase();
  const idSignals = ['yang', 'adalah', 'dari', 'jika', 'maka', 'pada', 'dengan', 'berapakah', 'manakah', 'kurva', 'segitiga', 'jajar', 'genjang', 'pernyataan', 'tidak'];
  const enSignals = ['which', 'following', 'therefore', 'given', 'triangle', 'parallel', 'statement', 'equation', 'find the', 'value of'];

  let idCount = 0;
  let enCount = 0;
  for (const w of idSignals) {
    if (lower.includes(` ${w} `) || lower.startsWith(`${w} `)) idCount += 1;
  }
  for (const w of enSignals) {
    if (lower.includes(w)) enCount += 1;
  }
  return enCount > idCount + 1 ? 'en' : 'id';
}

export function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  language: 'id' | 'en'
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const targetPrefix = language === 'id' ? 'id' : 'en';
  const exact = voices.find((v) => v.lang.toLowerCase().startsWith(`${targetPrefix}-`));
  if (exact) return exact;
  const loose = voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
  if (loose) return loose;
  return voices[0] ?? null;
}
