import { Link } from 'react-router-dom'
import { projectRef } from '../data/projects'
import { experiences, academics } from '../data/experience'
import { pageTitle } from '../data/seo'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import './Experience.css'

const Experience = () => {
  useDocumentTitle(pageTitle('/experience'))
  return (
    <main className="page exp-page">
      <section className="exp-header">
        <p className="section-label">Parcours</p>
        <h1 className="section-title">Expérience</h1>
        <div className="divider" />
      </section>

      <section className="exp-section" aria-labelledby="exp-pro-title">
        <h2 id="exp-pro-title" className="exp-section__title">Expérience professionnelle</h2>
        <ol className="exp-list">
          {experiences.map(exp => (
            <li key={exp.place} className="exp-item">
              <p className="exp-item__meta">
                <span>{exp.period}</span>
                <span className="exp-item__type">{exp.type}</span>
              </p>
              <div className="exp-item__body">
                <h3 className="exp-item__role">{exp.role}</h3>
                <p className="exp-item__place">{exp.place}</p>
                <ul className="exp-item__missions">
                  {exp.missions.map(m => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="exp-section exp-section--last">
        <table className="specs exp-academic">
          <caption>Projets académiques · ECAM Brussels</caption>
          <thead>
            <tr>
              <th scope="col">Projet</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
            {academics.map(ac => (
              <tr key={ac.title}>
                <th scope="row">{ac.title}</th>
                <td>
                  {ac.text}
                  {ac.project && (
                    <>
                      {' '}
                      <Link to={`/projects/${ac.project}`} className="exp-academic__link">
                        Fiche {projectRef(ac.project)} →
                      </Link>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default Experience
