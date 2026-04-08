import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>🏛️ Maison de la Culture</h3>
            <p>Mohamed Boudiaf<br />Bordj Bou Arréridj, Algérie</p>
            <p className="footer-desc">Un espace culturel dédié à l'art, la formation et l'épanouissement des citoyens.</p>
          </div>
          <div className="footer-col">
            <h4>Navigation</h4>
            <Link to="/">Accueil</Link>
            <Link to="/activites">Activités</Link>
            <Link to="/inscription">S'inscrire</Link>
            <Link to="/connexion">Connexion</Link>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <p>📍 Bordj Bou Arréridj, 34000</p>
            <p>📞 035 35 27 16</p>
            <p>✉️ contact@maisonculturebba.dz</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Maison de la Culture Mohamed Boudiaf — BBA. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
