/**
 * Supabase（PostgREST + GoTrue）宛のHTTPを、ブラウザ内で受けて返す層。
 *
 * なぜ fetch を差し替えるのか:
 *   画面側のコードを1行も変えないため。`src/lib/supabase.ts` の supabase-js はそのまま、
 *   `products/page.tsx` と `login/page.tsx` の fetch 直叩きもそのまま動く。
 *   仕込んである不具合19件が載っているファイルに差分を出さないことが最優先。
 *
 * ここで再現しているもの:
 *   - PostgREST の `?col=eq.値` `order=col.desc` `limit=n`、`.single()` の 406/PGRST116
 *   - GoTrue の `token?grant_type=password` / `logout` / `user`
 *   - RLS。**バグ12（注文詳細の他人閲覧）は仕様どおり素通しにする。所有者チェックを足さないこと。**
 *   - `decrement_stock` の `greatest(stock - qty, 0)` と、UPDATE時の `updated_at` トリガ
 */
import { getDb, saveDb, sha256, type Db, type Row } from "./db";

const LATENCY_MS = 90; // 通信していた頃の体感に合わせる（即時だと画面のちらつき方が変わる）

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/* ------------------------------------------------------------------ JWT */

const b64url = (s: string) =>
  btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const unb64url = (s: string) =>
  decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/")))); // eslint-disable-line

const TOKEN_TTL = 60 * 60 * 24 * 365; // 1年。演習中にセッションが切れないように

interface Claims {
  sub: string;
  email: string;
  app_role: string;
  exp: number;
}

function mintToken(c: Omit<Claims, "exp">): string {
  const payload: Claims = { ...c, exp: Math.floor(Date.now() / 1000) + TOKEN_TTL };
  return `${b64url(JSON.stringify({ alg: "none", typ: "JWT" }))}.${b64url(JSON.stringify(payload))}.`;
}

function readToken(token: string | null): Claims | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const c = JSON.parse(unb64url(parts[1])) as Claims;
    if (!c.sub || typeof c.exp !== "number" || c.exp * 1000 < Date.now()) return null;
    return c;
  } catch {
    return null;
  }
}

/** 呼び出し元が誰か。anon key だけのリクエストは未ログイン扱い。 */
interface Caller {
  id: string | null;
  role: string | null;
  isAdmin: boolean;
  signedIn: boolean;
}

function caller(headers: Headers): Caller {
  const auth = headers.get("authorization");
  const c = readToken(auth?.toLowerCase().startsWith("bearer ") ? auth.slice(7) : null);
  return {
    id: c?.sub ?? null,
    role: c?.app_role ?? null,
    isAdmin: c?.app_role === "admin",
    signedIn: !!c,
  };
}

function userObject(id: string, email: string) {
  const now = new Date().toISOString();
  return {
    id,
    aud: "authenticated",
    role: "authenticated",
    email,
    email_confirmed_at: now,
    phone: "",
    confirmed_at: now,
    last_sign_in_at: now,
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: { email, email_verified: true },
    identities: [],
    created_at: now,
    updated_at: now,
  };
}

/* ------------------------------------------------------- レスポンスの型 */

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(body === null ? null : JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...extra },
  });

/** `.single()` が0行だったときに PostgREST が返すもの。supabase-js はこれを error にする。 */
const notASingleRow = () =>
  json(
    {
      code: "PGRST116",
      details: "The result contains 0 rows",
      hint: null,
      message: "JSON object requested, multiple (or no) rows returned",
    },
    406
  );

/* --------------------------------------------------------------- GoTrue */

async function auth(path: string, url: URL, init: RequestInit | undefined): Promise<Response> {
  const db = await getDb();
  const body = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {};
  const method = (init?.method ?? "GET").toUpperCase();

  if (path === "/auth/v1/token") {
    const grant = url.searchParams.get("grant_type");

    if (grant === "password") {
      const email = String(body.email ?? "").trim().toLowerCase();
      const password = String(body.password ?? "");
      const account = db.auth.find((u) => u.email.toLowerCase() === email);
      const hash = await sha256(`${account?.email ?? email}:${password}`);
      if (!account || db.passwords[account.id] !== hash) {
        // 本番のGoTrueが返すものと同じ。パスワード空欄（バグ4）もここに落ちる
        return json({ code: 400, error_code: "invalid_credentials", msg: "Invalid login credentials" }, 400);
      }
      const token = mintToken({ sub: account.id, email: account.email, app_role: account.role });
      return json({
        access_token: token,
        token_type: "bearer",
        expires_in: TOKEN_TTL,
        expires_at: Math.floor(Date.now() / 1000) + TOKEN_TTL,
        refresh_token: `local-${account.id}`,
        user: userObject(account.id, account.email),
      });
    }

    if (grant === "refresh_token") {
      const id = String(body.refresh_token ?? "").replace(/^local-/, "");
      const account = db.auth.find((u) => u.id === id);
      if (!account) return json({ code: 400, error_code: "invalid_grant", msg: "Invalid Refresh Token" }, 400);
      const token = mintToken({ sub: account.id, email: account.email, app_role: account.role });
      return json({
        access_token: token,
        token_type: "bearer",
        expires_in: TOKEN_TTL,
        expires_at: Math.floor(Date.now() / 1000) + TOKEN_TTL,
        refresh_token: `local-${account.id}`,
        user: userObject(account.id, account.email),
      });
    }

    return json({ code: 400, error_code: "unsupported_grant_type", msg: `Unsupported grant_type` }, 400);
  }

  if (path === "/auth/v1/logout") return new Response(null, { status: 204 });

  if (path === "/auth/v1/user") {
    const me = caller(new Headers(init?.headers));
    if (!me.id) return json({ code: 401, error_code: "no_authorization", msg: "Invalid claim: missing sub claim" }, 401);
    const account = db.auth.find((u) => u.id === me.id);
    if (!account) return json({ code: 404, msg: "User not found" }, 404);

    if (method === "PUT") {
      // マイページのパスワード変更。新旧一致の検証はしない（バグ8はそのまま）
      if (typeof body.password === "string" && body.password.length > 0) {
        db.passwords[account.id] = await sha256(`${account.email}:${body.password}`);
        saveDb(db);
      }
    }
    return json(userObject(account.id, account.email));
  }

  if (path === "/auth/v1/settings") {
    return json({ external: {}, disable_signup: true, mailer_autoconfirm: true, autoconfirm: true });
  }

  return json({ code: 404, msg: `Not found: ${path}` }, 404);
}

/* ------------------------------------------------------------ PostgREST */

/** `?col=eq.値` を取り出す。PostgREST の演算子はこのアプリでは eq しか使っていない。 */
function filters(url: URL): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  url.searchParams.forEach((v, k) => {
    if (["select", "order", "limit", "offset", "columns", "on_conflict"].includes(k)) return;
    if (v.startsWith("eq.")) out.push([k, v.slice(3)]);
  });
  return out;
}

const matches = (row: Row, fs: Array<[string, string]>) =>
  fs.every(([col, want]) => String(row[col] ?? "") === want);

function sortRows(rows: Row[], order: string | null): Row[] {
  if (!order) return rows;
  const [col, ...mods] = order.split(".");
  const desc = mods.includes("desc");
  return [...rows].sort((a, b) => {
    const x = a[col] as string | number;
    const y = b[col] as string | number;
    if (x === y) return 0;
    return (x > y ? 1 : -1) * (desc ? -1 : 1);
  });
}

/**
 * RLS の select。**この表のとおりに返すこと。**
 * orders を素通しにしているのは仕込んだ不具合（他人の注文詳細が見える）。直さない。
 */
function readable(table: string, rows: Row[], me: Caller): Row[] {
  switch (table) {
    case "products":
      return me.isAdmin ? rows : rows.filter((r) => r.status === "公開");
    case "orders":
      // BUG（意図的・配布資料の12番）: ログインさえしていれば他人の注文も読める。
      // `user_id === me.id` の絞り込みを足すと不具合が消えるので足さない。
      return me.signedIn ? rows : [];
    case "coupons":
      return me.signedIn ? rows.filter((r) => r.active === true) : [];
    case "profiles":
      return me.isAdmin ? rows : rows.filter((r) => r.id === me.id);
    default:
      return [];
  }
}

/**
 * RLS の insert。はじかれたら黙って落とす（本家のRLSと同じで、エラーにはならない）。
 * orders の insert だけは「自分名義なら可」。
 */
function insertable(table: string, row: Row, me: Caller): boolean {
  switch (table) {
    case "products":
      return me.isAdmin;
    case "orders":
      return me.isAdmin || row.user_id === me.id;
    case "profiles":
      return me.isAdmin || row.id === me.id;
    default:
      return false;
  }
}

/**
 * RLS の update/delete。はじかれたら「0行更新」で返す。
 *
 * **orders の update を管理者だけにしているのは意図的。**
 * 一般ユーザーは自分の注文であってもステータスを書き換えられない。
 * ここを `row.user_id === me.id` でも通すようにすると、/admin/orders を直打ちした
 * 一般ユーザーが自分の注文を操作できてしまい、バグ13の「閲覧はできるが操作はできない」が崩れる。
 */
function updatable(table: string, row: Row, me: Caller): boolean {
  switch (table) {
    case "products":
    case "orders":
      return me.isAdmin;
    case "profiles":
      return me.isAdmin || row.id === me.id;
    default:
      return false;
  }
}

/** PostgREST の timestamptz 出力に合わせる（UTC・末尾は `+00:00`、`Z` ではない）。 */
const stamp = () => new Date().toISOString().replace("Z", "+00:00");

function touch(table: string, row: Row): void {
  // set_updated_at() トリガ相当。管理画面の商品一覧が updated_at の降順なので外せない
  if (table === "products" || table === "profiles") row.updated_at = stamp();
}

async function rest(path: string, url: URL, init: RequestInit | undefined): Promise<Response> {
  const db = await getDb();
  const headers = new Headers(init?.headers);
  const me = caller(headers);
  const method = (init?.method ?? "GET").toUpperCase();
  const wantsOne = (headers.get("accept") ?? "").includes("vnd.pgrst.object");
  const prefer = headers.get("prefer") ?? "";

  /* ---- RPC ---- */
  if (path.startsWith("/rest/v1/rpc/")) {
    const fn = path.slice("/rest/v1/rpc/".length);
    const args = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {};
    if (fn === "decrement_stock") {
      const target = db.products.find((p) => p.id === args.p_id);
      if (target) {
        // security definer なのでRLSを通さない。greatest(stock - qty, 0) をそのまま再現する
        target.stock = Math.max(Number(target.stock) - Number(args.qty ?? 0), 0);
        touch("products", target);
        saveDb(db);
      }
      return json(null, 204);
    }
    return json({ code: "PGRST202", message: `Could not find the function public.${fn}` }, 404);
  }

  const table = path.replace("/rest/v1/", "").split("?")[0];
  const store = (db as unknown as Record<string, Row[]>)[table];
  if (!Array.isArray(store)) {
    return json({ code: "42P01", message: `relation "public.${table}" does not exist` }, 404);
  }
  const fs = filters(url);

  /* ---- SELECT ---- */
  if (method === "GET") {
    let rows = readable(table, store, me).filter((r) => matches(r, fs));
    rows = sortRows(rows, url.searchParams.get("order"));
    const limit = url.searchParams.get("limit");
    if (limit) rows = rows.slice(0, Number(limit));
    if (wantsOne) return rows.length === 1 ? json(rows[0]) : notASingleRow();
    return json(rows);
  }

  /* ---- INSERT ---- */
  if (method === "POST") {
    const payload = JSON.parse(String(init?.body ?? "{}")) as Row | Row[];
    const incoming = Array.isArray(payload) ? payload : [payload];
    const inserted: Row[] = [];
    for (const r of incoming) {
      if (!insertable(table, r, me)) continue; // RLS違反。本家も静かに落とす
      const row: Row = { id: crypto.randomUUID(), created_at: stamp(), ...r };
      touch(table, row);
      store.push(row);
      inserted.push(row);
    }
    saveDb(db);
    if (prefer.includes("return=representation")) {
      if (wantsOne) return inserted.length === 1 ? json(inserted[0], 201) : notASingleRow();
      return json(inserted, 201);
    }
    return new Response(null, { status: 201 });
  }

  /* ---- UPDATE ---- */
  if (method === "PATCH") {
    const patch = JSON.parse(String(init?.body ?? "{}")) as Row;
    const updated: Row[] = [];
    for (const row of store) {
      if (!matches(row, fs)) continue;
      if (!updatable(table, row, me)) continue; // 権限が無ければ0行更新。画面にエラーは出ない
      Object.assign(row, patch);
      touch(table, row);
      updated.push(row);
    }
    saveDb(db);
    if (prefer.includes("return=representation")) {
      if (wantsOne) return updated.length === 1 ? json(updated[0]) : notASingleRow();
      return json(updated);
    }
    return new Response(null, { status: 204 });
  }

  /* ---- DELETE ---- */
  if (method === "DELETE") {
    const kept = store.filter((row) => !(matches(row, fs) && updatable(table, row, me)));
    (db as unknown as Record<string, Row[]>)[table] = kept;
    saveDb(db);
    return new Response(null, { status: 204 });
  }

  return json({ message: `Unsupported method ${method}` }, 405);
}

/* ------------------------------------------------------------- 取り付け */

let installed = false;

/**
 * `fetch` を包んで、Supabaseのパス宛てだけ横取りする。
 * ホスト名では判定しない。環境変数がどこを向いていても、外へは一切出ない。
 */
export function installLocalBackend(): void {
  if (installed || typeof window === "undefined") return;
  installed = true;

  const original = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const raw = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (!raw.includes("/rest/v1/") && !raw.includes("/auth/v1/")) {
      return original(input as RequestInfo, init);
    }

    // Request オブジェクトで渡された場合も中身を取り出す（supabase-js は文字列＋initで呼ぶ）
    let opts = init;
    if (input instanceof Request) {
      opts = {
        method: input.method,
        headers: input.headers,
        body: init?.body ?? ((await input.clone().text()) || undefined),
        ...init,
      };
    }

    const url = new URL(raw, window.location.origin);
    // NEXT_PUBLIC_SUPABASE_URL が未設定のままビルドされると、REST直叩きの2箇所
    // （products/page.tsx・login/page.tsx）が `undefined/rest/v1/...` を投げる。
    // 先頭に何が付いていても `/rest/v1/` `/auth/v1/` から先だけを見る。
    // こうしておくと、環境変数がどうなっていても外へ出ないし、404にもならない。
    const marker = url.pathname.includes("/auth/v1/") ? "/auth/v1/" : "/rest/v1/";
    const cut = url.pathname.indexOf(marker);
    const path = cut === -1 ? url.pathname : url.pathname.slice(cut);

    await sleep(LATENCY_MS);
    try {
      return path.startsWith("/auth/v1/") ? await auth(path, url, opts) : await rest(path, url, opts);
    } catch (e) {
      console.error("local backend error", path, e);
      return json({ message: String(e) }, 500);
    }
  };
}
