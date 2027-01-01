// 本文の文字数から読了目安（分）を概算する。日本語の黙読速度は概ね500〜600字/分とされるため、
// その中間値500字/分で計算する。
export function estimateReadMinutes(texts) {
  const charCount = texts.join("").length;
  return Math.max(1, Math.round(charCount / 500));
}
