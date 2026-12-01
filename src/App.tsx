import { Navigate, Route, Routes } from 'react-router-dom'
import Sprite from './components/Sprite'
import { ProgressProvider } from './game/progress'
import Home from './pages/Home'
import Game from './pages/Game'
import Result from './pages/Result'

export default function App() {
  return (
    <ProgressProvider>
      <Sprite />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<Game />} />
        <Route path="/result" element={<Result />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ProgressProvider>
  )
}
