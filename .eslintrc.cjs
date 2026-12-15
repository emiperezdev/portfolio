module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended'],
  // components/ui is shadcn-generated; .astro files are covered by `npm run typecheck`.
  ignorePatterns: ['dist', '.astro', '.eslintrc.cjs', 'src/components/ui'],
  parser: '@typescript-eslint/parser',
}
