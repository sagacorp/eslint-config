# @sagacorp/eslint-config

Shared ESLint presets.

| Package | Use for |
| --- | --- |
| `@sagacorp/eslint-config-base` | rules shared by every preset |
| `@sagacorp/eslint-config-typescript` | TypeScript rules |
| `@sagacorp/eslint-config-vue` | Vue 3 projects |
| `@sagacorp/eslint-config-vue2` | Vue 2 projects |
| `@sagacorp/eslint-config-tailwind` | Tailwind rules |
| `@sagacorp/eslint-config-nuxt` | Nuxt projects |

## Version 3

Version 3 supports ESLint 9 and 10. Version 2 is capped at ESLint 8: the
plugins it pins call APIs that ESLint 9 and 10 removed.

These presets are now **flat configs** published as ES modules, because
ESLint 10 no longer reads `.eslintrc` and the upstream Vue presets ship as
ESM only.

### Migrating

Delete `.eslintrc.js` and write an `eslint.config.mjs`:

```js
import sagacorpVue from '@sagacorp/eslint-config-vue'

export default [
  { ignores: ['dist/**'] },

  ...sagacorpVue,

  {
    rules: {
      // your own overrides
    },
  },
]
```

Point the lint script at it — `eslint .` — and drop the `--ext` flag, which
ESLint 10 removed. Flat config reads the file extensions from `files`.

### What to expect when you upgrade

- **`import` becomes `import-x`.** The base preset moved to
  `eslint-plugin-import-x`, the maintained fork, which is also what
  `@vue/eslint-config-standard` uses. Rename your own `import/*` rule
  overrides and the `import/resolver` setting to `import-x/*` and
  `import-x/resolver`.
- **New findings.** `@vue/eslint-config-standard` 9 enforces its style rules
  through `@stylistic`, and `typescript-eslint` moved from 5 to 8. Expect a
  handful of new errors, most of them fixable with `eslint --fix`.
- **`vue/block-lang` stays off.** The upstream Vue TypeScript preset turns it
  on, which would require `lang="ts"` on every single-file component. The Vue
  presets switch it back off to keep the version 2 behaviour. Turn it on in
  your own config if you want it.
- **TypeScript 7 does not work.** Its npm package exports only `version` and
  `versionMajorMinor`, not the compiler API that `typescript-eslint` needs.
  TypeScript 6 is the ceiling.
- **npm installs need `--legacy-peer-deps`.** `@vue/eslint-config-standard`
  9.0.1 still declares `eslint@^9.10.0` even though it works with ESLint 10.
  Yarn only warns, so projects on yarn are unaffected.

### Nuxt

The Nuxt preset was rebuilt on `@nuxt/eslint-config`: the packages it used
before (`@nuxtjs/eslint-config`, `eslint-plugin-nuxt`) were written for Nuxt 2
and are deprecated. It is the one preset that has not been tested against a
real project.

## Lerna

Use [Lerna](https://lerna.js.org/) to manage versions and publishing.

### Versioning

[lerna version patch](https://github.com/lerna/lerna/tree/main/libs/commands/version#lerna-version)

### Publishing

[lerna publish from-git](https://github.com/lerna/lerna/tree/main/libs/commands/publish#lerna-publish)
