/**
 * Draws a tied black belt with a name stitched on one end (the page /korean-name). Our own drawing, made in the visitor's
 * browser on a canvas; the picture people share is exactly the one they see.
 */

export const PICTURE_SIZES = {
  post: { width: 1080, height: 1350 },
  story: { width: 1080, height: 1920 },
} as const
export type PictureSize = keyof typeof PICTURE_SIZES

export interface BeltPicture {
  size: PictureSize
  /** The name in Korean letters. */
  korean: string
  /** The name as it was typed. */
  name: string
  /** A small line under the name, such as "Just for fun". */
  note: string
  /** The font families, as the page loaded them. */
  fonts: { stitched: string; text: string }
  /** The school's logo, once it has loaded. */
  logo?: CanvasImageSource
}

const CLOTH = '#18181b'
const CLOTH_EDGE = '#09090b'
const SEAM = 'rgba(255,255,255,0.13)'
const THREAD = '#fafafa'

type Ctx = CanvasRenderingContext2D

/** A strip of belt cloth with its rows of stitching, from 0,0 to width,length. */
function strip(ctx: Ctx, width: number, length: number, alongWidth = false) {
  const across = alongWidth ? length : width
  const cloth = alongWidth ? ctx.createLinearGradient(0, 0, 0, length) : ctx.createLinearGradient(0, 0, width, 0)
  cloth.addColorStop(0, CLOTH_EDGE)
  cloth.addColorStop(0.18, CLOTH)
  cloth.addColorStop(0.55, '#27272a')
  cloth.addColorStop(1, CLOTH_EDGE)
  ctx.fillStyle = cloth
  ctx.fillRect(0, 0, width, length)
  ctx.strokeStyle = SEAM
  ctx.lineWidth = 2
  ctx.setLineDash([9, 5])
  const rows = 8
  for (let row = 0; row <= rows; row++) {
    const at = 12 + ((across - 24) / rows) * row
    ctx.beginPath()
    if (alongWidth) { ctx.moveTo(0, at); ctx.lineTo(width, at) } else { ctx.moveTo(at, 0); ctx.lineTo(at, length) }
    ctx.stroke()
  }
  ctx.setLineDash([])
}

function withShadow(ctx: Ctx, draw: () => void) {
  ctx.save()
  ctx.shadowColor = 'rgba(24,24,27,0.35)'
  ctx.shadowBlur = 34
  ctx.shadowOffsetY = 18
  draw()
  ctx.restore()
}

/** Letters like embroidery: white thread that runs slightly slanted, one letter under the other. */
function stitchedName(ctx: Ctx, letters: string[], width: number, length: number, family: string) {
  if (letters.length === 0) return
  const size = Math.min(width * 0.74, (length / letters.length) * 0.9)
  const step = Math.min(size * 1.14, length / letters.length)
  const thread = document.createElement('canvas')
  thread.width = Math.ceil(width)
  thread.height = Math.ceil(length)
  const t = thread.getContext('2d')
  if (!t) return
  t.font = `800 ${size}px ${family}`
  t.textAlign = 'center'
  t.textBaseline = 'middle'
  t.fillStyle = THREAD
  letters.forEach((letter, index) => t.fillText(letter, width / 2, step * (index + 0.5)))
  t.globalCompositeOperation = 'source-atop'
  t.strokeStyle = 'rgba(113,113,122,0.5)'
  t.lineWidth = 1.2
  for (let x = -length; x < width; x += 5) {
    t.beginPath()
    t.moveTo(x, length)
    t.lineTo(x + length * 0.9, 0)
    t.stroke()
  }
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.9)'
  ctx.shadowBlur = 3
  ctx.shadowOffsetY = 3
  ctx.drawImage(thread, 0, 0)
  ctx.restore()
}

/** The largest font size at which the text fits the width. */
function fittedSize(ctx: Ctx, text: string, font: (size: number) => string, size: number, width: number) {
  ctx.font = font(size)
  return Math.min(size, (size * width) / Math.max(1, ctx.measureText(text).width))
}

export function drawBelt(canvas: HTMLCanvasElement, { size, korean, name, note, fonts, logo }: BeltPicture) {
  const { width, height } = PICTURE_SIZES[size]
  if (canvas.width !== width) canvas.width = width
  if (canvas.height !== height) canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.setTransform(1, 0, 0, 1, 0, 0)

  // A white uniform in soft light, with the two edges of the jacket.
  const paper = ctx.createLinearGradient(0, 0, width, height)
  paper.addColorStop(0, '#ffffff')
  paper.addColorStop(1, '#e4e4e7')
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, width, height)
  const story = size === 'story'
  const bandTop = story ? 520 : 226
  const middle = width / 2
  ctx.strokeStyle = 'rgba(161,161,170,0.45)'
  ctx.lineWidth = 3
  for (const [fromX, toX] of [[middle - 330, middle + 70], [middle + 330, middle + 40]]) {
    ctx.beginPath()
    ctx.moveTo(fromX, 0)
    ctx.lineTo(toX, bandTop)
    ctx.stroke()
  }

  const band = 178
  const endWidth = 204
  const bottomText = story ? 330 : 250
  const endLength = height - bandTop - band - bottomText + 40

  // The two hanging ends, behind the knot.
  const letters = [...korean.replaceAll(' ', '')]
  for (const side of [1, -1]) {
    ctx.save()
    ctx.translate(middle + side * 26, bandTop + band * 0.62)
    ctx.rotate((-side * 11 * Math.PI) / 180)
    ctx.translate(-endWidth / 2, 0)
    withShadow(ctx, () => { ctx.fillStyle = CLOTH; ctx.fillRect(0, 0, endWidth, endLength) })
    strip(ctx, endWidth, endLength)
    // The folded and sewn tip.
    ctx.strokeStyle = 'rgba(255,255,255,0.3)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(8, endLength - 26)
    ctx.lineTo(endWidth - 8, endLength - 26)
    ctx.stroke()
    const clear = 150
    if (side === -1) {
      ctx.translate(0, clear)
      stitchedName(ctx, letters, endWidth, endLength - clear - 50, fonts.stitched)
    } else if (logo) {
      const mark = endWidth * 0.9
      ctx.drawImage(logo, (endWidth - mark) / 2, endLength - mark - 60, mark, mark)
    }
    ctx.restore()
  }

  // The belt round the waist.
  ctx.save()
  ctx.translate(-20, bandTop)
  withShadow(ctx, () => { ctx.fillStyle = CLOTH; ctx.fillRect(0, 0, width + 40, band) })
  strip(ctx, width + 40, band, true)
  ctx.restore()

  // The knot: one piece folded over, a little wider at the top.
  ctx.save()
  ctx.translate(middle, bandTop + band / 2)
  ctx.rotate((-7 * Math.PI) / 180)
  const knot = new Path2D('M-128 -112 Q0 -132 132 -106 L108 104 Q0 128 -112 110 Z')
  withShadow(ctx, () => { ctx.fillStyle = CLOTH; ctx.fill(knot) })
  ctx.clip(knot)
  ctx.translate(-140, -130)
  ctx.rotate((5 * Math.PI) / 180)
  strip(ctx, 300, 280, true)
  ctx.restore()

  // Who it is, and where the picture comes from.
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  const base = height - (story ? 190 : 142)
  const title = name.trim()
  if (title) {
    const face = (px: number) => `800 ${px}px ${fonts.text}`
    const px = fittedSize(ctx, title, face, 62, width - 160)
    ctx.font = face(px)
    ctx.fillStyle = '#18181b'
    ctx.fillText(title, middle, base)
  }
  ctx.font = `600 27px ${fonts.text}`
  ctx.fillStyle = '#52525b'
  ctx.fillText(note, middle, base + 44)
  ctx.font = `700 27px ${fonts.text}`
  ctx.fillStyle = '#c8232c'
  ctx.fillText('www.infinitytkd.asia', middle, base + 82)
}
