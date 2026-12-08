import { cpSync, existsSync, mkdirSync, renameSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function liveServerAndDistSync(): Plugin {
  return {
    name: 'live-server-and-dist-sync',
    transformIndexHtml(html, ctx) {
      if (ctx.server) {
        return html
          .replace('<link rel="modulepreload" crossorigin href="./build/vendor.js" />', '')
          .replace('<link rel="stylesheet" href="./build/app.css" />', '')
          .replace('./build/app.js', '/src/main.tsx');
      }
      return html;
    },
    closeBundle() {
      const rootDir = __dirname;
      const distDir = resolve(rootDir, 'dist');
      const devOutHtml = resolve(distDir, 'dev.html');
      const distIndexHtml = resolve(distDir, 'index.html');
      if (existsSync(devOutHtml)) {
        renameSync(devOutHtml, distIndexHtml);
      }

      // Sync compiled bundle into ./build so Live Server (127.0.0.1:5500) works directly
      const distBuild = resolve(distDir, 'build');
      const rootBuild = resolve(rootDir, 'build');
      if (existsSync(distBuild)) {
        mkdirSync(rootBuild, { recursive: true });
        cpSync(distBuild, rootBuild, { recursive: true, force: true });
      }

      // Copy static media & SEO files into dist/ for standalone cloud deployment
      const staticItems = ['assets', 'favicon.png', 'robots.txt', 'sitemap.xml'];
      for (const item of staticItems) {
        const src = resolve(rootDir, item);
        const dest = resolve(distDir, item);
        if (existsSync(src)) {
          cpSync(src, dest, { recursive: true, force: true });
        }
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), liveServerAndDistSync()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: resolve(__dirname, 'dev.html'),
      output: {
        entryFileNames: 'build/app.js',
        chunkFileNames: 'build/[name].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) return 'build/app.css';
          return 'build/[name][extname]';
        },
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});
