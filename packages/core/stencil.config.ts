import { angularOutputTarget } from '@stencil/angular-output-target'
import type { Config } from '@stencil/core'
import { reactOutputTarget } from '@stencil/react-output-target'

export const config: Config = {
  namespace: 'litha',
  outputTargets: [
    {
      type: 'dist',
      // Keep the previous build while rebuilding: the Storybooks started by
      // `npm run dev` import it and must never see an empty folder.
      empty: false,
      esmLoaderPath: '../loader',
    },
    {
      type: 'dist-custom-elements',
      empty: false,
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
    // Framework wrappers: Stencil writes their sources into the sibling
    // packages, which then compile and publish them.
    reactOutputTarget({
      outDir: '../react/src/generated',
    }),
    angularOutputTarget({
      componentCorePackage: 'litha-coffee-brew',
      directivesProxyFile: '../angular/src/generated/proxies.ts',
      directivesArrayFile: '../angular/src/generated/array.ts',
      outputType: 'standalone',
    }),
  ],
  srcIndexHtml: 'demo/index.html',
  validatePrimaryPackageOutputTarget: true,
}
