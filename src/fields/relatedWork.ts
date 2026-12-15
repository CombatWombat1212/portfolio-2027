import type { Field, GroupField } from 'payload'

import deepMerge from '@/utilities/deepMerge'

type RelatedWorkType = (options?: { overrides?: Partial<GroupField> }) => Field

export const relatedWork: RelatedWorkType = ({ overrides = {} } = {}) => {
  const relatedWorkResult: GroupField = {
    name: 'relatedWork',
    label: false,
    type: 'group',
    fields: [
      {
        name: 'showRelatedWork',
        type: 'checkbox',
        defaultValue: true,
      },
      {
        name: 'overrideRelatedWork',
        type: 'checkbox',
        defaultValue: false,
        admin: {
          condition: (_, siblingData) => Boolean(siblingData?.showRelatedWork),
        },
      },
      {
        name: 'work',
        type: 'relationship',
        relationTo: 'work',
        maxRows: 3,
        admin: {
          condition: (_, siblingData) =>
            Boolean(siblingData?.showRelatedWork && siblingData?.overrideRelatedWork),
        },
        filterOptions: ({ id }) => {
          return {
            id: {
              not_in: [id],
            },
          }
        },
        hasMany: true,
      },
    ],
  }

  return deepMerge(relatedWorkResult, overrides)
}
