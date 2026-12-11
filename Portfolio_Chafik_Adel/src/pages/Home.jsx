import { Link } from 'react-router-dom'
import { projects, PCB_SLUGS } from '../data/projects'
import { experiences } from '../data/experience'
import { pageTitle } from '../data/seo'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import './Home.css'

const BASE = import.meta.env.BASE_URL
const GITHUB = 'https://github.com/Itachi-infinito'
const LINKEDIN = 'https://www.linkedin.com/in/adel-chafik-b47834215/'

const bySlug = slug => projects.find(p => p.slug === slug)

// Projets mis en avant (vraies images) : un grand, deux plus petits
const featured = bySlug('esp32-iot')
const secondary = ['rpi-pico-iot', 'usb-charger'].map(bySlug)
// Les autres projets, en simple liste de liens
const others = projects.filter(p => ![featured, ...secondary].includes(p))

// Projets qui comportent une carte PCB conçue (titres lus dans projects.js)
const pcbProjects = projects.filter(p => PCB_SLUGS.includes(p.slug))

const roles = ['Conception de cartes & PCB', 'Firmware & IoT', 'Test & production']

const specs = [
  { param: 'Projets documentés', value: String(projects.length) },
  {
    param: 'Cartes PCB conçues',
    value: String(pcbProjects.length),
    detail: pcbProjects.map(p => p.title).join(' · '),
  },
  { param: 'Empilage max.', value: '4 couches', detail: 'Carte IoT ESP32 · Carte IoT Raspberry Pi Pico' },
  { param: 'Outils CAO', value: 'Altium Designer · KiCad' },
  // Traits d'union insécables (U+2011) : « LTE-M » et « Wi-Fi » ne se coupent pas
  { param: 'Radio / IoT', value: 'LoRaWAN · LTE‑M · GNSS · Wi‑Fi/Bluetooth · RS485' },
  { param: 'Formation', value: 'Master ingénieur industriel en électronique', detail: 'ECAM Brussels, 2025' },
  { param: 'Langues', value: 'Français · anglais' },
]

/* Photo reliée par des pistes cuivre aux réseaux (viewBox 440 × 480).
   Cercle de la photo : centre (205, 270), rayon 150. */
const Stage = () => (
  <div className="stage">
    <svg className="stage__traces" viewBox="0 0 440 480" aria-hidden="true">
      <g className="stage__tracks">
        <path d="M300 154 V135 L358 77" />
        <path d="M355 258 H375" />
        <path d="M60 230 H44 L28 214 V177" />
        <path d="M68 330 H40 L20 350 H0" />
        <path d="M170 416 V450 L150 470 H96" />
      </g>
      <path className="stage__signal" d="M300 154 V135 L358 77" />
      <path className="stage__signal stage__signal--b" d="M60 230 H44 L28 214 V177" />
      <path className="stage__signal stage__signal--c" d="M170 416 V450 L150 470 H96" />
      <g className="stage__pads">
        <circle cx="300" cy="154" r="5" />
        <circle cx="355" cy="258" r="5" />
        <circle cx="60" cy="230" r="5" />
        <circle cx="68" cy="330" r="5" />
        <circle cx="170" cy="416" r="5" />
      </g>
    </svg>

    <div className="stage__photo">
      <img
        src={`${BASE}images/adel-chafik.jpg`}
        alt="Portrait d'Adel Chafik"
        width="360"
        height="360"
      />
    </div>

    <a
      className="stage__ico stage__ico--cv"
      href={`${BASE}CV_Adel_Chafik.pdf`}
      download="CV_Adel_Chafik.pdf"
      aria-label="Télécharger le CV (PDF)"
    >
      <span aria-hidden="true">CV</span>
    </a>
    <a className="stage__ico stage__ico--gh" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
    </a>
    <a className="stage__ico stage__ico--in" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.5-2.25 3.1V21H9z" /></svg>
    </a>
  </div>
)

const Home = () => {
  useDocumentTitle(pageTitle('/'))
  return (
    <main className="page home">
      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero__text">
          <p className="section-label">Ingénieur électronique · Nivelles (BE)</p>
          <h1 className="home-hero__name">Adel Chafik</h1>
          <p className="home-hero__lead">
            Ingénieur électronique spécialisé en systèmes embarqués et en conception de cartes,
            du schéma jusqu'à la production.
          </p>

          <ul className="home-hero__roles">
            {roles.map(r => <li key={r}>{r}</li>)}
          </ul>

          <div className="home-hero__actions">
            <Link to="/projects" className="btn btn--primary">Voir les projets</Link>
            <Link to="/contact" className="btn btn--ghost">Me contacter</Link>
          </div>

          <ul className="home-hero__links">
            <li><a href={`${BASE}CV_Adel_Chafik.pdf`} download="CV_Adel_Chafik.pdf">CV (PDF) ↓</a></li>
            <li><a href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a></li>
            <li><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
          </ul>
        </div>

        <Stage />
      </section>

      {/* PROJETS */}
      <section className="home-section" aria-labelledby="home-projects-title">
        <div className="home-section__head reveal">
          <h2 id="home-projects-title" className="home-section__title">Projets</h2>
          <Link to="/projects" className="home-section__more">Tous les projets ({projects.length}) →</Link>
        </div>

        <div className="home-projects reveal">
          <Link to={`/projects/${featured.slug}`} className="home-project home-project--main">
            <img src={`${BASE}${featured.coverImage}`} alt="" loading="lazy" />
            <div className="home-project__body">
              <p className="home-project__meta">{featured.type} · {featured.year}</p>
              <h3 className="home-project__title">{featured.title}</h3>
              <p className="home-project__desc">{featured.description}</p>
            </div>
          </Link>

          {secondary.map(p => (
            <Link key={p.slug} to={`/projects/${p.slug}`} className="home-project">
              <img src={`${BASE}${p.coverImage}`} alt="" loading="lazy" />
              <div className="home-project__body">
                <p className="home-project__meta">{p.type} · {p.year}</p>
                <h3 className="home-project__title">{p.title}</h3>
              </div>
            </Link>
          ))}
        </div>

        <ul className="home-others reveal">
          {others.map(p => (
            <li key={p.slug}>
              <Link to={`/projects/${p.slug}`}>
                <span className="home-others__title">{p.title}</span>
                <span className="home-others__type">{p.type}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* PARCOURS */}
      <section className="home-section" aria-labelledby="home-exp-title">
        <div className="home-section__head reveal">
          <h2 id="home-exp-title" className="home-section__title">Parcours</h2>
          <Link to="/experience" className="home-section__more">Détail des missions →</Link>
        </div>
        <ol className="home-exp reveal">
          {experiences.map(exp => (
            <li key={exp.place}>
              <span className="home-exp__period">{exp.period}</span>
              <span className="home-exp__role">{exp.role}</span>
              <span className="home-exp__company">{exp.company}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* CARACTÉRISTIQUES */}
      <section className="home-section home-section--last reveal" aria-labelledby="home-specs-title">
        <table className="specs">
          <caption id="home-specs-title">Caractéristiques</caption>
          <thead>
            <tr>
              <th scope="col">Paramètre</th>
              <th scope="col">Valeur</th>
            </tr>
          </thead>
          <tbody>
            {specs.map(row => (
              <tr key={row.param}>
                <th scope="row">{row.param}</th>
                <td>
                  <span className="specs__value">{row.value}</span>
                  {row.detail && <span className="specs__detail">{row.detail}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default Home
