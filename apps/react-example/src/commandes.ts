/** Une commande de l'API simulée. */
export interface Commande {
  id: number
  boisson: string
  table: number
}

const COMMANDES: Commande[] = [
  { id: 1, boisson: 'Espresso', table: 4 },
  { id: 2, boisson: 'Cappuccino', table: 2 },
  { id: 3, boisson: 'Latte macchiato', table: 7 },
  { id: 4, boisson: 'Ristretto', table: 4 },
]

const attendre = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

/**
 * Charge les commandes en indiquant la progression, comme un téléchargement
 * par morceaux : la forme de tâche que `brew()` accepte.
 */
export const chargerCommandes = async (
  report: (progress: number) => void,
): Promise<Commande[]> => {
  for (let progress = 0; progress <= 100; progress += 10) {
    report(progress)
    await attendre(250)
  }
  return COMMANDES
}

/** Charge les commandes sans progression connue : une simple promesse. */
export const chargerCommandesSansProgression = async (): Promise<
  Commande[]
> => {
  await attendre(2500)
  return COMMANDES
}
