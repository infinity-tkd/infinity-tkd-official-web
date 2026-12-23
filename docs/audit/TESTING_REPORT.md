# Testing report

23 December 2026.

## Automated tests, final version

| Test | Result |
| :--- | :--- |
| Production build with content checks and types | Passed |
| Lint | Passed |
| Unit tests | 474 of 474 passed |
| Browser tests (Chrome) | 1,252 passed, 0 failed, 14 skipped |
| Known vulnerabilities (`npm audit`) | 0 |

The skipped tests are for content that is not published yet or do not apply to the device they ran for. The 24 picture-comparison
tests were **not run**: they need reference pictures, which are not in the repository.

## Failures along the way

| What failed | Cause | Result |
| :--- | :--- | :--- |
| Two unit tests that check speed | The computer was busy. For one of them this was proven: the old version failed it at the same moment | Passed when the computer was quiet. The limits were not loosened |
| Header menu on a tablet | Failed once in a long run | Passed 6 times in a row, then in the final run |
| Four new tests | The tests looked for the wrong button | Tests corrected, then passed |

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
| Keys and passwords | 1,825 file versions, 83 served files | None found |

The layout, button and accessibility sweeps ran before the last changes to the Library front page and the poomsae search box. After
those changes the browser tests, which also check layout and accessibility on the Library front page, ran again in full, and the
search box was measured at five widths in all four languages.

## What a visitor does

| Journey | Result |
| :--- | :--- |
| Send each of the three forms (with a stand-in for the delivery) | The confirmation appears, takes the focus and stays |
| Come back in Khmer, Chinese or Korean | The page appears in that language without jumping |
| Choose a language without a connection | The page stays readable as it was |
| Open a Library card, with and without a connection | Opens at once; the steps follow, or the key points stay |
| Open the site offline | The offline page appears |

## Not verified

- Real phones and tablets, Safari and Firefox. The tests ran in Chrome at each screen size.
- Real delivery of a form message. No test message was sent to the school.
- The live site after these changes, because they are not live yet.
- A screen reader used by a person. The rules a program can check all pass.
