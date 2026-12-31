import { readFileSync } from 'node:fs';
import type { StorybookConfig } from '@storybook/react-vite';
import remarkPipeTables from './remarkPipeTables.ts';

/**
 * maplibre-gl finds its worker with a URL relative to its own chunk. Nothing
 * imports that file, so a static build leaves it out and the map never draws.
 * This ships the worker beside the chunk that asks for it.
 */
const emitMapWorker = () => ({
  name: 'meraki-emit-map-worker',
  apply: 'build' as const,
  generateBundle(this: { emitFile: (file: { type: 'asset'; fileName: string; source: string }) => void }) {
    const worker = new URL('../node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url);
    this.emitFile({ type: 'asset', fileName: 'assets/maplibre-gl-worker.mjs', source: readFileSync(worker, 'utf8') });
  },
});

const config: StorybookConfig = {
  // Docs pages: the design-system foundations, the Start Here / Reviews / Research /
  // Archive pages in src/docs, and the marketing kit's overview.
  stories: ['../src/foundations/**/*.mdx', '../src/docs/**/*.mdx', '../src/marketing/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    {
      name: '@storybook/addon-docs',
      // Markdown tables in MDX (see remarkPipeTables.ts for why this is local).
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkPipeTables] } } },
    },
    '@storybook/addon-a11y',
  ],
  framework: '@storybook/react-vite',
  // ./static holds what only Storybook's own chrome needs: the sidebar logo and its font.
  staticDirs: ['../public', './static'],
  viteFinal: (viteConfig) => {
    // maplibre-gl loads its worker with a relative URL, which breaks once Vite pre-bundles it.
    viteConfig.optimizeDeps = { ...viteConfig.optimizeDeps, exclude: [...(viteConfig.optimizeDeps?.exclude ?? []), 'maplibre-gl'] };
    viteConfig.plugins = [...(viteConfig.plugins ?? []), emitMapWorker()];
    // Vite copies ../public by default, at the same moment as staticDirs above. Now and then both made the same
    // folder at once and the build stopped (EEXIST, Dec 31, 2026), so only staticDirs copies it.
    viteConfig.build = { ...viteConfig.build, copyPublicDir: false };
    return viteConfig;
  },
};

export default config;
