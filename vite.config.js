import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [],
  root: '.',
  server: {
    // SPA fallback: serve index.html for all routes
    historyApiFallback: true,
    host: '0.0.0.0',
    port: 5173,
  },
  appType: 'spa',
});
