import React from 'react'

import type { Page } from '@/payload-types'

import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

export const HomeHero: React.FC<Page['hero']> = ({ homeHeading, description }) => {
  return (
    <>
      {/* container needs work, move over the container package I made so i can dial it in */}
      <section className="container flex flex-col">
        {homeHeading && (
          <RichText
            data={homeHeading}
            enableGutter={false}
            enableProse={false}
            className={cn('')}
          />
        )}
        {description && (
          <RichText data={description} enableGutter={false} enableProse={false} className="max-w-[48ch] mt-4" />
        )}
      </section>
    </>
  )
}
