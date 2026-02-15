import { federation } from '@module-federation/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          // React Compiler is included by default in React 19
          // No need for babel-plugin-react-compiler
        ],
      },
    }),
    tailwindcss(),
    tsconfigPaths(), // Enables @/ path alias
    federation({
      name: 'host',
      remotes: {
        // Register remotes here
        // 'remote-example': {
        //   entry: 'http://localhost:5174/remoteEntry.js',
        //   type: 'module',
        // },
      },
      shared: [
        'react',
        'react-dom',
        'react-router',
        '@tanstack/react-query',
        '@repo/shared-types',
        '@repo/shared-utils',
        '@repo/shared-ui',
        '@repo/shell-context',
      ],
    }),
  ],
  server: {
    port: 5173,
    strictPort: false,
  },
  preview: {
    port: 4173,
    strictPort: false,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
});
