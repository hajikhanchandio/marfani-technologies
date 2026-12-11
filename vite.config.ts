import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({isSsrBuild}) => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error || isSsrBuild) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    build: isSsrBuild
      ? {
          ssr: 'src/entry-server.tsx',
          outDir: 'dist-ssr',
          emptyOutDir: true,
        }
      : {
          outDir: 'dist',
          emptyOutDir: true,
          chunkSizeWarningLimit: 650,
          rollupOptions: {
            output: {
              manualChunks(id: string) {
                if (id.includes('/node_modules/three/')) return 'vendor-three';
                if (id.includes('/node_modules/motion/') || id.includes('/node_modules/framer-motion/')) {
                  return 'vendor-motion';
                }
                if (id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/')) {
                  return 'vendor-react';
                }
                return undefined;
              },
            },
          },
        },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
