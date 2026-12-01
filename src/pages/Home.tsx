import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { GridBg, IconBtn, Marquee, Statusbar, Topbar, BtnPrimary } from '../components/chrome'
import { LEVELS, LAST_LEVEL, fmtScore, fmtTime, levelById, pad2, pairsOf } from '../game/levels'
import { useProgress, type Progress } from '../game/progress'

/** 预览数据：/?demo=1，只用于和设计稿逐像素对照，不参与真实进度 */
const DEMO_PROGRESS: Progress = {
  best: 3840,
  bestTime: 47,
  unlocked: 3,
  levels: {
    '1': { stars: 3, time: 62, score: 3120 },
    '2': { stars: 2, time: 78, score: 2980 },
    '3': { stars: 2, time: 72, score: 3840 },
  },
}

export default function Home() {
  const { progress: real, muted, toggleMute, resetAll } = useProgress()
  const [params] = useSearchParams()
  const demo = params.get('demo') === '1'
  const progress = demo ? DEMO_PROGRESS : real
  const [settingsOpen, setSettingsOpen] = useState(false)

  const current = levelById(progress.unlocked)
  const started = progress.best > 0

  return (
    <div className="page page--home" data-state={settingsOpen ? 'settings' : 'default'}>
      <GridBg />
      <div className="app">
        <Statusbar />

        <Topbar>
          <div className="p1">
            <span>PLAYER</span>
            <b>01</b>
          </div>
          <div className="topbar-actions">
            <IconBtn name={muted ? 'i-muted' : 'i-sound'} label={muted ? '音效已关' : '音效已开'} onClick={toggleMute} pressed={!muted} />
            <IconBtn name="i-settings" label="设置" onClick={() => setSettingsOpen(true)} />
          </div>
        </Topbar>

        <Marquee large title="霓虹配对" sub="NEON PAIR · MEMORY" />

        <section className="panel best">
          <div className="cell">
            <span className="k">最高分</span>
            <span className="v">{fmtScore(progress.best)}</span>
          </div>
          <div className="cell">
            <span className="k">最快</span>
            <span className="v">
              {progress.bestTime != null ? (
                <>
                  {fmtTime(progress.bestTime).slice(0, 2)}
                  <i>:</i>
                  {fmtTime(progress.bestTime).slice(3)}
                </>
              ) : (
                '--:--'
              )}
            </span>
          </div>
          <div className="cell">
            <span className="k">关卡</span>
            <span className="v">
              {pad2(progress.unlocked)}
              <i>/{LAST_LEVEL}</i>
            </span>
          </div>
        </section>

        <section className="stages">
          <div className="sec-head">
            <h2>选择关卡</h2>
            <span className="cnt">
              已解锁 <b>{pad2(progress.unlocked)}</b> / {LAST_LEVEL}
            </span>
          </div>
          <div className="stage-grid">
            {LEVELS.map((level) => {
              const rec = progress.levels[String(level.id)]
              const state_ =
                level.id > progress.unlocked
                  ? 'lock'
                  : rec && rec.stars > 0
                    ? 'done'
                    : level.id === progress.unlocked
                      ? 'now'
                      : 'done'
              const stars = rec?.stars ?? 0
              return (
                <Link
                  key={level.id}
                  className="tile"
                  data-s={state_}
                  to={state_ === 'lock' ? '/' : `/game?level=${level.id}`}
                  aria-disabled={state_ === 'lock'}
                  onClick={(e) => {
                    if (state_ === 'lock') e.preventDefault()
                  }}
                >
                  <span className="n">{pad2(level.id)}</span>
                  {state_ === 'lock' ? (
                    <Icon name="i-lock" size={14} />
                  ) : (
                    <span className="stars">
                      {[1, 2, 3].map((i) => (
                        <i key={i} className={i <= stars ? 'on' : ''} />
                      ))}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        </section>

        <div className="tip">
          <Icon name="i-bulb" size={16} />
          <p>翻开两张相同的符号即可消除。连着配对成功会累积连击，过关越快，评级越高。</p>
        </div>

        <div className="spacer" />

        <BtnPrimary
          to={`/game?level=${progress.unlocked}`}
          className="start"
          sub={`${current.cols} × ${current.rows} 牌桌 · ${pairsOf(current)} 对`}
        >
          开始第 {pad2(progress.unlocked)} 关
        </BtnPrimary>
        <p className="note">
          {started ? (
            <>
              最高分 <b>{fmtScore(progress.best)}</b> · 最快{' '}
              <b>{progress.bestTime != null ? fmtTime(progress.bestTime) : '--:--'}</b>
            </>
          ) : (
            <>从第 {pad2(progress.unlocked)} 关开始 · 翻开两张相同的牌</>
          )}
        </p>
      </div>

      <div className="overlay overlay--settings">
        <div className="sheet">
          <span className="k">SETTINGS</span>
          <h2>设置</h2>
          <div className="set-list">
            <button className="set-row" type="button" onClick={toggleMute}>
              <span>音效</span>
              <span className="switch" data-on={String(!muted)}>
                <i />
              </span>
            </button>
            <button
              className="set-row"
              type="button"
              onClick={() => {
                if (window.confirm('清空所有成绩和关卡进度？这个操作不能撤销。')) {
                  resetAll()
                  setSettingsOpen(false)
                }
              }}
            >
              <span>重置进度</span>
              <span className="set-hint">清空</span>
            </button>
          </div>
          <BtnPrimary onClick={() => setSettingsOpen(false)}>完成</BtnPrimary>
        </div>
      </div>
    </div>
  )
}
