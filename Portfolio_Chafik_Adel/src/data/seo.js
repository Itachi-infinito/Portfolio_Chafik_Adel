// Titres et descriptions par page — source unique pour l'onglet du navigateur
// (useDocumentTitle) et pour le HTML pré-généré au build (scripts/prerender-routes.mjs).
import { projects } from './projects.js'

export const SITE_URL = 'https://adelchafik.com'

const pages = {
  '/': {
    title: 'Adel Chafik — Ingénieur Électronique & PCB Designer',
    description: 'Ingénieur électronique spécialisé en systèmes embarqués et en conception de cartes.',
  },
  '/about': {
    title: 'À propos — Adel Chafik',
    description: "Parcours d'Adel Chafik, ingénieur électronique : formation à l'ECAM Brussels, stages chez Thales Alenia Space et CISSOID, compétences.",
  },
  '/experience': {
    title: 'Expérience — Adel Chafik',
    description: "Expérience d'Adel Chafik : ingénieur électronique chez DVC depuis 2025, stages chez Thales Alenia Space et CISSOID, projets académiques.",
  },
  '/projects': {
    title: 'Projets — Adel Chafik',
    description: "Projets d'Adel Chafik : cartes PCB (chargeur USB-C, traceur Copperwatch, cartes IoT ESP32 et Raspberry Pi Pico) et autres réalisations.",
  },
  '/contact': {
    title: 'Contact — Adel Chafik',
    description: 'Contacter Adel Chafik, ingénieur électronique à Nivelles : email, LinkedIn, téléphone et formulaire.',
  },
}

export const NOT_FOUND_TITLE = 'Page introuvable — Adel Chafik'

// Coupe au dernier mot complet pour tenir dans `max` caractères, suivi de « … »
export const clip = (text, max = 155) => {
  if ([...text].length <= max) return text
  const cut = text.slice(0, max - 1)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.·—-]+$/, '') + '…'
}

export const projectMeta = project => ({
  title: `${project.title} — Adel Chafik`,
  description: clip(project.description),
})

// Toutes les routes indexables, avec leur titre et leur description
export const routes = [
  ...Object.entries(pages).map(([path, meta]) => ({ path, ...meta })),
  ...projects.map(p => ({ path: `/projects/${p.slug}`, ...projectMeta(p) })),
]

export const pageTitle = path => pages[path]?.title ?? NOT_FOUND_TITLE
