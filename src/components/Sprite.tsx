/** 设计稿里的图标与牌面符号，做成同一个 sprite，全站引用 #id */
export default function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {/* —— 界面图标 —— */}
        <symbol id="i-back" viewBox="0 0 24 24">
          <path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-pause" viewBox="0 0 24 24">
          <path d="M9.5 5.5v13M14.5 5.5v13" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        </symbol>
        <symbol id="i-play" viewBox="0 0 24 24">
          <path d="M8 5.4 18.4 12 8 18.6z" fill="currentColor" />
        </symbol>
        <symbol id="i-bulb" viewBox="0 0 24 24">
          <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2h5.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-refresh" viewBox="0 0 24 24">
          <path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4.5h-4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-sound" viewBox="0 0 24 24">
          <path d="M5 9.5h3L12.5 6v12L8 14.5H5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.6 7a7 7 0 0 1 0 10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </symbol>
        <symbol id="i-muted" viewBox="0 0 24 24">
          <path d="M5 9.5h3L12.5 6v12L8 14.5H5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M16 9.5l4 5M20 9.5l-4 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </symbol>
        <symbol id="i-settings" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </symbol>
        <symbol id="i-lock" viewBox="0 0 24 24">
          <rect x="5" y="10.5" width="14" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </symbol>
        <symbol id="i-trophy" viewBox="0 0 24 24">
          <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 5.5H5.5V8a3 3 0 0 0 3 3M16 5.5h2.5V8a3 3 0 0 1-3 3M12 13v4M8.5 20.5h7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-close" viewBox="0 0 24 24">
          <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </symbol>
        <symbol id="i-chevron" viewBox="0 0 24 24">
          <path d="M9.5 5.5 16 12l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-star" viewBox="0 0 24 24">
          <path d="m12 3 2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 17.2 6.2 20.5l1.4-6.4L2.7 9.7 9.2 9z" fill="currentColor" />
        </symbol>

        {/* —— 牌面符号 —— */}
        <symbol id="g-bolt" viewBox="0 0 24 24">
          <path d="M13 2.5 4.5 13.5H10L9 21.5 19 10.5h-5.5z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
        <symbol id="g-hex" viewBox="0 0 24 24">
          <path d="M12 2.6 20.4 7.3v9.4L12 21.4 3.6 16.7V7.3z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
        <symbol id="g-moon" viewBox="0 0 24 24">
          <path d="M20 14.6A8.6 8.6 0 0 1 9.4 4a8.6 8.6 0 1 0 10.6 10.6z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
        <symbol id="g-heart" viewBox="0 0 24 24">
          <path d="M12 20.2S3.8 15.4 3.8 9.9A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.2 3.5c0 5.5-8.2 10.3-8.2 10.3z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
        <symbol id="g-star" viewBox="0 0 24 24">
          <path d="m12 3 2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 17.2 6.2 20.5l1.4-6.4L2.7 9.7 9.2 9z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
        <symbol id="g-wave" viewBox="0 0 24 24">
          <path d="M2.8 12c2.4-4.8 4.8-4.8 7.2 0s4.8 4.8 7.2 0M2.8 17c2.4-4 4.8-4 7.2 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="g-cross" viewBox="0 0 24 24">
          <path d="M12 3.2v5.6M12 15.2v5.6M3.2 12h5.6M15.2 12h5.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="g-rocket" viewBox="0 0 24 24">
          <path d="M12 3.6l7.4 16.8H4.6z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
        <symbol id="g-diamond" viewBox="0 0 24 24">
          <path d="M12 3.2 20.8 12 12 20.8 3.2 12z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
        <symbol id="g-ring" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </symbol>
      </defs>
    </svg>
  )
}
