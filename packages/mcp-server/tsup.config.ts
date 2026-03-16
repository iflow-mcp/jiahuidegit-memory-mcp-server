import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: false,
  clean: true,
  sourcemap: false,
  noExternal: ['@emp/core', '@emp/storage'],
  external: ['@prisma/client', '@modelcontextprotocol/sdk', 'better-sqlite3', 'nanoid'],
  banner: {
    js: '#!/usr/bin/env node',
  },
});