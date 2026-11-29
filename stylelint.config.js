/** @type {import('stylelint').Config} */
export default {
  plugins: ['@stylistic/stylelint-plugin'],
  // CSS・SCSS の両方に自動適用されます
  rules: {
    '@stylistic/string-quotes': 'double',
    '@stylistic/declaration-block-trailing-semicolon': 'always',
    '@stylistic/declaration-block-semicolon-newline-after': 'always',
    '@stylistic/no-missing-end-of-source-newline': true,
    '@stylistic/no-eol-whitespace': true,
  },
  // SCSS ファイル用に構文パーサー（postcss-scss）だけ指定する
  overrides: [
    {
      files: ['**/*.scss'],
      customSyntax: 'postcss-scss',
    },
  ],
};
