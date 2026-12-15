import type { Payload } from 'payload'

import { balancedPlaceholders, createRandom, type Placeholders } from './placeholders'

// Lorem-ipsum Fun content for stress-testing the Fun list / gallery layouts.
// Varies: projects per category, title length, tag count, image count, description length.
// Wipes `fun` and `fun-categories`, then recreates them.

const WORDS = (
  'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'
).split(' ')

const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1)

// ---------- lexical helpers ----------
const text = (t: string) => ({
  type: 'text',
  text: t,
  format: 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})
const br = () => ({ type: 'linebreak', version: 1 })
const paragraph = (children: any[]) => ({
  type: 'paragraph',
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  textFormat: 0,
  children,
})
const root = (children: any[]) => ({
  root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children },
})

// ---------- categories ----------
// Lorem titles, 1–2 words each (real category names get entered later).
const CATEGORIES = ['Lorem', 'Ipsum Dolor', 'Sit', 'Amet Elit', 'Tempor', 'Magna Aliqua']

// Uneven on purpose: 1 → 11 projects per category.
const PROJECTS_PER_CATEGORY = [2, 4, 1, 11, 3, 7]

// Image-count range per category (some skew low, one skews high).
const IMAGE_RANGE: [number, number][] = [
  [1, 4],
  [3, 8],
  [5, 5],
  [1, 12],
  [1, 2],
  [1, 3],
]

// ---------- fun tags (lorem, 1–4 words, incl. one very long) ----------
const TAG_TITLES = [
  'Lorem',
  'Ipsum',
  'Dolor Sit',
  'Amet',
  'Consectetur',
  'Adipiscing Elit',
  'Sed Do',
  'Eiusmod Tempor',
  'Incididunt',
  'Ut Labore',
  'Magna',
  'Aliqua Enim',
  'Veniam',
  'Quis Nostrud Exercitation',
  'Ullamco',
  'Nisi',
  'Commodo Consequat',
  'Duis Aute Irure Dolor',
  'Velit',
  'Pariatur',
]

export const seedFun = async (
  payload: Payload,
  placeholders: Placeholders,
): Promise<void> => {
  const random = createRandom(2027)

  const words = (min: number, max: number) =>
    Array.from({ length: random.int(min, max) }, () => random.pick(WORDS))

  const sentence = () => {
    const w = words(4, 16)
    return cap(w.join(' ')) + '.'
  }

  // 0–5 paragraphs of 1–6 sentences; ~1 in 4 paragraphs gets a shift+enter line break.
  const description = (paragraphs: number) => {
    if (paragraphs === 0) return undefined
    return root(
      Array.from({ length: paragraphs }, () => {
        const sentences = Array.from({ length: random.int(1, 6) }, sentence)
        if (sentences.length > 1 && random.next() < 0.25) {
          const split = random.int(1, sentences.length - 1)
          return paragraph([
            text(sentences.slice(0, split).join(' ')),
            br(),
            text(sentences.slice(split).join(' ')),
          ])
        }
        return paragraph([text(sentences.join(' '))])
      }),
    )
  }

  // ---------- wipe ----------
  payload.logger.info('— Wiping fun, fun-categories...')
  await payload.db.deleteMany({ collection: 'fun', where: {} })
  await payload.db.deleteMany({ collection: 'fun-categories', where: {} })

  // ---------- categories ----------
  payload.logger.info('— Fun categories...')
  const categoryIds: string[] = []
  for (const title of CATEGORIES) {
    const doc = await payload.create({
      collection: 'fun-categories',
      data: {
        title,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        description: Array.from({ length: random.int(1, 4) }, sentence).join(' '),
      },
    })
    categoryIds.push(doc.id)
  }

  // ---------- tags (reuse if a tag with the same title already exists) ----------
  payload.logger.info('— Fun tags...')
  const tagIds: string[] = []
  for (const title of TAG_TITLES) {
    const existing = await payload.find({
      collection: 'tags',
      where: { title: { equals: title } },
      limit: 1,
      depth: 0,
    })
    const doc = existing.docs[0] ?? (await payload.create({ collection: 'tags', data: { title } }))
    tagIds.push(doc.id)
  }

  // ---------- projects ----------
  payload.logger.info('— Fun projects...')

  // Forced edge cases, keyed by overall project index.
  const overrides: Record<
    number,
    { title?: string; tags?: number; images?: number; paragraphs?: number }
  > = {
    0: { title: 'Lorem', tags: 0, images: 1, paragraphs: 0 },
    3: {
      title: 'Lorem Ipsum Dolor Sit Amet Consectetur Adipiscing Elit Sed Do',
      tags: 9,
      paragraphs: 5,
    },
    8: { title: 'Pellentesquehabitantmorbitristique', tags: 1 },
    10: { images: 12, paragraphs: 1 },
    15: { tags: 0, paragraphs: 5 },
    21: { title: 'Ut', images: 1, paragraphs: 0, tags: 2 },
  }

  let index = 0
  for (let c = 0; c < CATEGORIES.length; c++) {
    for (let p = 0; p < PROJECTS_PER_CATEGORY[c]; p++) {
      const o = overrides[index] ?? {}
      const title = o.title ?? words(1, 5).map(cap).join(' ')
      const tagCount = o.tags ?? random.int(0, 6)
      const imageCount = o.images ?? random.int(...IMAGE_RANGE[c])
      const paragraphs = o.paragraphs ?? random.int(0, 4)

      await payload.create({
        collection: 'fun',
        data: {
          title,
          slug: `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${index + 1}`,
          category: categoryIds[c],
          description: description(paragraphs) as any,
          tags: random.shuffle(tagIds).slice(0, tagCount),
          media: balancedPlaceholders(placeholders, imageCount, random),
        },
      })
      index++
    }
  }

  payload.logger.info(`Fun seed done (${index} projects).`)
}
