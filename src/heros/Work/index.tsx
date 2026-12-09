import React from 'react'

import type { Work } from '@/payload-types'

// Hero for a single work page (/works/[slug]). Not a Pages hero option —
// it's built from the work document's own fields (title, heroImage, categories, etc.)
export const WorkHero: React.FC<{ work: Work }> = ({ work }) => {
  return <></>
}
