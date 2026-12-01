/* 极简街机音效：方波短音，首次交互后才创建 AudioContext */
let ctx: AudioContext | null = null

const MUTE_KEY = 'neonpair.muted.v1'

export function loadMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

export function saveMuted(v: boolean) {
  try {
    localStorage.setItem(MUTE_KEY, v ? '1' : '0')
  } catch {
    /* ignore */
  }
}

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    ctx = new Ctor()
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function tone(freq: number, dur = 0.09, type: OscillatorType = 'square', gain = 0.035, delay = 0) {
  try {
    const c = audio()
    if (!c) return
    const t0 = c.currentTime + delay
    const osc = c.createOscillator()
    const g = c.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, t0)
    g.gain.setValueAtTime(gain, t0)
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
    osc.connect(g)
    g.connect(c.destination)
    osc.start(t0)
    osc.stop(t0 + dur + 0.02)
  } catch {
    /* 浏览器不允许放音时静默跳过 */
  }
}

export const sfx = {
  flip: () => tone(520, 0.06, 'square', 0.025),
  match: () => {
    tone(660, 0.08, 'square', 0.03)
    tone(990, 0.12, 'square', 0.028, 0.07)
  },
  miss: () => tone(170, 0.14, 'sawtooth', 0.022),
  hint: () => tone(880, 0.1, 'triangle', 0.03),
  win: () => {
    ;[523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'square', 0.028, i * 0.09))
  },
  tap: () => tone(380, 0.05, 'square', 0.02),
}
