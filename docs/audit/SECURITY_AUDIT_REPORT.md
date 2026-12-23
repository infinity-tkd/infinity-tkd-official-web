# Security audit report

Audited 23 December 2026. Scope: the website in this repository (www.infinitytkd.asia).

**Not covered:** the student portal, the registration form's own backend (Google Apps Script) and the hosting accounts.
They are separate systems. Nothing here says anything about how safe they are.

No website can be called unhackable. This report says what was checked, what was found and what remains.

## Result

| Severity | Found | Fixed | Open |
| :--- | ---: | ---: | ---: |
| Critical | 0 | - | 0 |
| High | 0 | - | 0 |
| Medium | 0 | - | 0 |
| Low | 2 | 2 | 0 |
| Accepted limits | 3 | - | 3 |

## What there is to attack

- 214 ready-made pages. No database, no visitor accounts, no payments, no file uploads by visitors.
- Three form addresses: `/api/contact`, `/api/join-team`, `/api/incubator`. They pass a message on and store nothing.
- The content editor at `/keystatic`. It works only for people with write access to the GitHub project.

Checks of database permissions, row-level security, sessions and password storage do not apply here: none of these exist.

## How it was tested

- Read the code of the request filter (`proxy.ts`), the headers, the three form addresses and the helpers behind them.
- 34 harmless requests to the live site: hidden files, wrong methods, other origins, oversized and malformed bodies, script and
  database code in the address, prototype pollution, source maps, security headers. All 34 gave the intended answer.
- Searched 1,825 versions of files from every branch, and the 83 files the site serves, for keys and passwords.
- `npm audit` on all dependencies.
- No denial-of-service test, no destructive request, no test against anyone else's service.

## Findings

### S1. Eight packages shipped for a library nobody used (low, fixed)

`@headlessui/react` was installed but never imported. It brought seven more packages. Every package is code from someone else
that has to be trusted and kept up to date. Removed. `npm audit` said 0 vulnerabilities before and after.

### S2. An outdated header that could be misused (low, fixed)

`X-XSS-Protection: 1; mode=block` switches on a filter that only old browsers have, and that filter could itself be abused.
Current advice is to switch it off and rely on the Content-Security-Policy, which the site has. It is now `0` in both places
that set it (`next.config.mjs`, `config/siteSettings.ts`).

### Accepted limits

| Limit | Why it stays | When to change it |
| :--- | :--- | :--- |
| `'unsafe-inline'` for scripts | The pages are ready-made files, so their small inline scripts cannot carry a one-time code. No page shows raw HTML from outside. | If visitors can ever post content |
| The form limit is counted per server | 5 a minute and 20 an hour from one address, plus a hidden spam trap. A shared counter needs another paid or managed service. | If junk messages get through; a Vercel Firewall rate-limit rule is the simplest step |
| Pictures from any `https` address | Editors paste links from Google Drive, Imgur and others. Pictures cannot run code. | If all pictures are uploaded to the site |

## OWASP Top 10 (2021)

| Risk | Result |
| :--- | :--- |
| A01 Broken access control | The editor leaves every permission to GitHub. The forms refuse requests from other sites. |
| A02 Cryptographic failures | Always https (two years, preload). No personal data is stored by the site. |
| A03 Injection | Form input is length-limited, cleaned and checked on the server. Blog posts are read as untrusted text. No SQL exists. |
| A04 Insecure design | Forms fail with a clear message and a second way to reach the school. |
| A05 Security misconfiguration | Security headers are on pages, errors, forms, files and the editor. No source maps are served. |
| A06 Outdated components | 0 known vulnerabilities. Next.js 16.5.3 is available; see PRODUCTION_READINESS.md. |
| A07 Authentication failures | No visitor login. Editor login is GitHub's; two-step login is up to each person. |
| A08 Integrity failures | The one outside stylesheet (Korean letters) is checked against a fixed fingerprint. |
| A09 Logging and monitoring | Form failures are logged on the server. There is no alerting yet; see PRODUCTION_READINESS.md. |
| A10 Server-side request forgery | The server only calls the two fixed delivery addresses. |

## Retest

After the changes: the unit tests for headers, forms and permissions pass, the editor and form tests in a real browser pass, and
`npm audit` reports 0 vulnerabilities. The 34 requests were not repeated against the live site, because these changes are not
live yet: **NOT VERIFIED on the live site.**

## What only the owner can do

The list is in [docs/security.md](../security.md): two-step login, GitHub's free scanning, protection for `main`, and what to do
during an attack. These matter more than anything left in the code.
