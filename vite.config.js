import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      port: Number(env.VITE_DEV_PORT || 3000),
      open: env.VITE_DEV_OPEN ? env.VITE_DEV_OPEN === 'true' : true,
    },
  }
})

