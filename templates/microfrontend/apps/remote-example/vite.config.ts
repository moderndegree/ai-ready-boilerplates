import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { federation } from '@module-federation/vite';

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
      name: 'remoteExample',
      filename: 'remoteEntry.js',
      exposes: {
        './routeManifest': './src/routeManifest.ts',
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
    port: 5174,
    strictPort: false,
  },
  preview: {
    port: 4174,
    strictPort: false,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
});
