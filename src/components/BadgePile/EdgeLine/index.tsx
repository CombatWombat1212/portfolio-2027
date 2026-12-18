import type Matter from 'matter-js'
import { useImperativeHandle, useRef } from 'react'

const EDGE_LINE_WIDTH = 1
const EDGE_LINE_MIN_OVERLAP = 1

// What the pile gets through the ref. It calls update every physics frame; this writes straight to the DOM, so nothing re-renders
export type EdgeLineHandle = {
  update: (badges: Matter.Body[], width: number, height: number) => void
  clear: () => void
}

export type EdgeLineProps = {
  ref?: React.Ref<EdgeLineHandle>
}

// The boundary, drawn only where a badge is poking out through it
export function EdgeLine({ ref }: EdgeLineProps) {
  const pathRef = useRef<SVGPathElement>(null)

  useImperativeHandle(ref, () => ({
    update(badges, width, height) {
      const path = badges.map((badge) => getEdgeLinePath(badge, width, height)).join('')
      pathRef.current?.setAttribute('d', path)
    },
    clear() {
      pathRef.current?.setAttribute('d', '')
    },
  }))

  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 size-full text-foreground">
      <path
        ref={pathRef}
        fill="none"
        stroke="currentColor"
        strokeWidth={EDGE_LINE_WIDTH}
        shapeRendering="crispEdges"
      />
    </svg>
  )
}

// Where a badge pokes out through the left wall, right wall or floor, the stretch of that edge it covers, as SVG path commands
function getEdgeLinePath(badge: Matter.Body, width: number, height: number) {
  const xs = badge.vertices.map((vertex) => vertex.x)
  const ys = badge.vertices.map((vertex) => vertex.y)
  const inset = EDGE_LINE_WIDTH / 2
  let path = ''

  if (Math.min(...xs) < -EDGE_LINE_MIN_OVERLAP) {
    const span = getCrossing(badge.vertices, 'x', 0)
    if (span) path += `M${inset} ${span[0]}V${span[1]}`
  }

  if (Math.max(...xs) > width + EDGE_LINE_MIN_OVERLAP) {
    const span = getCrossing(badge.vertices, 'x', width)
    if (span) path += `M${width - inset} ${span[0]}V${span[1]}`
  }

  if (Math.max(...ys) > height + EDGE_LINE_MIN_OVERLAP) {
    const span = getCrossing(badge.vertices, 'y', height)
    if (span) path += `M${span[0]} ${height - inset}H${span[1]}`
  }

  return path
}

// Where the badge's outline crosses the line axis = at, as [start, end] along the other axis
function getCrossing(vertices: Matter.Vector[], axis: 'x' | 'y', at: number) {
  const other = axis === 'x' ? 'y' : 'x'
  const hits: number[] = []

  for (let i = 0; i < vertices.length; i++) {
    const a = vertices[i]
    const b = vertices[(i + 1) % vertices.length]
    if (a[axis] === b[axis] || (a[axis] - at) * (b[axis] - at) > 0) continue

    const t = (at - a[axis]) / (b[axis] - a[axis])
    hits.push(a[other] + t * (b[other] - a[other]))
  }

  if (hits.length < 2) return null
  return [Math.min(...hits), Math.max(...hits)]
}
