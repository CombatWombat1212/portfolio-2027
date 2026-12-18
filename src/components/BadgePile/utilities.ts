import Matter from 'matter-js'

export type Rect = {
  x: number
  y: number
  width: number
  height: number
  options?: Matter.IChamferableBodyDefinition
}

// Matter.Bodies.rectangle with its arguments labelled
export function createRectangle({ x, y, width, height, options }: Rect) {
  return Matter.Bodies.rectangle(x, y, width, height, options)
}
