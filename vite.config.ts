import { defineConfig, type Plugin } from 'vite';

/**
 * 小红书小工具容器 CSP 要求：
 * 1. 脚本必须为经典外置脚本（禁止 type="module" 和 crossorigin 属性）
 * 2. 产物需兼容 Android 8.1 Chrome / WebView 61（ES2017）
 */
function xhsClassicScriptPlugin(): Plugin {
  return {
    name: 'xhs-classic-script',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        // 移除 stylesheet crossorigin
        let out = html.replace(/<link([^>]*?)\s+crossorigin(?:="[^"]*")?([^>]*)>/gi, '<link$1$2>');
        // 提取 module script 并以经典脚本方式移到 </body> 前（避免 DOM 未就绪）
        const scripts: string[] = [];
        out = out.replace(/<script\s+type="module"[^>]*\ssrc="([^"]+)"[^>]*><\/script>\s*/gi, (_m, src) => {
          scripts.push(`<script src="${src}"></script>`);
          return '';
        });
        if (scripts.length > 0) {
          out = out.replace('</body>', `  ${scripts.join('\n  ')}\n</body>`);
        }
        return out;
      },
    },
  };
}

export default defineConfig(() => {
  const targetPlatform = process.env.VITE_PLATFORM || 'web';
  const isXhs = targetPlatform === 'xhs';
  const isDouyin = targetPlatform === 'douyin';

  return {
    base: './',
    define: {
      'import.meta.env.VITE_PLATFORM': JSON.stringify(targetPlatform),
    },
    plugins: isXhs ? [xhsClassicScriptPlugin()] : [],
    server: {
      port: 5174,
      open: false,
      host: true,
    },
    build: {
      target: isXhs ? ['es2017', 'chrome61'] : 'es2020',
      sourcemap: false,
      outDir: isXhs ? 'dist-xhs' : isDouyin ? 'dist-douyin' : 'dist',
      emptyOutDir: true,
      rollupOptions: isXhs
        ? {
            output: {
              format: 'iife',
              inlineDynamicImports: true,
              name: 'JingDarenApp',
              entryFileNames: 'assets/app-[hash].js',
              assetFileNames: 'assets/[name]-[hash][extname]',
            },
          }
        : undefined,
    },
  };
});
