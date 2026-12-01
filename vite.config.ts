import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // 打包用相对路径：GitHub Pages 子目录、局域网根目录、本地文件都能直接跑
  base: command === 'build' ? './' : '/',
  server: {
    host: '127.0.0.1',
    port: 5178,
    watch: { ignored: ['**/*.tmpdir/**', '**/.*.tmp/**', '**/node_modules/**'] },
  },
}))
