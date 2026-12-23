# Changes from the audit of 23 December 2026

## Better for visitors

- **Library pages send their lessons with the page.** Before, 6 sections and 8 Taegeuk lessons held back part of their text until
  scripts ran. (`CategoryViewClient.tsx`, `TechniqueDetailClient.tsx`)
- **The Library front page downloads cards, not every lesson.** The full lesson is fetched when its card is opened. Without a
  connection the card still opens, with its key points. (`LibraryHubClient.tsx`, `lib/libraryCards.ts`, `app/library/page.tsx`)
- **Less data on a phone.** Library links fetch the next page when someone points at or touches them, not when they scroll into
  view. (`SiteLink.tsx`)
- **Smaller pictures.** AVIF first, WebP for older browsers. (`next.config.mjs`)
- **No jump when a saved language arrives.** (`lib/languageArrival.ts`, `LanguageContext.tsx`, `globals.css`,
  `useLibraryLocalizer.ts`)
- **Form confirmations stay on the page.** (`FormSent.tsx`; contact, incubator, join-team)

## Repaired

- Words typed into a search box or a form before the page is ready are used. The send button waits until the page is ready.
  (`lib/earlyTyping.ts`)
- Contact form: the subject and branch a visitor chose stay when the language changes. (`app/contact/page.tsx`)
- Error messages under the three forms follow the language. (contact, incubator, join-team)
- Safari: Escape closes the language menu, focus returns to the button that opened a menu or dialog, and the Tab key stays inside
  an open dialog. (`lib/a11y.ts`, `LanguageSwitcher.tsx`)
- Text or controls that did not fit: belt journey at 320 and 1024 px, the Bigak lesson in Korean at 320 px, the poomsae search
  box in Chinese and Korean at 1024 to 1100 px.
- Poomsae cards label the belt "Belt level" instead of "All ranks", in four languages.
- 85 tabs and filters in 14 files now tell screen readers which one is chosen.

## Security

- `X-XSS-Protection` is `0`, as current advice says. (`next.config.mjs`, `config/siteSettings.ts`)

## Files kept in the browser

- The site icons may be kept for a day. (`next.config.mjs`)

## Removed

- The library `@headlessui/react`, which nothing used, and the 7 packages it brought along.
- `components/ui/Card.tsx` and `components/ui/Badge.tsx`, which nothing used.
- Five Khmer "Loading the …" phrases that no longer appear anywhere.

## Added tests

- `tests/e2e/arrival.spec.ts`: language changes without jumps, a language that cannot load, Library links, opening and searching
  Library cards, chosen buttons.
- `tests/e2e/early-typing.spec.ts`: typing before the scripts arrive, in every search box and form; subjects chosen by hand.
- `tests/unit/libraryLoading.test.ts`: the Library must not hold back its lessons again.
- More checks in `no-javascript.spec.ts` and `forms.spec.ts`, such as error messages that follow the language.

## Dependencies

Removed: `@headlessui/react`. Added: none. Updated: none.

## Tried and taken back

- Putting the styles inside each page (`experimental.inlineCss`). It made the pages heavier and slower to respond, and the main
  picture did not appear any sooner.
