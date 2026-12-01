import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { BtnGhost, BtnPrimary, GridBg, IconBtn, Panel, Spacer, Statusbar, Topbar } from '../components/chrome'
import { LAST_LEVEL, fmtScore, fmtTime, levelById, pad2, pairsOf } from '../game/levels'
import { useProgress, type RunResult } from '../game/progress'

/** 预览数据：/result?demo=1（加 &record=1 看破纪录），只用于和设计稿对照 */
const DEMO: RunResult = {
  level: 3,
  score: 3840,
  time: 72,
  moves: 14,
  combo: 3,
  stars: 2,
  isRecord: false,
  prevBest: 3600,
}

export default function Result() {
  const { last, progress } = useProgress()
  const [params] = useSearchParams()
  const demo = params.get('demo')
  const data: RunResult | null = last ?? (demo ? { ...DEMO, isRecord: params.get('record') === '1' } : null)

  if (!data) return <Navigate to="/" replace />

  const level = levelById(data.level)
  const rec = progress.levels[String(data.level)]
  const levelBest = Math.max(rec?.score ?? 0, data.score)
  const nextLevel = data.level < LAST_LEVEL ? levelById(data.level + 1) : null
  const gap = Math.max(0, data.time - level.par)

  return (
    <div className="page page--result" data-state={data.isRecord ? 'record' : 'default'}>
      <GridBg />
      <div className="app">
        <Statusbar />

        <Topbar>
          <IconBtn name="i-back" label="返回牌桌" to={`/game?level=${data.level}`} />
          <span className="ttl">RESULT</span>
          <IconBtn name="i-close" label="回到大厅" to="/" />
        </Topbar>

        <section className="hero">
          <span className="eye">STAGE {pad2(data.level)} · COMPLETE</span>
          <h1>STAGE CLEAR</h1>
          <p className="cn">通关</p>
        </section>

        <section className="score-block">
          <span className="k">本关得分</span>
          <span className="big">{fmtScore(data.score)}</span>
          <div className="best-line">
            最高分 <b>{fmtScore(Math.max(progress.best, data.score))}</b> · 上次 <b>{fmtScore(data.prevBest)}</b>
            {data.isRecord ? <span className="chip chip--amber">NEW RECORD</span> : null}
          </div>
        </section>

        <div className="stars-row" aria-label={`过关评级：${data.stars} 星`}>
          {[1, 2, 3].map((i) => (
            <Icon key={i} name="i-star" size={30} className={i > data.stars ? 'off' : undefined} />
          ))}
        </div>

        <Panel className="stats">
          <div className="cell">
            <span className="k">用时</span>
            <span className="v">{fmtTime(data.time)}</span>
          </div>
          <div className="cell">
            <span className="k">步数</span>
            <span className="v">{data.moves}</span>
          </div>
          <div className="cell">
            <span className="k">最佳连击</span>
            <span className="v pk">×{data.combo}</span>
          </div>
        </Panel>

        <div className="goal">
          <Icon name="i-star" size={16} />
          {data.stars < 3 ? (
            <p>
              再快 <b>{fmtTime(gap)}</b> 即可三星（{fmtTime(level.par)} 内）
            </p>
          ) : (
            <p>
              三星达成 · 目标 <b>{fmtTime(level.par)}</b> 内
            </p>
          )}
        </div>

        <Spacer />

        <div className="actions">
          {nextLevel ? (
            <BtnPrimary to={`/game?level=${nextLevel.id}`} sub={`${nextLevel.cols} × ${nextLevel.rows} · ${pairsOf(nextLevel)} 对`}>
              下一关
            </BtnPrimary>
          ) : (
            <BtnPrimary to="/" sub={`全部 ${LAST_LEVEL} 关已完成`}>
              回到大厅
            </BtnPrimary>
          )}
          <BtnGhost icon="i-refresh" to={`/game?level=${data.level}`}>
            重玩本关
          </BtnGhost>
          <div className="link-row">
            <Link to="/">返回大厅</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
