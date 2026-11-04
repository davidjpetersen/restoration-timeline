import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  viteFinal: (viteConfig) => {
    // The app's PWA plugin must not run in Storybook (service worker, manifest, precache limits).
    const isPwa = (p: unknown): boolean =>
      Array.isArray(p)
        ? p.some(isPwa)
        : (p as { name?: string } | null)?.name?.startsWith('vite-plugin-pwa') === true
    return { ...viteConfig, plugins: (viteConfig.plugins ?? []).filter((p) => !isPwa(p)) }
  },
}
export default config
