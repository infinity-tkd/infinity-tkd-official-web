import assert from 'node:assert/strict'
import { existsSync, statSync } from 'node:fs'
import { describe, it } from 'node:test'
import { chartFiles, KHMER_CHARTS_READY } from '@/data/chartFiles'
import drawn from '@/data/chartFiles.json' with { type: 'json' }
import { beltProgression } from '@/data/belts'
import { chartContent, chartFingerprint, type ChartLanguage } from '@/lib/charts'

describe('the free charts', () => {
  it('were drawn from the data as it is today', () => {
    for (const [language, charts] of Object.entries(drawn))
      for (const [id, { fingerprint }] of Object.entries(charts))
        assert.equal(fingerprint, chartFingerprint(id as 'belts' | 'taegeuk', language as ChartLanguage), `${id} (${language}) is out of date: run "npm run charts -- ${language}"`)
  })

  it('are on the website with the size the page shows', () => {
    assert.equal(chartFiles.length, KHMER_CHARTS_READY ? 4 : 2)
    for (const file of chartFiles) {
      assert.equal(statSync(`public${file.pdf}`).size, file.pdfSize, file.pdf)
      assert.equal(statSync(`public${file.picture}`).size, file.pictureSize, file.picture)
    }
  })

  it('keep the Khmer ones off the website until somebody has approved them', () => {
    if (KHMER_CHARTS_READY) return
    assert.ok(!existsSync('public/charts/taekwondo-belt-order-km.pdf'))
    assert.ok(!existsSync('public/charts/taegeuk-1-to-8-km.pdf'))
  })

  it('show every belt, and all eight Taegeuk with the sign Kukkiwon gives each', () => {
    for (const language of ['en', 'km'] as const) {
      assert.equal(chartContent('belts', language).belts.length, beltProgression.length)
      // kukkiwon.or.kr, "Poomsae": Keon, Tae, Ri, Jin, Son, Gam, Gan, Gon. Lines from top to bottom; 1 is a full one.
      const signs = chartContent('taegeuk', language).forms.map((form) => `${form.sign} ${form.signHangul} ${form.lines.map(Number).join('')}`)
      assert.deepEqual(signs, ['Keon 건 111', 'Tae 태 011', 'Ri 리 101', 'Jin 진 001', 'Son 손 110', 'Gam 감 010', 'Gan 간 100', 'Gon 곤 000'])
    }
  })
})
