import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    // Rendering a new film or booklet should not reload an open lesson.
    watch: {
      ignored: [
        '**/.local/**',
        '**/tmp/pdfs/**',
        '**/output/pdf/**',
        '**/public/tours/**',
        '**/public/books/**',
        '**/test-results/**',
      ],
    },
  },
  build: {
    target: 'es2022',
    rolldownOptions: {
      output: {
        // Small lesson corrections can reuse the browser's cached React runtime.
        codeSplitting: {
          groups: [{ name: 'react', test: /node_modules[\\/](?:react|react-dom|scheduler)[\\/]/ }],
        },
      },
    },
  },
})
