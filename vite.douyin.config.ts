import path from 'node:path';
import { defineConfig, Plugin } from 'vite';

/**
 * 将 Rollup external 的 'three' 改写为对应输出文件的相对路径
 * （main.js -> ./vendor/three/build/three.module.js；scenes/*.js / chunks/*.js -> ../vendor/three/build/three.module.js）
 */
function rewriteThreeImportPlugin(): Plugin {
  return {
    name: 'rewrite-three-import',
    generateBundle(_opts, bundle) {
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type !== 'chunk') continue;
        const depth = fileName.split('/').length - 1;
        const prefix = depth === 0 ? './' : '../'.repeat(depth);
        const relThree = `${prefix}vendor/three/build/three.module.js`;
        chunk.code = chunk.code
          .replace(/from\s*["']three["']/g, `from "${relThree}"`)
          .replace(/import\s*["']three["']/g, `import "${relThree}"`);
      }
    },
  };
}

export default defineConfig({
  define: {
    'import.meta.env.VITE_PLATFORM': JSON.stringify('douyin'),
  },
  resolve: {
    alias: [
      {
        find: /.*\/audio\/SoundEngine(\.ts)?$/,
        replacement: path.resolve(__dirname, 'src/audio/DouyinSoundEngine.ts'),
      },
    ],
  },
  plugins: [rewriteThreeImportPlugin()],
  build: {
    outDir: 'douyin-app',
    emptyOutDir: false,
    target: 'es2020',
    minify: false,
    modulePreload: false,
    sourcemap: false,
    rollupOptions: {
      external: ['three'],
      preserveEntrySignatures: 'allow-extension',
      input: {
        main: path.resolve(__dirname, 'src/douyin/main.ts'),
        'scenes/feed': path.resolve(__dirname, 'src/douyin/scenes/feed.ts'),
        'scenes/detail': path.resolve(__dirname, 'src/douyin/scenes/detail.ts'),
      },
      output: {
        format: 'es',
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
});
