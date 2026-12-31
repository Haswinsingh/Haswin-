import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { getLinkedInPosts } from './server/linkedinPosts.js'

const linkedInPostsApiPlugin = () => {
  let serverEnv = {}

  const createMiddleware = () => async (req, res, next) => {
    const pathname = (req.url || '').split('?')[0]
    if (pathname !== '/api/linkedin-posts') {
      return next()
    }

    if (req.method !== 'GET') {
      res.statusCode = 405
      res.setHeader('Allow', 'GET')
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify({ error: 'Method not allowed' }))
      return
    }

    try {
      const data = await getLinkedInPosts({ ...serverEnv, ...process.env })
      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'no-store')
      res.end(JSON.stringify(data))
    } catch {
      res.statusCode = 500
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify({ error: 'Unable to load LinkedIn posts right now.' }))
    }
  }

  return {
    name: 'linkedin-posts-api',
    configResolved(config) {
      // Empty prefix loads server-only env vars for middleware without exposing them to client bundles
      serverEnv = loadEnv(config.mode, config.root, '')
    },
    configureServer(server) {
      server.middlewares.use(createMiddleware())
    },
    configurePreviewServer(server) {
      server.middlewares.use(createMiddleware())
    },
  }
}

export default defineConfig({
  plugins: [react(), linkedInPostsApiPlugin()],
  publicDir: 'Public',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})