import React from 'react'

import type { Work } from '@/payload-types'

// Since this is not a payload block technically, see heros/config.ts for explaination, the props handling might look different than it would otherwise. If for that reason you want to make it an unlisted block so that data is piped into it the same as any other hero, or any other instance where a payload block is hardcode imported and used inside a component, rather than coming from the cms, then i'd be down.
export const WorkHero: React.FC<{ work: Work }> = ({ work }) => {
  return <></>
}
