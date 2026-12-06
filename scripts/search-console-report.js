#!/usr/bin/env node
/**
 * Google Search Console reporting for soundofibiza.com
 * -----------------------------------------------------
 * Tracks whether the SEO/AEO changes are working by pulling, from the
 * Search Console API:
 *   1. Top search queries (impressions, clicks, CTR, average position)
 *   2. Page-level performance
 *   3. URL Inspection for the homepage (indexing state, detected canonical,
 *      and whether the structured data / rich results were picked up)
 *
 * ZERO npm dependencies — uses only Node built-ins (crypto, https). It signs a
 * service-account JWT by hand and exchanges it for an access token, so you do
 * NOT need to `npm install googleapis`.
 *
 * ──────────────────────────────────────────────────────────────────────────
 * ONE-TIME SETUP (the domain must be VERIFIED in Search Console first)
 * ──────────────────────────────────────────────────────────────────────────
 * 1. Verify the property at https://search.google.com/search-console
 *    - Recommended: add a "Domain" property for `soundofibiza.com` (covers
 *      apex + www + http/https) and complete the DNS TXT verification, OR
 *    - add a "URL-prefix" property for `https://www.soundofibiza.com/` and
 *      verify via the meta tag / DNS. (Set SC_SITE_URL below to match exactly
 *      whichever form you verify — `sc-domain:soundofibiza.com` for a Domain
 *      property, or `https://www.soundofibiza.com/` for a URL-prefix one.)
 *
 * 2. Create a Google Cloud service account + key:
 *    - In Google Cloud Console, enable the "Google Search Console API".
 *    - Create a service account, then create a JSON key for it and download it.
 *    - Save that JSON somewhere OUTSIDE the repo (e.g. ~/.config/soi/gsc.json)
 *      so it is never committed. It contains a private key — treat as a secret.
 *
 * 3. Grant the service account access in Search Console:
 *    - Search Console → Settings → Users and permissions → Add user →
 *      paste the service account's email (…@….iam.gserviceaccount.com) →
 *      Full (or Restricted) permission.
 *
 * 4. Run it:
 *      GSC_KEY_FILE=~/.config/soi/gsc.json \
 *      SC_SITE_URL="sc-domain:soundofibiza.com" \
 *      node scripts/search-console-report.js
 *
 *    Optional env:
 *      DAYS=28            # look-back window (default 28; GSC data lags ~2–3 days)
 *      ROW_LIMIT=25       # rows per report (default 25)
 *      INSPECT_URL=https://www.soundofibiza.com/   # URL to inspect
 *      JSON=1             # emit raw JSON instead of formatted tables
 * ──────────────────────────────────────────────────────────────────────────
 */

'use strict';

const crypto = require('crypto');
const fs = require('fs');
const https = require('https');
const path = require('path');
const os = require('os');

// ---- config (env-driven) --------------------------------------------------
const KEY_FILE = process.env.GSC_KEY_FILE;
const SITE_URL = process.env.SC_SITE_URL || 'sc-domain:soundofibiza.com';
const DAYS = parseInt(process.env.DAYS || '28', 10);
const ROW_LIMIT = parseInt(process.env.ROW_LIMIT || '25', 10);
const INSPECT_URL = process.env.INSPECT_URL || 'https://www.soundofibiza.com/';
const AS_JSON = !!process.env.JSON;

const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly';
const TOKEN_HOST = 'oauth2.googleapis.com';
const API_HOST = 'searchconsole.googleapis.com';

// ---- tiny helpers ---------------------------------------------------------
function expandHome(p) {
  if (!p) return p;
  return p.startsWith('~') ? path.join(os.homedir(), p.slice(1)) : p;
}

function b64url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function httpsJson(options, body) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => {
        let parsed;
        try {
          parsed = data ? JSON.parse(data) : {};
        } catch (e) {
          return reject(new Error(`Non-JSON response (${res.statusCode}): ${data.slice(0, 500)}`));
        }
        if (res.statusCode < 200 || res.statusCode >= 300) {
          const msg = parsed.error && parsed.error.message ? parsed.error.message : JSON.stringify(parsed);
          return reject(new Error(`HTTP ${res.statusCode}: ${msg}`));
        }
        resolve(parsed);
      });
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

// ---- service-account JWT -> access token ----------------------------------
async function getAccessToken(keyFile) {
  const raw = fs.readFileSync(expandHome(keyFile), 'utf8');
  const key = JSON.parse(raw);
  if (!key.client_email || !key.private_key) {
    throw new Error('Key file missing client_email/private_key — is this a service-account JSON key?');
  }

  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', typ: 'JWT' };
  const claim = {
    iss: key.client_email,
    scope: SCOPE,
    aud: `https://${TOKEN_HOST}/token`,
    iat: now,
    exp: now + 3600,
  };

  const signingInput = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(claim))}`;
  const signature = crypto
    .createSign('RSA-SHA256')
    .update(signingInput)
    .sign(key.private_key);
  const assertion = `${signingInput}.${b64url(signature)}`;

  const form =
    'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer' +
    `&assertion=${assertion}`;

  const token = await httpsJson(
    {
      host: TOKEN_HOST,
      path: '/token',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(form),
      },
    },
    form
  );
  if (!token.access_token) throw new Error(`Token exchange failed: ${JSON.stringify(token)}`);
  return token.access_token;
}

// ---- Search Console API calls ---------------------------------------------
function apiPost(accessToken, apiPath, payload) {
  const body = JSON.stringify(payload);
  return httpsJson(
    {
      host: API_HOST,
      path: apiPath,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    },
    body
  );
}

function ymd(d) {
  return d.toISOString().slice(0, 10);
}

async function searchAnalytics(accessToken, dimension) {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - DAYS);
  const payload = {
    startDate: ymd(start),
    endDate: ymd(end),
    dimensions: [dimension],
    rowLimit: ROW_LIMIT,
  };
  return apiPost(
    accessToken,
    `/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`,
    payload
  );
}

async function inspectUrl(accessToken, inspectionUrl) {
  return apiPost(accessToken, '/v1/urlInspection/index:inspect', {
    inspectionUrl,
    siteUrl: SITE_URL,
  });
}

// ---- formatting ------------------------------------------------------------
function fmtRows(rows, label) {
  if (!rows || !rows.length) {
    console.log(`  (no ${label} data yet — this is normal for a new/low-traffic property)`);
    return;
  }
  const pad = (s, n) => String(s).padEnd(n);
  const padN = (s, n) => String(s).padStart(n);
  console.log(
    `  ${pad(label, 40)} ${padN('clicks', 7)} ${padN('impr', 7)} ${padN('ctr%', 7)} ${padN('pos', 6)}`
  );
  console.log('  ' + '-'.repeat(70));
  for (const r of rows) {
    const key = (r.keys && r.keys[0]) || '(none)';
    console.log(
      `  ${pad(key.slice(0, 40), 40)} ${padN(r.clicks, 7)} ${padN(r.impressions, 7)} ` +
        `${padN((r.ctr * 100).toFixed(1), 7)} ${padN(r.position.toFixed(1), 6)}`
    );
  }
}

function fmtInspection(result) {
  const r = (result && result.inspectionResult) || {};
  const idx = r.indexStatusResult || {};
  console.log(`  Verdict:            ${idx.verdict || '(n/a)'}`);
  console.log(`  Coverage:           ${idx.coverageState || '(n/a)'}`);
  console.log(`  Google canonical:   ${idx.googleCanonical || '(n/a)'}`);
  console.log(`  User canonical:     ${idx.userCanonical || '(n/a)'}`);
  console.log(`  Last crawl:         ${idx.lastCrawlTime || '(n/a)'}`);
  console.log(`  Robots:             ${idx.robotsTxtState || '(n/a)'} / ${idx.indexingState || '(n/a)'}`);
  const rich = r.richResultsResult;
  if (rich) {
    console.log(`  Rich results:       ${rich.verdict || '(n/a)'}`);
    for (const item of rich.detectedItems || []) {
      console.log(`    - ${item.richResultType || 'item'}`);
    }
  } else {
    console.log('  Rich results:       (none detected / not reported)');
  }
}

// ---- main ------------------------------------------------------------------
async function main() {
  if (!KEY_FILE) {
    console.error(
      'ERROR: set GSC_KEY_FILE to your service-account JSON key path.\n' +
        'See the setup notes at the top of this file. The domain must be verified\n' +
        'in Search Console and the service account granted access first.'
    );
    process.exit(1);
  }

  const token = await getAccessToken(KEY_FILE);

  const [byQuery, byPage, inspection] = await Promise.all([
    searchAnalytics(token, 'query'),
    searchAnalytics(token, 'page'),
    inspectUrl(token, INSPECT_URL).catch((e) => ({ __error: e.message })),
  ]);

  if (AS_JSON) {
    console.log(JSON.stringify({ byQuery, byPage, inspection }, null, 2));
    return;
  }

  console.log(`\nSearch Console report — ${SITE_URL}`);
  console.log(`Window: last ${DAYS} days (GSC data lags ~2–3 days)\n`);

  console.log('TOP QUERIES');
  fmtRows(byQuery.rows, 'query');

  console.log('\nTOP PAGES');
  fmtRows(byPage.rows, 'page');

  console.log(`\nURL INSPECTION — ${INSPECT_URL}`);
  if (inspection.__error) {
    console.log(`  (inspection unavailable: ${inspection.__error})`);
  } else {
    fmtInspection(inspection);
  }
  console.log('');
}

main().catch((err) => {
  console.error(`\nFailed: ${err.message}\n`);
  process.exit(1);
});
