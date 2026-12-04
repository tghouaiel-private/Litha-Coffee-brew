import { newSpecPage } from '@stencil/core/testing'

import { CoffeeLoader } from './coffee-loader'

const render = (html: string) =>
  newSpecPage({ components: [CoffeeLoader], html })

const loader = (root: HTMLElement | undefined) =>
  root?.shadowRoot?.querySelector('.loader')

describe('litha-coffee-loader', () => {
  it('renders with the standard size by default', async () => {
    const page = await render('<litha-coffee-loader></litha-coffee-loader>')

    expect(page.root?.getAttribute('role')).toBe('progressbar')
    expect(page.root?.getAttribute('aria-label')).toBe('Préparation du café')
    expect(loader(page.root)?.getAttribute('data-size')).toBe('standard')
  })

  it('applies a valid size', async () => {
    const page = await render(
      '<litha-coffee-loader size="large"></litha-coffee-loader>',
    )

    expect(loader(page.root)?.getAttribute('data-size')).toBe('large')
  })

  it('falls back to standard for an unknown size', async () => {
    const page = await render(
      '<litha-coffee-loader size="huge"></litha-coffee-loader>',
    )

    expect(loader(page.root)?.getAttribute('data-size')).toBe('standard')
  })

  it('is indeterminate without a progress value', async () => {
    const page = await render('<litha-coffee-loader></litha-coffee-loader>')

    expect(page.root?.hasAttribute('aria-valuenow')).toBe(false)
    expect(page.root?.getAttribute('aria-valuetext')).toBe(
      'Préparation en cours',
    )
    expect(loader(page.root)?.getAttribute('data-indeterminate')).toBe('true')
  })

  it('reports the progress, clamped to 0–100', async () => {
    const page = await render(
      '<litha-coffee-loader progress="62"></litha-coffee-loader>',
    )

    expect(page.root?.getAttribute('aria-valuenow')).toBe('62')
    expect(page.root?.getAttribute('aria-valuetext')).toBe('62 %')
    expect(loader(page.root)?.getAttribute('data-indeterminate')).toBe('false')

    page.root?.setAttribute('progress', '140')
    await page.waitForChanges()

    expect(page.root?.getAttribute('aria-valuenow')).toBe('100')
  })

  it('stays indeterminate when asked, even with a progress value', async () => {
    const page = await render(
      '<litha-coffee-loader progress="40" indeterminate></litha-coffee-loader>',
    )

    expect(page.root?.hasAttribute('aria-valuenow')).toBe(false)
    expect(loader(page.root)?.getAttribute('data-indeterminate')).toBe('true')
  })

  it('shows the ready state', async () => {
    const page = await render(
      '<litha-coffee-loader phase="ready"></litha-coffee-loader>',
    )

    expect(page.root?.getAttribute('aria-valuenow')).toBe('100')
    expect(page.root?.getAttribute('aria-valuetext')).toBe('Café prêt')
    expect(page.root?.shadowRoot?.querySelectorAll('.steam')).toHaveLength(3)
    expect(page.root?.shadowRoot?.querySelector('.pop')).not.toBeNull()
  })

  it('drops the flowing coffee with reduced motion', async () => {
    const page = await render(
      '<litha-coffee-loader motion="reduced"></litha-coffee-loader>',
    )

    expect(loader(page.root)?.getAttribute('data-motion')).toBe('reduced')
    expect(page.root?.shadowRoot?.querySelector('.flow')).toBeNull()
  })

  it('uses a custom label', async () => {
    const page = await render(
      '<litha-coffee-loader label="Chargement"></litha-coffee-loader>',
    )

    expect(page.root?.getAttribute('aria-label')).toBe('Chargement')
  })

  it('speaks English when the closest lang is English', async () => {
    const page = await render(
      '<p lang="en"><litha-coffee-loader phase="ready"></litha-coffee-loader></p>',
    )
    const loader = page.body.querySelector('litha-coffee-loader')

    expect(loader?.getAttribute('aria-label')).toBe('Brewing coffee')
    expect(loader?.getAttribute('aria-valuetext')).toBe('Coffee ready')
  })
})
