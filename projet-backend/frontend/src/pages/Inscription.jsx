import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import './Auth.css'

export default function Inscription() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    nom: '', prenom: '', email: '', telephone: '',
    dateNaissance: '', motDePasse: '', confirmer: ''
  })
  const [error,   setError]   = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.motDePasse !== form.confirmer)
      return setError('Les mots de passe ne correspondent pas.')
    if (form.motDePasse.length < 6)
      return setError('Le mot de passe doit contenir au moins 6 caractères.')
    setLoading(true)
    try {
      await axios.post('/api/auth/register', {
        nom: form.nom, prenom: form.prenom,
        email: form.email, telephone: form.telephone,
        dateNaissance: form.dateNaissance, motDePasse: form.motDePasse
      })
      setSuccess('Compte créé avec succès ! Redirection...')
      setTimeout(() => navigate('/connexion'), 1800)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'inscription.')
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
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">🏛️</div>
            <h2>Créer un compte</h2>
            <p>Rejoignez la communauté culturelle de BBA</p>
          </div>
          {error   && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-row">
              <div className="form-group">
                <label>Nom *</label>
                <input name="nom" value={form.nom} onChange={handleChange} placeholder="Votre nom" required />
              </div>
              <div className="form-group">
                <label>Prénom *</label>
                <input name="prenom" value={form.prenom} onChange={handleChange} placeholder="Votre prénom" required />
              </div>
            </div>
            <div className="form-group">
              <label>Adresse Email *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="exemple@email.com" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Téléphone</label>
                <input name="telephone" value={form.telephone} onChange={handleChange} placeholder="05X XXX XXXX" />
              </div>
              <div className="form-group">
                <label>Date de naissance</label>
                <input type="date" name="dateNaissance" value={form.dateNaissance} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Mot de passe *</label>
                <input type="password" name="motDePasse" value={form.motDePasse} onChange={handleChange} placeholder="••••••••" required />
              </div>
              <div className="form-group">
                <label>Confirmer *</label>
                <input type="password" name="confirmer" value={form.confirmer} onChange={handleChange} placeholder="••••••••" required />
              </div>
            </div>
            <button type="submit" className="btn-primary auth-submit" disabled={loading}>
              {loading ? 'Inscription...' : "S'inscrire"}
            </button>
          </form>
          <div className="auth-footer">
            <p>Déjà inscrit ? <Link to="/connexion">Se connecter</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}
