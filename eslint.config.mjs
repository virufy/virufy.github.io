import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

// ESLint flat config (Next.js 16 removed `next lint`; run `npm run lint`).
// Same rules as the old .eslintrc.json: Next core web vitals + typescript-eslint recommended.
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
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // Prebuilt static apps (clinic, demo, study, ...) and the search index.
    'public/**',
  ]),
]);
