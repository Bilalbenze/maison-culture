import { useState, useEffect } from 'react'
import { Link, useNavigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Admin.css'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { icon: '👥', label: 'Utilisateurs', value: '248', color: '#3b82f6', change: '+12 ce mois' },
    { icon: '🎭', label: 'Activités', value: '15',  color: '#10b981', change: '8 actives' },
    { icon: '📋', label: 'Inscriptions', value: '1,024', color: '#f59e0b', change: '+34 cette semaine' },
    { icon: '⏳', label: 'En attente', value: '27',  color: '#ef4444', change: 'À valider' },
  ]

  const recentInscriptions = [
    { id:1, nom:'Ahmed Benali',   activite:'Théâtre',        date:'2024-03-10', statut:'confirmée' },
    { id:2, nom:'Fatima Khelifi', activite:'Musique',         date:'2024-03-11', statut:'en attente' },
    { id:3, nom:'Omar Saadi',     activite:'Arts Plastiques', date:'2024-03-12', statut:'confirmée' },
    { id:4, nom:'Nour Meziane',   activite:'Danse',           date:'2024-03-12', statut:'en attente' },
    { id:5, nom:'Karima Hadj',    activite:'Informatique',    date:'2024-03-13', statut:'annulée' },
  ]

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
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
            <button
              key={item.tab}
              className={`sidebar-item ${activeTab === item.tab ? 'active' : ''}`}
              onClick={() => setActiveTab(item.tab)}
            >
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

      {/* Main Content */}
      <main className="admin-main">
        {/* Top Bar */}
        <header className="admin-topbar">
          <div className="topbar-left">
            <h1>
              {activeTab === 'overview'    && 'Vue d\'ensemble'}
              {activeTab === 'users'       && 'Gestion des Utilisateurs'}
              {activeTab === 'activites'   && 'Gestion des Activités'}
              {activeTab === 'inscriptions'&& 'Gestion des Inscriptions'}
            </h1>
          </div>
          <div className="topbar-right">
            <span className="admin-user">👤 {user?.prenom} {user?.nom}</span>
            <span className="badge badge-primary">Admin</span>
          </div>
        </header>

        <div className="admin-content">

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="fade-in">
              {/* Stats */}
              <div className="admin-stats-grid">
                {stats.map((s, i) => (
                  <div key={i} className="admin-stat-card" style={{ borderLeft: `4px solid ${s.color}` }}>
                    <div className="admin-stat-top">
                      <span className="admin-stat-icon">{s.icon}</span>
                      <span className="admin-stat-value">{s.value}</span>
                    </div>
                    <div className="admin-stat-label">{s.label}</div>
                    <div className="admin-stat-change">{s.change}</div>
                  </div>
                ))}
              </div>

              {/* Recent inscriptions */}
              <div className="admin-section">
                <div className="admin-section-header">
                  <h2>Inscriptions récentes</h2>
                  <button className="btn-primary" style={{ padding: '7px 16px', fontSize: '0.85rem' }}
                    onClick={() => setActiveTab('inscriptions')}>Voir tout</button>
                </div>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Nom complet</th>
                        <th>Activité</th>
                        <th>Date</th>
                        <th>Statut</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentInscriptions.map(ins => (
                        <tr key={ins.id}>
                          <td>{ins.id}</td>
                          <td><strong>{ins.nom}</strong></td>
                          <td>{ins.activite}</td>
                          <td>{ins.date}</td>
                          <td>
                            <span className={`badge ${
                              ins.statut === 'confirmée'  ? 'badge-success' :
                              ins.statut === 'en attente' ? 'badge-warning' : 'badge-danger'
                            }`}>{ins.statut}</span>
                          </td>
                          <td className="action-btns">
                            {ins.statut === 'en attente' && <>
                              <button className="btn-sm btn-success">✓</button>
                              <button className="btn-sm btn-danger">✗</button>
                            </>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* USERS TAB */}
          {activeTab === 'users' && <GestionUsers />}

          {/* ACTIVITES TAB */}
          {activeTab === 'activites' && <GestionActivites />}

          {/* INSCRIPTIONS TAB */}
          {activeTab === 'inscriptions' && <GestionInscriptions />}

        </div>
      </main>
    </div>
  )
}

// ─── Gestion Users ───────────────────────────────────────────
function GestionUsers() {
  const users = [
    { id:1, nom:'Benali',  prenom:'Ahmed',   email:'ahmed@email.com',  role:'abonné', statut:'actif' },
    { id:2, nom:'Khelifi', prenom:'Fatima',  email:'fatima@email.com', role:'abonné', statut:'actif' },
    { id:3, nom:'Saadi',   prenom:'Omar',    email:'omar@email.com',   role:'abonné', statut:'bloqué' },
    { id:4, nom:'Meziane', prenom:'Nour',    email:'nour@email.com',   role:'abonné', statut:'actif' },
    { id:5, nom:'Admin',   prenom:'Super',   email:'admin@culture.dz', role:'admin',  statut:'actif' },
  ]
  const [search, setSearch] = useState('')
  const filtered = users.filter(u =>
    u.nom.toLowerCase().includes(search.toLowerCase()) ||
    u.prenom.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <div className="fade-in">
      <div className="admin-section-header">
        <input className="admin-search" placeholder="🔍 Rechercher un utilisateur..." value={search} onChange={e => setSearch(e.target.value)} />
        <button className="btn-primary" style={{ padding: '9px 18px', fontSize: '0.88rem' }}>+ Ajouter</button>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>#</th><th>Nom</th><th>Prénom</th><th>Email</th><th>Rôle</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.nom}</td>
                <td>{u.prenom}</td>
                <td>{u.email}</td>
                <td><span className={`badge ${u.role === 'admin' ? 'badge-primary' : 'badge-success'}`}>{u.role}</span></td>
                <td><span className={`badge ${u.statut === 'actif' ? 'badge-success' : 'badge-danger'}`}>{u.statut}</span></td>
                <td className="action-btns">
                  <button className="btn-sm btn-edit">✏️</button>
                  <button className="btn-sm btn-danger">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Gestion Activités ────────────────────────────────────────
function GestionActivites() {
  const acts = [
    { id:1, titre:'Théâtre',        cat:'Arts de la scène', places:20, inscrits:12, statut:'active' },
    { id:2, titre:'Musique',        cat:'Musique',           places:15, inscrits:8,  statut:'active' },
    { id:3, titre:'Arts Plastiques',cat:'Arts visuels',      places:25, inscrits:18, statut:'active' },
    { id:4, titre:'Danse',          cat:'Danse',             places:20, inscrits:20, statut:'complète' },
    { id:5, titre:'Informatique',   cat:'Numérique',         places:18, inscrits:10, statut:'active' },
  ]
  return (
    <div className="fade-in">
      <div className="admin-section-header">
        <h3 style={{ color: 'var(--primary)' }}>{acts.length} activités</h3>
        <button className="btn-primary" style={{ padding: '9px 18px', fontSize: '0.88rem' }}>+ Nouvelle activité</button>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>#</th><th>Activité</th><th>Catégorie</th><th>Places</th><th>Inscrits</th><th>Disponible</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>
            {acts.map(a => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td><strong>{a.titre}</strong></td>
                <td>{a.cat}</td>
                <td>{a.places}</td>
                <td>{a.inscrits}</td>
                <td>{a.places - a.inscrits}</td>
                <td><span className={`badge ${a.statut === 'active' ? 'badge-success' : 'badge-warning'}`}>{a.statut}</span></td>
                <td className="action-btns">
                  <button className="btn-sm btn-edit">✏️</button>
                  <button className="btn-sm btn-danger">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Gestion Inscriptions ─────────────────────────────────────
function GestionInscriptions() {
  const [filtre, setFiltre] = useState('tous')
  const inscriptions = [
    { id:1, nom:'Ahmed Benali',   activite:'Théâtre',        date:'2024-03-10', statut:'confirmée' },
    { id:2, nom:'Fatima Khelifi', activite:'Musique',         date:'2024-03-11', statut:'en attente' },
    { id:3, nom:'Omar Saadi',     activite:'Arts Plastiques', date:'2024-03-12', statut:'confirmée' },
    { id:4, nom:'Nour Meziane',   activite:'Danse',           date:'2024-03-12', statut:'en attente' },
    { id:5, nom:'Karima Hadj',    activite:'Informatique',    date:'2024-03-13', statut:'annulée' },
    { id:6, nom:'Bilal Hamidi',   activite:'Théâtre',         date:'2024-03-14', statut:'en attente' },
  ]
  const filtered = filtre === 'tous' ? inscriptions : inscriptions.filter(i => i.statut === filtre)
  return (
    <div className="fade-in">
      <div className="admin-section-header">
        <div className="filtres" style={{ margin: 0 }}>
          {['tous','confirmée','en attente','annulée'].map(f => (
            <button key={f} className={`filtre-btn ${filtre === f ? 'active' : ''}`} onClick={() => setFiltre(f)}>{f}</button>
          ))}
        </div>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>#</th><th>Abonné</th><th>Activité</th><th>Date</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map(ins => (
              <tr key={ins.id}>
                <td>{ins.id}</td>
                <td><strong>{ins.nom}</strong></td>
                <td>{ins.activite}</td>
                <td>{ins.date}</td>
                <td><span className={`badge ${
                  ins.statut === 'confirmée'  ? 'badge-success' :
                  ins.statut === 'en attente' ? 'badge-warning' : 'badge-danger'
                }`}>{ins.statut}</span></td>
                <td className="action-btns">
                  {ins.statut === 'en attente' && <>
                    <button className="btn-sm btn-success">✓ Valider</button>
                    <button className="btn-sm btn-danger">✗ Refuser</button>
                  </>}
                  {ins.statut !== 'en attente' && <span style={{color:'#94a3b8', fontSize:'0.82rem'}}>—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
