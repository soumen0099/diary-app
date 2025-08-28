import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['react-quill-new', 'quill'],
  },
  build: {
    commonjsOptions: {
      include: [/quill/, /react-quill-new/],
    },
  },
  server: {
    hmr: {
      overlay: false, // Disable error overlay
    },
  },
});