import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./__tests__/setup.ts'],
    include: ['__tests__/**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules', '.next'],
    pool: 'forks',
    ...{ singleFork: true },
    env: {
      JWT_SECRET: 'test-secret-for-vitest-do-not-use-in-production',
      ADMIN_EMAIL: 'admin@test.com',
    },
    coverage: {
      provider: 'v8',
      include: ['src/shared/lib/**/*.ts'],
      exclude: [
        'src/shared/lib/data/**',
        'src/shared/lib/sections-data.ts',
        'src/shared/lib/db.ts',
      ],
      thresholds: {
        lines: 80,
        functions: 70,
        branches: 75,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
