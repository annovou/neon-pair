import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import { pad2 } from '../game/levels'

/** 细网格背景（固定，不挡点击） */
export function GridBg() {
  return <div className="fx-grid" aria-hidden="true" />
}

function clockText() {
  const d = new Date()
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

export function Statusbar() {
  const [time, setTime] = useState(clockText)
  useEffect(() => {
    const t = window.setInterval(() => setTime(clockText()), 20000)
    return () => window.clearInterval(t)
  }, [])
  return (
    <div className="statusbar">
      <span>{time}</span>
      <span className="sb-right">
        <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
          <path d="M0 9h3v3H0zM5 6.5h3V12H5zM10 4h3v8h-3zM15 1h3v11h-3z" fill="currentColor" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
          <path d="M8 10.6 6.6 9.2a2 2 0 0 1 2.8 0zM1.6 3.9a9.2 9.2 0 0 1 12.8 0M4 6.6a6 6 0 0 1 8 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" aria-hidden="true">
          <rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".45" />
          <rect x="2" y="2" width="15" height="8" rx="1.6" fill="currentColor" />
          <path d="M23 4.2v3.6a2.2 2.2 0 0 0 0-3.6z" fill="currentColor" opacity=".45" />
        </svg>
      </span>
    </div>
  )
}

export function Topbar({ children }: { children: ReactNode }) {
  return <header className="topbar">{children}</header>
}

export function Marquee({ title, sub, large = false }: { title: string; sub: string; large?: boolean }) {
  return (
    <div className={large ? 'marquee marquee--lg' : 'marquee'}>
      <h1>{title}</h1>
      <p>{sub}</p>
    </div>
  )
}

type BtnPrimaryProps = {
  children: ReactNode
  sub?: ReactNode
  to?: string
  onClick?: () => void
  disabled?: boolean
  className?: string
}

export function BtnPrimary({ children, sub, to, onClick, disabled, className }: BtnPrimaryProps) {
  const cls = className ? `btn-primary ${className}` : 'btn-primary'
  const body = (
    <>
      {children}
      {sub ? <span className="sub">{sub}</span> : null}
    </>
  )
  if (to && !disabled) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {body}
      </Link>
    )
  }
  return (
    <button type="button" className={cls} onClick={onClick} disabled={disabled}>
      {body}
    </button>
  )
}

type BtnGhostProps = { children: ReactNode; icon?: string; onClick?: () => void; to?: string }

export function BtnGhost({ children, icon, onClick, to }: BtnGhostProps) {
  const body = (
    <>
      {icon ? <Icon name={icon} size={17} /> : null}
      {children}
    </>
  )
  if (to) {
    return (
      <Link to={to} className="btn-ghost">
        {body}
      </Link>
    )
  }
  return (
    <button type="button" className="btn-ghost" onClick={onClick}>
      {body}
    </button>
  )
}

export function IconBtn({ name, label, onClick, to, pressed }: { name: string; label: string; onClick?: () => void; to?: string; pressed?: boolean }) {
  const inner = <Icon name={name} size={20} />
  if (to) {
    return (
      <Link className="icon-btn" to={to} aria-label={label}>
        {inner}
      </Link>
    )
  }
  return (
    <button className="icon-btn" type="button" aria-label={label} onClick={onClick} aria-pressed={pressed}>
      {inner}
    </button>
  )
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={className ? `panel ${className}` : 'panel'}>{children}</section>
}

export function Spacer() {
  return <div className="spacer" />
}
