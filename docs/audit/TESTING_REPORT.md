# Testing report

23 December 2026. The tests ran again after the second round of the same day (findings U9 to U12).

## Automated tests, final version

| Test | Result |
| :--- | :--- |
| Production build with content checks and types | Passed |
| Lint | Passed |
| Unit tests | 474 of 474 passed |
| Browser tests, Chrome | 1,270 passed, 0 failed, 14 skipped |
| Browser tests, Safari's engine (WebKit 27.2 on Windows) | 958 passed, 11 failed, 14 skipped |
| Browser tests, Firefox 159 | 964 passed, 5 failed, 14 skipped |
| Known vulnerabilities (`npm audit`) | 0 |

The skipped tests are for content that is not published yet or do not apply to the device they ran for. The 24 picture-comparison
tests were **not run**: they need reference pictures, which are not in the repository. The 206 tests of pages without scripts ran in
Chrome only, because they check what the server sends.

### The failures in Safari's engine and Firefox

| Test | Why it fails | Checked another way |
| :--- | :--- | :--- |
| Safari's engine: 7 tests that scroll a phone or tablet with a wheel | The test tool has no wheel there | The same 7 pass when the page is scrolled by script |
| Safari's engine: the skip link, and Escape inside a header menu | Safari's Tab key passes over links unless the visitor changes a setting | Both work when the focus is put on the link |
| Firefox: tabbing backwards up a long page | Firefox does not scroll to a button that is partly in view, so the header covers up to half of it | At least 50% stayed in view on the three pages measured. Not changed |
| Firefox: one accessibility page, one header menu | The computer was busy | Passed 3 times out of 3 on their own |
| Both: the check that Chrome can install the site | It uses a tool that only Chrome has | Passes in Chrome |
| Firefox: the service worker | It was switched off for this run | Passes with it on |
| Safari's engine: one Khmer page | The local test server lost one file | Passed 6 times out of 6 on its own |

## Failures along the way

| What failed | Cause | Result |
| :--- | :--- | :--- |
| Two unit tests that check speed | The computer was busy. For one of them this was proven: the old version failed it at the same moment | Passed when the computer was quiet. The limits were not loosened |
| Header menu on a tablet | Failed once in a long run | Passed 6 times in a row, then in the final run |
| Four new tests | The tests looked for the wrong button | Tests corrected, then passed |
| Form tests in Safari's engine | The page's service worker passed requests around the stand-in for the server | Service worker switched off for these tests, then passed |
| Three more form tests in Safari's engine | Real faults: U9 and U11 | Fixed, with new tests that failed on the old version |
| Phone menu, language menu and two dialogs in Safari's engine | Real fault: U12 | Fixed, then passed |

## Checks by script

| Check | Amount | Result |
| :--- | :--- | :--- |
| Layout, English | 154 pages at 15 widths, 320 to 2560 px | 0 problems |
| Layout, Khmer, Chinese, Korean | 418 page and language combinations at 15 widths | 1 problem, fixed and checked again |
| Buttons, phone | 546 buttons on 132 pages | All work, 0 script errors |
| Buttons, desktop | 536 buttons on 132 pages | All work, 0 script errors |
| Accessibility rules (axe) | 195 pages, light and dark | 0 problems |
| Words without scripts | 15 pages | 100% of the words |
| Layout jumps in a saved language | 18 page and language combinations | 0.048 at most |
| Harmless security requests to the live site | 34 | As intended |
| Memory in one long visit | 55 page changes | As many page elements as after 11 changes, 0.7 MB more memory |
| Google PageSpeed Insights on the live site, phone | 7 pages | Speed 98 to 100; accessibility, best practices and SEO 100 |
| Keys and passwords | 1,825 file versions, 83 served files | None found |

The layout, button and accessibility sweeps ran before the last changes to the Library front page and the poomsae search box. After
those changes the browser tests, which also check layout and accessibility on the Library front page, ran again in full, and the
search box was measured at five widths in all four languages.

## What a visitor does

| Journey | Result |
| :--- | :--- |
| Send each of the three forms (with a stand-in for the delivery) | The confirmation appears, takes the focus and stays |
| Fill in a form or search before the page is ready | The words are used |
| Change the language while an error message shows | The message changes too |
| Come back in Khmer, Chinese or Korean | The page appears in that language without jumping |
| Choose a language without a connection | The page stays readable as it was |
| Open a Library card, with and without a connection | Opens at once; the steps follow, or the key points stay |
| Open the site offline | The offline page appears |

## Not verified

- Real phones and tablets, and Safari on an Apple device. The tests ran in Chrome, Firefox and Safari's engine on a computer.
- Real delivery of a form message. No test message was sent to the school.
- The live site after the second round (U9 to U12), because it is not live yet.
- A screen reader used by a person. The rules a program can check all pass.
