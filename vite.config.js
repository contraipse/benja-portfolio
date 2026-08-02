import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// The SSR pass shares this config but must not inherit the client's inputs or
// chunking: React is external during SSR, so naming it in manualChunks fails the
// build, and the two HTML entry points are meaningless on the server.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // The footer's copyright year has to be identical in the prerendered HTML and in
  // the browser. Computing it at render time means a site built in December and
  // read in January disagrees with itself and fails hydration. Bake it once.
  define: {
    __BUILD_YEAR__: JSON.stringify(String(new Date().getFullYear())),
  },
  build: {
    chunkSizeWarningLimit: 700,
    // Without this the SSR pass copies all of public/ a second time into
    // dist/server — 558 images, about half the deploy. The server bundle only
    // needs to be require()d by the prerender script; it never serves assets.
    copyPublicDir: !isSsrBuild,
    rollupOptions: isSsrBuild
      ? {}
      : {
          input: {
            main: resolve(__dirname, 'index.html'),
            dungeon: resolve(__dirname, 'dungeon.html'),
          },
          output: {
            manualChunks: {
              vendor: ['react', 'react-dom'],
            },
          },
        },
  },
}))
