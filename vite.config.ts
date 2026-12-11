import { copyFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import dts from 'vite-plugin-dts'

function copyTokensCssPlugin(): Plugin {
  return {
    name: 'copy-tokens-css',
    closeBundle() {
      const distDir = fileURLToPath(new URL('./dist', import.meta.url))
      const tokensSrc = fileURLToPath(new URL('./src/styles/tokens.css', import.meta.url))
      const tokensDest = fileURLToPath(new URL('./dist/tokens.css', import.meta.url))
      mkdirSync(distDir, { recursive: true })
      copyFileSync(tokensSrc, tokensDest)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const isDocsBuild = command === 'build' && mode === 'docs'
  const isLibBuild = command === 'build' && !isDocsBuild

  return {
    publicDir: isLibBuild ? false : 'public',
    plugins: [
      react(),
      tailwindcss(),
      ...(isLibBuild
        ? [
            dts({
              tsconfigPath: './tsconfig.lib.json',
              entryRoot: 'src',
              outDirs: ['dist', { dir: 'dist', moduleFormat: 'cjs' }],
            }),
            copyTokensCssPlugin(),
          ]
        : []),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: isLibBuild
      ? {
          outDir: 'dist',
          emptyOutDir: true,
          lib: {
            entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
            name: 'NilaUI',
            formats: ['es', 'cjs'],
            fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
            cssFileName: 'style',
          },
          rollupOptions: {
            external: [
              'react',
              'react-dom',
              'react/jsx-runtime',
              'clsx',
              'tailwind-merge',
            ],
            output: {
              globals: {
                react: 'React',
                'react-dom': 'ReactDOM',
                'react/jsx-runtime': 'jsxRuntime',
              },
            },
          },
        }
      : {
          outDir: isDocsBuild ? 'dist-docs' : 'dist',
          emptyOutDir: true,
        },
  }
})
