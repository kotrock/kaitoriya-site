// verify スキル用の補助スクリプト。Node標準機能のみ（追加パッケージなし）。
// 使い方: node check-forbidden-text.mjs <HTMLファイル or URL> [<HTMLファイル or URL> ...]
//
// 渡された各ページのHTMLから、禁止表現・古い期限表現を検索し、
// 見つかった行の前後を表示する。文脈の判断（「段ボール最大5箱」等の対象外）は
// このスクリプトでは行わない。呼び出し側（verify実行者）が結果を見て判断する。
import { readFileSync } from "node:fs";

const targets = process.argv.slice(2);
if (targets.length === 0) {
  console.error("使い方: node check-forbidden-text.mjs <HTMLファイル or URL> [...]");
  process.exit(1);
}

const FORBIDDEN_TERMS = ["高額買取", "高価買取", "最大", "業界最高"];
const DEADLINE_TERMS = ["12/31", "12月31日", "以降は10", "キャンペーン期間"];
const ALL_TERMS = [...FORBIDDEN_TERMS, ...DEADLINE_TERMS];

async function loadText(target) {
  if (/^https?:\/\//.test(target)) {
    const res = await fetch(target);
    return await res.text();
  }
  return readFileSync(target, "utf8");
}

let anyHit = false;
for (const target of targets) {
  const text = await loadText(target);
  for (const term of ALL_TERMS) {
    let idx = text.indexOf(term);
    while (idx !== -1) {
      anyHit = true;
      const snippet = text.slice(Math.max(0, idx - 20), idx + term.length + 20).replace(/\s+/g, " ");
      console.log(`${target}\t${term}\t...${snippet}...`);
      idx = text.indexOf(term, idx + term.length);
    }
  }
}
if (!anyHit) {
  console.log("該当なし（禁止表現・古い期限表現は見つかりませんでした）");
}
