import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import './Activites.css'

const mockActivites = [
  { _id:'1', icon:'🎭', titre:'Théâtre', categorie:'Arts de la scène', description:'Formation complète en art dramatique pour tous les niveaux.', places:20, inscrits:12, tarif:0 },
  { _id:'2', icon:'🎵', titre:'Musique', categorie:'Musique', description:'Cours de guitare, piano, flûte traversière et chant choral.', places:15, inscrits:8, tarif:0 },
  { _id:'3', icon:'🎨', titre:'Arts Plastiques', categorie:'Arts visuels', description:'Ateliers de peinture, dessin, sculpture pour enfants et adultes.', places:25, inscrits:18, tarif:0 },
  { _id:'4', icon:'💃', titre:'Danse', categorie:'Danse', description:'Danse moderne, traditionnelle et folklorique algérienne.', places:20, inscrits:15, tarif:0 },
  { _id:'5', icon:'📚', titre:'Bibliothèque', categorie:'Culture générale', description:'Accès à une vaste collection de livres, revues et archives.', places:50, inscrits:30, tarif:0 },
  { _id:'6', icon:'🖥️', titre:'Informatique', categorie:'Numérique', description:'Formation aux outils numériques, bureautique et internet.', places:18, inscrits:10, tarif:0 },
  { _id:'7', icon:'📷', titre:'Photographie', categorie:'Arts visuels', description:'Initiation à la photographie numérique et à la composition.', places:12, inscrits:7, tarif:0 },
  { _id:'8', icon:'✍️', titre:'Calligraphie', categorie:'Arts visuels', description:'Art de la calligraphie arabe et latine pour tous niveaux.', places:15, inscrits:9, tarif:0 },
]

export default function Activites() {
  const { user, token } = useAuth()
  const [activites, setActivites] = useState(mockActivites)
  const [filtre, setFiltre] = useState('Tous')
  const [loading, setLoading] = useState(false)
  const [inscriptionMsg, setInscriptionMsg] = useState({})

  const categories = ['Tous', ...new Set(mockActivites.map(a => a.categorie))]

  const filtered = filtre === 'Tous' ? activites : activites.filter(a => a.categorie === filtre)

  const sInscrire = async (activiteId) => {
    if (!user) {
      setInscriptionMsg({ [activiteId]: { type: 'error', text: 'Veuillez vous connecter pour vous inscrire.' } })
      return
    }
    try {
      await axios.post('/api/inscriptions', { activiteId }, { headers: { Authorization: `Bearer ${token}` } })
      setInscriptionMsg({ [activiteId]: { type: 'success', text: 'Inscription envoyée avec succès !' } })
    } catch (err) {
      setInscriptionMsg({ [activiteId]: { type: 'error', text: err.response?.data?.message || 'Erreur.' } })
    }
    setTimeout(() => setInscriptionMsg({}), 3000)
  }

  return (
    <div className="activites-page">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-bg">
          <img src="/bg.jpg" alt="" />
          <div className="page-header-overlay" />
        </div>
        <div className="page-header-content fade-in-up">
          <h1>Nos Activités</h1>
          <p>Découvrez et inscrivez-vous aux activités culturelles proposées par la Maison de la Culture Mohamed Boudiaf.</p>
        </div>
      </div>

      <div className="page-container">
        {/* Filtres */}
        <div className="filtres fade-in">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filtre-btn ${filtre === cat ? 'active' : ''}`}
              onClick={() => setFiltre(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="acts-grid">
          {filtered.map((a, i) => {
            const dispo = a.places - a.inscrits
            const msg = inscriptionMsg[a._id]
            return (
              <div key={a._id} className="act-card card fade-in-up" style={{ animationDelay: `${i * 0.07}s` }}>
                <div className="act-card-header">
                  <span className="act-card-icon">{a.icon}</span>
                  <span className="badge badge-primary">{a.categorie}</span>
                </div>
                <h3>{a.titre}</h3>
                <p>{a.description}</p>
                <div className="act-card-footer">
                  <div className="act-places">
                    <span className={dispo > 5 ? 'places-ok' : dispo > 0 ? 'places-warn' : 'places-full'}>
                      {dispo > 0 ? `${dispo} place${dispo > 1 ? 's' : ''} disponible${dispo > 1 ? 's' : ''}` : 'Complet'}
                    </span>
                  </div>
                  {msg && <div className={`alert alert-${msg.type === 'success' ? 'success' : 'error'}`} style={{ margin: '0.5rem 0', fontSize: '0.82rem' }}>{msg.text}</div>}
                  <button
                    className={dispo > 0 ? 'btn-primary' : 'btn-disabled'}
                    onClick={() => sInscrire(a._id)}
                    disabled={dispo === 0}
                    style={{ width: '100%', marginTop: '0.8rem' }}
                  >
                    {dispo > 0 ? "S'inscrire" : 'Complet'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {!user && (
          <div className="login-prompt fade-in">
            <p>Pour vous inscrire à une activité, vous devez <Link to="/connexion">vous connecter</Link> ou <Link to="/inscription">créer un compte</Link>.</p>
          </div>
        )}
      </div>
    </div>
  )
}
