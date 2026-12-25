/**
 * A small Supabase: real Postgres with supabase.sql loaded, real PostgREST, and a front that swaps
 * API keys for roles the way Supabase's does. Needs POSTGREST (its path) and the usual PG* variables.
 */
import { execFileSync, spawn } from 'node:child_process';
import { createHmac } from 'node:crypto';
import http from 'node:http';

const JWT_SECRET = 'a-secret-that-only-these-tests-ever-use';
const b64 = (v) => Buffer.from(JSON.stringify(v)).toString('base64url');
const jwt = (role) => {
  const body = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ role })}`;
  return `${body}.${createHmac('sha256', JWT_SECRET).update(body).digest('base64url')}`;
};

export const SECRET = 'sb_secret_test';
export const PUBLISHABLE = 'sb_publishable_test';
export const LEGACY = jwt('service_role');
const ROLES = { [SECRET]: LEGACY, [PUBLISHABLE]: jwt('anon') };

export const sql = (text) =>
  execFileSync('psql', ['-qAtX', '-v', 'ON_ERROR_STOP=1'], { input: text, encoding: 'utf8', stdio: 'pipe' }).trim();
export const rows = () => JSON.parse(sql(`select coalesce(json_agg(run), '[]') from public.escape_runs`));
export const clear = () => sql('delete from public.escape_runs');
export const install = () => execFileSync('psql', ['-qX', '-v', 'ON_ERROR_STOP=1', '-f', 'supabase.sql'], { stdio: 'pipe' });

/** Starts it on a port, without the table when asked. */
export async function start(at, { empty = false } = {}) {
  sql(`
    do $$ declare r text; begin
      foreach r in array array['anon', 'authenticated', 'service_role'] loop
        if not exists (select 1 from pg_roles where rolname = r) then execute 'create role ' || r; end if;
      end loop;
    end $$;
    alter role service_role bypassrls;
    create schema if not exists other;
    grant usage on schema public to anon, authenticated, service_role;
    -- The older Supabase default, which hands new tables to everyone. supabase.sql has to undo it.
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
    drop table if exists public.escape_runs;
    drop function if exists public.escape_save_run(jsonb);`);
  if (!empty) install();

  const inner = at + 1000;
  const child = spawn(process.env.POSTGREST || 'postgrest', [], {
    stdio: ['ignore', 'ignore', process.env.DEBUG ? 'inherit' : 'ignore'],
    env: {
      ...process.env,
      PGRST_DB_URI: 'postgresql://',
      PGRST_DB_SCHEMAS: 'other, public',
      PGRST_DB_ANON_ROLE: 'anon',
      PGRST_JWT_SECRET: JWT_SECRET,
      PGRST_SERVER_PORT: String(inner),
    },
  });
  child.on('error', (err) => {
    throw err;
  });
  process.on('exit', () => child.kill());
  for (let i = 0; ; i++) {
    const up = await fetch(`http://127.0.0.1:${inner}/`).then((r) => r.status < 500, () => false);
    if (up) break;
    if (i > 100) throw new Error('PostgREST did not start');
    await new Promise((done) => setTimeout(done, 100));
  }

  return http
    .createServer(async (req, res) => {
      const { apikey, authorization, ...rest } = req.headers;
      const refuse = (why) => void res.writeHead(401).end(JSON.stringify({ message: why }));
      if (!req.url.startsWith('/rest/v1/')) return void res.writeHead(404).end('{}');
      const role = apikey === LEGACY ? authorization?.replace('Bearer ', '') : ROLES[apikey];
      if (apikey !== LEGACY && !role) return refuse('Invalid API key');
      if (apikey !== LEGACY && authorization) return refuse('Invalid JWT');
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const out = await fetch(`http://127.0.0.1:${inner}${req.url.slice(8)}`, {
        method: req.method,
        headers: {
          'content-type': 'application/json',
          'accept-profile': rest['accept-profile'] || '',
          'content-profile': rest['content-profile'] || '',
          ...(role && { authorization: `Bearer ${role}` }),
        },
        body: chunks.length ? Buffer.concat(chunks) : undefined,
      });
      res.writeHead(out.status, { 'content-type': 'application/json' }).end(await out.text());
    })
    .listen(at);
}
