import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import './styles/tokens.css'
import './styles/app.css'
import './styles/home.css'
import './styles/game.css'
import './styles/result.css'

// HashRouter：静态托管（GitHub Pages、局域网、本地文件）都不需要服务器改写路径
createRoot(document.getElementById('root')!).render(
  <HashRouter>
    <App />
  </HashRouter>,
)

// 装到主屏幕后可以离线玩（http 局域网下浏览器不会启用，失败就跳过）
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => undefined)
  })
}
