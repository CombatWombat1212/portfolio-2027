'use client'

import type { TiltedBoxBlock as TiltedBoxBlockProps } from '@/payload-types'
import React, { useEffect, useRef } from 'react'

import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { cn } from 'src/utilities/ui'
gsap.registerPlugin(useGSAP)

// TODO: We will eventually need to return to this because while it works great, it does not come in at the same time as the rest because its a client component. Which wont be an issue if we add an animated intro, a small delay wont matter, but right now its noticible. And if we want it to not be noticible it might be worth re-implimenting the most basic version since it doesnt even really impact our use case, except maybe with responsivity.

export const TiltedBoxBlock: React.FC<TiltedBoxBlockProps> = ({ text }) => {
  if (!text) return null

  const target = useRef(null)

  useGSAP(
    () => {
      let split = SplitText.create('#tilted-box', {
        type: 'words,lines',
        linesClass: cn(
          '!inline',
          'relative',
          "before:content-[''] before:bg-foreground before:absolute before:inset-[-1.3rem_-0.9rem_-0.25rem_-0.9rem] before:-rotate-[0.75deg] before:-z-[1]",
        ),
        autoSplit: true,
      })
    },
    { scope: target },
  )

  return (
    <>
      <span id="tilted-box" ref={target} className="**:text-background z-[1] inline mx-1">
        {text}
      </span>

      {/* Simpliest Version: */}
      {/* <span className="relative ml-0.5">
        <div className="bg-foreground absolute inset-[-1.3rem_-0.9rem_-0.25rem_-0.9rem] -rotate-[0.75deg] -z-[1]" />
        <span className="text-background z-[1]">{text}</span>
      </span> */}
    </>
  )
}
