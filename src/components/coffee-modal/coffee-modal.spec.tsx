import { newSpecPage } from '@stencil/core/testing'

import { CoffeeLoader } from '../coffee-loader/coffee-loader'
import { CoffeeModal } from './coffee-modal'

const render = (html: string) =>
  newSpecPage({ components: [CoffeeModal, CoffeeLoader], html })

const find = (root: HTMLElement | undefined, selector: string) =>
  root?.shadowRoot?.querySelector<HTMLElement>(selector) ?? null

const dialog = (root: HTMLElement | undefined) => find(root, 'dialog')

describe('litha-coffee-modal', () => {
  it('stays closed by default', async () => {
    const page = await render('<litha-coffee-modal></litha-coffee-modal>')

    expect(dialog(page.root)?.hasAttribute('open')).toBe(false)
  })

  it('opens and closes with the open prop', async () => {
    const page = await render('<litha-coffee-modal open></litha-coffee-modal>')

    expect(dialog(page.root)?.hasAttribute('open')).toBe(true)

    page.root?.removeAttribute('open')
    await page.waitForChanges()

    expect(dialog(page.root)?.hasAttribute('open')).toBe(false)
  })

  it('renders the brewing state', async () => {
    const page = await render(
      '<litha-coffee-modal open progress="64"></litha-coffee-modal>',
    )
    const modal = dialog(page.root)
    const heading = find(page.root, 'h2')

    expect(modal?.getAttribute('aria-busy')).toBe('true')
    expect(modal?.getAttribute('closedby')).toBe('none')
    expect(modal?.getAttribute('aria-labelledby')).toBe(heading?.id)
    expect(heading?.textContent).toBe('Votre café coule…')
    expect(find(page.root, '.message')?.textContent).toBe(
      'Extraction en cours…',
    )
    expect(find(page.root, '.close')).toBeNull()
    expect(find(page.root, '.action')).toBeNull()
  })

  it('reports the progress, clamped to 0–100', async () => {
    const page = await render(
      '<litha-coffee-modal open progress="64"></litha-coffee-modal>',
    )
    const track = () => find(page.root, '.track[role="progressbar"]')

    expect(track()?.getAttribute('aria-valuenow')).toBe('64')
    expect(track()?.getAttribute('aria-label')).toBe('Extraction')
    expect(find(page.root, '.progress-value')?.textContent).toBe('64 %')

    page.root?.setAttribute('progress', '140')
    await page.waitForChanges()

    expect(track()?.getAttribute('aria-valuenow')).toBe('100')
  })

  it('is indeterminate without a progress value', async () => {
    const page = await render('<litha-coffee-modal open></litha-coffee-modal>')
    const track = find(page.root, '.track[role="progressbar"]')

    expect(track?.hasAttribute('aria-valuenow')).toBe(false)
    expect(track?.getAttribute('aria-valuetext')).toBe('Préparation en cours')
    expect(dialog(page.root)?.getAttribute('data-indeterminate')).toBe('true')
  })

  it('drives the built-in loader from its own props', async () => {
    const page = await render(
      '<litha-coffee-modal open progress="64" motion="reduced"></litha-coffee-modal>',
    )
    const loader = find(
      page.root,
      'litha-coffee-loader',
    ) as HTMLLithaCoffeeLoaderElement | null

    expect(loader?.getAttribute('aria-hidden')).toBe('true')
    expect(loader?.progress).toBe(64)
    expect(loader?.phase).toBe('brewing')
    expect(loader?.indeterminate).toBe(false)
    expect(loader?.motion).toBe('reduced')
  })

  it('keeps the loader as the media slot fallback', async () => {
    const page = await render(
      '<litha-coffee-modal open><img slot="media" alt=""></litha-coffee-modal>',
    )

    expect(
      find(page.root, 'slot[name="media"] > litha-coffee-loader'),
    ).not.toBeNull()
    expect(page.root?.querySelector('img')?.getAttribute('slot')).toBe('media')
  })

  it('renders the ready state', async () => {
    const page = await render(
      '<litha-coffee-modal open phase="ready"></litha-coffee-modal>',
    )
    const modal = dialog(page.root)

    expect(modal?.getAttribute('aria-busy')).toBe('false')
    expect(modal?.getAttribute('closedby')).toBe('closerequest')
    expect(find(page.root, 'h2')?.textContent).toBe('Votre café est prêt')
    expect(find(page.root, '.close')?.getAttribute('aria-label')).toBe('Fermer')
    expect(find(page.root, '.action')?.textContent).toBe('Continuer')
    expect(find(page.root, '.track[role="progressbar"]')).toBeNull()
  })

  it('closes and emits lithaClose from the ready buttons', async () => {
    for (const selector of ['.close', '.action']) {
      const page = await render(
        '<litha-coffee-modal open phase="ready"></litha-coffee-modal>',
      )
      const onClose = jest.fn()
      page.root?.addEventListener('lithaClose', onClose)

      find(page.root, selector)?.click()
      await page.waitForChanges()

      expect(onClose).toHaveBeenCalledTimes(1)
      expect(page.root?.hasAttribute('open')).toBe(false)
      expect(dialog(page.root)?.hasAttribute('open')).toBe(false)
    }
  })

  it('ignores Escape while brewing and closes once ready', async () => {
    const page = await render(
      '<litha-coffee-modal open progress="64"></litha-coffee-modal>',
    )
    const onClose = jest.fn()
    page.root?.addEventListener('lithaClose', onClose)
    const escape = () => {
      const event = new Event('cancel', { cancelable: true })
      dialog(page.root)?.dispatchEvent(event)
      return event
    }

    expect(escape().defaultPrevented).toBe(true)
    await page.waitForChanges()
    expect(onClose).not.toHaveBeenCalled()
    expect(page.root?.hasAttribute('open')).toBe(true)

    page.root?.setAttribute('phase', 'ready')
    await page.waitForChanges()
    escape()
    await page.waitForChanges()

    expect(onClose).toHaveBeenCalledTimes(1)
    expect(page.root?.hasAttribute('open')).toBe(false)
  })

  it('does not emit lithaClose when closed through the open prop', async () => {
    const page = await render(
      '<litha-coffee-modal open phase="ready"></litha-coffee-modal>',
    )
    const onClose = jest.fn()
    page.root?.addEventListener('lithaClose', onClose)

    page.root?.removeAttribute('open')
    await page.waitForChanges()

    expect(onClose).not.toHaveBeenCalled()
  })

  it('applies a valid variant and falls back to auto', async () => {
    const page = await render(
      '<litha-coffee-modal variant="sheet"></litha-coffee-modal>',
    )

    expect(dialog(page.root)?.getAttribute('data-variant')).toBe('sheet')

    page.root?.setAttribute('variant', 'drawer')
    await page.waitForChanges()

    expect(dialog(page.root)?.getAttribute('data-variant')).toBe('auto')
  })

  it('uses a custom heading and message', async () => {
    const page = await render(
      '<litha-coffee-modal heading="Chargement" message="Un instant…"></litha-coffee-modal>',
    )

    expect(find(page.root, 'h2')?.textContent).toBe('Chargement')
    expect(find(page.root, '.message')?.textContent).toBe('Un instant…')
  })
})
