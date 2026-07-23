import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
  },
  format: ['esm'],
  dts: true,
  sourcemap: true,
  clean: true,
  external: [
    'react',
    'react-dom',
    'react-typed-form',
    'react-hot-toast',
    'date-fns',
    '@mui/material',
    '@mui/system',
    '@mui/utils',
    '@mui/x-date-pickers',
  ],
});
