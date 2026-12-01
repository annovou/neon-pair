export type Glyph =
  | 'bolt'
  | 'hex'
  | 'moon'
  | 'heart'
  | 'star'
  | 'wave'
  | 'cross'
  | 'rocket'
  | 'diamond'
  | 'ring'

export const GLYPHS: Glyph[] = ['bolt', 'hex', 'moon', 'heart', 'star', 'wave', 'cross', 'rocket', 'diamond', 'ring']

export type CardState = 'down' | 'up' | 'done' | 'hint'

export type Card = { key: string; glyph: Glyph; state: CardState }

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function buildDeck(cols: number, rows: number): Card[] {
  const pairs = (cols * rows) / 2
  const pool: Glyph[] = []
  for (let i = 0; i < pairs; i++) pool.push(GLYPHS[i % GLYPHS.length])
  return shuffle([...pool, ...pool]).map((glyph, i) => ({ key: `c${i}`, glyph, state: 'down' as CardState }))
}
