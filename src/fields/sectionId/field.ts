import type { Field } from 'payload'

import deepMerge from '@/utilities/deepMerge'

type SectionIdFieldType = (options?: { overrides?: Partial<Field> }) => Field

export const sectionId: SectionIdFieldType = ({ overrides = {} } = {}) => {
  const generatedSectionId: Field = {
    name: 'sectionId',
    type: 'text',
    label: 'Section ID',
  }

  return deepMerge(generatedSectionId, overrides)
}
