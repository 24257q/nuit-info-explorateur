// Mémorise les contenus externes que l'utilisateur a choisi d'afficher.
// Rien n'est enregistré tant que l'utilisateur n'a pas cliqué.
import { useSyncExternalStore } from 'react'
import { dureeChoixJours } from './config'

const CLE = 'choix-contenus-externes'
const abonnes = new Set()

function lire() {
  try {
    const brut = JSON.parse(localStorage.getItem(CLE) || 'null')
    if (!brut || Date.now() > brut.expire) return {}
    return brut.autorises
  } catch {
    return {}
  }
}

let etat = lire()

function ecrire(autorises) {
  etat = autorises
  if (Object.keys(autorises).length === 0) localStorage.removeItem(CLE)
  else localStorage.setItem(CLE, JSON.stringify({ autorises, expire: Date.now() + dureeChoixJours * 86400000 }))
  abonnes.forEach((f) => f())
}

export function autoriser(service) {
  ecrire({ ...etat, [service]: true })
}

export function retirerTousLesChoix() {
  ecrire({})
}

export function useAutorise(service) {
  return useSyncExternalStore(
    (f) => {
      abonnes.add(f)
      return () => abonnes.delete(f)
    },
    () => Boolean(etat[service]),
  )
}
