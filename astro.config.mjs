import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'motion/react',
        'gsap',
        '@gsap/react',
        'lucide-react',
        'clsx',
        'tailwind-merge',
      ],
    },
  },
  site: 'https://spotmetal.qbytesoft.com',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
