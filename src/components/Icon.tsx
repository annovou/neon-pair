import type { CSSProperties } from 'react'

type IconProps = { name: string; size?: number; className?: string; style?: CSSProperties; title?: string }

export function Icon({ name, size = 20, className, style, title }: IconProps) {
  return (
    <svg width={size} height={size} className={className} style={style} aria-hidden={title ? undefined : true} role={title ? 'img' : undefined}>
      {title ? <title>{title}</title> : null}
      <use href={`#${name}`} />
    </svg>
  )
}
