import { copyFileSync, existsSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'

const rootDir = dirname(fileURLToPath(import.meta.url))

function resolveBasePath() {
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH
  }

  const repository = process.env.GITHUB_REPOSITORY

  if (!repository) {
    return '/'
  }

  const [owner, repo] = repository.split('/')

  if (!owner || !repo || repo.toLowerCase() === `${owner.toLowerCase()}.github.io`) {
    return '/'
  }

  return `/${repo}/`
}

function githubPagesFallback(): Plugin {
  return {
    name: 'github-pages-spa-fallback',
    closeBundle() {
      const distDir = resolve(rootDir, 'dist')
      const indexPath = resolve(distDir, 'index.html')

      if (!existsSync(indexPath)) {
        return
      }

      copyFileSync(indexPath, resolve(distDir, '404.html'))
      writeFileSync(resolve(distDir, '.nojekyll'), '')
    },
  }
}

export default defineConfig({
  base: resolveBasePath(),
  plugins: [vue(), githubPagesFallback()],
})
