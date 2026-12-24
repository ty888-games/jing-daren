/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PLATFORM?: 'web' | 'xhs' | 'douyin';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
