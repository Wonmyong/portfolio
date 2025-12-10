import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  server: {
    host: true, // 모든 네트워크 인터페이스에서 접근 가능
    port: 5173, // 원하는 포트 번호 (선택사항)
  },
})
