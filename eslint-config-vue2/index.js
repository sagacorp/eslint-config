import sagacorpBase from '@sagacorp/eslint-config-base'
import sagacorpTypescript from '@sagacorp/eslint-config-typescript'
import standard from '@vue/eslint-config-standard'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import vue from 'eslint-plugin-vue'

export default defineConfigWithVueTs(
  ...standard,
  vueTsConfigs.recommended,
  ...sagacorpTypescript,
  ...vue.configs['flat/vue2-recommended'],
  ...sagacorpBase,

  {
    rules: {
      // vueTsConfigs turns this on, which would require lang="ts" on every
      // single-file component. Left off to keep the v2 behaviour.
      'vue/block-lang': 'off',
    },
  },
)
