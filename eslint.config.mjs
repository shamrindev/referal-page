import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

/**
 * FSD import boundaries, enforced so a violation fails `npm run lint` instead of
 * relying on convention. Dependencies point DOWN only
 * (app → views → widgets → features → entities → shared); slices are consumed
 * through their public `index.ts` (no deep segment imports); no cross-slice imports
 * within a layer. `@/shared/**` is exempt from the deep-import rule because shared
 * primitives are imported by path (`@/shared/ui/DataTable`), not via a slice index.
 */
const fsdBoundaries = (files, patterns) => ({
  files,
  rules: { 'no-restricted-imports': ['error', { patterns }] },
});

const UPWARD = {
  shared: [
    '@/app',
    '@/app/**',
    '@/views',
    '@/views/**',
    '@/widgets',
    '@/widgets/**',
    '@/features',
    '@/features/**',
    '@/entities',
    '@/entities/**',
  ],
  entities: [
    '@/app',
    '@/app/**',
    '@/views',
    '@/views/**',
    '@/widgets',
    '@/widgets/**',
    '@/features',
    '@/features/**',
  ],
  features: ['@/app', '@/app/**', '@/views', '@/views/**', '@/widgets', '@/widgets/**'],
  widgets: ['@/app', '@/app/**', '@/views', '@/views/**'],
  views: ['@/app', '@/app/**'],
};

// Deep-import block for the lower layers (must go through the slice public index).
const DEEP = ['@/entities/*/**', '@/features/*/**', '@/widgets/*/**', '@/views/*/**'];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  fsdBoundaries(
    ['src/shared/**/*.{ts,tsx}'],
    [
      {
        group: UPWARD.shared,
        message: 'shared/ sits at the bottom: it must not import from any FSD layer.',
      },
    ],
  ),
  fsdBoundaries(
    ['src/entities/**/*.{ts,tsx}'],
    [
      { group: UPWARD.entities, message: 'entities/ may import from shared/ only.' },
      {
        group: ['@/entities/*', '@/entities/*/**'],
        message:
          'No cross-slice imports between entities — extract shared code to shared/. Within a slice use relative paths.',
      },
    ],
  ),
  fsdBoundaries(
    ['src/features/**/*.{ts,tsx}'],
    [
      { group: UPWARD.features, message: 'features/ may import from entities/ and shared/ only.' },
      {
        group: ['@/features/*', '@/features/*/**'],
        message: 'No cross-slice imports between features.',
      },
      {
        group: ['@/entities/*/**'],
        message:
          'Import entities through their public index (@/entities/<Slice>), not internal segments.',
      },
    ],
  ),
  fsdBoundaries(
    ['src/widgets/**/*.{ts,tsx}'],
    [
      {
        group: UPWARD.widgets,
        message: 'widgets/ may import from features/, entities/, shared/ only.',
      },
      {
        group: ['@/widgets/*', '@/widgets/*/**'],
        message: 'No cross-slice imports between widgets.',
      },
      {
        group: ['@/entities/*/**', '@/features/*/**'],
        message: 'Import slices through their public index, not internal segments.',
      },
    ],
  ),
  fsdBoundaries(
    ['src/views/**/*.{ts,tsx}'],
    [
      {
        group: UPWARD.views,
        message: 'views/ may import from widgets/, features/, entities/, shared/ only.',
      },
      {
        group: ['@/views/*', '@/views/*/**'],
        message: 'No cross-slice imports between views — use relative paths within a slice.',
      },
      {
        group: ['@/widgets/*/**', '@/entities/*/**', '@/features/*/**'],
        message: 'Import slices through their public index, not internal segments.',
      },
    ],
  ),
  fsdBoundaries(
    ['src/app/**/*.{ts,tsx}'],
    [{ group: DEEP, message: 'Import slices through their public index, not internal segments.' }],
  ),

  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
