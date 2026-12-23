# Production readiness

23 December 2026, for the changes in this audit. They go live when the pull request is merged; Vercel publishes `main` in about a
minute.

## Before merging

- [x] Production build, lint, types and content checks pass
- [x] Unit tests and browser tests pass (TESTING_REPORT.md)
- [x] `npm audit`: 0 known vulnerabilities
- [x] No keys or passwords in the code or its history
- [x] No change to the address of any page, to prices, or to facts about the school
- [x] No new environment variable and no change of settings on Vercel
- [x] The owner says yes (first round merged 23 December 2026; every later change is asked again)

## After merging

- [ ] Open the home page, a Library page and a blog article on a real phone
- [x] Choose Khmer, open the page again: it appears in Khmer without jumping (blog page, Chrome, 23 December 2026)
- [ ] Send one real message with the contact form and see it arrive
- [x] Run [PageSpeed Insights](https://pagespeed.web.dev) on the live site (results in PERFORMANCE_REPORT.md)

The first visitor to see each picture after the change may wait a little longer, because Vercel makes the smaller version once.

## Going back

1. **Fastest:** Vercel > the project > **Deployments** > the last good one > **⋯** > **Instant Rollback**.
2. **For good:** revert the pull request on GitHub. Nothing else has to be undone, because no data is stored or changed.

## Backup

- Every page, article, price and picture is in this repository with its whole history. GitHub and every copy of the project are
  the backup.
- The website stores no messages. Messages from the forms exist only where they are delivered, so keep them there.
- The keys in Vercel are not in the repository. Keep a copy in a password manager.

## Monitoring

| What | Now | Suggestion |
| :--- | :--- | :--- |
| Speed for real visitors | Not measured | Vercel Speed Insights. It collects visitor data, so it needs the owner's yes and a line in the privacy page |
| Form failures | Written to the Vercel log | Send one test message a month, or add an alert |
| Is the site up | Not watched | A free uptime service on the home page |
| Weak spots in libraries | `npm audit` by hand | GitHub's own alerts (docs/security.md) |

## What remains

| Risk | Size | Next step |
| :--- | :--- | :--- |
| Next.js 16.5.3 is out, the site uses 16.4.6 | Low: no known vulnerability in the version in use | A separate update with the full test run, so that a problem is easy to trace |
| The form limit is counted per server | Low | A Vercel Firewall rule if junk gets through |
| The tests run by hand, not on every change | Low | A GitHub Action that runs lint, unit tests and the build |
| The wording of the Khmer pages was not part of this audit | For the owner to judge | A native speaker reads them, first Terms, Privacy and child safety |
| Student portal and registration form backend | Not part of this audit | A separate audit |

This list cannot promise that nothing will go wrong. It says what was checked and how to go back.
