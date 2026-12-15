import type { Payload } from 'payload'

// Placeholder media used until real assets are uploaded.
// 3 shapes (square, 2:1 wide, 1:2 tall) × 3 colours (red, green, blue) = 9 images,
// so layouts get exercised with mixed shapes and it's easy to tell images apart.

export type PlaceholderShape = 'square' | 'wide' | 'tall'
export type PlaceholderColor = 'red' | 'green' | 'blue'
export type Placeholders = Record<PlaceholderShape, Record<PlaceholderColor, string>>

export const SHAPES: PlaceholderShape[] = ['square', 'wide', 'tall']
export const COLORS: PlaceholderColor[] = ['red', 'green', 'blue']

// Extreme ratios on purpose (2:1 / 1:2) to stress-test layouts.
export const shapes: Record<PlaceholderShape, { w: number; h: number; label: string }> = {
  square: { w: 1200, h: 1200, label: 'Square' },
  wide: { w: 1600, h: 800, label: 'Wide' },
  tall: { w: 800, h: 1600, label: 'Tall' },
}

const palette: Record<PlaceholderColor, { fill: string; stroke: string; text: string; label: string }> = {
  red: { fill: '#f4a3a3', stroke: '#e07a7a', text: '#8a2b2b', label: 'Red' },
  green: { fill: '#a8dfb0', stroke: '#7cc488', text: '#2b6b36', label: 'Green' },
  blue: { fill: '#a6c8f2', stroke: '#7aa6dc', text: '#24508a', label: 'Blue' },
}

export const placeholderSvg = (shape: PlaceholderShape, color: PlaceholderColor) => {
  const { w, h, label } = shapes[shape]
  const c = palette[color]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${c.fill}"/><path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="${c.stroke}" stroke-width="4"/><text x="${w / 2}" y="${h / 2 - 10}" font-family="sans-serif" font-size="64" fill="${c.text}" text-anchor="middle">${label} ${c.label}</text><text x="${w / 2}" y="${h / 2 + 60}" font-family="sans-serif" font-size="48" fill="${c.text}" text-anchor="middle">${w}×${h}</text></svg>`
}

export const createPlaceholders = async (payload: Payload): Promise<Placeholders> => {
  const ids = {} as Placeholders
  for (const shape of SHAPES) {
    ids[shape] = {} as Record<PlaceholderColor, string>
    for (const color of COLORS) {
      const data = Buffer.from(placeholderSvg(shape, color))
      const doc = await payload.create({
        collection: 'media',
        data: { alt: `Placeholder (${shape}, ${color})` },
        file: {
          name: `placeholder-${shape}-${color}.svg`,
          data,
          mimetype: 'image/svg+xml',
          size: data.length,
        },
      })
      ids[shape][color] = doc.id
    }
  }
  return ids
}

// Small seeded PRNG so re-running produces the same "random" content.
export const createRandom = (seed = 1) => {
  let s = seed >>> 0
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const int = (min: number, max: number) => min + Math.floor(next() * (max - min + 1))
  const pick = <T>(arr: readonly T[]): T => arr[Math.floor(next() * arr.length)]
  const shuffle = <T>(arr: T[]): T[] => {
    const a = [...arr]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }
  return { next, int, pick, shuffle }
}

type Random = ReturnType<typeof createRandom>

// Any one of the 9 placeholders.
export const randomPlaceholder = (ph: Placeholders, random: Random): string =>
  ph[random.pick(SHAPES)][random.pick(COLORS)]

// `count` placeholders with the three shapes split as evenly as possible (random colour each), in random order.
export const balancedPlaceholders = (ph: Placeholders, count: number, random: Random): string[] => {
  const order = random.shuffle([...SHAPES])
  const list = Array.from({ length: count }, (_, i) => ph[order[i % 3]][random.pick(COLORS)])
  return random.shuffle(list)
}
