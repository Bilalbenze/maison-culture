import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../../context/AuthContext'
import './Admin.css'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab,    setActiveTab]    = useState('overview')
  const [sidebarOpen,  setSidebarOpen]  = useState(true)
  const [stats,        setStats]        = useState({ users: 0, activites: 0, enAttente: 0, confirmees: 0 })
  const [inscriptions, setInscriptions] = useState([])
  const [users,        setUsers]        = useState([])
  const [activites,    setActivites]    = useState([])
  const [loading,      setLoading]      = useState(true)
  const [search,       setSearch]       = useState('')
  const [filtre,       setFiltre]       = useState('tous')

  // ── Charger toutes les données depuis MongoDB Atlas ──
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [uRes, aRes, iRes] = await Promise.all([
          axios.get('/api/users'),
          axios.get('/api/activites'),
          axios.get('/api/inscriptions')
        ])
        setUsers(uRes.data)
        setActivites(aRes.data)
        setInscriptions(iRes.data)
        setStats({
          users:      uRes.data.length,
          activites:  aRes.data.length,
          enAttente:  iRes.data.filter(i => i.statut === 'en attente').length,
          confirmees: iRes.data.filter(i => i.statut === 'confirmée').length,
        })
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchAll()
  }, [])

  const handleLogout = () => { logout(); navigate('/') }

  // ── Valider / Refuser inscription ──
  const updateInscription = async (id, statut) => {
    try {
      await axios.put(`/api/inscriptions/${id}`, { statut })
      setInscriptions(prev => prev.map(i => i._id === id ? { ...i, statut } : i))
      setStats(prev => ({
        ...prev,
        enAttente:  prev.enAttente - 1,
        confirmees: statut === 'confirmée' ? prev.confirmees + 1 : prev.confirmees
      }))
    } catch (err) { alert(err.response?.data?.message || 'Erreur.') }
  }

  // ── Supprimer utilisateur ──
  const deleteUser = async (id) => {
    if (!confirm('Supprimer cet utilisateur ?')) return
    try {
      await axios.delete(`/api/users/${id}`)
      setUsers(prev => prev.filter(u => u._id !== id))
      setStats(prev => ({ ...prev, users: prev.users - 1 }))
    } catch (err) { alert('Erreur lors de la suppression.') }
  }

  // ── Bloquer / Débloquer utilisateur ──
  const toggleStatut = async (id, statut) => {
    const newStatut = statut === 'actif' ? 'bloqué' : 'actif'
    try {
      await axios.put(`/api/users/${id}`, { statut: newStatut })
      setUsers(prev => prev.map(u => u._id === id ? { ...u, statut: newStatut } : u))
    } catch (err) { alert('Erreur.') }
  }

  // ── Supprimer activité ──
  const deleteActivite = async (id) => {
    if (!confirm('Supprimer cette activité ?')) return
    try {
      await axios.delete(`/api/activites/${id}`)
      setActivites(prev => prev.filter(a => a._id !== id))
    } catch (err) { alert('Erreur.') }
  }

  const filteredUsers = users.filter(u =>
    u.nom?.toLowerCase().includes(search.toLowerCase()) ||
    u.prenom?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  )
  const filteredIns = filtre === 'tous' ? inscriptions : inscriptions.filter(i => i.statut === filtre)

  const statCards = [
    { icon: '👥', label: 'Utilisateurs',   value: stats.users,      color: '#3b82f6' },
    { icon: '🎭', label: 'Activités',      value: stats.activites,  color: '#10b981' },
    { icon: '⏳', label: 'En attente',     value: stats.enAttente,  color: '#f59e0b' },
    { icon: '✅', label: 'Confirmées',     value: stats.confirmees, color: '#6366f1' },
  ]

  return (
    <div className="admin-layout">

      {/* ── SIDEBAR ── */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <span>🏛️</span>
            {sidebarOpen && <div>
              <div className="sidebar-logo-text">Maison de la Culture</div>
              <div className="sidebar-logo-sub">Administration</div>
            </div>}
          </div>
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        <nav className="sidebar-nav">
          {[
            { icon: '📊', label: 'Vue d\'ensemble', tab: 'overview' },
            { icon: '👥', label: 'Utilisateurs',    tab: 'users' },
            { icon: '🎭', label: 'Activités',       tab: 'activites' },
            { icon: '📋', label: 'Inscriptions',    tab: 'inscriptions' },
          ].map(item => (
            <button key={item.tab}
              className={`sidebar-item ${activeTab === item.tab ? 'active' : ''}`}
              onClick={() => setActiveTab(item.tab)}>
              <span className="sidebar-icon">{item.icon}</span>
              {sidebarOpen && <span className="sidebar-label">{item.label}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="sidebar-logout" onClick={handleLogout}>
            <span>🚪</span>
            {sidebarOpen && <span>Déconnexion</span>}
          </button>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className={`admin-main ${sidebarOpen ? '' : 'collapsed'}`}>
        <header className="admin-topbar">
          <h1>
            {activeTab === 'overview'     && 'Vue d\'ensemble'}
            {activeTab === 'users'        && 'Gestion des Utilisateurs'}
            {activeTab === 'activites'    && 'Gestion des Activités'}
            {activeTab === 'inscriptions' && 'Gestion des Inscriptions'}
          </h1>
          <div className="topbar-right">
            <span className="admin-user">👤 {user?.prenom} {user?.nom}</span>
            <span className="badge badge-primary">Admin</span>
          </div>
        </header>

        <div className="admin-content">
          {loading ? (
            <div className="loading">Chargement depuis MongoDB Atlas...</div>
          ) : (

            <>
              {/* ── OVERVIEW ── */}
              {activeTab === 'overview' && (
                <div className="fade-in">
                  <div className="admin-stats-grid">
                    {statCards.map((s, i) => (
                      <div key={i} className="admin-stat-card" style={{ borderLeft: `4px solid ${s.color}` }}>
                        <div className="admin-stat-top">
                          <span className="admin-stat-icon">{s.icon}</span>
                          <span className="admin-stat-value">{s.value}</span>
                        </div>
                        <div className="admin-stat-label">{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="admin-section">
                    <div className="admin-section-header">
                      <h2>Inscriptions récentes</h2>
                      <button className="btn-primary" style={{ padding:'7px 14px', fontSize:'0.82rem' }}
                        onClick={() => setActiveTab('inscriptions')}>Voir tout</button>
                    </div>
                    <InscriptionsTable
                      inscriptions={inscriptions.slice(0, 5)}
                      onUpdate={updateInscription}
                    />
                  </div>
                </div>
              )}

              {/* ── USERS ── */}
              {activeTab === 'users' && (
                <div className="fade-in">
                  <div className="admin-section-header">
                    <input className="admin-search" placeholder="🔍 Rechercher..."
                      value={search} onChange={e => setSearch(e.target.value)} />
                    <span style={{ color:'var(--gray)', fontSize:'0.88rem' }}>{filteredUsers.length} utilisateur(s)</span>
                  </div>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead><tr><th>Nom</th><th>Prénom</th><th>Email</th><th>Rôle</th><th>Statut</th><th>Actions</th></tr></thead>
                      <tbody>
                        {filteredUsers.map(u => (
                          <tr key={u._id}>
                            <td>{u.nom}</td>
                            <td>{u.prenom}</td>
                            <td style={{ fontSize:'0.82rem' }}>{u.email}</td>
                            <td><span className={`badge ${u.role === 'admin' ? 'badge-primary' : 'badge-success'}`}>{u.role}</span></td>
                            <td><span className={`badge ${u.statut === 'actif' ? 'badge-success' : 'badge-danger'}`}>{u.statut}</span></td>
                            <td className="action-btns">
                              <button className="btn-sm btn-edit" onClick={() => toggleStatut(u._id, u.statut)}>
                                {u.statut === 'actif' ? '🔒' : '🔓'}
                              </button>
                              <button className="btn-sm btn-danger" onClick={() => deleteUser(u._id)}>🗑️</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ── ACTIVITES ── */}
              {activeTab === 'activites' && (
                <div className="fade-in">
                  <div className="admin-section-header">
                    <h3 style={{ color:'var(--primary)' }}>{activites.length} activité(s)</h3>
                  </div>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead><tr><th>Activité</th><th>Catégorie</th><th>Places</th><th>Inscrits</th><th>Disponibles</th><th>Statut</th><th>Actions</th></tr></thead>
                      <tbody>
                        {activites.map(a => (
                          <tr key={a._id}>
                            <td><strong>{a.titre}</strong></td>
                            <td>{a.categorie}</td>
                            <td>{a.places}</td>
                            <td>{a.inscrits}</td>
                            <td>{a.places - a.inscrits}</td>
                            <td><span className={`badge ${a.statut === 'active' ? 'badge-success' : 'badge-warning'}`}>{a.statut}</span></td>
                            <td className="action-btns">
                              <button className="btn-sm btn-danger" onClick={() => deleteActivite(a._id)}>🗑️</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ── INSCRIPTIONS ── */}
              {activeTab === 'inscriptions' && (
                <div className="fade-in">
                  <div className="admin-section-header">
                    <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
                      {['tous','en attente','confirmée','annulée'].map(f => (
                        <button key={f} className={`filtre-btn ${filtre === f ? 'active' : ''}`} onClick={() => setFiltre(f)}>{f}</button>
                      ))}
                    </div>
                    <span style={{ color:'var(--gray)', fontSize:'0.88rem' }}>{filteredIns.length} inscription(s)</span>
                  </div>
                  <InscriptionsTable inscriptions={filteredIns} onUpdate={updateInscription} />
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  )
}

// ── Composant tableau inscriptions ──
function InscriptionsTable({ inscriptions, onUpdate }) {
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr><th>Abonné</th><th>Activité</th><th>Date</th><th>Statut</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {inscriptions.length === 0 ? (
            <tr><td colSpan={5} style={{ textAlign:'center', color:'var(--gray)', padding:'2rem' }}>Aucune inscription</td></tr>
          ) : inscriptions.map(ins => (
            <tr key={ins._id}>
              <td><strong>{ins.utilisateur?.prenom} {ins.utilisateur?.nom}</strong><br/><span style={{ fontSize:'0.78rem', color:'var(--gray)' }}>{ins.utilisateur?.email}</span></td>
              <td>{ins.activite?.titre}</td>
              <td style={{ fontSize:'0.82rem' }}>{new Date(ins.createdAt).toLocaleDateString('fr-FR')}</td>
              <td>
                <span className={`badge ${ins.statut === 'confirmée' ? 'badge-success' : ins.statut === 'en attente' ? 'badge-warning' : 'badge-danger'}`}>
                  {ins.statut}
                </span>
              </td>
              <td className="action-btns">
                {ins.statut === 'en attente' && <>
                  <button className="btn-sm btn-success" onClick={() => onUpdate(ins._id, 'confirmée')}>✓ Valider</button>
                  <button className="btn-sm btn-danger"  onClick={() => onUpdate(ins._id, 'annulée')}>✗ Refuser</button>
                </>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
