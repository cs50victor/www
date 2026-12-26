import next from 'eslint-config-next/core-web-vitals'
import typescript from 'eslint-config-next/typescript'
import prettier from 'eslint-plugin-prettier'

const config = [
  ...next,
  ...typescript,
  { ignores: ['app/_w.ts', 'coverage/**'] },
  {
    plugins: { prettier },
    rules: {
      complexity: 'error',
      '@next/next/no-img-element': 'error',
      'jsx-a11y/alt-text': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'prettier/prettier': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
]

export default config
