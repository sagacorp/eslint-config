import { createConfigForNuxt } from '@nuxt/eslint-config/flat'
import sagacorpBase from '@sagacorp/eslint-config-base'

export default [
  {
    ignores: ['.nuxt/'],
  },

  ...(await createConfigForNuxt().toConfigs()),
  ...sagacorpBase,
]
