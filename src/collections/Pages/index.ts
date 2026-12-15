import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
// Disabled block, code kept for reference in src/blocks/_ArchiveBlock
// import { Archive } from '@/blocks/_ArchiveBlock/config'
// Disabled block, code kept for reference in src/blocks/_CallToAction
// import { CallToAction } from '@/blocks/_CallToAction/config'
import { WorkListBlock } from '@/blocks/WorkList/config'
import { FocusListBlock } from '@/blocks/FocusList/config'
import { FunListBlock } from '@/blocks/FunList/config'
import { ExperienceListBlock } from '@/blocks/ExperienceList/config'
import { WorkContentBlock } from '@/blocks/WorkContent/config'
import { FunGalleryBlock } from '@/blocks/FunGallery/config'
import { VibeListBlock } from '@/blocks/VibeList/config'
import { VibeCarouselBlock } from '@/blocks/VibeCarousel/config'
import { ContactBlock } from '@/blocks/ContactBlock/config'
import { MediaBlock } from '@/blocks/Media/config'
import { FormBlock } from '@/blocks/Form/config'
import { RelatedWorkBlock } from '@/blocks/RelatedWork/config'
import { NoteablesBlock } from '@/blocks/Noteables/config'

import { hero } from '@/heros/config'
import { link } from '@/fields/link'
import { anchor } from '@/fields/anchor'
import { slugField } from 'payload'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [
                // CallToAction,
                // Content,
                // Archive,
                WorkListBlock,
                FocusListBlock,
                FunListBlock,
                ExperienceListBlock,
                WorkContentBlock,
                FunGalleryBlock,
                VibeListBlock,
                MediaBlock,
                FormBlock,
                NoteablesBlock,
                ContactBlock,

                RelatedWorkBlock,
                VibeCarouselBlock,
              ],
              filterOptions: [
                'workListBlock',
                'focusListBlock',
                'funListBlock',
                'experienceListBlock',
                'workContentBlock',
                'funGalleryBlock',
                'vibeListBlock',
                'formBlock',
                'contactBlock',
              ],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    anchor({
      overrides: {
        admin: {
          position: 'sidebar',
        },
      },
    }),
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
