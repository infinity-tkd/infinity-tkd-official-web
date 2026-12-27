/**
 * The link an arrow key leads to in a menu, whether it is a list or a grid: the nearest one in that direction, or null
 * when there is none.
 */
export function neighbour(links: HTMLElement[], from: HTMLElement, key: string): HTMLElement | null {
  const here = from.getBoundingClientRect()
  const middle = here.left + here.width / 2
  const found = links
    .filter((link) => link !== from)
    .map((link) => {
      const box = link.getBoundingClientRect()
      const sameRow = Math.min(box.bottom, here.bottom) - Math.max(box.top, here.top) > 4
      const aside = box.left + box.width / 2 - middle
      if (key === 'ArrowRight') return { link, far: sameRow && aside > 0 ? aside : NaN }
      if (key === 'ArrowLeft') return { link, far: sameRow && aside < 0 ? -aside : NaN }
      const down = key === 'ArrowDown' ? box.top - here.bottom : here.top - box.bottom
      // The next row counts most, then the column.
      return { link, far: down > -4 ? Math.max(0, down) * 1000 + Math.abs(aside) : NaN }
    })
    .filter(({ far }) => !Number.isNaN(far))
    .sort((a, b) => a.far - b.far)
  return found[0]?.link ?? null
}