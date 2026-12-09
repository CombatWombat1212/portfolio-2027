import React from 'react'

import type { Page } from '@/payload-types'

import { HomeHero } from '@/heros/Home'
import { SecondaryHero } from '@/heros/Secondary'

const heroes = {
  home: HomeHero,
  secondary: SecondaryHero,
}

export const RenderHero: React.FC<Page['hero']> = (props) => {
  const { type } = props || {}

  if (!type || type === 'none') return null

  const HeroToRender = heroes[type]

  if (!HeroToRender) return null

  return <HeroToRender {...props} />
}
