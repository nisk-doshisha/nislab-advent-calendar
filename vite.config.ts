import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages は https://<owner>.github.io/<repo>/ で配信されるので相対パスにしておく
  base: './',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
