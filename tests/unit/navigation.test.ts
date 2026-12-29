/**
 * The menu and the footer link to Coaches & Students (/community) and to News (/news) only once the page has something
 * to show. Until then no link may lead to an empty page, and every other page must stay one click away.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { FOOTER_COLUMNS, NAV_GROUPS, getFooterColumns, getNavGroups } from '@/config/navigation'
import { PROGRAM_IDS, programPath } from '@/data/programs'
import { en } from '@/data/translations/en'

const menuLinks = (groups: ReturnType<typeof getNavGroups>) => groups.flatMap((group) => [group.href, ...group.items.map((item) => item.href)])
const NOTHING_YET = { community: false, news: false }
const EVERYTHING = { community: true, news: true }
const footerLinks = (columns: ReturnType<typeof getFooterColumns>) => columns.flatMap((column) => column.links.map((link) => link.href))

describe('menu while Coaches & Students and News have nothing to show', () => {
  const groups = getNavGroups(NOTHING_YET)
  const columns = getFooterColumns(NOTHING_YET)

  it('has no link to /community, in the menu or in the footer', () => {
    assert.ok(!menuLinks(groups).includes('/community'), 'a menu link leads to /community')
    assert.ok(!footerLinks(columns).includes('/community'), 'a footer link leads to /community')
  })

  it('has no link to /news, in the menu or in the footer', () => {
    assert.ok(!menuLinks(groups).includes('/news'), 'a menu link leads to /news')
    assert.ok(!footerLinks(columns).includes('/news'), 'a footer link leads to /news')
  })

  it('calls the group that held it "Achievements", and that group leads to the achievements page', () => {
    const group = groups.find((entry) => entry.items.some((item) => item.href === '/achievements'))
    assert.ok(group, 'the achievements page is still in the menu')
    assert.equal(group.id, 'achievements')
    assert.equal(group.href, '/achievements')
    assert.equal(group.label(en), 'Achievements')
    assert.ok(group.items.length > 0, 'the group is not empty')
  })

  it('keeps every other page in the menu and the footer', () => {
    const without = (links: string[]) => links.filter((href) => href !== '/community' && href !== '/news')
    // The group's own address changes with it, so compare what a visitor can reach: the items in each group.
    const items = (list: typeof groups) => list.flatMap((group) => group.items.map((item) => item.href))
    assert.deepEqual(items(groups), without(items(NAV_GROUPS)))
    assert.deepEqual(footerLinks(columns), without(footerLinks(FOOTER_COLUMNS)))
  })

  it('leaves the other groups exactly as they are', () => {
    for (const id of ['academy', 'pricing', 'library'] as const) {
      assert.equal(groups.find((group) => group.id === id), NAV_GROUPS.find((group) => group.id === id), id)
    }
  })

  it('keeps the same number of footer columns, and none of them empty', () => {
    assert.equal(columns.length, FOOTER_COLUMNS.length)
    for (const column of columns) assert.ok(column.links.length > 0, 'an empty footer column')
  })
})

describe('menu and footer lead to the pages that answer parents\' questions', () => {
  // The FAQ and each program page (data/programs.ts) are the homes of the questions in data/searchQuestions.ts, so a visitor
  // on any page can reach them, whether or not Coaches & Students is linked.
  const required = ['/faq', '/pricing', ...PROGRAM_IDS.map(programPath)]

  for (const linked of [NOTHING_YET, EVERYTHING]) {
    it(`link to the FAQ, the prices and every program page (${linked === EVERYTHING ? 'every page linked' : 'empty pages not linked'})`, () => {
      const menu = menuLinks(getNavGroups(linked))
      const footer = footerLinks(getFooterColumns(linked))
      for (const href of required) {
        assert.ok(menu.includes(href), `${href} is missing from the menu`)
        assert.ok(footer.includes(href), `${href} is missing from the footer`)
      }
    })
  }
})

describe('each page that can be empty follows its own rule', () => {
  it('links News with the first announcement, even while there are no profiles', () => {
    const groups = getNavGroups({ community: false, news: true })
    assert.ok(menuLinks(groups).includes('/news'))
    assert.ok(!menuLinks(groups).includes('/community'))
    assert.ok(footerLinks(getFooterColumns({ community: false, news: true })).includes('/news'))
  })

  it('links Coaches & Students with the first profile, even while there is no news', () => {
    const groups = getNavGroups({ community: true, news: false })
    assert.ok(menuLinks(groups).includes('/community'))
    assert.ok(!menuLinks(groups).includes('/news'))
    assert.ok(!footerLinks(getFooterColumns({ community: true, news: false })).includes('/news'))
  })
})

describe('while the page shows only coaches', () => {
  const linked = { community: true, onlyCoaches: true, news: false }

  it('is linked as "Coaches" in the menu and the footer, with no word about students', () => {
    const group = getNavGroups(linked).find((entry) => entry.id === 'community')
    assert.ok(group)
    const item = group.items.find((entry) => entry.href === '/community')
    const link = getFooterColumns(linked).flatMap((column) => column.links).find((entry) => entry.href === '/community')
    assert.ok(item && link)
    assert.deepEqual([group.label(en), item.label(en), link.label(en)], ['Coaches', 'Coaches', 'Coaches'])
    assert.doesNotMatch(item.description ?? '', /student/i)
  })
})

describe('prices in the menu', () => {
  it('are a title of their own, right after Academy, and not hidden inside another menu', () => {
    const index = NAV_GROUPS.findIndex((group) => group.id === 'pricing')
    assert.equal(NAV_GROUPS[index - 1]?.id, 'academy')
    assert.equal(NAV_GROUPS[index].href, '/pricing')
    assert.equal(NAV_GROUPS[index].kind, 'link')
    assert.equal(NAV_GROUPS[index].label(en), 'Prices')
    assert.ok(!NAV_GROUPS.some((group) => group.items.some((item) => item.href === '/pricing')), 'the prices are linked twice')
  })
})

describe('menu once every page has something to show', () => {
  it('is the whole menu and the whole footer, with the page linked', () => {
    assert.equal(getNavGroups(EVERYTHING), NAV_GROUPS)
    assert.equal(getFooterColumns(EVERYTHING), FOOTER_COLUMNS)
    const group = NAV_GROUPS.find((entry) => entry.id === 'community')
    assert.ok(group, 'the community group')
    assert.equal(group.href, '/community')
    assert.equal(group.label(en), 'Coaches & Students')
    assert.ok(group.items.some((item) => item.href === '/community'))
    assert.ok(footerLinks(FOOTER_COLUMNS).includes('/community'))
  })
})
