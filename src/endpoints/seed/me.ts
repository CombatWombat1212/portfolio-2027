import type { Payload } from 'payload'

import { createRandom, randomPlaceholder, type Placeholders } from './placeholders'

// One-off seed for the Me page (Figma "Portfolio-2026", nodes 362:2447 / 499:902 / 499:1200 / 499:1386).
// Creates the Contact form, rewrites the Me page, and points the footer Contact button at Me#contact.
// Not wired into the main seed — kept here for reference only.

const context = { disableRevalidate: true }

const text = (t: string) => ({
  type: 'text',
  text: t,
  format: 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})
const root = (children: any[]) => ({
  root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children },
})
const node = (type: 'paragraph' | 'heading', children: any[], extra: object = {}) => ({
  type,
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  textFormat: 0,
  children,
  ...extra,
})
const blockId = () => crypto.randomUUID().replace(/-/g, '').slice(0, 24)

export const seedMe = async (payload: Payload, placeholders: Placeholders): Promise<void> => {
  const random = createRandom(42)
  const ph = () => randomPlaceholder(placeholders, random)

  const me = (await payload.find({ collection: 'pages', where: { slug: { equals: 'me' } }, depth: 0 }))
    .docs[0]
  if (!me) throw new Error('Me page not found')

  // ---------- contact form ----------
  payload.logger.info('— Contact form...')
  const form = await payload.create({
    collection: 'forms',
    data: {
      title: 'Contact',
      fields: [
        {
          name: 'email',
          blockName: 'email',
          blockType: 'email',
          label: 'Email',
          required: true,
          width: 100,
        },
        {
          name: 'message',
          blockName: 'message',
          blockType: 'textarea',
          label: 'Message',
          required: true,
          width: 100,
        },
      ],
      submitButtonLabel: 'Send',
      confirmationType: 'message',
      confirmationMessage: root([
        node('paragraph', [text('Thanks, your message has been sent.')]),
      ]) as any,
    },
  })

  // ---------- me page ----------
  payload.logger.info('— Me page...')
  const meRef = (label: string, section: string) => ({
    link: {
      type: 'reference' as const,
      reference: { relationTo: 'pages' as const, value: me.id },
      section,
      label,
    },
  })
  const external = (label: string) => ({
    type: 'custom' as const,
    url: 'https://example.com',
    newTab: true,
    label,
  })
  const carousel = (
    sectionTitle: string,
    items: { heading?: string; subheading?: string }[],
    showNumbers = false,
  ) => ({
    blockType: 'vibeCarouselBlock' as const,
    sectionTitle,
    showNumbers,
    items: items.map((item) => ({ graphic: ph(), ...item })),
  })

  await payload.update({
    collection: 'pages',
    id: me.id,
    context,
    data: {
      _status: 'published',
      title: 'Me',
      hero: {
        type: 'secondary',
        secondaryHeading: root([
          node(
            'heading',
            [
              text('Me '),
              {
                type: 'inlineBlock',
                version: 1,
                fields: { id: blockId(), blockName: '', blockType: 'inlineImage', image: [ph()] },
              },
            ],
            { tag: 'h1' },
          ),
        ]) as any,
      },
      anchors: {
        showAnchors: true,
        anchors: [
          meRef('Contact', 'contact'),
          meRef('Experience', 'experience'),
          meRef('Vibe', 'vibe'),
        ],
      },
      layout: [
        {
          blockType: 'contactBlock',
          sectionId: 'contact',
          sectionTitle: 'Contact',
          description: 'I’m currently seeking full-time employment and long-term contracts.',
          form: form.id,
          reachMe: {
            email: { type: 'custom', url: 'mailto:samanthagiustizia@gmail.com' },
            linkedin: { type: 'custom', url: 'https://example.com', newTab: true },
            resume: ph(),
          },
        },
        {
          blockType: 'experienceListBlock',
          sectionId: 'experience',
          sectionTitle: 'Experience',
        },
        {
          blockType: 'vibeListBlock',
          sectionId: 'vibe',
          sectionTitle: 'Vibe',
          tabs: [
            {
              title: 'Music Listening',
              description:
                'I’m a passionate fan of all styles within the artform. I can and will talk your ear off about music if given the opportunity. I truly believe it is the most important medium we have.',
              blocks: [
                carousel(
                  'My Album of the Year List, 2026',
                  [
                    ['Standing On The Corner', 'Standing On The Corner “II”'],
                    ['Lip Critic', 'Theft World'],
                    ['tsubi club', 'trinket'],
                    ['Born At Midnite', 'Eternal BAM Nation'],
                    ['By Storm', 'My Ghosts Go Ghost'],
                    ['brakence', 'Marrow'],
                    ['Fcukers', 'O'],
                    ['grrl', 'Beetle'],
                    ['underscores', 'U'],
                    ['Ratboys', 'Singin’ to an Empty Chair'],
                  ].map(([heading, subheading]) => ({ heading, subheading })),
                  true,
                ),
              ],
              showButton: false,
            },
            {
              title: 'Music Making',
              description:
                'I’ve been a producer for around 7 years, with a lot more consistency in the past 2. My musical project is called Samantha Music, and I’m always working on new music, with releases coming in 2027.',
              blocks: [carousel('Performance Photos', [{}, {}, {}])],
              showButton: true,
              button: external('Hear Demos'),
            },
            {
              title: 'Writing',
              description:
                'I’ve always felt a strong connection to “Slice of Life” as an artistic genre. So, when I can, I enjoy writing about the mundane, and the impact of simple moments.',
              blocks: [carousel('Personal Blog', [{}])],
              showButton: true,
              button: external('View Blog'),
            },
            {
              title: 'Travel',
              description:
                'For 8 months of the year in 2025 I lived abroad in Thailand. I embraced the “Digital Nomad” lifestyle, and had an incredible experience. I miss the friends I made abroad dearly. I hope to travel again in the near future.',
              blocks: [
                carousel(
                  'Travel Photos',
                  [
                    ['Kor Mor', 'Krabi, Thailand'],
                    ['Hub Hoi An Coworking', 'Hoi An, Vietnam'],
                    ['Buak Haad Park', 'Chiang Mai, Thailand'],
                    ['Unknown Location', 'Bangkok, Thailand'],
                  ].map(([heading, subheading]) => ({ heading, subheading })),
                ),
              ],
              showButton: false,
            },
          ],
        },
      ],
    },
  })

  // ---------- footer: Contact → Me#contact ----------
  payload.logger.info('— Footer contact button...')
  const footer = await payload.findGlobal({ slug: 'footer', depth: 0 })
  await payload.updateGlobal({
    slug: 'footer',
    context,
    data: {
      ...footer,
      mainButton: [
        {
          link: {
            type: 'reference',
            reference: { relationTo: 'pages', value: me.id },
            section: 'contact',
            label: 'Contact',
          },
        },
      ],
    },
  })

  payload.logger.info('Me seed done.')
}
