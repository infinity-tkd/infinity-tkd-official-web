/**
 * Draws the free charts of /charts from the website's own data (lib/charts.ts): the belt order and Taegeuk 1 to 8, each as
 * an A4 PDF and as a picture. Every drawing is made here; no photo and no picture from anywhere else.
 *
 *   npm run charts                      the English charts, into public/charts
 *   npm run charts -- km C:/some/folder the Khmer charts, into that folder (for the person who checks the Khmer)
 *
 * The Khmer charts go into public/charts only when somebody who reads Khmer has approved them: run `npm run charts -- km`
 * then, and set KHMER_CHARTS_READY in data/chartFiles.ts.
 *
 * Needs Google Chrome (set PW_CHANNEL= to use Playwright's own Chromium) and the internet, for the fonts.
 */
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { chromium } from '@playwright/test'
import { chartContent, chartFingerprint, type ChartContent, type ChartId, type ChartLanguage } from '@/lib/charts'

const ROOT = process.cwd()
const NAMES: Record<ChartId, string> = { belts: 'taekwondo-belt-order', taegeuk: 'taegeuk-1-to-8' }
const language = (process.argv[2] ?? 'en') as ChartLanguage
const folder = process.argv[3] ?? path.join(ROOT, 'public', 'charts')
const logo = readFileSync(path.join(ROOT, 'public', 'logo.svg'), 'utf8')

/** A tied belt lying flat: the band, two ends and the knot. */
const belt = (colour: string, edge: string) => `
<svg class="belt" viewBox="0 0 220 96" aria-hidden="true">
  <g fill="${colour}" stroke="${edge}" stroke-width="1.6" stroke-linejoin="round">
    <path d="M104 40 L70 90 L88 94 L118 48 Z"/>
    <path d="M116 40 L150 90 L132 94 L102 48 Z"/>
    <rect x="2" y="20" width="216" height="24" rx="3"/>
    <path d="M94 15 Q110 10 127 17 L125 48 Q110 54 95 47 Z"/>
  </g>
  <g fill="none" stroke="${colour === '#000000' ? '#ffffff' : '#000000'}" stroke-opacity="0.22" stroke-width="0.8">
    <path d="M4 28 H93 M4 36 H93 M127 28 H216 M127 36 H216"/>
  </g>
</svg>`

/** The sign of a form: three lines, top to bottom, full or broken. */
const sign = (lines: readonly boolean[]) => `
<svg class="sign" viewBox="0 0 60 44" aria-hidden="true" fill="#18181b">
  ${lines.map((full, row) => (full ? `<rect x="0" y="${row * 17}" width="60" height="10"/>` : `<rect x="0" y="${row * 17}" width="26" height="10"/><rect x="34" y="${row * 17}" width="26" height="10"/>`)).join('')}
</svg>`

const beltRows = ({ belts, columns }: ChartContent) => `
<div class="heads"><span></span>${columns.map((column) => `<span>${column}</span>`).join('')}</div>
<ol class="belts">${belts
  .map(
    ({ name, hangul, sound, rank, forms, colour, edge }) => `
  <li>${belt(colour, edge)}
    <div><strong>${name}</strong><span class="ko">${hangul} <i>${sound}</i></span></div>
    <span class="rank">${rank}</span>
    <span>${forms}</span>
  </li>`
  )
  .join('')}</ol>`

const formCards = ({ forms }: ChartContent) => `
<ol class="forms">${forms
  .map(
    ({ number, name, hangul, sign: signName, signHangul, lines, meaning, belt: beltName, colour, edge }) => `
  <li>
    <b class="number">${number}</b>
    <div class="what"><strong>${name}</strong><span class="ko">${hangul}</span>
      <span class="belt-line"><i style="background:${colour};border-color:${edge}"></i>${beltName}</span></div>
    <div class="means">${sign(lines)}<span class="ko">${signName} ${signHangul}</span><em>${meaning}</em></div>
  </li>`
  )
  .join('')}</ol>`

const html = (chart: ChartContent) => `<!doctype html>
<html lang="${chart.language}">
<head>
<meta charset="utf-8">
<title>${chart.title} | Infinity Taekwondo</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Kantumruy+Pro:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500&display=block">
<style>
  @page { size: A4; margin: 0; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { width: 210mm; height: 297mm; overflow: hidden; display: flex; flex-direction: column; padding: 13mm 14mm 11mm; background: #fff; color: #18181b; font: 500 10.4pt/1.4 'Montserrat', 'Kantumruy Pro', 'Noto Sans KR', sans-serif; }
  html[lang='km'] body { line-height: 1.6; }
  header { display: flex; align-items: center; gap: 6mm; padding-bottom: 6mm; border-bottom: 0.6mm solid #18181b; }
  header svg { width: 24mm; height: auto; flex: none; }
  h1 { font-size: 25pt; line-height: 1.15; font-weight: 800; letter-spacing: -0.02em; }
  html[lang='km'] h1 { font-size: 23pt; line-height: 1.5; font-weight: 700; letter-spacing: 0; }
  header p { margin-top: 1.5mm; color: #52525b; font-size: 10.6pt; }
  main { flex: 1; min-height: 0; display: flex; flex-direction: column; }
  ol { list-style: none; }
  strong { display: block; font-size: 12.6pt; font-weight: 700; }
  .ko { color: #52525b; font-size: 9.6pt; }
  .ko i { font-style: normal; }
  .heads, .belts li { display: grid; grid-template-columns: 40mm 48mm 36mm 1fr; column-gap: 5mm; align-items: center; }
  .heads { padding: 4mm 0 2mm; color: #52525b; font-size: 8.6pt; font-weight: 600; }
  .belts { flex: 1; display: flex; flex-direction: column; }
  .belts li { flex: 1; border-top: 0.2mm solid #d4d4d8; font-size: 9.6pt; }
  .belts .belt { width: 40mm; height: auto; }
  .rank { font-weight: 600; }
  .forms { flex: 1; display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 1fr; column-gap: 9mm; }
  .forms li { display: grid; grid-template-columns: 11mm 1fr 27mm; align-items: center; column-gap: 3mm; border-bottom: 0.2mm solid #d4d4d8; }
  .number { font-size: 31pt; line-height: 1.3; font-weight: 800; color: #ef2f38; }
  .what strong { font-size: 11.8pt; white-space: nowrap; }
  .what .ko { display: block; }
  .belt-line { display: flex; align-items: center; gap: 2mm; margin-top: 2.5mm; font-size: 9.2pt; }
  .belt-line i { width: 9mm; height: 2.6mm; border: 0.25mm solid; border-radius: 0.5mm; flex: none; }
  .means { display: flex; flex-direction: column; align-items: center; text-align: center; }
  .means .sign { width: 17mm; height: auto; margin-bottom: 2mm; }
  .means em { font-style: normal; font-weight: 600; font-size: 9.4pt; line-height: 1.35; }
  html[lang='km'] .means em { line-height: 1.6; }
  .note { padding: 3.5mm 0; border-top: 0.2mm solid #d4d4d8; color: #52525b; font-size: 9.4pt; }
  .forms + .note { border-top: 0; }
  footer { display: flex; justify-content: space-between; align-items: end; gap: 8mm; padding-top: 4.5mm; border-top: 0.6mm solid #18181b; font-size: 8.8pt; color: #3f3f46; }
  footer b { display: block; font-size: 10.6pt; color: #18181b; }
  footer div:last-child { text-align: right; white-space: nowrap; }
  footer .web { color: #c81e27; font-weight: 700; }
</style>
</head>
<body>
  <header>${logo}<div><h1>${chart.title}</h1><p>${chart.intro}</p></div></header>
  <main>${chart.id === 'belts' ? beltRows(chart) : formCards(chart)}<p class="note">${chart.note}</p></main>
  <footer>
    <div><b>${chart.school}</b>${chart.addresses.join('<br>')}</div>
    <div><b>${chart.free}</b><span class="web">${chart.website}</span><br>${chart.phone}</div>
  </footer>
</body>
</html>`

mkdirSync(folder, { recursive: true })
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'chrome' })
const record: Record<string, { fingerprint: string; pdf: number; picture: number }> = {}
for (const id of ['belts', 'taegeuk'] as const) {
  // A4 at 96 dots per inch, drawn twice as fine for the picture.
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 })
  await page.setContent(html(chartContent(id, language)), { waitUntil: 'networkidle' })
  const problems = await page.evaluate(async () => {
    const box = document.querySelector('header svg')! as SVGSVGElement
    const { x, y, width, height } = box.getBBox()
    box.setAttribute('viewBox', `${x} ${y} ${width} ${height}`)
    box.removeAttribute('height')
    await document.fonts.ready
    const missing = ['Montserrat', 'Kantumruy Pro', 'Noto Sans KR'].filter((family) => ![...document.fonts].some((font) => font.family.replaceAll('"', '') === family && font.status === 'loaded'))
    const cut = [...document.querySelectorAll('li, header, main, footer, li *')].filter((part) => !(part instanceof SVGElement) && (part.scrollWidth > part.clientWidth + 1 || part.scrollHeight > part.clientHeight + 1) && getComputedStyle(part).display !== 'inline').map((part) => part.textContent!.trim().slice(0, 40))
    return { missing, cut, over: document.body.scrollHeight > document.body.clientHeight + 1 }
  })
  const needed = problems.missing.filter((family) => family !== 'Kantumruy Pro' || language === 'km')
  if (needed.length || problems.over || problems.cut.length) throw new Error(`${id} (${language}): ${JSON.stringify({ ...problems, missing: needed })}`)

  const name = path.join(folder, `${NAMES[id]}-${language}`)
  await page.pdf({ path: `${name}.pdf`, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true })
  await page.screenshot({ path: `${name}.jpg`, type: 'jpeg', quality: 86 })
  record[id] = { fingerprint: chartFingerprint(id, language), pdf: statSync(`${name}.pdf`).size, picture: statSync(`${name}.jpg`).size }
  console.log(`${name}: PDF ${Math.round(record[id].pdf / 1024)} KB, picture ${Math.round(record[id].picture / 1024)} KB`)
  await page.close()
}
await browser.close()

// What was drawn, for the page (file sizes) and for the test that compares it with today's data.
if (!process.argv[3]) {
  const file = path.join(ROOT, 'data', 'chartFiles.json')
  let all = {}
  try { all = JSON.parse(readFileSync(file, 'utf8')) } catch { /* the first run */ }
  writeFileSync(file, `${JSON.stringify({ ...all, [language]: record }, null, 2)}\n`)
}
