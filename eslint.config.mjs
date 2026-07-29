import pluginNext from '@next/eslint-plugin-next';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';

const nextCoreWebVitals = pluginNext.flatConfig.coreWebVitals;

const typescriptConfig = {
  files: ['**/*.ts?(x)', '**/*.mts', '**/*.cts'],
  languageOptions: {
    parser: tsParser,
    parserOptions: {
      sourceType: 'module',
    },
  },
  plugins: {
    '@typescript-eslint': tsPlugin,
  },
  rules: {
    ...tsPlugin.configs.recommended.rules,
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/no-non-null-assertion': 'off',
    '@typescript-eslint/ban-ts-comment': 'warn',
    '@typescript-eslint/prefer-as-const': 'warn',
  },
};

const generalConfig = {
  plugins: {
    'react-hooks': reactHooks,
  },
  rules: {
    'react-hooks/exhaustive-deps': 'warn',
    'react/no-unescaped-entities': 'off',
    'react/display-name': 'off',
    'react/prop-types': 'off',

    '@next/next/no-img-element': 'off',
    '@next/next/no-html-link-for-pages': 'off',

    'prefer-const': 'warn',
    'no-console': 'off',
    'no-debugger': 'warn',
    'no-empty': 'warn',
    'no-irregular-whitespace': 'warn',
    'no-case-declarations': 'warn',
    'no-fallthrough': 'warn',
    'no-redeclare': 'warn',
    'no-undef': 'off',
    'no-unreachable': 'warn',
    'no-useless-escape': 'warn',

    'no-restricted-imports': ['warn', {
      patterns: [
        {
          group: ['@/components/*'],
          message: 'المسار القديم — استخدم @/shared/* أو @/widgets/* بدلاً من ذلك',
        },
        {
          group: ['@/lib/*'],
          message: 'المسار القديم — استخدم @/shared/lib/* بدلاً من ذلك',
        },
        {
          group: ['@/constants/*'],
          message: 'المسار القديم — استخدم @/shared/constants/* بدلاً من ذلك',
        },
        {
          group: ['@/hooks/*'],
          message: 'المسار القديم — استخدم @/shared/hooks/* بدلاً من ذلك',
        },
      ],
    }],
  },
};

const featuresConfig = {
  files: ['src/features/**'],
  rules: {
    'no-restricted-imports': ['warn', {
      patterns: [
        {
          group: ['@/components/*'],
          message: 'المسار القديم — استخدم @/shared/* أو @/widgets/* بدلاً من ذلك',
        },
        {
          group: ['@/lib/*'],
          message: 'المسار القديم — استخدم @/shared/lib/* بدلاً من ذلك',
        },
        {
          group: ['@/constants/*'],
          message: 'المسار القديم — استخدم @/shared/constants/* بدلاً من ذلك',
        },
        {
          group: ['@/hooks/*'],
          message: 'المسار القديم — استخدم @/shared/hooks/* بدلاً من ذلك',
        },
        {
          group: ['@/widgets/*'],
          message: 'FSD: Features must not import from Widgets — use @/shared/* instead',
        },
        {
          group: ['@/entities/*'],
          message: 'FSD: Features must not import from Entities — use @/shared/* instead',
        },
      ],
    }],
  },
};

const ignoresConfig = {
  ignores: ['node_modules/**', '.next/**', 'out/**', 'build/**', 'coverage/**', 'next-env.d.ts', 'examples/**', 'skills']
};

const eslintConfig = [
  nextCoreWebVitals,
  typescriptConfig,
  generalConfig,
  featuresConfig,
  ignoresConfig,
];

export default eslintConfig;
