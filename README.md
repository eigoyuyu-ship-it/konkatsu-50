# 50代からの婚活メモ（konkatsu-50）

50代以上の婚活・再婚活を、料金・手順・安全の3点から整理するCloudflare Pagesサイト（Astro静的サイト）。

- 想定URL：https://konkatsu-50.pages.dev
- 企画正本：~/workspace/proactivity/konkatsu_proposal_20261203.md（J-15）
- 記事ブリーフ：docs/briefs/（K-01〜K-10、キーワードプランナー実測と独自性4点チェック入り）
- 出口：naco-do（felmat・提携済み。現時点は公式サイトへのリンクで設置し、発行リンク確認後に差し替え）。エン婚活エージェント（A8）は10本到達後に申請
- 判定基準：30日で表示、60日でクリック10件、90日で成果1件。未達なら凍結を提案

## 開発

```bash
npm install
npm run build
npm run preview
```

公開は「GitHubへpush → Cloudflare Pagesが自動ビルド・公開」。
Cloudflareプロジェクト作成手順は docs/CLOUDFLARE_SETUP.md。
