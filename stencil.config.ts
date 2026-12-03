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
      type: 'docs-readme',
    },
  ],
  validatePrimaryPackageOutputTarget: true,
}
