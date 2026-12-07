import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Repo is github.com/Vidushi-8465/Portfolio -> served at /Portfolio/
export default defineConfig({
  plugins: [react()],
  base: '/Portfolio1/',
});
