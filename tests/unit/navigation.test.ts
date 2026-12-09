/**
 * The menu and the footer link to Coaches & Students (/community) only once the page has someone to show. Until then
 * no link may lead to a page that says "Profiles coming soon", and every other page must stay one click away.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { FOOTER_COLUMNS, NAV_GROUPS, getFooterColumns, getNavGroups } from '@/config/navigation'
import { PROGRAM_IDS, programPath } from '@/data/programs'
import { en } from '@/data/translations/en'

const menuLinks = (groups: ReturnType<typeof getNavGroups>) => groups.flatMap((group) => [group.href, ...group.items.map((item) => item.href)])
const footerLinks = (columns: ReturnType<typeof getFooterColumns>) => columns.flatMap((column) => column.links.map((link) => link.href))

describe('menu while Coaches & Students has nobody to show', () => {
  const groups = getNavGroups(false)
  const columns = getFooterColumns(false)

  it('has no link to /community, in the menu or in the footer', () => {
    assert.ok(!menuLinks(groups).includes('/community'), 'a menu link leads to /community')
    assert.ok(!footerLinks(columns).includes('/community'), 'a footer link leads to /community')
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
    const without = (links: string[]) => links.filter((href) => href !== '/community')
    // The group's own address changes with it, so compare what a visitor can reach: the items in each group.
    const items = (list: typeof groups) => list.flatMap((group) => group.items.map((item) => item.href))
    assert.deepEqual(items(groups), without(items(NAV_GROUPS)))
    assert.deepEqual(footerLinks(columns), without(footerLinks(FOOTER_COLUMNS)))
  })

  it('leaves the other groups exactly as they are', () => {
    for (const id of ['academy', 'library', 'about'] as const) {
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
  const required = ['/faq', ...PROGRAM_IDS.map(programPath)]

  for (const communityLinked of [false, true]) {
    it(`link to the FAQ and every program page (Coaches & Students ${communityLinked ? 'linked' : 'not linked'})`, () => {
      const menu = menuLinks(getNavGroups(communityLinked))
      const footer = footerLinks(getFooterColumns(communityLinked))
      for (const href of required) {
        assert.ok(menu.includes(href), `${href} is missing from the menu`)
        assert.ok(footer.includes(href), `${href} is missing from the footer`)
      }
    })
  }
})

describe('menu once Coaches & Students has someone to show', () => {
  it('is the whole menu and the whole footer, with the page linked', () => {
    assert.equal(getNavGroups(true), NAV_GROUPS)
    assert.equal(getFooterColumns(true), FOOTER_COLUMNS)
    const group = NAV_GROUPS.find((entry) => entry.id === 'community')
    assert.ok(group, 'the community group')
    assert.equal(group.href, '/community')
    assert.equal(group.label(en), 'Coaches & Students')
    assert.ok(group.items.some((item) => item.href === '/community'))
    assert.ok(footerLinks(FOOTER_COLUMNS).includes('/community'))
  })
})
