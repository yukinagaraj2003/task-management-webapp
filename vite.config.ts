import { defineConfig } from 'vite'

// Dynamically import the React plugin to avoid ESM vs CJS loader issues when
// esbuild attempts to require plugins. This keeps the config compatible with
// environments where @vitejs/plugin-react is shipped as ESM-only.
export default defineConfig(async () => {
  const reactPlugin = (await import('@vitejs/plugin-react')).default
  return {
    plugins: [reactPlugin()],
  }
})
