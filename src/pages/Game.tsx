import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { BtnGhost, BtnPrimary, GridBg, Marquee, Statusbar } from '../components/chrome'
import { buildDeck, type Card, type CardState, type Glyph } from '../game/deck'
import { LAST_LEVEL, fmtScore, fmtTime, levelById, liveScore, pad2, pairsOf, scoreFor, starsFor, type Level } from '../game/levels'
import { useProgress, type RunResult } from '../game/progress'
import { sfx } from '../game/sfx'

type Phase = 'playing' | 'paused' | 'clear'

type GameState = {
  cards: Card[]
  first: number | null
  moves: number
  combo: number
  bestCombo: number
  hints: number
  seconds: number
  phase: Phase
  locked: boolean
  mismatch: number[] | null
  hintPair: number[] | null
}

const HINT_COUNT = 3

/** 预览用的固定牌面（/game?level=3&demo=1），跟设计稿那张截图一一对应 */
const DEMO_CARDS: Array<[Glyph, CardState]> = [
  ['bolt', 'down'],
  ['hex', 'down'],
  ['moon', 'done'],
  ['heart', 'down'],
  ['star', 'done'],
  ['wave', 'down'],
  ['moon', 'done'],
  ['rocket', 'down'],
  ['cross', 'down'],
  ['diamond', 'down'],
  ['star', 'done'],
  ['hex', 'down'],
  ['wave', 'down'],
  ['heart', 'up'],
  ['ring', 'down'],
  ['rocket', 'down'],
  ['bolt', 'down'],
  ['cross', 'down'],
  ['diamond', 'down'],
  ['ring', 'down'],
]

function initialState(level: Level, demo = false): GameState {
  if (demo) {
    return {
      cards: DEMO_CARDS.map(([glyph, state]) => ({ key: `d${glyph}${state}${Math.random()}`, glyph, state })),
      first: 13,
      moves: 14,
      combo: 2,
      bestCombo: 3,
      hints: HINT_COUNT,
      seconds: 72,
      phase: 'playing',
      locked: false,
      mismatch: null,
      hintPair: null,
    }
  }
  return {
    cards: buildDeck(level.cols, level.rows),
    first: null,
    moves: 0,
    combo: 0,
    bestCombo: 0,
    hints: HINT_COUNT,
    seconds: 0,
    phase: 'playing',
    locked: false,
    mismatch: null,
    hintPair: null,
  }
}

/** 路由：/game?level=3（不填用当前解锁关） */
export default function Game() {
  const [params] = useSearchParams()
  const { progress } = useProgress()
  const levelId = Number(params.get('level')) || progress.unlocked
  const level = levelById(levelId)
  const demo = params.get('demo') === '1'
  return <GameStage key={level.id} level={level} demo={demo} />
}

function GameStage({ level, demo }: { level: Level; demo: boolean }) {
  const { progress, submit, muted } = useProgress()
  const [state, setState] = useState<GameState>(() => initialState(level, demo))
  const [result, setResult] = useState<RunResult | null>(null)
  const finished = useRef(false)

  const pairs = pairsOf(level)
  const found = state.cards.filter((c) => c.state === 'done').length / 2
  const shownScore = liveScore(found, state.bestCombo)

  const play = useCallback(
    (fn: () => void) => {
      if (!muted) fn()
    },
    [muted],
  )

  /* 计时 */
  useEffect(() => {
    if (state.phase !== 'playing') return
    const t = window.setInterval(() => {
      setState((s) => (s.phase === 'playing' ? { ...s, seconds: s.seconds + 1 } : s))
    }, 1000)
    return () => window.clearInterval(t)
  }, [state.phase])

  /* 翻错：停一下盖回去 */
  useEffect(() => {
    if (!state.mismatch) return
    const pair = state.mismatch
    const t = window.setTimeout(() => {
      setState((s) => ({
        ...s,
        cards: s.cards.map((c, i) => (pair.includes(i) ? { ...c, state: 'down' } : c)),
        mismatch: null,
        locked: false,
      }))
    }, 820)
    return () => window.clearTimeout(t)
  }, [state.mismatch])

  /* 提示：看 1.4 秒盖回去 */
  useEffect(() => {
    if (!state.hintPair) return
    const pair = state.hintPair
    const t = window.setTimeout(() => {
      setState((s) => ({
        ...s,
        cards: s.cards.map((c, i) => (pair.includes(i) ? { ...c, state: 'down' } : c)),
        hintPair: null,
        locked: false,
      }))
    }, 1400)
    return () => window.clearTimeout(t)
  }, [state.hintPair])

  const reset = useCallback(() => {
    finished.current = false
    setResult(null)
    setState(initialState(level))
  }, [level])

  /* 本关完成 */
  useEffect(() => {
    if (finished.current || state.phase !== 'playing') return
    if (!state.cards.length) return
    if (!state.cards.every((c) => c.state === 'done')) return
    finished.current = true
    const score = scoreFor(level, state.seconds, state.bestCombo)
    const res: RunResult = {
      level: level.id,
      score,
      time: state.seconds,
      moves: state.moves,
      combo: state.bestCombo,
      stars: starsFor(level, state.seconds),
      isRecord: score > progress.best,
      prevBest: progress.best,
    }
    setResult(res)
    submit(res)
    setState((s) => ({ ...s, phase: 'clear' }))
    play(sfx.win)
  }, [state.cards, state.phase, state.seconds, state.bestCombo, state.moves, level, progress.best, submit, play])

  const flip = (idx: number) => {
    if (state.phase !== 'playing' || state.locked) return
    const card = state.cards[idx]
    if (!card || card.state !== 'down') return

    if (state.first === null) {
      play(sfx.flip)
      setState({
        ...state,
        first: idx,
        cards: state.cards.map((c, i) => (i === idx ? { ...c, state: 'up' } : c)),
      })
      return
    }

    const firstCard = state.cards[state.first]
    const upCards = state.cards.map((c, i) => (i === idx ? { ...c, state: 'up' } : c))
    const moves = state.moves + 1

    if (firstCard.glyph === card.glyph) {
      play(sfx.match)
      const combo = state.combo + 1
      setState({
        ...state,
        first: null,
        moves,
        combo,
        bestCombo: Math.max(state.bestCombo, combo),
        cards: upCards.map((c, i) => (i === state.first || i === idx ? { ...c, state: 'done' } : c)),
      })
    } else {
      play(sfx.miss)
      setState({
        ...state,
        first: null,
        moves,
        combo: 0,
        locked: true,
        mismatch: [state.first, idx],
        cards: upCards,
      })
    }
  }

  const takeHint = () => {
    if (state.phase !== 'playing' || state.locked || state.hints <= 0 || state.first !== null) return
    const down = state.cards.map((c, i) => ({ c, i })).filter((o) => o.c.state === 'down')
    for (let a = 0; a < down.length; a++) {
      for (let b = a + 1; b < down.length; b++) {
        if (down[a].c.glyph === down[b].c.glyph) {
          const ids = [down[a].i, down[b].i]
          play(sfx.hint)
          setState({
            ...state,
            hints: state.hints - 1,
            locked: true,
            hintPair: ids,
            cards: state.cards.map((c, i) => (ids.includes(i) ? { ...c, state: 'hint' } : c)),
          })
          return
        }
      }
    }
  }

  const scoreParts = fmtScore(shownScore).split(',')

  return (
    <div className="page page--game" data-state={state.phase}>
      <GridBg />
      <div className="app">
        <Statusbar />

        <Marquee title="霓虹配对" sub={`NEON PAIR · STAGE ${pad2(level.id)}`} />

        <section className="score-row">
          <div className="score">
            <span className="k">SCORE</span>
            <span className="v">
              {scoreParts[0]}
              {scoreParts[1] ? (
                <>
                  <em>,</em>
                  {scoreParts[1]}
                </>
              ) : null}
            </span>
          </div>
          <div className="stage">
            <span className="k">STAGE</span>
            <div className="ticks" aria-label={`第 ${level.id} 关，共 ${LAST_LEVEL} 关`}>
              {Array.from({ length: LAST_LEVEL }, (_, i) => (
                <span key={i} className={i < level.id ? 'on' : ''} />
              ))}
            </div>
            <span className="lv">
              {pad2(level.id)} / {LAST_LEVEL}
            </span>
          </div>
        </section>

        <div className="cabinet">
          <main className="board" style={{ ['--cols' as string]: level.cols } as CSSProperties}>
            {state.cards.map((card, i) => (
              <button
                key={card.key}
                type="button"
                className="card"
                data-state={card.state}
                onClick={() => flip(i)}
                aria-label={card.state === 'down' ? `第 ${i + 1} 张牌，未翻开` : `第 ${i + 1} 张牌，已翻开`}
              >
                <span className="back" />
                <Icon name={`g-${card.glyph}`} className="g" size={30} />
              </button>
            ))}
          </main>
        </div>

        <footer className="deck">
          <button className="dbtn" type="button" onClick={reset} aria-label="重开本关">
            <Icon name="i-refresh" size={18} />
            <span>重开</span>
          </button>
          <button className="dbtn go" type="button" onClick={takeHint} disabled={state.hints <= 0 || state.phase !== 'playing' || state.locked}>
            <Icon name="i-bulb" size={17} />
            <span>提示 ×{state.hints}</span>
          </button>
          <button className="dbtn" type="button" onClick={() => setState((s) => ({ ...s, phase: 'paused' }))} aria-label="暂停">
            <Icon name="i-pause" size={18} />
            <span>PAUSE</span>
          </button>
        </footer>
      </div>

      {/* 暂停 */}
      <div className="overlay overlay--pause">
        <div className="sheet">
          <span className="k">PAUSED</span>
          <h2>已暂停</h2>
          <div className="sum">
            <div>
              <span className="sk">用时</span>
              <span className="sv">{fmtTime(state.seconds)}</span>
            </div>
            <div>
              <span className="sk">步数</span>
              <span className="sv">{state.moves}</span>
            </div>
            <div>
              <span className="sk">已配对</span>
              <span className="sv">
                {found}/{pairs}
              </span>
            </div>
          </div>
          <div className="rows">
            <BtnPrimary onClick={() => setState((s) => ({ ...s, phase: 'playing' }))}>继续游戏</BtnPrimary>
            <BtnGhost icon="i-refresh" onClick={reset}>
              重开本关
            </BtnGhost>
          </div>
          <Link className="link" to="/">
            退出到大厅
          </Link>
        </div>
      </div>

      {/* 本关完成 */}
      {result ? (
        <div className="overlay overlay--clear">
          <div className="sheet sheet--clear">
            <span className="k">
              STAGE {pad2(level.id)} · CLEAR
            </span>
            <h2>本关完成</h2>
            <p className="clear-score">{fmtScore(result.score)}</p>
            <div className="clear-stars">
              {[1, 2, 3].map((i) => (
                <Icon key={i} name="i-star" size={22} className={i > result.stars ? 'off' : undefined} />
              ))}
            </div>
            <div className="rows">
              <BtnPrimary to="/result">查看结算</BtnPrimary>
              <BtnGhost icon="i-refresh" onClick={reset}>
                再来一局
              </BtnGhost>
            </div>
            <Link className="link" to="/">
              回到大厅
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  )
}
