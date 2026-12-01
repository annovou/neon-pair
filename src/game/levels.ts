export type Level = { id: number; cols: number; rows: number; par: number }

const L = (id: number, cols: number, rows: number, par: number): Level => ({ id, cols, rows, par })

/** 12 关：牌数逐关变多，三星用时要求逐关变紧 */
export const LEVELS: Level[] = [
  L(1, 3, 4, 70),
  L(2, 4, 4, 65),
  L(3, 4, 4, 60),
  L(4, 4, 5, 85),
  L(5, 5, 4, 90),
  L(6, 4, 5, 80),
  L(7, 5, 4, 85),
  L(8, 4, 5, 75),
  L(9, 5, 4, 80),
  L(10, 4, 5, 70),
  L(11, 5, 4, 75),
  L(12, 4, 5, 65),
]

export const LAST_LEVEL = LEVELS.length

export const pairsOf = (l: Level) => (l.cols * l.rows) / 2

export function levelById(n: number): Level {
  return LEVELS.find((l) => l.id === n) ?? LEVELS[0]
}

/** 三星：par 内；两星：1.5 倍 par 内；其余一星 */
export function starsFor(level: Level, seconds: number): number {
  if (seconds <= level.par) return 3
  if (seconds <= Math.round(level.par * 1.5)) return 2
  return 1
}

/** 场上实时分数：配对数 + 连击 */
export function liveScore(found: number, bestCombo: number): number {
  return found * 200 + bestCombo * 60
}

/** 结算分数：实时分数 + 速度奖励 */
export function scoreFor(level: Level, seconds: number, bestCombo: number, found?: number): number {
  const pairs = found ?? pairsOf(level)
  return liveScore(pairs, bestCombo) + Math.max(0, Math.round((level.par * 2 - seconds) * 40))
}

export const pad2 = (n: number) => String(n).padStart(2, '0')

export function fmtTime(seconds: number): string {
  const s = Math.max(0, Math.round(seconds))
  return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`
}

export const fmtScore = (n: number) => n.toLocaleString('en-US')
