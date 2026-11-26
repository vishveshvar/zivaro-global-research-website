import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import zlib from 'zlib';

// Native Gzip (.gz) & Brotli (.br) pre-compression plugin without external dependencies
function staticPrecompressPlugin() {
  const compressibleExts = new Set(['.js', '.css', '.html', '.svg', '.xml', '.txt', '.json']);
  let outDir = 'dist';

  return {
    name: 'zivaro-static-precompress',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const targetRoot = path.resolve(process.cwd(), outDir);
      if (!fs.existsSync(targetRoot)) return;

      const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else {
            const ext = path.extname(entry.name).toLowerCase();
            if (!compressibleExts.has(ext)) continue;
            const raw = fs.readFileSync(full);
            if (raw.byteLength < 512) continue;

            const gz = zlib.gzipSync(raw, { level: zlib.constants.Z_BEST_COMPRESSION });
            fs.writeFileSync(`${full}.gz`, gz);

            const br = zlib.brotliCompressSync(raw, {
              params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 },
            });
            fs.writeFileSync(`${full}.br`, br);
          }
        }
      };

      walk(targetRoot);
    },
  };
}

export default defineConfig({
  plugins: [react(), staticPrecompressPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  esbuild: {
    drop: ['console', 'debugger'],
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/scheduler/')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/cobe')) {
            return 'vendor-globe';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('node_modules/gsap')) {
            return 'vendor-gsap';
          }
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
            return 'vendor-motion';
          }
          return 'vendor';
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
