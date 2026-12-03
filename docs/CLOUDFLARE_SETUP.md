# Cloudflare Pages 接続手順

サイト：50代からの婚活メモ（想定URL：https://konkatsu-50.pages.dev）
リポジトリ：eigoyuyu-ship-it/konkatsu-50

コード・リポジトリ・ビルド設定はすべて準備済みで、残っているのは
CloudflareダッシュボードでのPagesプロジェクト作成（GitHub連携）だけです。
GitHub連携は既存サイトのときに全リポジトリ許可で接続済みのため、プロジェクト作成のみで完了します。
デバイスブラウザの共有ルールにより、プロジェクト作成はメイン側のセッションで実施します。

## 手順（所要 約3分）

1. Cloudflareダッシュボード（https://dash.cloudflare.com/）にサインインする（ut98777のGoogleアカウント）。
2. Workers & Pages → Create application → Pages → Connect to Git で、リポジトリ `konkatsu-50` を選ぶ。
3. ビルド設定：

   | 項目 | 値 |
   | --- | --- |
   | Project name | `konkatsu-50` |
   | Production branch | `main` |
   | Framework preset | `Astro` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Environment variable | `NODE_VERSION` = `22` |

4. Save and Deploy を押す。1〜3分で初回デプロイが終わり、`https://konkatsu-50.pages.dev` で公開されます。

## デプロイ後にMuse側でやること

- 公開URLが想定と異なる場合は、`astro.config.mjs` の `site` と `public/robots.txt` のURLを実URLに差し替えてpush
- GA4の測定IDを設定（AIチャネル区分を最初から入れる）し、Search Console（ut98777）とBing Webmaster Toolsへ登録
- 初期10本到達済みのため、A8でエン婚活エージェント等の提携申請をこのサイト名義で進める（申請はメイン側の承認範囲の確認後に実施）
