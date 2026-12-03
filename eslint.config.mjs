import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig(
  globalIgnores([
    'components/',
    'dist/',
    'loader/',
    'www/',
    'storybook-static/',
    'src/components.d.ts',
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        // Stencil JSX uses `h` / `Fragment` instead of React.
        jsxPragma: 'h',
        jsxFragmentName: 'Fragment',
      },
    },
  },
  prettier,
)
