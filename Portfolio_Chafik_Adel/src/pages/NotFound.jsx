import { Link } from 'react-router-dom'
import { NOT_FOUND_TITLE } from '../data/seo'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import './NotFound.css'

const NotFound = () => {
  useDocumentTitle(NOT_FOUND_TITLE)
  return (
    <main className="page not-found">
      <section className="not-found__section">
        <p className="section-label">Erreur 404</p>
        <h1 className="section-title">Page introuvable</h1>
        <div className="divider" />
        <p className="not-found__text">Cette adresse ne correspond à aucune page du site.</p>
        <Link to="/" className="btn btn--ghost">← Accueil</Link>
      </section>
    </main>
  )
}

export default NotFound
