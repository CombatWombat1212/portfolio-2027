import { useEffect, useState } from 'react'

export function useImageCycle(
  count: number,
  {
    openTransitionDuration,
    openToStartDelay,
    imageHoldDuration,
    loopDelay,
  }: {
    openTransitionDuration: number // ms
    openToStartDelay: number // ms
    imageHoldDuration: number // ms
    loopDelay: number // ms
  },
) {
  const startDelay = openTransitionDuration + openToStartDelay

  const [hovered, setHovered] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!hovered || count < 2) return

    let timeout: ReturnType<typeof setTimeout>

    const showAndQueueNext = (index: number) => {
      setActiveIndex(index)
      const delay = index === 0 ? loopDelay : imageHoldDuration
      timeout = setTimeout(() => showAndQueueNext((index + 1) % count), delay)
    }

    timeout = setTimeout(() => showAndQueueNext(1), startDelay)
    return () => clearTimeout(timeout)
  }, [hovered, count, startDelay, imageHoldDuration, loopDelay])

  function onMouseEnter() {
    setActiveIndex(0)
    setHovered(true)
  }

  function onMouseLeave() {
    setActiveIndex(0)
    setHovered(false)
  }

  return { hovered, activeIndex, onMouseEnter, onMouseLeave }
}
