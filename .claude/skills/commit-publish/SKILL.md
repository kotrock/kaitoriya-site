---
name: commit-publish
description: 承認済みの変更をファイル名指定でコミットし、security-review のあとユーザーの承認を得て main に push し、本番を確認する。ユーザーが /commit-publish と打ったときだけ使う。
disable-model-invocation: true
argument-hint: コミットするファイル（スペース区切り） -- コミットメッセージ
---
# コミットと公開（高買屋サイト）

対象: $ARGUMENTS

ユーザーが「コミットOK」と言った変更にだけ使う。途中で1つでも合わなければ、そこで止めて報告する。

1. `git status --short` と `git diff --stat`。変更が指定ファイルだけか確認（AGENTS.md の差分は無視して触らない）。指定外の変更があれば止めて一覧を報告
2. `npm run lint` と `npm run build`。失敗したら止める
3. /code-review（今回の差分）。直すべき指摘があればコミットせず止める
4. `git add <指定ファイル>`（ファイル名指定）
5. `git commit -m "<メッセージ>"`。クレジット行は付けない
6. /security-review。各指摘を「修正」か「誤検知＋理由」で決着。修正が必要なら push せず止める
7. ここで止めて「push（本番公開）してよいですか」と聞く。ユーザーの「OK」が出るまで push しない
8. `git push origin main`（--force 禁止）
9. 自動デプロイ後、本番の `/` `/application` `/recycle` `/shipping-confirm` が 200 か curl で確認（フォーム送信・APIへのPOSTはしない）

## 報告（10行以内）
実施したこと／決定事項と理由／変更ファイル／未完了／他部署への影響。
証拠: code-review と security-review の件数と決着、コミットID、`git show --stat HEAD`、lint・build の結果行、push の結果行、本番4ページのHTTPコード。秘密値は出さない。
