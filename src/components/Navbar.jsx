import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">🏛️</div>
          <div className="logo-text">
            <span className="logo-main">Maison de la Culture</span>
            <span className="logo-sub">Mohamed Boudiaf — BBA</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="navbar-links">
          <Link to="/"           className={isActive('/')           ? 'nav-link active' : 'nav-link'}>Accueil</Link>
          <Link to="/activites"  className={isActive('/activites')  ? 'nav-link active' : 'nav-link'}>Activités</Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className={isActive('/admin') ? 'nav-link active' : 'nav-link'}>Dashboard</Link>
          )}
        </div>

        {/* Auth Buttons */}
        <div className="navbar-auth">
          {user ? (
            <div className="user-menu">
              <span className="user-name">👤 {user.prenom}</span>
              <button className="btn-logout" onClick={handleLogout}>Déconnexion</button>
            </div>
          ) : (
            <>
              <Link to="/connexion"   className="nav-btn-login">Connexion</Link>
              <Link to="/inscription" className="nav-btn-register">S'inscrire</Link>
            </>
          )}
        </div>

        {/* Mobile Burger */}
        <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu fade-in">
          <Link to="/"           onClick={() => setMenuOpen(false)}>Accueil</Link>
          <Link to="/activites"  onClick={() => setMenuOpen(false)}>Activités</Link>
          {user?.role === 'admin' && (
            <Link to="/admin" onClick={() => setMenuOpen(false)}>Dashboard</Link>
          )}
          {user ? (
            <button onClick={() => { handleLogout(); setMenuOpen(false) }}>Déconnexion</button>
          ) : (
            <>
              <Link to="/connexion"   onClick={() => setMenuOpen(false)}>Connexion</Link>
              <Link to="/inscription" onClick={() => setMenuOpen(false)}>S'inscrire</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
