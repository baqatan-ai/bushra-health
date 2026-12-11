export type SearchCategory = 'tool' | 'pregnancy' | 'child' | 'women' | 'faq' | 'guide';

export interface SearchItem {
  id: string;
  category: SearchCategory;
  route: string;
  title: {
    ar: string;
    en: string;
  };
  summary: {
    ar: string;
    en: string;
  };
  keywords: string[];
  stageTags?: string[];
}

export interface SearchResult {
  item: SearchItem;
  score: number;
}

const EASTERN_ARABIC_DIGITS: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

/**
 * Normalise Arabic and English text for tolerant offline search:
 * - Strips Arabic diacritics/tashkeel and tatweel
 * - Unifies Alef (أ إ آ ٱ -> ا), Ta marbuta (ة -> ه), Ya/Alef maqsura (ى -> ي), Hamza forms
 * - Converts Eastern Arabic numerals to ASCII digits
 */
export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/[ىئ]/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/[٠-٩]/g, (d) => EASTERN_ARABIC_DIGITS[d] ?? d)
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchItems(query: string, items: SearchItem[], limit = 20): SearchResult[] {
  const normQuery = normalizeSearchText(query);
  if (!normQuery) return [];

  const tokens = normQuery.split(' ').filter((t) => t.length > 0);
  const results: SearchResult[] = [];

  for (const item of items) {
    const titleAr = normalizeSearchText(item.title.ar);
    const titleEn = normalizeSearchText(item.title.en);
    const summaryAr = normalizeSearchText(item.summary.ar);
    const summaryEn = normalizeSearchText(item.summary.en);
    const keywordsNorm = item.keywords.map(normalizeSearchText);

    let score = 0;

    if (titleAr === normQuery || titleEn === normQuery) {
      score += 120;
    } else if (titleAr.startsWith(normQuery) || titleEn.startsWith(normQuery)) {
      score += 75;
    } else if (titleAr.includes(normQuery) || titleEn.includes(normQuery)) {
      score += 50;
    }

    if (keywordsNorm.some((kw) => kw === normQuery)) {
      score += 65;
    } else if (keywordsNorm.some((kw) => kw.includes(normQuery))) {
      score += 40;
    }

    if (summaryAr.includes(normQuery) || summaryEn.includes(normQuery)) {
      score += 22;
    }

    if (score === 0 && tokens.length > 1) {
      const haystack = `${titleAr} ${titleEn} ${keywordsNorm.join(' ')} ${summaryAr} ${summaryEn}`;
      let matched = 0;
      for (const tok of tokens) {
        if (haystack.includes(tok)) matched += 1;
      }
      if (matched === tokens.length) {
        score += 18 * matched;
      }
    } else if (score === 0 && tokens.length === 1) {
      const tok = tokens[0];
      if (
        titleAr.includes(tok) ||
        titleEn.includes(tok) ||
        keywordsNorm.some((kw) => kw.includes(tok)) ||
        summaryAr.includes(tok) ||
        summaryEn.includes(tok)
      ) {
        score += 15;
      }
    }

    if (score > 0 && item.category === 'tool') {
      score += 25;
    }

    if (score > 0) {
      results.push({ item, score });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}
