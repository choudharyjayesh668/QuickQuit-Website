import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// noExternal: bundle dependencies into the prerender build so their CSS imports don't reach Node.
export default defineConfig({ plugins: [react()], ssr: { noExternal: true } })
