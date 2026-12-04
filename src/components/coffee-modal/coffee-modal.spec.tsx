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
      expect(onClose.mock.calls[0][0].detail).toEqual({ reason: 'user' })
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

  it('uses custom button labels', async () => {
    const page = await render(
      '<litha-coffee-modal open phase="ready" action-label="Voir" close-label="Quitter"></litha-coffee-modal>',
    )

    expect(find(page.root, '.action')?.textContent).toBe('Voir')
    expect(find(page.root, '.close')?.getAttribute('aria-label')).toBe(
      'Quitter',
    )
  })

  it('speaks English when the closest lang is English', async () => {
    const page = await render(
      '<div lang="en-GB"><litha-coffee-modal open progress="30"></litha-coffee-modal></div>',
    )
    const modal = page.body.querySelector('litha-coffee-modal') ?? undefined

    expect(find(modal, 'h2')?.textContent).toBe('Your coffee is brewing…')
    expect(find(modal, '.progress-value')?.textContent).toBe('30%')

    modal?.setAttribute('phase', 'ready')
    await page.waitForChanges()

    expect(find(modal, '.action')?.textContent).toBe('Continue')
    expect(find(modal, '.close')?.getAttribute('aria-label')).toBe('Close')
  })

  describe('methods', () => {
    const setup = async () => {
      const page = await render('<litha-coffee-modal></litha-coffee-modal>')
      const modal = page.root as HTMLLithaCoffeeModalElement
      const events = { open: jest.fn(), ready: jest.fn(), close: jest.fn() }
      modal.addEventListener('lithaOpen', events.open)
      modal.addEventListener('lithaReady', events.ready)
      modal.addEventListener('lithaClose', events.close)
      return { page, modal, events }
    }

    it('starts, follows the progress, finishes and stops', async () => {
      const { page, modal, events } = await setup()

      await modal.start()
      await page.waitForChanges()
      expect(dialog(modal)?.hasAttribute('open')).toBe(true)
      expect(dialog(modal)?.getAttribute('data-indeterminate')).toBe('true')
      expect(events.open).toHaveBeenCalledTimes(1)

      await modal.setProgress(40)
      await page.waitForChanges()
      expect(find(modal, '.progress-value')?.textContent).toBe('40 %')

      await modal.finish()
      await page.waitForChanges()
      expect(modal.phase).toBe('ready')
      expect(modal.progress).toBe(100)
      expect(events.ready).toHaveBeenCalledTimes(1)

      await modal.stop()
      await page.waitForChanges()
      expect(modal.open).toBe(false)
      expect(events.close).not.toHaveBeenCalled()
    })

    it('restarts a ready modal from brewing', async () => {
      const { page, modal } = await setup()

      await modal.finish()
      await modal.start(10)
      await page.waitForChanges()

      expect(modal.phase).toBe('brewing')
      expect(find(modal, '.progress-value')?.textContent).toBe('10 %')
    })

    it('closes itself after autoClose once ready', async () => {
      const { page, modal, events } = await setup()
      modal.autoClose = 10

      await modal.start(50)
      await page.waitForChanges()
      await new Promise((resolve) => setTimeout(resolve, 30))
      expect(modal.open).toBe(true)

      await modal.finish()
      await page.waitForChanges()
      await new Promise((resolve) => setTimeout(resolve, 30))
      await page.waitForChanges()

      expect(modal.open).toBe(false)
      expect(events.close).toHaveBeenCalledTimes(1)
      expect(events.close.mock.calls[0][0].detail).toEqual({ reason: 'auto' })
    })

    it('does not auto-close once stopped', async () => {
      const { page, modal, events } = await setup()
      modal.autoClose = 10

      await modal.start()
      await modal.finish()
      await modal.stop()
      await page.waitForChanges()
      await new Promise((resolve) => setTimeout(resolve, 30))

      expect(events.close).not.toHaveBeenCalled()
    })

    it('brews a promise and resolves with its result', async () => {
      const { page, modal } = await setup()

      const result = await modal.brew(Promise.resolve('espresso'))
      await page.waitForChanges()

      expect(result).toBe('espresso')
      expect(modal.open).toBe(true)
      expect(modal.phase).toBe('ready')
    })

    it('brews a task that reports its progress', async () => {
      const { page, modal } = await setup()
      const seen: (string | null | undefined)[] = []

      await modal.brew(async (report) => {
        report(25)
        await page.waitForChanges()
        seen.push(find(modal, '.progress-value')?.textContent)
        report(75)
        await page.waitForChanges()
        seen.push(find(modal, '.progress-value')?.textContent)
      })

      expect(seen).toEqual(['25 %', '75 %'])
      expect(modal.phase).toBe('ready')
    })

    it('closes and rethrows when the task fails', async () => {
      const { page, modal, events } = await setup()
      const failure = new Error('machine en panne')

      await expect(modal.brew(Promise.reject(failure))).rejects.toBe(failure)
      await page.waitForChanges()

      expect(modal.open).toBe(false)
      expect(modal.phase).toBe('brewing')
      expect(events.close).not.toHaveBeenCalled()
    })
  })
})
