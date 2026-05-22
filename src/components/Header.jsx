import { useState } from 'react'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen(prev => !prev)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="header-inner">
        {/* Logo */}
        <a href="#home" className="header-logo" onClick={closeMenu}>
          <div className="header-logo-icon">RZ</div>
          <span className="header-logo-text">Radithya Zulifa</span>
        </a>

        {/* Hamburger toggle (mobile) */}
        <button
          className="nav-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigasi"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Navigation */}
        <ul className={`nav-menu${menuOpen ? ' open' : ''}`}>
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#tentang" onClick={closeMenu}>Tentang</a></li>
          <li><a href="#kontak" onClick={closeMenu}>Kontak</a></li>
        </ul>
      </div>
    </header>
  )
}

export default Header
