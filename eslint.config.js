import js from '@eslint/js'
import prettier from '@vue/eslint-config-prettier'
import vue from 'eslint-plugin-vue'
import accessibility from 'eslint-plugin-vuejs-accessibility'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'

export default defineConfig(
  globalIgnores(['**/dist/']),
  js.configs.recommended,
  vue.configs['flat/essential'],
  accessibility.configs['flat/recommended'],
  prettier,
  {
    files: ['**/*.{vue,js,ts}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      'vue/multi-word-component-names': 'off',
      'vuejs-accessibility/label-has-for': 'off',
      'no-unused-vars': 'warn',
      'no-console': 'warn',
      'prettier/prettier': 'warn'
    }
  }
)
