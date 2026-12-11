/**
 * 読み込まれた時点で fetch の差し替えを済ませる。
 * 画面のコードより先に走らせたいので、副作用としてここで呼ぶ。
 */
import { installLocalBackend } from "./backend";
import { resetDb } from "./db";

installLocalBackend();

if (typeof window !== "undefined") {
  // トレーナー用のリセット。旧 `npm run reset`（Supabaseのサービスキーが要った）の置き換え。
  // 画面には出さない。DevToolsのコンソールで shopdemoReset() と打つと初期状態に戻る。
  // 受講者が偶然踏まないように、リンクもボタンも作らない。
  (window as unknown as Record<string, unknown>).shopdemoReset = async () => {
    await resetDb();
    location.reload();
  };
}

export {};
