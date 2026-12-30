import type {StorybookConfig} from '@storybook/react-vite'
import {Features} from 'lightningcss'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-themes',
  ],
  framework: '@storybook/react-vite',
  typescript: {
    // oxlint-disable-next-line typescript/no-deprecated -- TypeScript 7 lacks the compiler API required by Storybook 11's server docgen
    reactDocgen: 'react-docgen',
  },
  async viteFinal(viteConfig) {
    return {
      ...viteConfig,
      css: {
        ...viteConfig.css,
        lightningcss: {
          ...viteConfig.css?.lightningcss,
          exclude: Features.LightDark,
        },
      },
    }
  },
}
export default config
