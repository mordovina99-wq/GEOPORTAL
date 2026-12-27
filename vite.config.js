import { defineConfig } from 'vite';

// base: './' makes all asset URLs relative, so the build works on
// GitHub Pages under any repository name (https://<user>.github.io/<repo>/).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    cssMinify: true,
  },
  css: {
    preprocessorOptions: {
      scss: { api: 'modern-compiler' },
    },
  },
});
