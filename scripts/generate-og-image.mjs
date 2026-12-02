/**
 * Draws public/og-image-v2.png: the picture Telegram, Facebook, Messenger, WhatsApp and X show when a link to the
 * website is shared. It follows the layout all Infinity sites share (the "Link Preview (Open Graph) Handoff"): only
 * the headline and the site label differ between sites. Sizes are px on the 1200 x 630 canvas.
 *
 *   npm run og-image
 *
 * Needs Google Chrome (set PW_CHANNEL= to use Playwright's own Chromium) and the internet, for the two brand fonts.
 * Facebook and others keep a copy of a picture by its address: after changing the picture, give it a new file name
 * (og-image-v3.png) here and in lib/seo.ts. The first version, public/og-image.png, stays for links already shared.
 */
import { readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUTPUT = path.join(ROOT, 'public', 'og-image-v2.png')

// The headline is the one the owner chose from the handoff. Its Khmer line is the website's own wording for "from
// the first white belt to black belt" (the home page introduction in data/translations/km.ts); "and beyond" has no
// approved Khmer yet. "Phnom Penh, Cambodia" and its Khmer are the website's too.
const HEADLINE_LINES = ['From first white', 'belt to black belt', 'and beyond.']
const HEADLINE_KHMER = 'ចាប់ពីខ្សែក្រវាត់សដំបូងរហូតដល់ខ្សែក្រវាត់ខ្មៅ។'
const SITE_LABEL = 'Phnom Penh, Cambodia'
const SITE_LABEL_KHMER = 'រាជធានីភ្នំពេញ កម្ពុជា'

// The official logo file, drawn as it is (the picture only crops the empty space around it).
const logo = readFileSync(path.join(ROOT, 'public', 'logo.svg'), 'utf8')

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600&family=Kantumruy+Pro:wght@400;500&display=block">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #000000; -webkit-font-smoothing: antialiased; }
  .edge { position: absolute; left: 0; top: 88px; width: 16px; height: 236px; background: #EF2F38; }
  .words { position: absolute; left: 80px; top: 76px; white-space: nowrap; }
  h1 { font: 600 66px/1.2 'Montserrat'; letter-spacing: -1.3px; color: #FFFFFF; }
  .khmer { margin-top: 30px; font: 400 30px/1.6 'Kantumruy Pro'; color: #D0D0D0; }
  .label { position: absolute; left: 80px; bottom: 72px; display: flex; align-items: baseline; gap: 22px; white-space: nowrap; }
  .label strong { font: 600 36px/1.2 'Montserrat'; color: #FFFFFF; }
  .label span { font: 500 35px/1.2 'Kantumruy Pro'; color: #D0D0D0; }
  .logo { position: absolute; right: 80px; top: 50%; transform: translateY(-50%); }
  .logo svg { display: block; }
</style>
</head>
<body>
  <div class="edge"></div>
  <div class="words">
    <h1>${HEADLINE_LINES.join('<br>')}</h1>
    <p class="khmer">${HEADLINE_KHMER}</p>
  </div>
  <div class="logo">${logo}</div>
  <div class="label"><strong>${SITE_LABEL}</strong><span>${SITE_LABEL_KHMER}</span></div>
</body>
</html>`

const channel = process.env.PW_CHANNEL === undefined ? 'chrome' : process.env.PW_CHANNEL || undefined
// Grey (not coloured) smoothing of text edges: the screen's own LCD smoothing would leave red and blue fringes that
// show once a chat app resizes the picture.
const browser = await chromium.launch({ channel, args: ['--disable-lcd-text', '--font-render-hinting=none'] })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  await page.setContent(html, { waitUntil: 'networkidle' })

  const fontsLoaded = await page.evaluate(
    async (wanted) => Promise.all(wanted.map(async ([font, text]) => (await document.fonts.load(font, text)).length > 0)),
    [
      ['600 66px "Montserrat"', HEADLINE_LINES.join(' ')],
      ['400 30px "Kantumruy Pro"', HEADLINE_KHMER],
      ['500 35px "Kantumruy Pro"', SITE_LABEL_KHMER],
    ]
  )
  if (fontsLoaded.includes(false)) throw new Error(`A brand font did not load (is the internet reachable?): ${fontsLoaded.join(', ')}`)

  // "Width 420" is the width of the logo itself, so the square canvas of the file is cropped to the drawing.
  await page.evaluate(() => {
    const svg = document.querySelector('.logo svg')
    const box = svg.getBBox()
    svg.setAttribute('viewBox', `${box.x} ${box.y} ${box.width} ${box.height}`)
    svg.setAttribute('width', '420')
    svg.setAttribute('height', String((420 * box.height) / box.width))
  })
  await page.evaluate(() => document.fonts.ready)

  // Nothing may run into the logo or off the picture.
  const boxes = await page.evaluate(() => {
    const rect = (selector) => document.querySelector(selector).getBoundingClientRect().toJSON()
    return { words: rect('.words'), label: rect('.label'), logo: rect('.logo svg') }
  })
  if (boxes.words.right > boxes.logo.left - 20) throw new Error(`The headline runs into the logo (ends at ${Math.round(boxes.words.right)} px, logo starts at ${Math.round(boxes.logo.left)} px)`)
  if (boxes.label.right > 1120) throw new Error(`The site label is too long (ends at ${Math.round(boxes.label.right)} px of 1200)`)
  if (boxes.label.top < boxes.logo.bottom && boxes.label.right > boxes.logo.left) throw new Error('The site label overlaps the logo')

  await page.screenshot({ path: OUTPUT, type: 'png' })
  console.log(`Wrote ${path.relative(ROOT, OUTPUT)} (${Math.round(statSync(OUTPUT).size / 1024)} KB)`)
  console.log(`Headline ends at ${Math.round(boxes.words.right)} px, logo ${Math.round(boxes.logo.left)}-${Math.round(boxes.logo.right)} x ${Math.round(boxes.logo.top)}-${Math.round(boxes.logo.bottom)}, label ends at ${Math.round(boxes.label.right)} px`)
} finally {
  await browser.close()
}
