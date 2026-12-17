import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  FaArrowLeft,
  FaArrowRight,
  FaCalendarDays,
  FaCheck,
  FaClapperboard,
  FaEnvelope,
  FaFilm,
  FaLocationDot,
  FaShareNodes,
  FaStar,
  FaTrophy,
  FaUserGroup,
} from 'react-icons/fa6'
import { artistPortraits, talentCategories } from '../data/talentDirectory.js'
import './CelebrityProfilePage.css'

const profileTabs = ['Overview', 'Portfolio', 'Projects & Films', 'Awards']

function CelebrityProfilePage() {
  const { categorySlug, artistSlug } = useParams()
  const [activeTab, setActiveTab] = useState('Overview')
  const [shortlisted, setShortlisted] = useState(false)
  const [showEnquiry, setShowEnquiry] = useState(false)
  const [enquirySent, setEnquirySent] = useState(false)
  const [formError, setFormError] = useState('')

  const category = talentCategories.find((item) => item.slug === categorySlug)
  const artist = useMemo(() => {
    if (!category) return null
    const index = category.talents.findIndex(([name]) => (
      name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') === artistSlug
    ))
    if (index < 0) return null
    const [name, role, skills, city] = category.talents[index]
    return {
      name,
      role,
      skills: skills.split(' · '),
      city,
      image: artistPortraits[index % artistPortraits.length],
      experience: `${5 + (index % 8)} years`,
      projects: 12 + index * 3,
      languages: ['English', 'Hindi', category.slug === 'actors' ? 'Telugu' : 'Regional'],
    }
  }, [artistSlug, category])

  if (!category || !artist) {
    return (
      <section className="talent-profile-not-found">
        <p className="directory-kicker">VIN CREATIONS DIRECTORY</p>
        <h1>Profile not found</h1>
        <Link className="profile-back-link" to={category ? `/celebrities/${category.slug}` : '/celebrities'}>
          <FaArrowLeft aria-hidden="true" /> Back to the directory
        </Link>
      </section>
    )
  }

  function submitEnquiry(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    if (!formData.get('name') || !formData.get('email') || !formData.get('message')) {
      setFormError('Please complete each field before sending your enquiry.')
      return
    }
    setFormError('')
    setEnquirySent(true)
    event.currentTarget.reset()
  }

  const article = /^[aeiou]/i.test(artist.role) ? 'an' : 'a'
  const profileDescription = `${artist.name} is ${article} ${artist.role.toLowerCase()} based in ${artist.city}. Their work spans ${artist.skills.join(', ').toLowerCase()}, bringing a distinctive and versatile perspective to every production.`

  return (
    <div className="celebrity-profile-page">
      <section className="celebrity-profile-hero">
        <img className="celebrity-profile-hero-image" src={artist.image} alt="" />
        <div className="celebrity-profile-hero-shade" />
        <div className="celebrity-profile-container">
          <nav className="profile-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span>
            <Link to="/celebrities">Celebrities</Link><span>/</span>
            <Link to={`/celebrities/${category.slug}`}>{category.name}</Link><span>/</span>
            <span aria-current="page">{artist.name}</span>
          </nav>
          <div className="celebrity-profile-hero-content">
            <img className="celebrity-profile-avatar" src={artist.image} alt={artist.name} />
            <div className="celebrity-profile-intro">
              <p className="directory-kicker"><span /> VERIFIED VIN CREATIONS PROFILE</p>
              <h1>{artist.name}<span className="profile-verified"><FaCheck aria-label="Verified" /></span></h1>
              <p className="celebrity-profile-role">{artist.role} <span>·</span> {category.name}</p>
              <div className="celebrity-profile-tags">
                {artist.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
              <p className="celebrity-profile-bio">{profileDescription}</p>
              <div className="celebrity-profile-stats">
                <div><FaCalendarDays aria-hidden="true" /><strong>{artist.experience}</strong><span>Experience</span></div>
                <div><FaFilm aria-hidden="true" /><strong>{artist.projects}+</strong><span>Projects</span></div>
                <div><FaStar aria-hidden="true" /><strong>Featured</strong><span>Directory status</span></div>
                <div><FaUserGroup aria-hidden="true" /><strong>Available</strong><span>For enquiries</span></div>
              </div>
            </div>
            <aside className="celebrity-profile-actions">
              <button className="profile-primary-action" type="button" onClick={() => { setShowEnquiry(true); setEnquirySent(false) }}>
                <FaEnvelope aria-hidden="true" /> Send an enquiry
              </button>
              <button className={shortlisted ? 'profile-secondary-action is-saved' : 'profile-secondary-action'} type="button" onClick={() => setShortlisted((saved) => !saved)}>
                <FaStar aria-hidden="true" /> {shortlisted ? 'Added to shortlist' : 'Add to shortlist'}
              </button>
              <button className="profile-secondary-action" type="button" onClick={() => window.print()}>
                <FaShareNodes aria-hidden="true" /> Print / save profile
              </button>
            </aside>
          </div>
        </div>
      </section>

      <section className="celebrity-profile-container celebrity-profile-body">
        <div className="celebrity-profile-tabs" role="tablist" aria-label="Profile sections">
          {profileTabs.map((tab) => (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={activeTab === tab ? 'is-active' : ''}
              key={tab}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Overview' && (
          <div className="celebrity-profile-grid">
            <aside className="profile-detail-panel">
              <h2><FaUserGroup aria-hidden="true" /> Profile details</h2>
              <dl>
                <div><dt>Category</dt><dd>{category.name}</dd></div>
                <div><dt>Speciality</dt><dd>{artist.role}</dd></div>
                <div><dt>Experience</dt><dd>{artist.experience}</dd></div>
                <div><dt>Location</dt><dd>{artist.city}</dd></div>
                <div><dt>Languages</dt><dd>{artist.languages.join(', ')}</dd></div>
              </dl>
              <h2 className="profile-panel-subheading"><FaStar aria-hidden="true" /> Skills</h2>
              <div className="profile-skill-list">{artist.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </aside>

            <div className="profile-main-column">
              <section className="profile-detail-panel">
                <h2><FaClapperboard aria-hidden="true" /> About {artist.name.split(' ')[0]}</h2>
                <p>{profileDescription} Browse the portfolio and selected projects below, or contact the profile directly through VIN Creations.</p>
              </section>
              <section className="profile-detail-panel">
                <div className="profile-panel-heading-row">
                  <h2><FaFilm aria-hidden="true" /> Selected projects</h2>
                  <button type="button" onClick={() => setActiveTab('Projects & Films')}>View all <FaArrowRight /></button>
                </div>
                <div className="profile-project-list">
                  {['The Golden Hour', 'City of Stories', 'Beyond the Frame'].map((project, index) => (
                    <div className="profile-project-card" key={project}>
                      <span className="profile-project-icon"><FaClapperboard aria-hidden="true" /></span>
                      <span><strong>{project}</strong><small>{index % 2 === 0 ? 'Feature film' : 'Streaming series'} · {2024 + index}</small></span>
                      <FaArrowRight className="profile-project-arrow" aria-hidden="true" />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="profile-detail-panel profile-quick-info">
              <h2><FaLocationDot aria-hidden="true" /> Quick information</h2>
              <p>Based in <strong>{artist.city}</strong></p>
              <p>Open to <strong>Film, television &amp; digital projects</strong></p>
              <p>Profile status <strong className="profile-status-available">Available</strong></p>
              <div className="profile-enquiry-prompt">
                <FaEnvelope aria-hidden="true" />
                <p>Interested in working together?</p>
                <button type="button" onClick={() => { setShowEnquiry(true); setEnquirySent(false) }}>Contact {artist.name.split(' ')[0]}</button>
              </div>
            </aside>
          </div>
        )}

        {activeTab === 'Portfolio' && (
          <section className="profile-detail-panel profile-tab-content">
            <h2><FaStar aria-hidden="true" /> Portfolio</h2>
            <p>A curated selection of work from {artist.name}.</p>
            <div className="profile-portfolio-grid">
              {artistPortraits.slice(0, 4).map((image, index) => (
                <figure key={image}><img src={index === 0 ? artist.image : image} alt={`${artist.name} portfolio item ${index + 1}`} /><figcaption>Portfolio selection {String(index + 1).padStart(2, '0')}</figcaption></figure>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'Projects & Films' && (
          <section className="profile-detail-panel profile-tab-content">
            <h2><FaFilm aria-hidden="true" /> Projects &amp; films</h2>
            <p>Selected credits and recent work.</p>
            <div className="profile-project-list">
              {['The Golden Hour', 'City of Stories', 'Beyond the Frame', 'A Quiet Promise', 'Crossroads'].map((project, index) => (
                <div className="profile-project-card" key={project}>
                  <span className="profile-project-icon"><FaClapperboard aria-hidden="true" /></span>
                  <span><strong>{project}</strong><small>{index % 2 === 0 ? 'Feature film' : 'Streaming series'} · {2022 + index}</small></span>
                  <FaArrowRight className="profile-project-arrow" aria-hidden="true" />
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'Awards' && (
          <section className="profile-detail-panel profile-tab-content">
            <h2><FaTrophy aria-hidden="true" /> Awards &amp; recognition</h2>
            <div className="profile-award-grid">
              {['Outstanding Performance', 'Audience Choice', 'Emerging Talent'].map((award, index) => (
                <article key={award}><FaTrophy aria-hidden="true" /><strong>{award}</strong><span>{2022 + index} · Industry recognition</span></article>
              ))}
            </div>
          </section>
        )}

        <Link className="profile-back-link" to={`/celebrities/${category.slug}`}><FaArrowLeft aria-hidden="true" /> Back to {category.name}</Link>
      </section>

      {showEnquiry && (
        <div className="profile-enquiry-backdrop" role="presentation" onClick={(event) => {
          if (event.target === event.currentTarget) setShowEnquiry(false)
        }}>
          <section className="profile-enquiry-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-enquiry-title">
            <button className="profile-enquiry-close" type="button" aria-label="Close enquiry form" onClick={() => setShowEnquiry(false)}>×</button>
            {enquirySent ? (
              <div className="profile-enquiry-success" role="status">
                <span><FaCheck aria-hidden="true" /></span>
                <h2>Enquiry received</h2>
                <p>Your enquiry is ready in this frontend preview. Live delivery will be connected during the backend phase.</p>
                <button type="button" onClick={() => setShowEnquiry(false)}>Done</button>
              </div>
            ) : (
              <>
                <p className="directory-section-eyebrow">CONNECT THROUGH VIN CREATIONS</p>
                <h2 id="profile-enquiry-title">Enquire about {artist.name}</h2>
                <p className="profile-enquiry-caption">Share a few details so the right people can get back to you.</p>
                <form onSubmit={submitEnquiry}>
                  <label>Your name<input name="name" required autoComplete="name" /></label>
                  <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
                  <label>Project details<textarea name="message" rows="4" required /></label>
                  {formError && <p className="profile-enquiry-error" role="alert">{formError}</p>}
                  <button className="profile-primary-action" type="submit">Send enquiry <FaArrowRight aria-hidden="true" /></button>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default CelebrityProfilePage
