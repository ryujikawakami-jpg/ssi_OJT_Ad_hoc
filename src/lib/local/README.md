# ブラウザ内データストア

ShopDemo から Supabase を外し、データを**各ブラウザの localStorage** に持たせるための層。
DBサーバーが無いので「しばらく空けたら落ちていた」が起きない。

## 画面側のコードは変えていない

差分は `src/components/Providers.tsx` の import 1行だけ。
`src/lib/supabase.ts` も、`products/page.tsx` と `login/page.tsx` の `fetch` 直叩きもそのまま。
`backend.ts` が `window.fetch` を包み、`/rest/v1/` と `/auth/v1/` 宛てだけを横取りして
ブラウザ内で応答を作る。ホスト名では判定していないので、環境変数がどこを向いていても
**外には一切出ない**。

`NEXT_PUBLIC_SUPABASE_URL` は引き続き必要（`login/page.tsx` が
`new URL(...)` でセッションの保存キーを作るため）。中身はどこにも繋がらない値でよい。

## 中身

| ファイル | 役割 |
|---|---|
| `seedData.ts` | 初期データ。自動生成。手で直さない |
| `db.ts` | localStorage への読み書きとリセット |
| `backend.ts` | PostgREST と GoTrue の応答を作る。RLS相当の制御もここ |

`seedData.ts` の生成元は ai-team の `teams/education/specs/gen_shopdemo_seed.py`。
出どころは `supabase/seed.sql`（商品36・注文49・クーポン2）、
`scripts/reset.ts` の `ORIGINAL_STOCK`（在庫の基準値）、
商品の id と並び順だけ本番Supabaseの実値。

## 触るときの注意

- **`backend.ts` の `readable()` にある orders の素通しは意図的**。所有者チェックを足すと
  仕込んだ不具合が1つ消える。
- products の select を公開ステータスで絞るのも意図的。外すと下書き・入荷待が
  一般ユーザーに見えてしまう（これは不具合ではない）。
- products / orders の update を管理者だけにしているのも意図的。外すと
  「管理画面は見えるが操作はできない」が崩れる。

## リセット

DevTools のコンソールで `shopdemoReset()`。初期状態に戻って再読み込みされる。
画面にはボタンもリンクも出していない（受講者が踏まないように）。
ブラウザごと・プロファイルごとに独立しているので、受講者どうしでデータは混ざらない。
