import { Link } from 'react-router-dom'
import './Home.css'

const activites = [
  { id: 1, icon: '🎭', titre: 'Théâtre', desc: 'Ateliers de formation théâtrale pour tous les niveaux.' },
  { id: 2, icon: '🎵', titre: 'Musique', desc: 'Cours de musique : guitare, piano, flûte et chant.' },
  { id: 3, icon: '🎨', titre: 'Arts Plastiques', desc: 'Peinture, dessin et sculpture pour enfants et adultes.' },
  { id: 4, icon: '💃', titre: 'Danse', desc: 'Danse moderne, traditionnelle et folklorique algérienne.' },
  { id: 5, icon: '📚', titre: 'Bibliothèque', desc: 'Accès à une vaste collection de livres et revues.' },
  { id: 6, icon: '🖥️', titre: 'Informatique', desc: 'Formation aux outils numériques et internet.' },
]

const stats = [
  { number: '2000+', label: 'Abonnés inscrits' },
  { number: '15+',   label: 'Activités proposées' },
  { number: '20+',   label: 'Années d\'expérience' },
  { number: '50+',   label: 'Événements par an' },
]

export default function Home() {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <img src="/bg.jpg" alt="Maison de la Culture" className="hero-img" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content fade-in-up">
          <span className="hero-badge">Bienvenue</span>
          <h1>Maison de la Culture<br /><span>Mohamed Boudiaf</span></h1>
          <p>Un espace culturel dédié à l'art, à la formation et à l'épanouissement des citoyens de Bordj Bou Arréridj.</p>
          <div className="hero-buttons">
            <Link to="/activites"  className="btn-accent">Voir les activités</Link>
            <Link to="/inscription" className="btn-outline">S'inscrire maintenant</Link>
          </div>
        </div>
        <div className="hero-scroll">
          <span>↓</span>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="page-container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-card fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVITES */}
      <section className="section-activites">
        <div className="page-container">
          <div className="section-title fade-in-up">
            <h2>Nos Activités</h2>
            <p>Découvrez la richesse des formations et ateliers proposés par notre maison de culture.</p>
            <div className="underline" />
          </div>
          <div className="activites-grid">
            {activites.map((a, i) => (
              <div key={a.id} className="activite-card card fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="act-icon">{a.icon}</div>
                <h3>{a.titre}</h3>
                <p>{a.desc}</p>
                <Link to="/activites" className="act-link">En savoir plus →</Link>
              </div>
            ))}
          </div>
          <div className="see-all">
            <Link to="/activites" className="btn-primary">Voir toutes les activités</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-bg">
          <img src="/bg.jpg" alt="" />
          <div className="cta-overlay" />
        </div>
        <div className="cta-content fade-in-up">
          <h2>Rejoignez notre communauté culturelle</h2>
          <p>Inscrivez-vous dès maintenant et profitez de nos activités artistiques et culturelles.</p>
          <Link to="/inscription" className="btn-accent">S'inscrire gratuitement</Link>
        </div>
      </section>

    </div>
  )
}
