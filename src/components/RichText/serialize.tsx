import React, { Fragment, JSX } from 'react'
import {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedInlineBlockNode,
} from '@payloadcms/richtext-lexical'

import type {
  MediaBlock as MediaBlockProps,
  NoteablesBlock as NoteablesBlockProps,
  InlineImageBlock as InlineImageBlockProps,
  TiltedBoxBlock as TiltedBoxBlockProps,
} from '@/payload-types'
import { MediaBlock } from '@/blocks/Media/Component'
import { NoteablesBlock } from '@/blocks/Noteables/Component'
import { InlineImageBlock } from '@/blocks/InlineImage/Component'
import { TiltedBoxBlock } from '@/blocks/TiltedBox/Component'
import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'

import {
  IS_BOLD,
  IS_CODE,
  IS_ITALIC,
  IS_STRIKETHROUGH,
  IS_SUBSCRIPT,
  IS_SUPERSCRIPT,
  IS_UNDERLINE,
} from './nodeFormat'

export type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode<MediaBlockProps | NoteablesBlockProps>
  | SerializedInlineBlockNode<InlineImageBlockProps | TiltedBoxBlockProps>

type Props = {
  nodes: NodeTypes[]
}

export function serializeLexical({ nodes }: Props): JSX.Element {
  return (
    <Fragment>
      {nodes?.map((node, index): JSX.Element | null => {
        if (node == null) {
          return null
        }

        if (node.type === 'text') {
          let text = <React.Fragment key={index}>{node.text}</React.Fragment>
          if (node.format & IS_BOLD) {
            text = <strong key={index}>{text}</strong>
          }
          if (node.format & IS_ITALIC) {
            text = <em key={index}>{text}</em>
          }
          if (node.format & IS_STRIKETHROUGH) {
            text = (
              <span key={index} style={{ textDecoration: 'line-through' }}>
                {text}
              </span>
            )
          }
          if (node.format & IS_UNDERLINE) {
            text = (
              <span key={index} style={{ textDecoration: 'underline' }}>
                {text}
              </span>
            )
          }
          if (node.format & IS_CODE) {
            text = <code key={index}>{node.text}</code>
          }
          if (node.format & IS_SUBSCRIPT) {
            text = <sub key={index}>{text}</sub>
          }
          if (node.format & IS_SUPERSCRIPT) {
            text = <sup key={index}>{text}</sup>
          }

          return text
        }

        const serializedChildrenFn = (node: NodeTypes): JSX.Element | null => {
          if (!('children' in node) || node.children == null) {
            return null
          }
          // Lexical does not emit `checked: false` for unchecked check-list items (only
          // `checked: true`), so backfill it before rendering.
          if (node?.type === 'list' && node?.listType === 'check') {
            for (const item of node.children) {
              if ('checked' in item && !item?.checked) {
                item.checked = false
              }
            }
          }
          return serializeLexical({ nodes: node.children as NodeTypes[] })
        }

        const serializedChildren = 'children' in node ? serializedChildrenFn(node) : ''

        if (node.type === 'block') {
          const block = node.fields
          const blockType = block?.blockType

          if (!block || !blockType) {
            return null
          }

          switch (blockType) {
            case 'mediaBlock':
              return (
                <MediaBlock
                  className="col-span-3 col-start-1"
                  imgClassName="m-0"
                  key={index}
                  {...block}
                  captionClassName="mx-auto max-w-[48rem]"
                  enableGutter={false}
                  disableInnerContainer={true}
                />
              )
            case 'noteables':
              return <NoteablesBlock key={index} {...block} />
            default:
              return null
          }
        }

        if (node.type === 'inlineBlock') {
          const block = node.fields
          const blockType = block?.blockType

          if (!block || !blockType) {
            return null
          }

          switch (blockType) {
            case 'inlineImage':
              return <InlineImageBlock key={index} {...block} />
            case 'tiltedBox':
              return <TiltedBoxBlock key={index} {...block} />
            default:
              return null
          }
        }

        switch (node.type) {
          case 'linebreak': {
            return <br key={index} />
          }
          case 'paragraph': {
            const className =
              node.format === 'center'
                ? 'text-center'
                : node.format === 'right'
                  ? 'text-right'
                  : undefined
            const children =
              node.children && node.children.length > 0 ? serializedChildrenFn(node) : <br />
            return (
              <p
                className={cn(
                  // 'text-pretty **:text-pretty',
                  className,
                )}
                key={index}
              >
                {children}
              </p>
            )
          }
          case 'heading': {
            const Tag = node?.tag
            const className =
              node.format === 'center'
                ? 'text-center'
                : node.format === 'right'
                  ? 'text-right'
                  : undefined
            return (
              <Tag className={className} key={index}>
                {serializedChildren}
              </Tag>
            )
          }
          case 'list': {
            const Tag = node?.tag
            return (
              <Tag
                className={cn(node.listType === 'bullet' ? 'list-disc' : 'list-decimal')}
                key={index}
              >
                {serializedChildren}
              </Tag>
            )
          }
          case 'listitem': {
            if (node?.checked != null) {
              return (
                <li
                  aria-checked={node.checked ? 'true' : 'false'}
                  // eslint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role
                  role="checkbox"
                  tabIndex={-1}
                  value={node?.value}
                  key={index}
                >
                  {serializedChildren}
                </li>
              )
            }
            return (
              <li key={index} value={node?.value}>
                {serializedChildren}
              </li>
            )
          }
          case 'quote': {
            return <blockquote key={index}>{serializedChildren}</blockquote>
          }
          case 'link': {
            const fields = node.fields
            const linkType = (fields.linkType === 'internal' ? 'reference' : 'custom') as
              'reference' | 'custom'

            return (
              <CMSLink
                key={index}
                type={linkType}
                newTab={Boolean(fields?.newTab)}
                appearance="inline"
                {...(linkType === 'reference'
                  ? {
                      reference: fields.doc as NonNullable<
                        React.ComponentProps<typeof CMSLink>['reference']
                      >,
                    }
                  : { url: fields.url })}
              >
                {serializedChildren}
              </CMSLink>
            )
          }

          // --- Default-feature nodes: only reachable from fields that spread `rootFeatures`
          // (FormBlock.introContent, the form-builder confirmationMessage, and Media.caption).
          // These are their own Lexical node types, NOT inline blocks. Scaffolded but
          // intentionally inactive — finalize each when it's actually needed. ---
          case 'upload': {
            // Would render the inline upload (a media doc) via the Media component, e.g.:
            //   return <Media key={index} resource={node.value} />
            // Left inactive for now — not in use.
            return <Fragment key={index} />
          }
          case 'relationship': {
            // Would render the related document, e.g. an inline CMSLink to it:
            //   return (
            //     <CMSLink key={index} appearance="inline" type="reference"
            //       reference={{ relationTo: node.relationTo, value: node.value }} />
            //   )
            // Left inactive for now — not in use.
            return <Fragment key={index} />
          }
          case 'horizontalrule': {
            // Finalize when needed — default rendering is a divider:
            //   return <hr key={index} />
            return <Fragment key={index} />
          }
          case 'tab': {
            // Finalize when needed — a tab / indent character:
            //   return <span key={index} style={{ whiteSpace: 'pre' }}>{'\t'}</span>
            return <Fragment key={index} />
          }

          default:
            return null
        }
      })}
    </Fragment>
  )
}
