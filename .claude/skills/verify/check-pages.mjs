// verify スキル用の補助スクリプト。Node標準機能のみ（追加パッケージなし）。
// 使い方: node check-pages.mjs <ベースURL>
// 例: node check-pages.mjs http://localhost:3100
//
// src/app 以下の page.js から存在するページURLの一覧を作り、
// 各URLに手元サーバーへアクセスして200か確認する。あわせて、
// 存在しないURLに404が返ることも確認する。
import { readdirSync, statSync } from "node:fs";
import path from "node:path";

const baseUrl = process.argv[2];
if (!baseUrl) {
  console.error("使い方: node check-pages.mjs <ベースURL>");
  process.exit(1);
}

const appDir = path.join(import.meta.dirname, "..", "..", "..", "src", "app");

function findPageRoutes(dir, prefix = "") {
  const routes = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      // route group（括弧付きフォルダ）はURLに現れないため除外。
      if (entry.startsWith("(") && entry.endsWith(")")) {
        routes.push(...findPageRoutes(full, prefix));
        continue;
      }
      // 動的セグメント（[xxx]）は実データが必要なため、このスクリプトでは対象外。
      if (entry.startsWith("[")) continue;
      if (entry === "api") continue;
      routes.push(...findPageRoutes(full, `${prefix}/${entry}`));
    } else if (entry === "page.js" || entry === "page.jsx" || entry === "page.tsx") {
      routes.push(prefix === "" ? "/" : prefix);
    }
  }
  return routes;
}

const routes = findPageRoutes(appDir).sort();
// 静的ファイル生成ルート（page.jsではないがURLとして存在するもの）。
const extraRoutes = ["/robots.txt", "/sitemap.xml"];
const notFoundProbe = "/__verify-skill-404-probe__";

async function checkUrl(url) {
  try {
    const res = await fetch(url, { redirect: "manual" });
    return res.status;
  } catch (err) {
    return `ERROR: ${err.message}`;
  }
}

const results = [];
for (const route of [...routes, ...extraRoutes]) {
  const status = await checkUrl(baseUrl + route);
  results.push({ route, status, expect: 200 });
}
const notFoundStatus = await checkUrl(baseUrl + notFoundProbe);
results.push({ route: notFoundProbe, status: notFoundStatus, expect: 404 });

let allOk = true;
for (const r of results) {
  const ok = r.status === r.expect;
  if (!ok) allOk = false;
  console.log(`${ok ? "OK" : "NG"}\t${r.status}\t${r.route}`);
}
console.log(allOk ? "\n結果: 全件合格" : "\n結果: 不合格あり");
process.exit(allOk ? 0 : 1);
