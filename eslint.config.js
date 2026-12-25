import globals from 'globals'
const rules = {
  'no-undef': 'error',
  'no-unused-vars': ['error', { ignoreRestSiblings: true }],
  'no-unreachable': 'error',
  'no-dupe-keys': 'error',
  'no-redeclare': 'error',
}
export default [
  {
    files: ['src/**/*.js', 'test/**/*.js', 'scripts/**/*.js'],
    languageOptions: { globals: globals.nodeBuiltin },
    rules,
  },
  {
    files: ['src/client/**/*.js'],
    languageOptions: { globals: { ...globals.browser, CURVO_VERSION: 'readonly' } },
  },
]
