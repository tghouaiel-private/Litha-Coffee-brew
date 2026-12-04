// Assembles the GitHub Pages site from the built packages (run `npm run build`
// first): the demo page at the root, the main Storybook in storybook/, and the
// React and Angular Storybooks it composes in storybook/react/ and
// storybook/angular/.
//
// Usage: node scripts/build-site.mjs [output directory, default: www]

import { cpSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const out = process.argv[2] ?? 'www'

rmSync(out, { recursive: true, force: true })
cpSync('packages/core/www', out, { recursive: true })
for (const [from, to] of [
  ['packages/core-storybook/storybook-static', 'storybook'],
  ['packages/react-storybook/storybook-static', 'storybook/react'],
  ['packages/angular-storybook/storybook-static', 'storybook/angular'],
]) {
  cpSync(from, join(out, to), { recursive: true })
}

console.log(`Site assembled in ${out}/`)
