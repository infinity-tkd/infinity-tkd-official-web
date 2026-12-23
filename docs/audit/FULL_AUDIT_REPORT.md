# Full audit report

Infinity Taekwondo website, 23 December 2026. The other reports go deeper:
[speed](PERFORMANCE_REPORT.md), [security](SECURITY_AUDIT_REPORT.md), [design and usability](UX_UI_AUDIT_REPORT.md),
[tests](TESTING_REPORT.md), [changes](CHANGELOG.md), [going live](PRODUCTION_READINESS.md).

## Summary

The website was already in good shape, so it was not rebuilt. The audit found no critical or high problem. It found 19 smaller
ones; all 19 are fixed in this pull request.

The three that mattered most to visitors:

1. Parts of the Taekwondo Library arrived empty and were filled in by scripts. Readers without scripts, which includes many
   search engines and AI assistants, saw as little as 18% of a page.
2. For people who read in Khmer, Chinese or Korean, the page jumped when their language arrived.
3. After sending a form, the confirmation vanished after a few seconds, as if nothing had been sent.

## How the site is built

| Part | What it is |
| :--- | :--- |
| Framework | Next.js 16.4.6 and React 19, 214 ready-made pages |
| Hosting | Vercel, published from `main` |
| Languages | English, Khmer, Chinese, Korean; 22 pages also have a Khmer address |
| Server code | Three form addresses, a request filter (`proxy.ts`) and the content editor |
| Content | Files in this repository, no database |
| Outside services | Telegram or a webhook for the forms, GitHub for the editor, a stylesheet for Korean letters |
| Offline | A service worker that shows one offline page and stores nothing else |

## Findings

| # | Finding | Severity | Root cause | Fix |
| :--- | :--- | :--- | :--- | :--- |
| P1 | 6 Library sections and 8 Taegeuk lessons arrived without part of their text | Medium | The explorers were loaded only in the browser, or behind a "loading" box | They are part of the page as it is sent |
| P2 | A Library section downloaded all 85 lessons | Medium | One shared file joined every section | Each section gets its own lessons |
| P3 | The Library front page downloaded all 85 lessons in full to show their cards | Medium | The same shared file | It gets the cards; a full lesson is fetched when its card is opened |
| P4 | Reading down `/library` fetched 141 other pages in the background | Medium | Every link that came into view fetched its page | Library links fetch when someone points at or touches them |
| P5 | Pictures were sent as WebP only | Low | Default setting | AVIF first, WebP for older browsers |
| P6 | The site icons were checked again on every visit | Low | No caching rule | Kept for a day |
| U1 | The page jumped when a saved language arrived | Medium | Words and letters came in after the page was shown | The change happens once, out of sight |
| U2 | Form confirmations vanished after 4 to 5 seconds | Medium | A timer brought back the empty form | The confirmation stays and is read out |
| U3 | 85 tabs and filters did not tell screen readers which one is chosen | Medium | Only the colour changed | `aria-pressed` |
| U4 | Belt journey: text did not fit at 320 px | Low | Fixed column width | Stacks on small phones |
| U5 | Belt journey: a heading did not fit at 1024 px | Low | Five columns too early | Three columns until 1280 px |
| U6 | Bigak lesson in Korean: a word did not fit at 320 px | Low | A long word without a break | It may break |
| U7 | Poomsae library: the search box covered a filter button in Chinese and Korean | Low | Side by side too early | Own line until 1280 px |
| U8 | Library cards labelled a form's belt "All ranks" | Low | Label of the filter used again | "Belt level" in four languages |
| S1 | An unused library with 8 packages | Low | Left over | Removed |
| S2 | An outdated security header | Low | Old advice | Set to `0` |
| C1 | Two unused components | Low | Left over | Removed |
| C2 | The README described limits that no longer exist | Low | Not kept up to date | Corrected |
| C3 | Nothing would have noticed P1 to P4 coming back | Low | No test for it | New tests |

The files are listed in [CHANGELOG.md](CHANGELOG.md).

## Checked and in order

- Routes, links, sitemap, redirects, titles, descriptions and structured data (automated tests).
- Accessibility rules on every page of the sitemap, light and dark: 0 problems.
- Script errors and endless loading: none found on any page that was opened.
- Form checks on the server, time limits on outside calls, error pages without technical details.
- Offline page and the settings for installing to the home screen.

## Parts of the brief that do not apply

Database queries, row-level security, sessions, password storage, file uploads by visitors and payments: the website has none.

## Not verified

| What | Why |
| :--- | :--- |
| Speed on the live site | The host's protection stopped automated visits from this connection, and it was not bypassed. Speed was measured on a local copy of the finished site |
| Real phones, tablets and Safari | Only Chrome at each size |
| INP, the response time real visitors feel | Needs data from real visitors |
| Memory use over a long visit | Not measured |
| Student portal, registration form backend, hosting accounts | Separate systems; the portal and the registration form need an audit of their own |

## Answers to the brief's checklist

| Point | Answer |
| :--- | :--- |
| All routes audited | Yes: every address in the sitemap, plus the error page. Of the 50 articles, six were checked at all 15 widths |
| Major design defects fixed | Yes |
| Phone, tablet and desktop layouts | Yes, in Chrome |
| Buttons and forms tested | Yes |
| API endpoints audited | Yes, all three |
| Database permissions, authentication | Do not apply |
| Critical and high security issues | None found |
| Known exposed secrets | None found |
| Security headers | Reviewed, one corrected |
| Performance improved, measured | See PERFORMANCE_REPORT.md |
| Core Web Vitals | LCP and CLS measured locally; INP not verified |
| Offline, accessibility, SEO | Tested |
| Automated tests | See TESTING_REPORT.md |
| All reports written | Yes |
