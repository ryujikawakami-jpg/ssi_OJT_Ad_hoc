/**
 * ブラウザ内データストア。
 *
 * ShopDemo は Supabase を使うのをやめ、データを各ブラウザの localStorage に持つ。
 * 外部のDBサーバーが無いので「数日放置したら落ちている」が起きない。
 *
 * 置き換えるのは**データの置き場所だけ**で、画面の挙動（仕込んだ不具合19件を含む）は
 * 一切変えない。RLSで成立していた制御は backend.ts 側で同じ結果になるよう実装している。
 */
import { SEED } from "./seedData";

const KEY = "shopdemo-local-db";
const VERSION = 1;

export type Row = Record<string, unknown>;

export interface Db {
  v: number;
  products: Row[];
  orders: Row[];
  coupons: Row[];
  profiles: Row[];
  /**
   * ログイン用のアカウント。本家の `auth.users` にあたる。
   * `profiles` とは別物で、マイページでプロフィールのメールアドレスを書き換えても
   * ログインに使うアドレスは変わらない（本番のSupabaseでも同じ挙動）。
   */
  auth: AuthUser[];
  /** ユーザーIDごとのパスワードハッシュ。マイページのパスワード変更で書き換わる */
  passwords: Record<string, string>;
}

/** ログイン用アカウント1件。 */
export interface AuthUser {
  id: string;
  email: string;
  role: string;
}

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

export async function sha256(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function freshDb(): Promise<Db> {
  const passwords: Record<string, string> = {};
  for (const p of SEED.profiles) {
    passwords[p.id] = await sha256(`${p.email}:${SEED.password}`);
  }
  return {
    v: VERSION,
    auth: SEED.profiles.map((p) => ({ id: p.id, email: p.email, role: p.role })),
    products: clone(SEED.products as unknown as Row[]),
    orders: clone(SEED.orders as unknown as Row[]),
    coupons: clone(SEED.coupons as unknown as Row[]),
    profiles: clone(SEED.profiles as unknown as Row[]),
    passwords,
  };
}

/**
 * localStorage が読めない環境（プライベートウィンドウ等）でだけ使う保険。
 * 通常は毎回 localStorage を読む。**メモリにキャッシュしない。**
 * タブを2枚開いて別々に操作されたとき、古い内容で上書きして
 * もう一方の注文を消してしまうため（受講者が普通にやる操作）。
 */
let fallback: Db | null = null;

export async function getDb(): Promise<Db> {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Db;
      if (parsed && parsed.v === VERSION) return parsed;
    }
  } catch {
    if (fallback) return fallback;
  }
  const db = await freshDb();
  saveDb(db);
  return db;
}

export function saveDb(db: Db): void {
  fallback = db;
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch {
    // 容量超過などでも画面は動かす（この読み込み中だけメモリ上で保持される）
  }
}

/** 初期状態に戻す。旧 `npm run reset` の置き換え。 */
export async function resetDb(): Promise<void> {
  fallback = null;
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* noop */
  }
  const db = await freshDb();
  saveDb(db);
}

