# ShopDemo セットアップ手順

**このアプリは外部のデータベースを使いません。** データは受講者のブラウザの中
（localStorage）に持ち、Supabase宛てのHTTP通信は `src/lib/local/backend.ts` が
ブラウザ内で受け止めて同じ形の応答を返します。詳しくは `src/lib/local/README.md`。

そのため Supabase のプロジェクト作成・スキーマ投入・ユーザー作成・環境変数の設定は
**いずれも不要**です。`src/lib/supabase.ts` のプレースホルダ
（`https://placeholder.supabase.co`）がそのまま使われます。

## 1. ローカル開発

```bash
npm install
npm run dev
```

## 2. デプロイ（Cloud Run）

```bash
gcloud run deploy shopdemo \
  --source . \
  --project widsley-skillcheck \
  --region asia-northeast1 \
  --allow-unauthenticated \
  --port 8080 --memory 512Mi --min-instances 0 --max-instances 4
```

`Dockerfile` が standalone 出力を使って `server.js` を動かします。
**環境変数は渡しません**（渡しても意味がありません。通信はブラウザ内で止まります）。

Cloud Build の自動トリガは**あえて作っていません**。ShopDemoの更新は研修サイクルごとに
数えるほどしかなく、個人アカウントのGitHubリポジトリにCloud Buildの接続を足すより、
上のコマンドを1回叩くほうが単純だからです。

## 3. 研修リセット

受講者のブラウザで、DevToolsのコンソールに `shopdemoReset()` と打つと初期状態に戻ります
（画面にボタンは出していません）。ブラウザ・プロファイルごとに別々のデータなので、
ある受講者のリセットが他の受講者に影響することはありません。

`npm run reset` と `scripts/reset.ts` は、**Supabaseを使っていた頃の名残**です。
いまのアプリからは使いません。

## 研修用アカウント

| ロール | メール | パスワード |
|--------|--------|-----------|
| 管理者 | admin@shopdemo.com | shopdemo2026 |
| 一般 | user@shopdemo.com | shopdemo2026 |

## 旧構成（Supabase）について

2026-12 まではSupabaseをバックエンドに使っていました。移行の経緯と、
移行後も19件のバグがそのまま再現することの検証結果は、ai-team 側の
`teams/education/specs/shopdemo_migration_inventory.md` にあります。
