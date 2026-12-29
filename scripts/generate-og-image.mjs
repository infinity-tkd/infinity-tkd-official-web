/**
 * Draws public/og-image-v3.png: the picture Telegram, Facebook, Messenger, WhatsApp and X show when a link to the
 * website is shared. It follows the layout all Infinity sites share (the "Link Preview (Open Graph) Handoff"): only
 * the headline and the site label differ between sites. Sizes are px on the 1200 x 630 canvas.
 *
 * It also draws the pictures in public/share: the pages people share most have their own headline and photo. Their
 * words are in data/sharePictures.json (see lib/sharePictures.ts).
 *
 *   npm run og-image              every picture
 *   npm run og-image -- /pricing  only the picture of that page
 *
 * Needs Google Chrome (set PW_CHANNEL= to use Playwright's own Chromium) and the internet, for the two brand fonts.
 * Facebook and others keep a copy of a picture by its address: after changing the picture, give it a new file name
 * (og-image-v4.png) here and in lib/seo.ts. The older pictures, og-image.png and og-image-v2.png, stay for links
 * already shared.
 */
import { mkdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUTPUT = path.join(ROOT, 'public', 'og-image-v3.png')

// The slogan of every Infinity site (config/siteSettings.ts), chosen by the owner. Its Khmer line is the one on the
// registration page (t.common.slogan in data/translations/km.ts).
const HEADLINE_LINES = ['A little courage.', 'Infinite', 'possibilities.']
const HEADLINE_KHMER = 'ភាពក្លាហានបន្តិច។ លទ្ធភាពគ្មានដែនកំណត់។'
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

const PAGES = JSON.parse(readFileSync(path.join(ROOT, 'data', 'sharePictures.json'), 'utf8'))
const photo = (file) => `data:image/jpeg;base64,${readFileSync(path.join(ROOT, 'public', file)).toString('base64')}`

/** One page's picture: its photo on the right, fading into the black that carries the words. */
const pageHtml = ({ headline, khmer, photo: file, at }) => `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600&family=Kantumruy+Pro:wght@400;500&display=block">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #000000; -webkit-font-smoothing: antialiased; }
  .photo { position: absolute; right: 0; top: 0; width: 690px; height: 630px; object-fit: cover; object-position: ${at}; }
  .fade { position: absolute; right: 0; top: 0; width: 692px; height: 630px; background: linear-gradient(90deg, #000 0%, rgb(0 0 0 / 0.82) 18%, rgb(0 0 0 / 0.28) 42%, rgb(0 0 0 / 0) 62%); }
  .edge { position: absolute; left: 0; top: 88px; width: 16px; height: 236px; background: #EF2F38; }
  .words { position: absolute; left: 80px; top: 76px; }
  h1 { font: 600 62px/1.2 'Montserrat'; letter-spacing: -1.3px; color: #FFFFFF; white-space: nowrap; }
  .khmer { margin-top: 26px; width: 520px; font: 400 28px/1.65 'Kantumruy Pro'; color: #D0D0D0; }
  .sign { position: absolute; left: 80px; bottom: 60px; display: flex; align-items: center; gap: 24px; white-space: nowrap; }
  .sign svg { display: block; }
  .sign strong { display: block; font: 600 29px/1.3 'Montserrat'; color: #FFFFFF; }
  .sign span { display: block; font: 500 23px/1.4 'Montserrat'; color: #D0D0D0; }
</style>
</head>
<body>
  <img class="photo" src="${photo(file)}" alt="">
  <div class="fade"></div>
  <div class="edge"></div>
  <div class="words"><h1>${headline.join('<br>')}</h1><p class="khmer">${khmer}</p></div>
  <div class="sign">${logo}<div><strong>Infinity Taekwondo</strong><span>${SITE_LABEL}</span></div></div>
</body>
</html>`

/** Crops the empty space around the logo file and gives it a width, or a height. */
const sizeLogo = (page, selector, size) =>
  page.evaluate(
    ([selector, { width, height }]) => {
      const svg = document.querySelector(selector)
      const box = svg.getBBox()
      svg.setAttribute('viewBox', `${box.x} ${box.y} ${box.width} ${box.height}`)
      svg.setAttribute('width', String(width ?? (height * box.width) / box.height))
      svg.setAttribute('height', String(height ?? (width * box.height) / box.width))
    },
    [selector, size]
  )

const only = process.argv.slice(2)
for (const page of only) if (!(page in PAGES)) throw new Error(`${page} is not in data/sharePictures.json`)

async function drawPage(browser, name, picture) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  await page.setContent(pageHtml(picture), { waitUntil: 'networkidle' })
  const loaded = await page.evaluate(
    async (wanted) => Promise.all(wanted.map(async ([font, text]) => (await document.fonts.load(font, text)).length > 0)),
    [['600 62px "Montserrat"', picture.headline.join(' ')], ['400 28px "Kantumruy Pro"', picture.khmer], ['500 23px "Montserrat"', SITE_LABEL]]
  )
  if (loaded.includes(false)) throw new Error(`${name}: a brand font did not load (is the internet reachable?)`)
  await sizeLogo(page, '.sign svg', { height: 84 })
  await page.evaluate(() => document.fonts.ready)
  const boxes = await page.evaluate(() => {
    const rect = (selector) => document.querySelector(selector).getBoundingClientRect().toJSON()
    return { headline: rect('h1'), words: rect('.words'), sign: rect('.sign') }
  })
  const end = 80 + (await page.evaluate(() => { const range = document.createRange(); range.selectNodeContents(document.querySelector('h1')); return range.getBoundingClientRect().width }))
  if (end > 700) throw new Error(`${name}: the headline runs into the photo (ends at ${Math.round(end)} px)`)
  if (boxes.words.bottom > boxes.sign.top - 16) throw new Error(`${name}: the words run into the name at the bottom`)
  const output = path.join(ROOT, 'public', picture.file)
  mkdirSync(path.dirname(output), { recursive: true })
  await page.screenshot({ path: output, type: 'jpeg', quality: 88 })
  await page.close()
  console.log(`Wrote public${picture.file} (${Math.round(statSync(output).size / 1024)} KB), headline ends at ${Math.round(end)} px`)
}

const channel = process.env.PW_CHANNEL === undefined ? 'chrome' : process.env.PW_CHANNEL || undefined
// Grey (not coloured) smoothing of text edges: the screen's own LCD smoothing would leave red and blue fringes that
// show once a chat app resizes the picture.
const browser = await chromium.launch({ channel, args: ['--disable-lcd-text', '--font-render-hinting=none'] })
try {
  await Promise.all(Object.entries(PAGES).filter(([page]) => !only.length || only.includes(page)).map(([page, picture]) => drawPage(browser, page, picture)))
  if (only.length) process.exit(0)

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
  await sizeLogo(page, '.logo svg', { width: 420 })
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
