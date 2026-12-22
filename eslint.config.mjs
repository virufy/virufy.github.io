import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

// ESLint flat config (Next.js 16 removed `next lint`; run `npm run lint`).
// Same base as the old .eslintrc.json: Next core web vitals + typescript-eslint recommended.
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'warn',
        {
          prefer: 'type-imports',
          fixStyle: 'inline-type-imports',
        },
      ],
      // `interface Props extends Other {}` is a common, harmless pattern here.
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],
      // /demo/, /study/ and the other apps in public/ are static sites outside
      // the Next router, so a plain <a> is the right element for them.
      '@next/next/no-html-link-for-pages': 'off',
      // New in eslint-plugin-react-hooks 7 (eslint-config-next 16). They flag
      // existing code (setState in effects, components defined in render) that
      // works today. Warnings for now; fix in follow-up PRs, then restore errors.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/static-components': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // Prebuilt static apps (demo, study, ...), search index and optimized images.
    'public/**',
  ]),
]);
