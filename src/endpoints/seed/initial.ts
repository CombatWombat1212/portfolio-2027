import type { CollectionSlug, Payload } from 'payload'

// One-off initial content seed for the homepage (Figma "Portfolio-2026", node 362:716).
// Wipes pages / work / tags / fun-categories / experience, then creates bare-bones content.
// Not wired into the main seed — kept here for reference only.

const context = { disableRevalidate: true }

// ---------- lexical helpers ----------
const text = (t: string, format = 0) => ({
  type: 'text',
  text: t,
  format,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})
const br = () => ({ type: 'linebreak', version: 1 })
const UNDERLINE = 8

const root = (children: any[]) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children,
  },
})
const block = (type: 'paragraph' | 'heading', children: any[], extra: object = {}) => ({
  type,
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  textFormat: 0,
  children,
  ...extra,
})

const placeholderSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><rect width="1600" height="900" fill="#d9d9d9"/><path d="M0 0L1600 900M1600 0L0 900" stroke="#bdbdbd" stroke-width="4"/><text x="800" y="465" font-family="sans-serif" font-size="64" fill="#8a8a8a" text-anchor="middle">Placeholder</text></svg>`

export const seedInitial = async (payload: Payload): Promise<void> => {
  // ---------- 0. wipe ----------
  payload.logger.info('— Wiping pages, work, tags, fun-categories, experience...')
  const wipe: CollectionSlug[] = ['pages', 'work', 'tags', 'fun-categories', 'experience']
  for (const collection of wipe) {
    await payload.db.deleteMany({ collection, where: {} })
    if (payload.collections[collection].config.versions) {
      await payload.db.deleteVersions({ collection, where: {} })
    }
  }

  // ---------- 1. media ----------
  payload.logger.info('— Media...')
  const svgBuffer = Buffer.from(placeholderSvg)
  const placeholder = await payload.create({
    collection: 'media',
    data: { alt: 'Placeholder' },
    file: {
      name: 'placeholder.svg',
      data: svgBuffer,
      mimetype: 'image/svg+xml',
      size: svgBuffer.length,
    },
  })

  // ---------- 2. tags ----------
  payload.logger.info('— Tags...')
  const tagTitles = [
    'Attraction',
    'Distribution',
    'Finance',
    'Construction',
    'Design',
    'Cannabis',
    'Health',
    'UI/UX',
    'Dev',
    'CMS',
    'Wordpress',
  ]
  const tag: Record<string, string> = {}
  for (const title of tagTitles) {
    const doc = await payload.create({ collection: 'tags', data: { title } })
    tag[title] = doc.id
  }

  // ---------- 3. work ----------
  payload.logger.info('— Work...')
  const works: {
    title: string
    slug: string
    description?: string
    industry: string
    tags: string[]
    url: string
  }[] = [
    {
      title: 'MyChosen',
      slug: 'mychosen',
      description:
        'I created an old-timey website for this Kelowna BC attraction. The design helped to unify 3 formerly separate businesses under the umbrella of a single day-trip experience. There’s ice cream and goats, so it basically sells itself.',
      industry: 'Attraction',
      tags: ['Attraction', 'UI/UX', 'Dev', 'CMS'],
      url: 'https://mychosencafe.com',
    },
    {
      title: 'Gerhards',
      slug: 'gerhards',
      description:
        'A delicious web experience I made for the premiere importer of café and cocktail syrups in Canada. A custom CMS, and search features create an accessible home-base for their many products and partnerships.',
      industry: 'Distribution',
      tags: ['Distribution', 'UI/UX', 'Dev', 'Wordpress'],
      url: 'https://gerhardscanada.com',
    },
    {
      title: 'Cascadia Credit Union',
      slug: 'cascadia-credit-union',
      description:
        'Cascadia is the result of a merger between 3 credit unions in BC, Canada. I facilitated and built the website that launched alongside this merger. It combines the 3 companies, as well as their offerings and services.',
      industry: 'Finance',
      tags: ['Finance', 'UI/UX', 'Dev', 'CMS'],
      url: 'https://cascadiacu.com',
    },
    {
      title: 'Burton Marine Pile Driving',
      slug: 'burton-marine-pile-driving',
      industry: 'Construction',
      tags: ['Construction'],
      url: 'https://burtonpiledriving.com',
    },
    {
      title: 'Everlit',
      slug: 'everlit',
      industry: 'Design',
      tags: ['Design'],
      url: 'https://everlitdesign.com',
    },
    {
      title: 'First Nations Processing',
      slug: 'first-nations-processing',
      industry: 'Cannabis',
      tags: ['Cannabis'],
      url: 'https://fnprocessing.com',
    },
    {
      title: 'Journey Into Wellness',
      slug: 'journey-into-wellness',
      industry: 'Health',
      tags: ['Health'],
      url: 'https://journey-into-wellness.vercel.app',
    },
  ]

  const workIds: string[] = []
  for (const w of works) {
    const doc = await payload.create({
      collection: 'work',
      context,
      data: {
        _status: 'published',
        title: w.title,
        slug: w.slug,
        description: w.description,
        liveUrl: { type: 'custom', url: w.url, newTab: true },
        industry: [tag[w.industry]],
        tags: w.tags.map((t) => tag[t]),
        layout: [{ blockType: 'workContentBlock' }],
        meta: { image: placeholder.id },
      },
    })
    workIds.push(doc.id)
  }

  // ---------- 4. fun categories ----------
  payload.logger.info('— Fun categories...')
  const funCategories: [string, string][] = [
    ['UX Engineering', 'ux-engineering'],
    ['UI/UX', 'ui-ux'],
    ['3D Design', '3d-design'],
    ['Motion Graphics', 'motion-graphics'],
    ['Photography', 'photography'],
  ]
  for (const [title, slug] of funCategories) {
    await payload.create({
      collection: 'fun-categories',
      data: { title, slug, description: 'Placeholder' },
    })
  }

  // ---------- 4b. experience (collection order = creation order) ----------
  payload.logger.info('— Experience...')
  const experience = [
    {
      name: 'Better Good Agency',
      role: 'UX/UI Designer,\nFrontend Developer',
      description:
        'Full pipeline web lead, facilitating projects from initial consultation to final build and launch. Worked in close collaboration with brand designers, and our creative director.',
      date: 'Oct. 2023 - Oct. 2026',
    },
    {
      name: 'Virtual Pangea',
      role: 'UX/UI Designer,\nFrontend Developer',
      description:
        'Designed and built expressive company web pages, and provided UX design on internal products and video games.',
      date: 'Oct. 2021 - Sept. 2022',
    },
    {
      name: 'Prepr',
      role: 'UX/UI Designer',
      description:
        'Designed features and pages for an asynchronous hackathon platform. Created marketing material,\nmotion graphics.',
      date: 'May 2020 - Aug. 2020',
    },
    {
      name: 'Sheridan College',
      role: 'Interaction Design',
      description:
        'Graduated with honours, and developed a toolkit of digital creation skills, with a strong focus on user-centered design, and frontend development.',
      date: 'Sep. 2017 - Apr. 2021',
    },
  ]
  for (const data of experience) {
    await payload.create({ collection: 'experience', data })
  }

  // ---------- 5. pages ----------
  payload.logger.info('— Pages...')
  const barePage = (title: string, slug: string) =>
    payload.create({
      collection: 'pages',
      context,
      data: {
        _status: 'published',
        title,
        slug,
        hero: { type: 'none' },
        layout: [{ blockType: 'funListBlock' }],
      },
    })

  const home = await payload.create({
    collection: 'pages',
    context,
    data: {
      _status: 'published',
      title: 'Home',
      slug: 'home',
      hero: {
        type: 'home',
        homeHeading: root([
          block(
            'heading',
            [
              text('I’m Samantha '),
              {
                type: 'inlineBlock',
                version: 1,
                fields: {
                  id: crypto.randomUUID().replace(/-/g, '').slice(0, 24),
                  blockName: '',
                  blockType: 'inlineImage',
                  caption: '(She / Her)',
                  image: [placeholder.id],
                },
              },
              text(', '),
              text('Toronto-Based', UNDERLINE),
              br(),
              text('UX/UI Designer'),
              br(),
              text('& Frontend Developer'),
            ],
            { tag: 'h1' },
          ),
        ]) as any,
        description: root([
          block('paragraph', [
            text('Web pipeline proficiency from consultation to launch.'),
            br(),
            text('I can deliver your story to your audience, and make it make sense.'),
            br(),
            text('Let’s collaborate and make something memorable.'),
          ]),
        ]) as any,
      },
      layout: [
        {
          blockType: 'workListBlock',
          sectionId: 'work',
          sectionTitle: 'Work',
          work: workIds,
          highlightCount: 3,
        },
        {
          blockType: 'focusListBlock',
          sectionId: 'focus',
          sectionTitle: 'Focus',
          items: [
            'Consultation',
            'Information Architecture',
            'Interactive Storytelling',
            'Wireframing',
            'Prototyping',
            'CMS Integration',
            'Research',
            'Frontend Development',
            'Sitemaps',
            'UX Engineering',
            'UI Design',
            'UX Design',
          ].map((item) => ({ item })),
        },
        {
          blockType: 'funListBlock',
          sectionId: 'fun',
          sectionTitle: 'Fun',
          showViewAll: true,
        },
        {
          blockType: 'experienceListBlock',
          sectionId: 'experience',
          sectionTitle: 'Experience',
        },
      ],
    },
  })

  const fun = await barePage('Fun', 'fun')
  const me = await barePage('Me', 'me')

  // ---------- 6. globals ----------
  payload.logger.info('— Header & footer...')
  const ref = (id: string, label: string, section?: string) => ({
    type: 'reference' as const,
    reference: { relationTo: 'pages' as const, value: id },
    ...(section ? { section } : {}),
    label,
  })

  await payload.updateGlobal({
    slug: 'header',
    context,
    data: {
      home: ref(home.id, 'Samantha Giustizia'),
      navItems: [
        { link: ref(home.id, 'Work', 'work') },
        { link: ref(fun.id, 'Fun') },
        { link: ref(me.id, 'Me') },
      ],
    },
  })

  const example = (label: string) => ({
    link: { type: 'custom' as const, url: 'https://example.com', newTab: true, label },
  })

  await payload.updateGlobal({
    slug: 'footer',
    context,
    data: {
      heading: 'I’m Open For Work',
      description: 'Full-time employment or long term contracts preferred',
      mainButton: [{ link: ref(me.id, 'Contact') }],
      navItems: [example('Email'), example('LinkedIn'), example('Resume'), example('Blog')],
    },
  })

  payload.logger.info('Initial seed done.')
}
