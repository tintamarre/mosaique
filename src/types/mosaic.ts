export type Direction = 'row' | 'column'

export interface Cell {
  id: number
  /** HSL components kept so children can be derived for strong contrast. */
  h: number
  s: number
  l: number
  color: string
  /** Layout of children: 'row' = left/right, 'column' = top/bottom. */
  dir: Direction
  /** Fraction of space taken by the first child (0–1). */
  ratio: number
  /** Two children once the cell has been split, otherwise null (a leaf). */
  children: [Cell, Cell] | null
}

let nextId = 0

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

function hsl(h: number, s: number, l: number): string {
  return `hsl(${Math.round(h)}deg ${Math.round(s)}% ${Math.round(l)}%)`
}

/** Create a leaf cell. Components default to a vivid random color. */
export function createCell(h?: number, s?: number, l?: number): Cell {
  const hue = h ?? rand(0, 360)
  const sat = s ?? rand(64, 84)
  const light = l ?? rand(46, 60)
  return {
    id: nextId++,
    h: hue,
    s: sat,
    l: light,
    color: hsl(hue, sat, light),
    dir: 'row',
    ratio: 0.5,
    children: null,
  }
}

/** Aspect ratios within this factor of 1 are treated as "square". */
const SQUARE_TOLERANCE = 1.2

/**
 * Split a leaf into two children. A roughly square tile splits in a random
 * direction; a rectangle is cut across its longer side (wide → left/right,
 * tall → top/bottom) so the children stay close to square.
 *
 * Child colors are derived from the parent hue with large, distinct offsets
 * (and contrasting lightness) so neighbouring tiles always read apart.
 */
export function splitCell(cell: Cell, width: number, height: number): void {
  if (cell.children) return

  const longer = Math.max(width, height)
  const shorter = Math.min(width, height) || 1
  if (longer / shorter <= SQUARE_TOLERANCE) {
    cell.dir = Math.random() < 0.5 ? 'row' : 'column'
  } else {
    // 'row' lays children side by side (a vertical cut, narrowing width).
    cell.dir = width > height ? 'row' : 'column'
  }
  cell.ratio = rand(0.35, 0.65)

  // Separate the two new hues from the parent and from each other.
  const offset1 = rand(50, 130)
  const offset2 = offset1 + rand(110, 210)
  const h1 = (cell.h + offset1) % 360
  const h2 = (cell.h + offset2) % 360

  // Push lightness apart too, so the split reads even between close hues.
  const lighter = rand(56, 64)
  const darker = rand(40, 50)
  const flip = Math.random() < 0.5

  cell.children = [
    createCell(h1, rand(64, 84), flip ? lighter : darker),
    createCell(h2, rand(64, 84), flip ? darker : lighter),
  ]
}
