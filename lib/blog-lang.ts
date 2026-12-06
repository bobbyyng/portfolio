export type BlogLang = "en" | "zh";

export const BLOG_LANG_STORAGE_KEY = "portfolio-blog-lang";
export const DEFAULT_BLOG_LANG: BlogLang = "en";

/** CJK Unified Ideographs + Compatibility Ideographs. */
export const CJK_RE = /[\u3400-\u9fff\uF900-\uFAFF]/u;

export function hasCjk(text: string): boolean {
  return CJK_RE.test(text);
}

export type BilingualString = {
  en: string;
  zh: string;
};

/** Split `English · 中文` or `English | 中文` into parts. */
export function splitBilingualLabel(text: string): BilingualString | null {
  const match = text.match(/^(.+?)\s*[·|]\s*(.+)$/u);
  if (!match) return null;
  const en = match[1].trim();
  const zh = match[2].trim();
  if (!en || !zh) return null;
  return { en, zh };
}

/**
 * Handle prose with several `EN · ZH` pairs in one block, e.g.
 * "EN1 · ZH1 EN2 · ZH2". Returns the text for the requested language,
 * or null when the text has no `·` separator.
 */
export function pickBilingualPairs(text: string, lang: BlogLang): string | null {
  const parts = text.split(/\s*·\s*/);
  if (parts.length < 2) return null;

  const enPieces: string[] = [];
  const zhPieces: string[] = [];

  parts.forEach((part, index) => {
    const trimmed = part.trim();
    if (!trimmed) return;
    if (index === 0) {
      enPieces.push(trimmed);
      return;
    }
    // A Chinese sentence ends with 。！？; an English sentence may follow it.
    // The English sentence must be pure ASCII up to its own terminal punctuation,
    // so Chinese text that starts with a term like "Yii2、MySQL" is not split off.
    const boundary = trimmed.search(
      /[。！？]\s*(?=[A-Za-z][\x00-\x7F]*?[.!?](?:\s|$))/u
    );
    if (boundary === -1) {
      zhPieces.push(trimmed);
      return;
    }
    const cut = trimmed.slice(0, boundary + 1).trim();
    const rest = trimmed.slice(boundary + 1).trim();
    zhPieces.push(cut);
    if (rest) enPieces.push(rest);
  });

  if (zhPieces.length === 0) return null;
  return lang === "zh" ? zhPieces.join(" ") : enPieces.join(" ");
}

/**
 * Split prose like `English sentence. 中文句子。`
 * Requires a terminal punctuation on the EN side, then CJK.
 */
export function splitBilingualProse(text: string): BilingualString | null {
  const match = text.match(
    /^([\s\S]*?[.!?…])\s+([\u3400-\u9fff\uF900-\uFAFF].+)$/u
  );
  if (!match) return null;
  const en = match[1].trim();
  const zh = match[2].trim();
  if (!en || !zh) return null;
  return { en, zh };
}

export function isBilingualString(value: unknown): value is BilingualString {
  return (
    typeof value === "object" &&
    value !== null &&
    "en" in value &&
    "zh" in value &&
    typeof (value as BilingualString).en === "string" &&
    typeof (value as BilingualString).zh === "string"
  );
}

/** Resolve a bilingual value for the active language. */
export function pickBilingual(
  value: unknown,
  lang: BlogLang
): string | null {
  if (value == null) return null;

  if (isBilingualString(value)) {
    const picked = value[lang]?.trim();
    if (picked) return picked;
    return (lang === "en" ? value.zh : value.en).trim() || null;
  }

  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  if (!trimmed) return null;

  const fromLabel = splitBilingualLabel(trimmed);
  if (fromLabel) return fromLabel[lang];

  const fromProse = splitBilingualProse(trimmed);
  if (fromProse) return fromProse[lang];

  const fromMixed = splitMixedScript(trimmed);
  if (fromMixed) return fromMixed[lang];

  return trimmed;
}

/**
 * English prose followed by Chinese without a clean separator,
 * e.g. "English sentence. Java 中文說明。"
 */
function splitMixedScript(text: string): BilingualString | null {
  const cjkAt = text.search(/[\u3400-\u9fff\uF900-\uFAFF]/u);
  if (cjkAt <= 0) return null;
  if (!/[A-Za-z]/.test(text.slice(0, cjkAt))) return null;

  let en = text.slice(0, cjkAt).trim();
  const zh = text.slice(cjkAt).trim();
  if (!/[.!?…:]$/.test(en)) {
    en = en.replace(/\s+\S+$/, "").trim();
  }
  if (en.length < 12 || zh.length < 4) return null;
  return { en, zh };
}

export function pickBilingualTitle(title: string, lang: BlogLang): string {
  return pickBilingual(title, lang) ?? title;
}
