import type {
  CoffeeLoaderPhase,
  CoffeeModalCloseDetail,
  LithaCoffeeModalCustomEvent,
} from 'litha-coffee-brew-react'
import { LithaCoffeeLoader, LithaCoffeeModal } from 'litha-coffee-brew-react'
import { useRef, useState } from 'react'

import type { Commande } from './commandes'
import { chargerCommandes, chargerCommandesSansProgression } from './commandes'

/** La machine seule, pilotée par ses propriétés. */
function Machine() {
  const [progress, setProgress] = useState(40)
  const [phase, setPhase] = useState<CoffeeLoaderPhase>('brewing')

  return (
    <section className="card">
      <h2>La machine</h2>
      <p>
        <code>&lt;LithaCoffeeLoader&gt;</code> suit ses propriétés{' '}
        <code>progress</code> et <code>phase</code>.
      </p>
      <LithaCoffeeLoader
        size="standard"
        progress={progress}
        phase={phase}
        label="Préparation du café"
      />
      <div className="controls">
        <label>
          Progression : {progress} %
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(event) => setProgress(Number(event.target.value))}
          />
        </label>
        <button
          type="button"
          onClick={() => setPhase(phase === 'brewing' ? 'ready' : 'brewing')}
        >
          {phase === 'brewing' ? 'Servir le café' : 'Relancer la machine'}
        </button>
      </div>
    </section>
  )
}

/** La fenêtre de chargement, ouverte par `brew()` sur sa ref. */
function Fenetre() {
  const modal = useRef<HTMLLithaCoffeeModalElement>(null)
  const [commandes, setCommandes] = useState<Commande[]>([])
  const [fermeture, setFermeture] = useState<string>()

  const charger = async (sansProgression = false) => {
    if (!modal.current) return
    setCommandes([])
    setFermeture(undefined)
    setCommandes(
      await modal.current.brew(
        sansProgression ? chargerCommandesSansProgression() : chargerCommandes,
      ),
    )
  }

  const surFermeture = (
    event: LithaCoffeeModalCustomEvent<CoffeeModalCloseDetail>,
  ) =>
    setFermeture(
      event.detail.reason === 'auto'
        ? 'fermée automatiquement'
        : "fermée par l'utilisateur",
    )

  return (
    <section className="card">
      <h2>La fenêtre</h2>
      <p>
        <code>brew()</code> ouvre la fenêtre, attend la tâche, puis renvoie son
        résultat.
      </p>
      <div className="controls">
        <button type="button" onClick={() => void charger()}>
          Charger les commandes
        </button>
        <button type="button" onClick={() => void charger(true)}>
          Sans progression
        </button>
      </div>
      {commandes.length > 0 && (
        <ul className="commandes">
          {commandes.map((commande) => (
            <li key={commande.id}>
              {commande.boisson} <span>table {commande.table}</span>
            </li>
          ))}
        </ul>
      )}
      {fermeture && <p className="status">Fenêtre {fermeture}.</p>}
      <LithaCoffeeModal
        ref={modal}
        autoClose={1500}
        onLithaClose={surFermeture}
      />
    </section>
  )
}

export function App() {
  return (
    <main className="wrap">
      <header>
        <h1>Litha Coffee Brew · React</h1>
        <p>
          Une application React qui utilise <code>litha-coffee-brew-react</code>
          .
        </p>
      </header>
      <Machine />
      <Fenetre />
    </main>
  )
}
