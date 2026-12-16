import { type DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import React from 'react'

import { cn } from '@/utilities/ui'
import { serializeLexical, type NodeTypes } from './serialize'

type Props = {
  data: DefaultTypedEditorState
  enableGutter?: boolean
  enableProse?: boolean
} & React.HTMLAttributes<HTMLDivElement>

export default function RichText(props: Props) {
  const { className, enableProse = true, enableGutter = true, data, ...rest } = props

  if (!data?.root?.children) {
    return null
  }

  return (
    <div
      className={cn(
        'payload-richtext',
        {
          container: enableGutter,
          'max-w-none': !enableGutter,
          'mx-auto prose md:prose-md': enableProse,
        },
        className,
      )}
      {...rest}
    >
      {serializeLexical({ nodes: data.root.children as NodeTypes[] })}
    </div>
  )
}
