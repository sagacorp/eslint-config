import tseslint from 'typescript-eslint'

export default [
  ...tseslint.configs.recommended,

  {
    rules: {
      'no-useless-constructor': 'off',
      '@typescript-eslint/no-useless-constructor': 'warn',
      '@typescript-eslint/parameter-properties': ['error', { prefer: 'parameter-property' }],
    },
  },
]
