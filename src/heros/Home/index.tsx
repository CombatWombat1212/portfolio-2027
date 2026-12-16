import React from 'react'

import type { Page } from '@/payload-types'

import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

export const HomeHero: React.FC<Page['hero']> = ({ homeHeading, description }) => {
  return (
    <>
      <section className="container flex flex-col ">
        {homeHeading && (
          <RichText
            data={homeHeading}
            enableGutter={false}
            enableProse={false}
            className={cn('')}
          />
        )}
        {description && (
          <RichText
            data={description}
            enableGutter={false}
            enableProse={false}
            className=""
          />
        )}
      </section>
    </>
  )
}
