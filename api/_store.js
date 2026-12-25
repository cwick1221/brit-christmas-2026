/** Supabase over its REST API. The table and the function come from supabase.sql. */
const url = () =>
  (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '')
    .trim()
    .replace(/\/+$/, '')
    .replace(/\/rest\/v1$/, '');
const key = () => (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

export const ready = () => Boolean(url() && key());

async function supabase(path, init = {}) {
  const headers = {
    apikey: key(),
    'content-type': 'application/json',
    // The project may list another schema first.
    'accept-profile': 'public',
    'content-profile': 'public',
  };
  // The older service_role keys are JWTs and go here too. The newer sb_secret_ keys must not.
  if (key().startsWith('eyJ')) headers.authorization = `Bearer ${key()}`;
  const res = await fetch(`${url()}/rest/v1/${path}`, { ...init, headers, signal: AbortSignal.timeout(8000) });
  const text = await res.text();
  if (!res.ok) {
    throw Object.assign(new Error(`supabase: ${res.status} ${text.slice(0, 300)}`), { status: res.status, body: text });
  }
  return JSON.parse(text);
}

/** 1 when kept, 0 when a newer copy is already there, -1 when the log is full. */
export const saveRun = (run) =>
  supabase('rpc/escape_save_run', { method: 'POST', body: JSON.stringify({ data: run }) });

export const allRuns = async () => (await supabase('escape_runs?select=run')).map((row) => row.run);

/** What to fix, in words. Only the page behind LOG_KEY shows this. */
export const whatWentWrong = ({ status, body = '' }) => {
  if (/PGRST002|PGRST106/.test(body)) {
    return 'Supabase answered, but its Data API is off, leaves out the public schema, or is still starting. Wait a minute and refresh. If it is off, use another project: switching it on can expose this one’s other tables.';
  }
  if (status === 404 && /PGRST20[25]|42P01|42883/.test(body)) {
    return 'Supabase answered, but the table isn’t there. Run supabase.sql in its SQL Editor, in the project SUPABASE_URL points to.';
  }
  if (status === 401 || status === 403) {
    return 'Supabase refused the key. SUPABASE_SECRET_KEY has to be the secret key, not the publishable one, from the same project as SUPABASE_URL.';
  }
  return 'Supabase didn’t answer. Check that SUPABASE_URL looks like https://abcdefgh.supabase.co, and that the project isn’t paused.';
};

export const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
