import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import {
  FaArrowRight,
  FaBars,
  FaClapperboard,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLocationDot,
  FaMagnifyingGlass,
  FaPhone,
  FaStar,
  FaXmark,
  FaYoutube,
} from 'react-icons/fa6'
import { talentCategories } from '../data/talentDirectory.js'

const navigation = [
  { label: 'Home', to: '/', end: true },
  { label: 'Celebrities', to: '/celebrities' },
  { label: 'Membership', to: '/membership' },
  { label: 'Advertisements', to: '/advertisement-request' },
  { label: 'Casting Request', to: '/casting-request' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

const currentYear = new Date().getFullYear()

function Brand({ footer = false, onClick }) {
  return (
    <Link
      className={`brand${footer ? ' brand-footer' : ''}`}
      to="/"
      aria-label="VIN Creations home"
      onClick={onClick}
    >
      <span className="brand-emblem" aria-hidden="true">
        <FaStar className="brand-star" />
        <FaClapperboard className="brand-reel" />
      </span>
      <span className="brand-copy">
        <span className="brand-name"><span>VIN</span> Creations</span>
        <span className="brand-tagline">Talent · Passion · Performance</span>
      </span>
    </Link>
  )
}

function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <Brand onClick={closeMenu} />

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>

          <nav
            className={`main-navigation${menuOpen ? ' is-open' : ''}`}
            aria-label="Main navigation"
          >
            {navigation.map(({ label, to, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                onClick={closeMenu}
              >
                {label}
              </NavLink>
            ))}
            <div className="mobile-actions">
              <Link className="mobile-login" to="/login" onClick={closeMenu}>Login</Link>
              <Link className="button button-gold" to="/join" onClick={closeMenu}>
                Join Us <FaArrowRight aria-hidden="true" />
              </Link>
            </div>
          </nav>

          <form className="header-search" role="search" onSubmit={(event) => event.preventDefault()}>
            <label className="visually-hidden" htmlFor="header-celebrity-search">
              Search celebrities
            </label>
            <input id="header-celebrity-search" type="search" placeholder="Search celebrities..." />
            <button type="submit" aria-label="Search">
              <FaMagnifyingGlass aria-hidden="true" />
            </button>
          </form>

          <div className="header-actions">
            <Link className="button button-login" to="/login">Login</Link>
            <Link className="button button-gold header-join" to="/join">Join Us</Link>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Brand footer />
            <p>
              Your ultimate destination for discovering talent and connecting
              with the entertainment industry.
            </p>
          </div>
          <div className="footer-column">
            <h2>Quick Links</h2>
            <Link to="/">Home</Link>
            <Link to="/celebrities">Celebrities</Link>
            <Link to="/membership">Membership</Link>
            <Link to="/advertisement-request">Advertisements</Link>
            <Link to="/casting-request">Casting Request</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
          <div className="footer-column">
            <h2>Categories</h2>
            {talentCategories.map((category) => (
              <Link to={`/celebrities/${category.slug}`} key={category.slug}>{category.name}</Link>
            ))}
          </div>
          <div className="footer-column footer-contact">
            <h2>Contact Us</h2>
            <a href="mailto:info@vincreations.com">
              <FaEnvelope aria-hidden="true" /> info@vincreations.com
            </a>
            <a href="tel:+919876543210">
              <FaPhone aria-hidden="true" /> +91 98765 43210
            </a>
            <span><FaLocationDot aria-hidden="true" /> Hyderabad, India</span>
            <div className="footer-socials" aria-label="Social media">
              <a href="https://www.facebook.com/" aria-label="Facebook"><FaFacebookF /></a>
              <a href="https://www.instagram.com/" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://www.youtube.com/" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {currentYear} VIN Creations. All rights reserved.</span>
          <div>
            <Link to="/privacy">Privacy Policy</Link>
            <span aria-hidden="true">|</span>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <span aria-hidden="true">|</span>
            <Link to="/privacy">Disclaimer</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default SiteLayout
