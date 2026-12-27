/**
 * jp-company-name-normalizer
 * 日本の法人名表記ゆれ統一＆名寄せキー生成（依存ゼロ ESM）
 * ブラウザ版ツール: https://ushiro-pocke.com/lp/company-name-cleansing-dedupe/
 */

const CORP_ABBR_RULES = [
  [/[（(]\s*株\s*[）)]|㈱/g, '株式会社'],
  [/[（(]\s*有\s*[）)]|㈲/g, '有限会社'],
  [/[（(]\s*合\s*[）)]/g, '合同会社'],
  [/[（(]\s*名\s*[）)]/g, '合名会社'],
  [/[（(]\s*資\s*[）)]/g, '合資会社'],
  [/[（(]\s*一社\s*[）)]/g, '一般社団法人'],
  [/[（(]\s*公社\s*[）)]/g, '公益社団法人'],
  [/[（(]\s*一財\s*[）)]/g, '一般財団法人'],
  [/[（(]\s*公財\s*[）)]/g, '公益財団法人'],
  [/[（(]\s*特非\s*[）)]/g, '特定非営利活動法人'],
];

const CORP_TYPES = [
  '特定非営利活動法人',
  '一般社団法人',
  '公益社団法人',
  '一般財団法人',
  '公益財団法人',
  '株式会社',
  '有限会社',
  '合同会社',
  '合名会社',
  '合資会社',
];

/**
 * 法人名の表記ゆれを整えて読みやすい標準表記へ変換する
 */
export function normalizeCompanyName(input) {
  if (!input) return '';
  let s = String(input).normalize('NFKC').trim();
  for (const [re, rep] of CORP_ABBR_RULES) {
    s = s.replace(re, rep);
  }
  // 連続スペースを半角スペース1つへ、法人格直後の不要スペースを除去
  s = s.replace(/\s+/g, ' ');
  for (const t of CORP_TYPES) {
    s = s.replace(new RegExp(`^${t}\\s+`), t);
    s = s.replace(new RegExp(`\\s+${t}$`), t);
  }
  return s.trim();
}

/**
 * 名寄せ・重複判定用の正規化キーを生成する（法人格・記号・空白・大小文字差を吸収）
 */
export function toMatchKey(input) {
  let s = normalizeCompanyName(input).toLowerCase();
  for (const t of CORP_TYPES) {
    s = s.replaceAll(t, '');
  }
  return s.replace(/[\s・･\-ー―_.,、。/／()（）\[\]「」]/g, '');
}

/**
 * 法人名配列から重複候補をグルーピングして返す
 */
export function groupDuplicates(names) {
  const map = new Map();
  for (const raw of names) {
    const key = toMatchKey(raw);
    if (!key) continue;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push({ raw, normalized: normalizeCompanyName(raw) });
  }
  return [...map.entries()].map(([key, items]) => ({
    key,
    isDuplicate: items.length > 1,
    count: items.length,
    items,
  }));
}
