/**
 * The headquarters is the Kouk Khleang branch. Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { siteSettings } from '@/config/siteSettings'
import { BRANCH_PAGES, branchPagePath } from '@/data/branchPages'
import { dojangBranches } from '@/data/locations'
import { buildSiteJsonLd } from '@/lib/structuredData'

const HQ = 'kouk-khleang-branch'

type GraphNode = {
  '@id': string
  address?: { streetAddress: string; addressRegion: string; postalCode: string }
  location?: { '@id': string }[]
}

/** Wording that would hand the title to the Olympic branch, in the languages the site is written in. */
const OLYMPIC_AS_HQ = [
  /olympic(?:\s+(?:stadium|branch|dojang))?\s*\(?\s*(?:hq|headquarters)\b/i,
  /올림픽\s*본관/,
  /奥林匹克(?:馆与克良分馆|总馆|总部)/,
]

describe('the headquarters', () => {
  it('is the Kouk Khleang branch, listed first', () => {
    assert.deepEqual(dojangBranches.filter((branch) => branch.isHeadquarters).map((branch) => branch.id), [HQ])
    assert.equal(dojangBranches[0].id, HQ)
  })

  it('has one address in the site settings, the structured data and the Locations page', () => {
    const [branch] = dojangBranches
    const settings = siteSettings.contact.headquartersAddress
    assert.equal(settings.street, branch.address.street)
    assert.equal(settings.district, branch.address.district)
    assert.equal(settings.mapLocationUrl, branch.googleMapsUrl)

    const graph = buildSiteJsonLd()['@graph'] as unknown as GraphNode[]
    const organization = graph.find((node) => node['@id'].endsWith('/#organization'))
    assert.equal(organization?.address?.streetAddress, branch.address.street)
    assert.equal(organization?.address?.addressRegion, branch.address.district)
    assert.ok(organization?.location?.[0]['@id'].endsWith(`#${HQ}`), 'structured data lists another branch first')
  })

  it('gives each dojang the postal code of its own sangkat', () => {
    const graph = buildSiteJsonLd()['@graph'] as unknown as GraphNode[]
    const code = (id: string) => graph.find((node) => node['@id'].endsWith(`/#${id}`))?.address?.postalCode
    assert.equal(code('organization'), '120806') // Kouk Khleang (120803 is Khmuonh)
    assert.equal(code(HQ), '120806')
    assert.equal(code('olympic-branch'), '120307') // Veal Vong (120301 is Ou Ruessei Ti Muoy)
  })

  it('gives every branch a page of its own', () => {
    assert.deepEqual(Object.keys(BRANCH_PAGES).sort(), dojangBranches.map((branch) => branch.id).sort())
    for (const branch of dojangBranches) assert.notEqual(branchPagePath(branch.id), '/locations', branch.id)
  })

  it('is never given to the Olympic branch in anything a visitor reads', () => {
    const found: string[] = []
    for (const folder of ['app', 'components', 'config', 'content', 'data', 'lib']) {
      for (const file of readdirSync(folder, { recursive: true, encoding: 'utf8' })) {
        const isCode = /\.tsx?$/.test(file)
        if (!isCode && !/\.(json|md)$/.test(file)) continue
        readFileSync(path.join(folder, file), 'utf8')
          .split('\n')
          .forEach((line, index) => {
            if (isCode && /^\s*(\/\/|\/?\*)/.test(line)) return // code comments are not shown to anyone
            if (OLYMPIC_AS_HQ.some((pattern) => pattern.test(line))) found.push(`${folder}/${file}:${index + 1}`)
          })
      }
    }
    assert.deepEqual(found, [])
  })
})
