import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import './Activites.css'

export default function Activites() {
  const { user } = useAuth()
  const [activites,  setActivites]  = useState([])
  const [filtre,     setFiltre]     = useState('Tous')
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState('')
  const [messages,   setMessages]   = useState({})

  // ── Charger les activités depuis MongoDB Atlas via l'API ──
  useEffect(() => {
    axios.get('/api/activites')
      .then(res => setActivites(res.data))
      .catch(() => setError('Impossible de charger les activités.'))
      .finally(() => setLoading(false))
  }, [])

  const categories = ['Tous', ...new Set(activites.map(a => a.categorie))]
  const filtered   = filtre === 'Tous' ? activites : activites.filter(a => a.categorie === filtre)

  const sInscrire = async (activiteId) => {
    if (!user) {
      setMessages(m => ({ ...m, [activiteId]: { type: 'error', text: 'Connectez-vous pour vous inscrire.' } }))
      setTimeout(() => setMessages(m => { const n = {...m}; delete n[activiteId]; return n }), 3000)
      return
    }
    try {
      await axios.post('/api/inscriptions', { activiteId })
      setMessages(m => ({ ...m, [activiteId]: { type: 'success', text: 'Inscription envoyée !' } }))
      // Mettre à jour le nombre d'inscrits localement
      setActivites(prev => prev.map(a => a._id === activiteId ? { ...a, inscrits: a.inscrits + 1 } : a))
    } catch (err) {
      setMessages(m => ({ ...m, [activiteId]: { type: 'error', text: err.response?.data?.message || 'Erreur.' } }))
    }
    setTimeout(() => setMessages(m => { const n = {...m}; delete n[activiteId]; return n }), 3000)
  }

  if (loading) return <div className="loading-page"><div className="spinner"></div><p>Chargement des activités...</p></div>
  if (error)   return <div className="error-page"><p>{error}</p></div>

  return (
    <div className="activites-page">
      <div className="page-header">
        <div className="page-header-bg"><img src="/bg.jpg" alt="" /><div className="page-header-overlay" /></div>
        <div className="page-header-content fade-in-up">
          <h1>Nos Activités</h1>
          <p>Découvrez et inscrivez-vous aux activités culturelles de la Maison de la Culture Mohamed Boudiaf.</p>
        </div>
      </div>

      <div className="page-container">
        <div className="filtres fade-in">
          {categories.map(cat => (
            <button key={cat} className={`filtre-btn ${filtre === cat ? 'active' : ''}`} onClick={() => setFiltre(cat)}>{cat}</button>
          ))}
        </div>

        <div className="acts-grid">
          {filtered.map((a, i) => {
            const dispo = a.places - a.inscrits
            const msg   = messages[a._id]
            return (
              <div key={a._id} className="act-card card fade-in-up" style={{ animationDelay: `${i * 0.07}s` }}>
                <div className="act-card-header">
                  <span className="act-card-icon">{a.icon || '🎭'}</span>
                  <span className="badge badge-primary">{a.categorie}</span>
                </div>
                <h3>{a.titre}</h3>
                <p>{a.description}</p>
                <div className="act-card-footer">
                  <span className={dispo > 5 ? 'places-ok' : dispo > 0 ? 'places-warn' : 'places-full'}>
                    {dispo > 0 ? `${dispo} place${dispo > 1 ? 's' : ''} disponible${dispo > 1 ? 's' : ''}` : 'Complet'}
                  </span>
                  {msg && <div className={`alert alert-${msg.type === 'success' ? 'success' : 'error'}`} style={{ margin: '0.5rem 0', fontSize: '0.82rem', padding: '8px 12px' }}>{msg.text}</div>}
                  <button
                    className={dispo > 0 ? 'btn-primary' : 'btn-disabled'}
                    onClick={() => sInscrire(a._id)}
                    disabled={dispo === 0}
                    style={{ width: '100%', marginTop: '0.8rem', padding: '10px' }}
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
            <p>Pour vous inscrire, <Link to="/connexion">connectez-vous</Link> ou <Link to="/inscription">créez un compte</Link>.</p>
          </div>
        )}
      </div>
    </div>
  )
}
