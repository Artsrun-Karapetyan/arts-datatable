import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const externalPackages = [
  'react',
  'react-dom',
  '@mui/material',
  '@mui/icons-material',
  '@mui/x-date-pickers',
  '@emotion/react',
  '@emotion/styled',
  '@tanstack/react-table',
  'dayjs'
];

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/main.ts'),
      name: 'ArtsDataTable',
      formats: ['es', 'cjs'],
      fileName: format => (format === 'es' ? 'arts-datatable.js' : 'arts-datatable.cjs')
    },
    rollupOptions: {
      external: id => externalPackages.some(packageName => id === packageName || id.startsWith(`${packageName}/`))
    }
  }
});
