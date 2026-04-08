import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Connexion() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form,    setForm]    = useState({ email: '', motDePasse: '' })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axios.post('/api/auth/login', {
        email: form.email, motDePasse: form.motDePasse
      })
      login(res.data.user, res.data.token)
      // Admin → Dashboard | Abonné → Accueil
      navigate(res.data.user.role === 'admin' ? '/admin' : '/')
    } catch (err) {
      setError(err.response?.data?.message || 'Email ou mot de passe incorrect.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <img src="/bg.jpg" alt="" />
        <div className="auth-overlay" />
      </div>
      <div className="auth-container fade-in-up">
        <div className="auth-card auth-card-sm">
          <div className="auth-header">
            <div className="auth-logo">🏛️</div>
            <h2>Connexion</h2>
            <p>Accédez à votre espace personnel</p>
          </div>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Adresse Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="exemple@email.com" required />
            </div>
            <div className="form-group">
              <label>Mot de passe</label>
              <input type="password" name="motDePasse" value={form.motDePasse} onChange={handleChange} placeholder="••••••••" required />
            </div>
            <button type="submit" className="btn-primary auth-submit" disabled={loading}>
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
          <div className="auth-footer">
            <p>Pas encore inscrit ? <Link to="/inscription">Créer un compte</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}
