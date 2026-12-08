/**
 * The site links only to Infinity Taekwondo's own accounts. Run with: npm run test:unit
 *
 * Other schools own the "infinitytaekwondo" handles (Facebook and a school in Texas, Instagram and a school in
 * Indonesia, TikTok, YouTube), so a link to one of them sends families to the wrong school, and a `sameAs` to one of
 * them tells Google and AI assistants that the other school is us.
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { siteSettings } from '@/config/siteSettings'
import { MESSAGING_LINKS, TELEGRAM_HANDLE } from '@/config/navigation'
import { buildSiteJsonLd } from '@/lib/structuredData'

const OUR_ACCOUNTS: Record<string, string> = {
  Facebook: 'https://www.facebook.com/infinity.tkd.kh',
  TikTok: 'https://www.tiktok.com/@infinity.tkd',
  Instagram: 'https://www.instagram.com/infinity.tkd/',
  LinkedIn: 'https://www.linkedin.com/company/infinity-tkd',
}

describe('social accounts', () => {
  it('lists exactly our own accounts', () => {
    const listed = Object.fromEntries(siteSettings.socials.map((social) => [social.platform, social.url]))
    assert.deepEqual(listed, OUR_ACCOUNTS)
  })

  it('never links a look-alike "infinitytaekwondo" account', () => {
    const everyLink = [...siteSettings.socials.map((social) => social.url), ...Object.values(MESSAGING_LINKS)]
    for (const link of everyLink) assert.ok(!/infinitytaekwondo/i.test(link), link)
  })

  it('never links or writes to infinitytkd.com, which belongs to another school (Louisiana, USA)', () => {
    // Our address is infinitytkd.asia. An email written to the .com, a safeguarding report included, would be theirs.
    const found: string[] = []
    for (const folder of ['app', 'components', 'config', 'content', 'data', 'lib']) {
      for (const file of readdirSync(folder, { recursive: true, encoding: 'utf8' })) {
        if (!/\.(tsx?|json|md)$/.test(file)) continue
        if (/infinitytkd\.com/i.test(readFileSync(path.join(folder, file), 'utf8'))) found.push(`${folder}/${file}`)
      }
    }
    assert.deepEqual(found, [])
  })

  it('sends Telegram messages to our account', () => {
    assert.equal(MESSAGING_LINKS.telegram, 'https://t.me/infinity_taekwondo')
    assert.equal(TELEGRAM_HANDLE, '@infinity_taekwondo')
  })

  it('gives search engines the same accounts in sameAs', () => {
    const organization = buildSiteJsonLd()['@graph'][0] as { sameAs: string[] }
    assert.deepEqual(organization.sameAs, Object.values(OUR_ACCOUNTS))
  })

  it('can show the same networks on the contact page as in the footer, so adding one reaches both', () => {
    // The two icon lists are inside .tsx files, which these tests cannot import: read the names from the source.
    const networks = (file: string) => {
      const list = readFileSync(path.join(process.cwd(), file), 'utf8').match(/const SOCIAL_ICONS[^{]*\{([^}]*)\}/)?.[1] ?? ''
      return list.split(',').map((entry) => entry.split(':')[0].trim()).filter(Boolean).sort()
    }
    assert.ok(networks('components/Footer.tsx').includes('YouTube'), 'the footer list was not read')
    assert.deepEqual(networks('app/contact/page.tsx'), networks('components/Footer.tsx'))
  })
})
