import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages は https://nisk-doshisha.github.io/nislab-advent-calendar/ で配信される。
  // /2026/ のような年ごとのページからも assets を読めるよう、絶対パスにしておく。
  base: '/nislab-advent-calendar/',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
