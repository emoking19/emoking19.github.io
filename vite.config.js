import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://emoking19.github.io/ （ユーザーサイト）なので base は "/"
export default defineConfig({
  base: '/',
  plugins: [react()],
})
