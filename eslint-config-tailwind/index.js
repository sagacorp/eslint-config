import tailwindcss from 'eslint-plugin-tailwindcss'

export default [
  tailwindcss.configs.recommended,

  {
    rules: {
      'tailwindcss/no-custom-classname': 'off',
    },
  },
]
