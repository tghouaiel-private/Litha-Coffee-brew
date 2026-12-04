import type { Config } from '@stencil/core'

export const config: Config = {
  namespace: 'litha',
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
    },
    {
      type: 'dist-custom-elements',
      dir: 'components',
      customElementsExportBehavior: 'single-export-module',
      externalRuntime: false,
      isPrimaryPackageOutputTarget: true,
    },
    {
      // The demo page (demo/index.html), published to GitHub Pages.
      type: 'www',
      serviceWorker: null,
    },
    {
      type: 'docs-readme',
    },
    {
      type: 'docs-custom-elements-manifest',
      file: 'dist/custom-elements.json',
    },
  ],
  srcIndexHtml: 'demo/index.html',
  validatePrimaryPackageOutputTarget: true,
}
