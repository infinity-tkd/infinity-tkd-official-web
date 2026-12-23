# UX and UI audit report

Audited 23 December 2026. The brief asked not to redesign at random and to keep the brand. The design system was already
consistent, so this audit repaired what was wrong and left the look alone.

## How it was checked

- **Layouts:** 154 addresses in English at 15 widths (320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1600,
  1920, 2560), then the same in Khmer, Chinese and Korean. A script looked for sideways scrolling, text wider than its box and
  controls lying over each other.
- **Buttons:** a script pressed every visible button on 132 pages, 546 on a phone and 536 on a desktop, and looked for buttons
  that do nothing or cause an error.
- **Accessibility:** the axe rules on every page in the sitemap, light and dark.
- **By eye:** screenshots of the parts that changed.

These are browsers on a computer set to each size: Chrome for all of it, Firefox and Safari's engine as listed in
[TESTING_REPORT.md](TESTING_REPORT.md). Real phones and tablets: **NOT VERIFIED.**

## Findings

| # | Problem | Who noticed it | Severity | Status |
| :--- | :--- | :--- | :--- | :--- |
| U1 | The page jumped when the saved language arrived. Worst case: Khmer blog, layout shift 0.270 (0.1 is the limit for "good") | Returning Khmer, Chinese and Korean readers | Medium | Fixed |
| U2 | After sending a form, the "message sent" text disappeared after 4 to 5 seconds and an empty form came back | Everyone who wrote to the school; it looked as if nothing was sent | Medium | Fixed |
| U3 | On 7 pages, 85 tabs and filters showed the chosen one only by colour | People who use a screen reader | Medium | Fixed |
| U4 | Belt journey: text wider than its box at 320 px | Small phones | Low | Fixed |
| U5 | Belt journey: "DEMONSTRATION" wider than its card at 1024 px | Small laptops, tablets held sideways | Low | Fixed |
| U6 | Bigak lesson: a long Korean word wider than its box at 320 px | Korean readers on small phones | Low | Fixed |
| U7 | Poomsae library: the search box covered part of a filter button at 1024 to 1100 px | Chinese and Korean readers | Low | Fixed |
| U8 | Library cards: the box with a form's belt was labelled "All ranks" | Everyone who opened a poomsae card | Low | Fixed |
| U9 | Words typed, or choices made, before the page was ready were ignored: 8 search boxes and all three forms | Everyone on a slow connection | Medium | Fixed |
| U10 | Contact form: changing the language undid a subject or branch chosen by hand | Visitors who came through a link such as "Book Free Trial" | Medium | Fixed |
| U11 | An error message under a form stayed in the old language when the language changed | Readers of another language | Low | Fixed |
| U12 | Safari's engine: Escape did not close the language menu, closing a menu or dialog lost the visitor's place, and the Tab key could leave an open dialog | Keyboard and screen reader users of Safari | Medium | Fixed |

## What changed

- **U1.** The page waits, out of sight, until the words and letters of the saved language are ready, then shows them once. It
  waits 2.5 seconds at most. If a language cannot be loaded, the page stays as it was, in full view.
  Files: `lib/languageArrival.ts`, `context/LanguageContext.tsx`, `app/globals.css`, `components/library/useLibraryLocalizer.ts`.
- **U2.** The confirmation stays, takes the keyboard focus and is read out by screen readers.
  Files: `components/ui/FormSent.tsx` and the contact, incubator and join-team pages.
- **U3.** `aria-pressed` on the buttons of 14 files.
- **U4 to U7.** Small layout corrections in `BeltProgressionGuide.tsx`, `BeltJourneyPageContent.tsx`,
  `TechniqueDetailClient.tsx` and `PoomsaeMasterExplorer.tsx`.
- **U8.** The label says "Belt level", in all four languages (`LibraryHubClient.tsx`, `data/translations`).
- **U9.** When the page is ready it takes over what is already in its fields. The send button waits until then: pressing it
  earlier made the browser reload the page and lose everything. (`lib/earlyTyping.ts`, the three form pages, nine search boxes;
  the ninth, for coaches, is not shown yet)
- **U10.** A link chooses the subject and branch once. A new link chooses again. (`app/contact/page.tsx`)
- **U11.** The three forms remember which problem it was, and choose the words when they show it. (contact, incubator and
  join-team pages)
- **U12.** Focus returns to the button that was pressed, also when the browser never focused it, and the Tab key goes on to the
  next control inside the dialog. (`lib/a11y.ts`, `LanguageSwitcher.tsx`)

## Looked wrong to the script, and is right

- "Send your idea": the browser shows its own "fill in this field" bubble.
- "Print": opens the browser's print window, which the script cannot see.
- "Back to top": hidden behind other parts until the page is scrolled.
- The logo's pause button on the home page and one question on the pricing page: pressed again one at a time, both work.

## Suggestions, not done

These change the look or the content, so they are the owner's choice.

- About half of the blog articles have no photo yet. Real photos of the school would help more than any change in the code.
- The long Library texts are still in English on the Khmer, Chinese and Korean versions.
