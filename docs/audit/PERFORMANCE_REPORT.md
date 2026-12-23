# Performance report

Measured 23 December 2026 with Lighthouse, on finished builds of the old version (`c4fc842`) and the new one.

## In short

- The site was already fast: 93 to 99 on a slow phone and 100 on a desktop, before any change.
- The scores hardly moved. What changed is how much a phone downloads: reading the Library front page to the end now takes 651 KB
  instead of 1,542 KB.
- On the live site, Google's own test gives seven pages 98 to 100 on a phone. The largest text or picture appears after 1.1 to
  2.0 seconds; the target is 2.5.
- The local comparison below is stricter. There the pages score 94 or more, and the home page, the Taegeuk 1 lesson and two
  Library pages miss the 2.5 seconds by 0.1 to 0.2.

## How it was measured

Both versions ran on the same computer, behind the same local https server with compression. Lighthouse opened them in turns, three
times each, as a mid-range phone on a slow connection; the tables show the middle value. The computer was also doing other work.
Measuring in turns makes that fair to both sides, but single scores can still move by 2 to 3 points.

**Not verified:** real phones, and INP, the response time that real visitors feel.

## The live site

Measured on 23 December 2026, after the changes went live, with Google PageSpeed Insights: a mid-range phone on a slow 4G
connection, one run for each page. There is no such measurement from before the changes.

| Page | Score | LCP, seconds | Blocking time, ms |
| :--- | :---: | :---: | :---: |
| Home | 100 | 1.1 | 20 |
| Library front page | 100 | 1.4 | 30 |
| Taegeuk 1 lesson | 100 | 1.1 | 20 |
| Blog | 100 | 1.1 | 50 |
| Article "What Is Taekwondo?" | 99 | 2.0 | 20 |
| Prices | 99 | 1.5 | 0 |
| Kouk Khleang branch | 98 | 1.1 | 160 |

Accessibility, best practices and SEO are 100 on all seven.

## Phone

| Page | Score | LCP, seconds | Blocking time, ms | Layout shift | Scripts, KB |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Home | 97 → 96 | 2.56 → 2.71 | 59 → 101 | 0 → 0 | 315 → 316 |
| Library front page | 93 → 95 | 3.16 → 2.56 | 103 → 174 | 0 → 0 | 481 → 330 |
| Library, self-defence | 95 → 97 | 2.86 → 2.56 | 98 → 54 | 0 → 0 | 532 → 379 |
| Taegeuk 1 lesson | 96 → 94 | 2.63 → 2.63 | 107 → 150 | 0 → 0 | 535 → 370 |
| Blog | 98 → 98 | 2.26 → 2.33 | 67 → 56 | 0 → 0 | 329 → 330 |
| Contact | 99 → 99 | 2.11 → 2.11 | 57 → 46 | 0 → 0 | 323 → 324 |

The differences on Home, Taegeuk 1, Blog and Contact are within the noise: their scripts are the same or smaller. In the best of
its three runs, Taegeuk 1 scored 97 with 63 ms of blocking time, against 96 and 71 ms before.

Accessibility, best practices and SEO are 100 on every page, before and after. The local server answered within 20 ms; the answer
time of the live server was not measured separately.

An earlier run, made while the computer was at its busiest, showed 78 for the Taegeuk 1 lesson. It was measured again right away
(95), and that is why the final comparison was made in turns.

## Desktop

Home, prices, blog and the Taegeuk 1 lesson score 100 in all four categories, before and after, with an LCP of about half a
second. The "after" run was made before the last change to the Library front page, which is not one of these four pages.

## Data on a phone

Everything the browser downloads, including pages it fetches in advance.

| Page, read to the end | Before | After | Less |
| :--- | ---: | ---: | ---: |
| Library front page | 1,542 KB | 651 KB | 58% |
| Library, poomsae | 1,111 KB | 757 KB | 32% |
| Taegeuk 1 lesson | 1,058 KB | 656 KB | 38% |
| Library, self-defence | 938 KB | 671 KB | 28% |
| Blog | 1,062 KB | 943 KB | 11% |
| Home | 878 KB | 764 KB | 13% |

Pictures: 14 pictures on 6 pages went from 428 KB as WebP to 231 KB as AVIF, 46% less.

## Words that arrive with the page

The share of a page's words that is there without running scripts. This is what many search engines and AI assistants read.

| Page | Before | After |
| :--- | ---: | ---: |
| Self-defence | 18% | 100% |
| History | 22% | 100% |
| Advanced kicking | 25% | 100% |
| Competition rules | 29% | 100% |
| Kicking fundamentals | 37% | 100% |
| Poomsae | 61% | 100% |
| Taegeuk 1 lesson | 77% | 100% |

## Jumps for returning visitors

Layout shift when the page changes to a saved language. Google calls 0.1 or less good.

| Page | Language | Before | After |
| :--- | :--- | ---: | ---: |
| Blog | Khmer | 0.270 | 0.013 or less |
| Taegeuk 1 lesson | Chinese | 0.260 | 0.013 or less |
| Blog | Korean | 0.197 | 0.013 or less |
| Kouk Khleang | Chinese | 0.154 | 0.013 or less |
| Facts | Khmer | 0.138 | 0.048 |

## Rendering and server

- All 214 pages are made in advance; the server builds none of them when a visitor comes.
- The three form addresses do one thing: check the message and pass it on, with a time limit. There is no database to speed up.

## What still takes time

- About 68 KB of the scripts is the framework itself. It is needed on every page and cannot be made smaller here.
- The styles take about 0.3 seconds on a slow phone. Putting them inside the page was tried: blocking time on the home page rose to
  208 ms, the page grew by 26 KB and the LCP stayed the same. It was taken back.
