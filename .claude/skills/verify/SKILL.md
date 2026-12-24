---
name: verify
description: コードを変えたあと、lint・build・起動確認・禁止表現/古い期限・特典金額の整合・レスポンシブ・フォームの手元API確認・計測用目印の有無・git statusをまとめて確認し、結果を表で報告する。ユーザーの目視確認や公開の代わりにはならない。コードは直さない（直すのは呼び出し元）。
argument-hint: "[今回変更したページのパス（スペース区切り、例: / /application）。省略時はトップのみを対象にする]"
---

# verify（動作確認スキル）

このスキルは**確認して結果を返すだけ**。ファイルは一切変更しない。
確認中に不具合が見つかったら、このスキルの外（呼び出し元の作業）に戻って直す。
**同じ不具合の修正は2回まで。3回目は止めて報告する。**

対象ページ: $ARGUMENTS （省略時は `/` のみ）

結果は必ず次の表で報告し、最後に次の一文を書く：
**「verify の合格は、公開・買取条件・価格・個人情報・ログイン/権限・削除の本人確認の代わりにはならない」**

| 確認 | 結果（合格／不合格／未確認／対象外） | 証拠（コマンドと結果行、スクショのパス、試した操作） |
|---|---|---|

---

## 手順

### 1. lint・build
```
npm run lint
npm run build
```
どちらかが失敗したら、ここで止めて報告する（以降の手順には進まない）。

### 2. 手元サーバーを起動して全ページ確認
空いているポートを選ぶ（3100を優先、使用中なら3101, 3102…の順に試す）。
```
# 使用中ポートの確認例
netstat -ano | grep ":3100" | grep LISTENING
PORT=3100 npm run start -- -p 3100 > verify-server.log 2>&1 &
```
起動後、`.claude/skills/verify/check-pages.mjs` を使い、`src/app` 以下の全page.jsページ＋`/robots.txt`・`/sitemap.xml`が200、存在しないURLが404であることを確認する。
```
node .claude/skills/verify/check-pages.mjs http://localhost:3100
```
確認が終わったらサーバーを止める（`netstat`でPIDを探し`taskkill //PID <pid> //F`。`taskkill //F //IM node.exe`のような無差別killはしない）。
`verify-server.log`は確認用の一時ファイルなので、確認後に削除する。

### 3. 禁止表現・古い期限
手順2のサーバーが動いている間（または再度短時間だけ起動して）、対象ページ（$ARGUMENTS、省略時は`/`）と`/`（トップ）のURLを`check-forbidden-text.mjs`に直接渡して確認する（一時ファイルは作らない）。
```
node .claude/skills/verify/check-forbidden-text.mjs http://localhost:3100/ http://localhost:3100/<対象ページ...>
```
検索語：
- 禁止: 高額買取／高価買取／最大／業界最高
- 古い期限: 12/31／12月31日／以降は10／キャンペーン期間

ヒットしたら、前後の文脈を見て判断する。「段ボール最大5箱」のような買取価格と無関係な文脈は**対象外**として結果表に記録する（直さない）。買取価格・特典を誇張・古い期限を示す文脈なら**不合格**とし、元の作業に戻って直す。

### 4. 特典・金額の整合（金額を触った変更のときだけ。それ以外は「対象外」）
`src/data/site.js`の該当する値（`firstTimeBonusTiers`／`minimumGuarantee`／`boxBonus`／`payoutOptions`／`bonusTiers`／`priceTiers`など）をgrepで確認し、対象ページの表示（手順2・3で取得したHTML、またはソース上の変数参照）と金額・本数条件が一致するかを目で確認する。
```
grep -n "firstTimeBonusTiers\|minimumGuarantee\|boxBonus\|payoutOptions\|bonusTiers\|priceTiers" src/data/site.js
```
一致しなければ不合格。金額を触っていない変更の回は「対象外」と書く。

### 5. レスポンシブ（375px・1280px）
ブラウザ操作の手段があるか確認してから進める。
```
# 利用可能なら、ツール一覧でブラウザ系ツール（Claude in Chrome／内蔵ブラウザ等）を確認する
```
手段が見つかった場合のみ、対象ページを375px幅・1280px幅で開き、横はみ出し・重なりがないかスクリーンショットで確認する（スクショは一時フォルダに保存し、パスを証拠に書く）。
**手段が見つからない場合は「未確認」と書く。パッケージを新規に入れて解決しない。**

### 6. フォーム（/application /recycle /shipping-confirm を変更したときだけ。それ以外は「対象外」）
ページ自体が200で開けることは手順2で確認済み。手元API（手順2で起動したサーバー）に対し、空・不正なデータでPOSTし、4xxが返ることを確認する（本番には送らない。実メール送信はしない）。
```
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:3100/api/application
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:3100/api/recycle
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:3100/api/shipping-confirm
```
画面上の入力エラー表示（クライアント側バリデーション）やTurnstile通過後の送信は、ブラウザ操作の手段がなければ**「未確認」**と書く。

### 7. 計測用の目印（cta_location等）
今回の変更差分（コミット前の`git diff`、または直前のコミット）に対し、削除された`cta_location=`等の目印がないか確認する。
```
git diff -- <変更したファイル> | grep -n "^-.*cta_location"
```
該当行が出て、かつ`+`側（新しい行）に同じ値がなければ不合格。変更がない回・該当箇所がない回は「対象外」。

### 8. git status
```
git status --short
```
今回「変えたつもり」のファイル以外に変更がないか確認する。`AGENTS.md`の`M`は既存の自動差分なので無視してよい。意図しない変更があれば不合格として報告する（verify自身は何も変更しない）。

---

## 注意
- このスキルは確認のみ。コミット・push・公開はしない（それらは呼び出し元の作業・承認を経て行う）。
- 本番（dvd.pb-kaitori.com）のフォーム・APIには送信しない。
- `.env*`は開かない。
- `npm install`やパッケージ追加はしない。
