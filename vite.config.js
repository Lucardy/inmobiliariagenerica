import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
      '@constants': '/src/constants',
      '@components': '/src/Components',
      '@pages': '/src/Pages',
      '@services': '/src/services',
      '@context': '/src/context'
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL?.replace('/api', '') || 'http://localhost/inmobiliariagenerica',
        changeOrigin: true,
        secure: false,
        configure: (proxy, options) => {
          proxy.on('proxyReq', (proxyReq, req, res) => {
            // Asegurar que las cookies se envíen correctamente
            proxyReq.setHeader('Cookie', req.headers.cookie || '');
            
            // Para peticiones multipart, no establecer Content-Type
            if (req.headers['content-type'] && req.headers['content-type'].includes('multipart/form-data')) {
              delete proxyReq.getHeader('content-type');
            }
          });
          
          proxy.on('proxyRes', (proxyRes, req, res) => {
            // Log solo en modo debug
            if (process.env.VITE_APP_DEBUG === 'true') {
              console.log(`Proxy: ${req.method} ${req.url} -> ${proxyRes.statusCode}`);
            }
          });
        }
      }
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true
  }
})
