import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Preloads the fonts the first screen is set in, so they arrive with the CSS instead of after it.
 * Otherwise the text is first drawn in a fallback font and jumps when the real one lands, pushing
 * the portrait below it down (a layout shift). Only the Latin files: the other subsets stay lazy.
 */
function preloadFonts(patterns: RegExp[]): Plugin {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml(_html, ctx) {
      const files = Object.keys(ctx.bundle ?? {}).filter((f) => patterns.some((p) => p.test(f)))
      return files.map((f) => ({
        tag: 'link',
        attrs: { rel: 'preload', href: `/${f}`, as: 'font', type: 'font/woff2', crossorigin: '' },
        injectTo: 'head' as const,
      }))
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    preloadFonts([/archivo-latin-wdth-normal-.*\.woff2$/, /jetbrains-mono-latin-500-normal-.*\.woff2$/]),
  ],
})
