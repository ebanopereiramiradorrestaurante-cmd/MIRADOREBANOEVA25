import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Carga segura de variables de entorno
  // Usamos (process as any) para evitar conflictos de tipado estricto en algunos entornos CI/CD
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  return {
    plugins: [react()],
    define: {
      // Inyección explícita de la API KEY para que esté disponible en el cliente
      'process.env.API_KEY': JSON.stringify(env.API_KEY || '')
    },
    build: {
      // Configuraciones extra para evitar warnings comunes en Vercel sobre el tamaño de los chunks
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'lucide-react', '@google/genai']
          }
        }
      }
    }
  };
});