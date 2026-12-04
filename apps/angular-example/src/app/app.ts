import { Component, signal } from '@angular/core'
import type {
  CoffeeLoaderPhase,
  CoffeeModalCloseDetail,
  LithaCoffeeModalCustomEvent,
} from 'litha-coffee-brew-angular'
import { LithaCoffeeLoader, LithaCoffeeModal } from 'litha-coffee-brew-angular'

import type { Commande } from './commandes'
import { chargerCommandes, chargerCommandesSansProgression } from './commandes'

@Component({
  selector: 'app-root',
  imports: [LithaCoffeeLoader, LithaCoffeeModal],
  template: `
    <main class="wrap">
      <header>
        <h1>Litha Coffee Brew · Angular</h1>
        <p>
          Une application Angular qui utilise
          <code>litha-coffee-brew-angular</code>.
        </p>
      </header>

      <section class="card">
        <h2>La machine</h2>
        <p>
          <code>&lt;litha-coffee-loader&gt;</code> suit ses entrées
          <code>progress</code> et <code>phase</code>.
        </p>
        <litha-coffee-loader
          size="standard"
          label="Préparation du café"
          [progress]="progress()"
          [phase]="phase()"
        />
        <div class="controls">
          <label>
            Progression : {{ progress() }} %
            <input
              type="range"
              min="0"
              max="100"
              [value]="progress()"
              (input)="progress.set(+$any($event.target).value)"
            />
          </label>
          <button type="button" (click)="basculerPhase()">
            {{
              phase() === 'brewing' ? 'Servir le café' : 'Relancer la machine'
            }}
          </button>
        </div>
      </section>

      <section class="card">
        <h2>La fenêtre</h2>
        <p>
          <code>brew()</code> ouvre la fenêtre, attend la tâche, puis renvoie
          son résultat.
        </p>
        <div class="controls">
          <button type="button" (click)="charger(modal)">
            Charger les commandes
          </button>
          <button type="button" (click)="charger(modal, true)">
            Sans progression
          </button>
        </div>
        @if (commandes().length > 0) {
          <ul class="commandes">
            @for (commande of commandes(); track commande.id) {
              <li>
                {{ commande.boisson }} <span>table {{ commande.table }}</span>
              </li>
            }
          </ul>
        }
        @if (fermeture()) {
          <p class="status">Fenêtre {{ fermeture() }}.</p>
        }
        <litha-coffee-modal
          #modal
          [autoClose]="1500"
          (lithaClose)="surFermeture($event)"
        />
      </section>
    </main>
  `,
})
export class App {
  protected readonly progress = signal(40)
  protected readonly phase = signal<CoffeeLoaderPhase>('brewing')
  protected readonly commandes = signal<Commande[]>([])
  protected readonly fermeture = signal<string | undefined>(undefined)

  protected basculerPhase() {
    this.phase.update((phase) => (phase === 'brewing' ? 'ready' : 'brewing'))
  }

  /** `brew()` ouvre la fenêtre, attend la tâche, puis renvoie son résultat. */
  protected async charger(modal: LithaCoffeeModal, sansProgression = false) {
    this.commandes.set([])
    this.fermeture.set(undefined)
    this.commandes.set(
      await modal.brew(
        sansProgression ? chargerCommandesSansProgression() : chargerCommandes,
      ),
    )
  }

  protected surFermeture(
    event: LithaCoffeeModalCustomEvent<CoffeeModalCloseDetail>,
  ) {
    this.fermeture.set(
      event.detail.reason === 'auto'
        ? 'fermée automatiquement'
        : "fermée par l'utilisateur",
    )
  }
}
