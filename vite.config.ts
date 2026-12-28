import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Configuracao do Vite com React e plugin oficial do Tailwind CSS v4
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
