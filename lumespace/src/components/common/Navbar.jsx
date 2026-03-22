import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Menu, X, User, LogOut, LayoutDashboard, Sparkles } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const { user, isAdmin, logout } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setUserMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} id="main-navbar">
      <div className="navbar-container container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" id="navbar-logo">
          <div className="logo-icon">
            <Sparkles size={24} />
          </div>
          <span className="logo-text">
            Lume<span className="logo-accent">Space</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`} id="nav-home">Home</Link>
          <Link to="/rooms" className={`nav-link ${isActive('/rooms') ? 'active' : ''}`} id="nav-rooms">Rooms</Link>
          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`} id="nav-about">About</Link>
          <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`} id="nav-contact">Contact</Link>

          {/* Mobile Auth Buttons */}
          <div className="mobile-auth">
            {user ? (
              <>
                {isAdmin && (
                  <Link to="/admin" className="btn btn-secondary btn-sm" id="nav-admin-mobile">
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                )}
                <button onClick={handleLogout} className="btn btn-outline btn-sm" id="nav-logout-mobile">
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-sm" id="nav-login-mobile">Login</Link>
                <Link to="/signup" className="btn btn-primary btn-sm" id="nav-signup-mobile">Sign Up</Link>
              </>
            )}
          </div>
        </div>

        {/* Desktop Auth */}
        <div className="navbar-auth">
          {user ? (
            <div className="user-menu-wrapper">
              <button
                className="user-avatar-btn"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                id="user-menu-toggle"
              >
                <div className="user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="user-name">{user.name}</span>
              </button>
              {userMenuOpen && (
                <div className="user-dropdown animate-fadeInDown" id="user-dropdown">
                  <div className="dropdown-header">
                    <p className="dropdown-name">{user.name}</p>
                    <p className="dropdown-email">{user.email}</p>
                  </div>
                  <div className="dropdown-divider" />
                  {isAdmin && (
                    <Link to="/admin" className="dropdown-item" id="dropdown-admin">
                      <LayoutDashboard size={16} /> Admin Dashboard
                    </Link>
                  )}
                  <Link to="/my-bookings" className="dropdown-item" id="dropdown-bookings">
                    <User size={16} /> My Bookings
                  </Link>
                  <div className="dropdown-divider" />
                  <button onClick={handleLogout} className="dropdown-item dropdown-logout" id="dropdown-logout">
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-secondary btn-sm" id="nav-login">Login</Link>
              <Link to="/signup" className="btn btn-primary btn-sm" id="nav-signup">Sign Up</Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          id="navbar-toggle"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
