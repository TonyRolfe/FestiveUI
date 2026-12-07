import { defineConfig } from 'vitest/config';
import { festiveAliases } from './festive.aliases';

export default defineConfig({
  resolve: { alias: festiveAliases },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.{ts,tsx}'],
  },
});
