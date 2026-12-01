import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { LAST_LEVEL } from './levels'
import { loadMuted, saveMuted } from './sfx'

export type LevelRecord = { stars: number; time: number; score: number }
export type Progress = { best: number; bestTime: number | null; unlocked: number; levels: Record<string, LevelRecord> }
export type RunResult = {
  level: number
  score: number
  time: number
  moves: number
  combo: number
  stars: number
  isRecord: boolean
  prevBest: number
}

const P_KEY = 'neonpair.progress.v1'
const L_KEY = 'neonpair.last.v1'

const emptyProgress = (): Progress => ({ best: 0, bestTime: null, unlocked: 1, levels: {} })

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

type Ctx = {
  progress: Progress
  last: RunResult | null
  muted: boolean
  submit: (r: RunResult) => void
  toggleMute: () => void
  resetAll: () => void
}

const ProgressContext = createContext<Ctx | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => ({
    ...emptyProgress(),
    ...(readJson<Partial<Progress>>(P_KEY) ?? {}),
  }))
  const [last, setLast] = useState<RunResult | null>(() => readJson<RunResult>(L_KEY))
  const [muted, setMuted] = useState<boolean>(() => loadMuted())

  useEffect(() => writeJson(P_KEY, progress), [progress])
  useEffect(() => {
    if (last) writeJson(L_KEY, last)
  }, [last])

  const submit = useCallback((r: RunResult) => {
    setLast(r)
    setProgress((p) => {
      const prev = p.levels[String(r.level)]
      return {
        best: Math.max(p.best, r.score),
        bestTime: p.bestTime == null ? r.time : Math.min(p.bestTime, r.time),
        unlocked: Math.min(LAST_LEVEL, Math.max(p.unlocked, r.level + 1)),
        levels: {
          ...p.levels,
          [String(r.level)]: {
            stars: Math.max(prev?.stars ?? 0, r.stars),
            time: Math.min(prev?.time ?? Number.POSITIVE_INFINITY, r.time),
            score: Math.max(prev?.score ?? 0, r.score),
          },
        },
      }
    })
  }, [])

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      saveMuted(!m)
      return !m
    })
  }, [])

  const resetAll = useCallback(() => {
    setProgress(emptyProgress())
    setLast(null)
    try {
      localStorage.removeItem(P_KEY)
      localStorage.removeItem(L_KEY)
    } catch {
      /* ignore */
    }
  }, [])

  return (
    <ProgressContext.Provider value={{ progress, last, muted, submit, toggleMute, resetAll }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress(): Ctx {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress 必须在 ProgressProvider 里使用')
  return ctx
}
