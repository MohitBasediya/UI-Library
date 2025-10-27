// rollup.config.js
import typescript from '@rollup/plugin-typescript';
import babel from 'rollup-plugin-babel';
// import postcss from 'rollup-plugin-postcss';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';

function stripUseClient() {
  return {
    name: 'strip-use-client',
    enforce: 'pre',
    transform(code, id) {
      const shouldStrip =
        id.endsWith('.mjs') &&
        (
          id.includes('@radix-ui') ||
          id.includes('next-themes') ||
          id.includes('sonner') || id.includes('cmdk') || id.includes('vaul') 
        );

      if (shouldStrip) {
        const cleaned = code.replace(/['"]use client['"];?\s*/g, '');
        return { code: cleaned, map: null };
      }

      return null;
    },
  };
}


export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/index.js',
      format: 'esm',
      sourcemap: true,
    },
    {
      file: 'dist/index.cjs',
      format: 'cjs',
      sourcemap: true,
    },
  ],
  plugins: [
    stripUseClient(),
    nodeResolve(),
    commonjs(),
    typescript({
      tsconfig: './tsconfig.json',
    }),
    babel({
      exclude: 'node_modules/**',
      presets: ['@babel/preset-env', '@babel/preset-react'],
    }),
    // postcss({
    //   extract: true,
    //   minimize: true,
    //   config: true
    // }),
  ],
  external: ['react', 'react-dom', 'react/jsx-runtime'],
};