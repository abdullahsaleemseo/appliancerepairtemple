#!/usr/bin/env node
/**
 * Read-only Google Search Console report using a service account.
 *
 * The key is never stored in the repo. Put the service account JSON (raw or base64) in the
 * GSC_SA_KEY_JSON environment variable, then run:
 *
 *   NODE_USE_ENV_PROXY=1 node scripts/gsc-report.mjs [days=90] [rowLimit=250]
 *
 * NODE_USE_ENV_PROXY=1 lets Node's fetch use the cloud session's HTTPS proxy (Node 22.21+).
 *
 * Prints the verified sites the account can see, then top queries, top pages and page+query
 * pairs for the property, as JSON on stdout. Uses only Node built-ins.
 */
import { createSign } from 'node:crypto';

const raw = process.env.GSC_SA_KEY_JSON;
if (!raw) {
  console.error('GSC_SA_KEY_JSON is not set.');
  process.exit(1);
}
const key = JSON.parse(raw.trim().startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8'));
const days = Number(process.argv[2] ?? 90);
const rowLimit = Number(process.argv[3] ?? 250);

const b64url = (v) => Buffer.from(typeof v === 'string' ? v : JSON.stringify(v)).toString('base64url');

async function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64url({ alg: 'RS256', typ: 'JWT' });
  const claim = b64url({
    iss: key.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  });
  const signer = createSign('RSA-SHA256');
  signer.update(`${head}.${claim}`);
  const jwt = `${head}.${claim}.${signer.sign(key.private_key).toString('base64url')}`;
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
  });
  const j = await res.json();
  if (!j.access_token) throw new Error(`token error: ${JSON.stringify(j)}`);
  return j.access_token;
}

const iso = (d) => d.toISOString().slice(0, 10);

async function main() {
  const t = await token();
  const auth = { authorization: `Bearer ${t}` };
  const sites = await (await fetch('https://www.googleapis.com/webmasters/v3/sites', { headers: auth })).json();
  const list = (sites.siteEntry ?? []).map((s) => s.siteUrl);
  const site = list.find((s) => s.includes('appliancerepairtemple.com')) ?? list[0];
  if (!site) throw new Error(`no sites visible to ${key.client_email}: ${JSON.stringify(sites)}`);
  const end = new Date(Date.now() - 2 * 864e5);
  const start = new Date(end.getTime() - days * 864e5);
  const q = async (dimensions) => {
    const res = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
      method: 'POST',
      headers: { ...auth, 'content-type': 'application/json' },
      body: JSON.stringify({ startDate: iso(start), endDate: iso(end), dimensions, rowLimit }),
    });
    return (await res.json()).rows ?? [];
  };
  const out = {
    site,
    sites: list,
    range: [iso(start), iso(end)],
    queries: await q(['query']),
    pages: await q(['page']),
    pageQueries: await q(['page', 'query']),
  };
  console.log(JSON.stringify(out, null, 2));
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
