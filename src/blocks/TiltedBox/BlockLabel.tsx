'use client'

import type { TiltedBoxBlock } from '@/payload-types'
import { useFormFields } from '@payloadcms/ui'

type TiltedBoxLabelProps = {
  formData?: Partial<TiltedBoxBlock>
}

export const BlockLabel: React.FC<TiltedBoxLabelProps> = ({ formData }) => {
  const text = useFormFields(([fields]) => fields.text?.value as string | undefined)
  const value = text || formData?.text

  return <div>{value ? `Tilted Box: ${value}` : 'Tilted Box'}</div>
}
