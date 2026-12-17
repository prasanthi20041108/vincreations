import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaBullhorn, FaCrown, FaEnvelope, FaPhone } from 'react-icons/fa6'
import './PublicPages.css'

export function MembershipPage() {
  return (
    <main className="public-info-page">
      <section className="public-hero">
        <p>Artist membership</p>
        <h1>Choose a plan that grows with your career</h1>
        <span>Payment and publication are separate. Admin approval is required before a profile is public.</span>
      </section>
      <section className="public-plan-grid">
        {[
          ['Basic', '₹2,499', 'Profile listing', 'Portfolio showcase'],
          ['Professional', '₹6,999', 'Enhanced visibility', 'Casting application priority'],
          ['Premium', '₹14,999', 'Maximum benefits', 'Featured artist promotion'],
        ].map(([name, price, benefit, extra]) => (
          <article key={name}>
            {name === 'Professional' && <b>Most popular</b>}
            <FaCrown />
            <h2>{name}</h2>
            <strong>{price}<small>/year</small></strong>
            <p>{benefit}</p><p>{extra}</p>
            <Link to="/join/membership">Select plan <FaArrowRight /></Link>
          </article>
        ))}
      </section>
    </main>
  )
}

export function AdvertisementsPage() {
  return (
    <main className="public-info-page">
      <section className="public-hero">
        <FaBullhorn />
        <p>Brand visibility</p>
        <h1>Reach the entertainment industry</h1>
        <span>Request a placement, review pricing and track approval securely.</span>
      </section>
      <section className="public-action-grid">
        <article><h2>Homepage hero</h2><p>Premium campaign exposure across high-value visits.</p><strong>From ₹25,000/day</strong></article>
        <article><h2>Casting page</h2><p>Reach active production teams and casting decision makers.</p><strong>From ₹12,000/day</strong></article>
        <article><h2>Category & profile placements</h2><p>Target an artist category or celebrity profile audience.</p><strong>From ₹6,000/day</strong></article>
      </section>
      <div className="public-cta"><Link to="/advertisement-request">Request advertisement <FaArrowRight /></Link><Link to="/advertisement-request/tracking/ADV-DEMO">Track request</Link></div>
    </main>
  )
}

export function CastingDirectoryPage() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')
  const requirements = [
    ['RIVER-4021', 'Lead Actor', 'Feature Film', 'Hyderabad', 'Open'],
    ['SKY-4028', 'Female lead', 'Web Series', 'Mumbai', 'Open'],
    ['FRAME-4032', 'Choreographer', 'Music Video', 'Bengaluru', 'Open'],
  ].filter((row) => (!query || row.join(' ').toLowerCase().includes(query.toLowerCase())) && (type === 'All' || row[2] === type))
  return (
    <main className="public-info-page casting-directory">
      <section className="public-hero"><p>Approved opportunities</p><h1>Casting directory</h1><span>Only requirements approved by VIN Creations Admin are listed.</span></section>
      <section className="directory-tools"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search role or project" /><select value={type} onChange={(e) => setType(e.target.value)}><option>All</option><option>Feature Film</option><option>Web Series</option><option>Music Video</option></select></section>
      <section className="directory-list">
        {requirements.map(([ref, role, projectType, location, status]) => (
          <article key={ref}><div><span>{ref} • {status}</span><h2>{role}</h2><p>{projectType} • {location}</p></div><Link to="/login">Sign in to apply</Link></article>
        ))}
      </section>
      <div className="public-cta"><Link to="/casting-request">Submit a requirement <FaArrowRight /></Link></div>
    </main>
  )
}

export function AboutPage() {
  return (
    <main className="public-info-page text-page"><section className="public-hero"><p>About VIN Creations</p><h1>Connecting talent with opportunity</h1></section><section><h2>A curated entertainment network</h2><p>VIN Creations connects registered artists with approved casting opportunities and brand campaigns through an Admin-reviewed marketplace.</p><h2>One clear process</h2><p>Artists manage profiles and memberships. Requesters submit public requirements or advertisement requests. The central Admin team reviews, communicates and confirms workflows.</p></section></main>
  )
}

export function ContactPage() {
  const [sent, setSent] = useState(false)
  return (
    <main className="public-info-page text-page"><section className="public-hero"><p>Contact us</p><h1>How can we help?</h1></section><section className="contact-layout"><div><a href="mailto:info@vincreations.com"><FaEnvelope /> info@vincreations.com</a><a href="tel:+919876543210"><FaPhone /> +91 98765 43210</a></div>{sent ? <div className="contact-success">Thank you. VIN Creations will respond shortly.</div> : <form onSubmit={(e) => {e.preventDefault(); setSent(true)}}><input required placeholder="Name" /><input required type="email" placeholder="Email" /><textarea required placeholder="Message" rows="5" /><button>Send message <FaArrowRight /></button></form>}</section></main>
  )
}

export function LegalPage({ title }) {
  return <main className="public-info-page text-page"><section className="public-hero"><p>VIN Creations</p><h1>{title}</h1></section><section><h2>Platform policy</h2><p>This frontend preview describes the policy and terms that apply to the VIN Creations platform. Final operational legal text should be approved before production use.</p></section></main>
}

export function LoginPage() {
  const [role, setRole] = useState('Artist')
  const [submitted, setSubmitted] = useState(false)
  return (
    <main className="public-info-page login-page">
      <form className="login-card" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
        <p>VIN Creations account</p>
        <h1>Welcome back</h1>
        <div className="login-role"><button type="button" className={role === 'Artist' ? 'active' : ''} onClick={() => setRole('Artist')}>Registered Artist</button><button type="button" className={role === 'Admin' ? 'active' : ''} onClick={() => setRole('Admin')}>Admin</button></div>
        <label>Email<input required type="email" /></label>
        <label>Password<input required type="password" /></label>
        <button className="login-submit" type="submit">Sign in as {role}</button>
        {submitted && <span className="login-status">Demo sign-in accepted. Continue to the {role === 'Admin' ? 'admin' : 'artist'} workspace.</span>}
        {role === 'Admin' ? <Link to="/admin">Open Admin demo</Link> : <Link to="/artist">Open Artist demo</Link>}
      </form>
    </main>
  )
}

export function NotFoundPage() {
  return (
    <main className="public-info-page text-page">
      <section className="public-hero"><p>Error and support</p><h1>Page not found</h1><span>The requested page does not exist or has moved.</span></section>
      <section><Link to="/">Return to Home</Link></section>
    </main>
  )
}
