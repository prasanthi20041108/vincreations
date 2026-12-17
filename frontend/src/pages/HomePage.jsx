import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FaArrowLeft,
  FaArrowRight,
  FaBullhorn,
  FaClapperboard,
  FaCrown,
  FaFilm,
  FaGears,
  FaMagnifyingGlass,
  FaMasksTheater,
  FaMicrophone,
  FaMusic,
  FaPenNib,
  FaPersonWalking,
  FaShieldHalved,
  FaStar,
  FaUsers,
} from 'react-icons/fa6'
import './HomePage.css'

const heroSlides = [
  { image: '/images/home/hero-talent-clean.png', label: 'Featured talent' },
  { image: '/images/categories/actors.jpg', label: 'Featured actors', position: 'center 22%' },
  { image: '/images/categories/singers.jpg', label: 'Featured singers', position: 'center 36%' },
  { image: '/images/categories/directors.jpg', label: 'Featured directors', position: 'center 32%' },
]

const featuredAdvertisements = []

const trendingArtists = [
  {
    name: 'Vijay Deverakonda',
    role: 'Actor',
    city: 'Hyderabad',
    image: '/images/home/talent-actor.png',
  },
  {
    name: 'Rashmika Mandanna',
    role: 'Actress',
    city: 'Bengaluru',
    image: '/images/home/talent-actress.png',
  },
  {
    name: 'Mahesh Babu',
    role: 'Actor',
    city: 'Hyderabad',
    image: '/images/home/talent-performer.png',
  },
  {
    name: 'Samantha',
    role: 'Actress',
    city: 'Chennai',
    image: '/images/home/talent-host.png',
  },
  {
    name: 'NTR',
    role: 'Actor',
    city: 'Hyderabad',
    image: '/images/home/talent-artist.png',
  },
]

const categories = [
  { label: 'Actors', count: '500+ Artists', icon: <FaMasksTheater /> },
  { label: 'Singers', count: '200+ Artists', icon: <FaMicrophone /> },
  { label: 'Dancers', count: '300+ Artists', icon: <FaPersonWalking /> },
  { label: 'Directors', count: '100+ Artists', icon: <FaClapperboard /> },
  { label: 'Writers', count: '100+ Artists', icon: <FaPenNib /> },
  { label: 'Producers', count: '100+ Artists', icon: <FaFilm /> },
  { label: 'Music', count: '150+ Artists', icon: <FaMusic /> },
  { label: 'Technical Team', count: '200+ Artists', icon: <FaGears /> },
]

const popularArtists = [
  { name: 'Allu Arjun', role: 'Actor', city: 'Hyderabad', image: '/images/home/artist-avatar-1.png' },
  { name: 'Pooja Hegde', role: 'Actress', city: 'Chennai', image: '/images/home/artist-avatar-2.png' },
  { name: 'Prabhas', role: 'Actor', city: 'Hyderabad', image: '/images/home/artist-avatar-3.png' },
  { name: 'Keerthy Suresh', role: 'Actress', city: 'Chennai', image: '/images/home/artist-avatar-4.png' },
]

const trustFeatures = [
  { label: 'Discover Talent', icon: <FaStar /> },
  { label: 'Professional Portfolios', icon: <FaShieldHalved /> },
  { label: 'Connect Through Enquiries', icon: <FaUsers /> },
  { label: 'Admin-Reviewed Profiles', icon: <FaShieldHalved /> },
]

function SectionHeading({ title, link, to = '/celebrities' }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <Link to={to} className="section-view-all">
        {link} <FaArrowRight aria-hidden="true" />
      </Link>
    </div>
  )
}

function HomePage() {
  const trendingRef = useRef(null)
  const navigate = useNavigate()
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [adPaused, setAdPaused] = useState(false)
  const [adSlide, setAdSlide] = useState(0)
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (adPaused || featuredAdvertisements.length === 0) return undefined
    const timer = window.setInterval(() => {
      setAdSlide((current) => (current + 1) % featuredAdvertisements.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [adPaused])

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % heroSlides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [paused])

  const moveSlide = (direction) => {
    setSlide((current) => (current + direction + heroSlides.length) % heroSlides.length)
  }

  const submitSearch = (event) => {
    event.preventDefault()
    navigate(`/celebrities${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ''}`)
  }

  const scrollTrending = (direction) => {
    trendingRef.current?.scrollBy({
      left: direction * 300,
      behavior: 'smooth',
    })
  }

  return (
    <div className="home-page">
      <section
        className="hero-section"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="hero-art">
          {heroSlides.map((item, index) => (
            <img
              key={item.label}
              className={index === slide ? 'is-active' : ''}
              src={item.image}
              alt={item.label}
              style={{ objectPosition: item.position || 'center 18%' }}
              aria-hidden={index !== slide}
            />
          ))}
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-container">
          <div className="hero-copy">
            <p className="hero-eyebrow">A PLATFORM FOR THE ENTERTAINMENT INDUSTRY</p>
            <h1>Discover Talent.<br /><span>Connect with Stars.</span></h1>
            <p className="hero-description">
              Explore top celebrities and professional talent<br className="desktop-break" />
              {' '}for your next project.
            </p>
            <form className="hero-search" role="search" onSubmit={submitSearch}>
              <FaMagnifyingGlass aria-hidden="true" />
              <label className="visually-hidden" htmlFor="talent-search">
                Search by name, category or profession
              </label>
              <input
                id="talent-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, category or profession..."
              />
              <button type="submit">Search</button>
            </form>
            <div className="hero-actions">
              <Link className="button button-gold" to="/celebrities">
                Explore Celebrities <FaArrowRight aria-hidden="true" />
              </Link>
              <Link className="button button-hero-outline" to="/join">
                Join as an Artist
              </Link>
            </div>
          </div>
          <div className="hero-controls" aria-label="Featured talent slides">
            <button type="button" aria-label="Previous featured talent" onClick={() => moveSlide(-1)}>
              <FaArrowLeft aria-hidden="true" />
            </button>
            <div className="hero-dots" aria-label="Choose featured talent">
              {heroSlides.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  className={index === slide ? 'is-active' : ''}
                  aria-label={`Show ${item.label}`}
                  aria-current={index === slide ? 'true' : undefined}
                  onClick={() => setSlide(index)}
                />
              ))}
            </div>
            <button type="button" aria-label="Next featured talent" onClick={() => moveSlide(1)}>
              <FaArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section
        className="featured-advertisements"
        aria-labelledby="featured-advertisements-title"
        onMouseEnter={() => setAdPaused(true)}
        onMouseLeave={() => setAdPaused(false)}
      >
        <div className="featured-advertisements-inner">
          <div className="featured-advertisements-heading">
            <div>
              <p>Promotions and entertainment opportunities</p>
              <h2 id="featured-advertisements-title">Featured Advertisements</h2>
              <span>Discover brands, promotions and entertainment opportunities.</span>
            </div>
          </div>
          {featuredAdvertisements.length > 0 ? (
            <div className="advertisement-carousel">
              {featuredAdvertisements.map((advertisement, index) => (
                <article
                  key={advertisement.title}
                  className={index === adSlide ? 'is-active' : ''}
                >
                  <img src={advertisement.image} alt="" />
                  <div>
                    <h3>{advertisement.title}</h3>
                    <p>{advertisement.description}</p>
                    {advertisement.to && <Link to={advertisement.to}>View Details <FaArrowRight /></Link>}
                  </div>
                </article>
              ))}
              <button
                type="button"
                className="advertisement-arrow advertisement-arrow-left"
                aria-label="Previous advertisement"
                onClick={() => setAdSlide((current) => (current - 1 + featuredAdvertisements.length) % featuredAdvertisements.length)}
              >
                <FaArrowLeft />
              </button>
              <button
                type="button"
                className="advertisement-arrow advertisement-arrow-right"
                aria-label="Next advertisement"
                onClick={() => setAdSlide((current) => (current + 1) % featuredAdvertisements.length)}
              >
                <FaArrowRight />
              </button>
              <div className="advertisement-dots" aria-label="Choose featured advertisement">
                {featuredAdvertisements.map((advertisement, index) => (
                  <button
                    key={advertisement.title}
                    type="button"
                    className={index === adSlide ? 'is-active' : ''}
                    aria-label={`Show ${advertisement.title}`}
                    aria-current={index === adSlide ? 'true' : undefined}
                    onClick={() => setAdSlide(index)}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="advertisement-empty">
              <FaBullhorn aria-hidden="true" />
              <div>
                <strong>No featured advertisements right now</strong>
                <span>Approved campaigns will appear here.</span>
              </div>
              <Link to="/advertisement-request">Request Advertisement</Link>
            </div>
          )}
        </div>
      </section>

      <div className="home-content">
        <section className="content-section trending-section">
          <div className="content-container">
            <SectionHeading title="Trending Celebrities" link="View All" />
            <div className="trending-wrap">
              <div className="trending-grid" ref={trendingRef}>
                {trendingArtists.map((artist) => (
                  <article className="trending-card" key={artist.name}>
                    <Link to="/celebrities" className="trending-photo" aria-label={`View ${artist.name}'s profile`}>
                      <img src={artist.image} alt="" />
                      <span className="trending-badge">🔥 Trending</span>
                    </Link>
                    <div className="trending-info">
                      <h3>{artist.name}</h3>
                      <p>{artist.role} <span>•</span> {artist.city}</p>
                      <Link className="profile-link" to="/celebrities">
                        View Profile <FaArrowRight aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
              <button
                className="trending-arrow trending-arrow-left"
                type="button"
                aria-label="Scroll trending celebrities left"
                onClick={() => scrollTrending(-1)}
              >
                <FaArrowLeft aria-hidden="true" />
              </button>
              <button
                className="carousel-arrow"
                type="button"
                aria-label="Scroll trending celebrities"
                onClick={() => scrollTrending(1)}
              >
                <FaArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <section className="content-section category-section">
          <div className="content-container">
            <SectionHeading title="Explore Celebrity Categories" link="View All Categories" />
            <div className="category-grid">
              {categories.map(({ label, count, icon }, index) => (
                <Link
                  className={`category-card category-card-${index + 1}`}
                  to="/celebrities"
                  key={label}
                >
                  <span className="category-icon" aria-hidden="true">{icon}</span>
                  <span className="category-title">{label}</span>
                  <span className="category-count">{count}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section popular-section">
          <div className="content-container">
            <SectionHeading title="Popular Artists" link="View All Popular Artists" />
            <div className="popular-grid">
              {popularArtists.map((artist) => (
                <Link className="popular-card" to="/celebrities" key={artist.name}>
                  <img src={artist.image} alt="" />
                  <span className="popular-details">
                    <strong>{artist.name}</strong>
                    <span>{artist.role} <span>•</span> {artist.city}</span>
                  </span>
                  <span className="popular-arrow" aria-hidden="true"><FaArrowRight /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="content-container promo-grid" aria-label="Explore VIN Creations">
          <Link className="promo-card promo-membership" to="/membership">
            <FaCrown className="promo-icon" aria-hidden="true" />
            <span className="promo-copy">
              <strong>Become a Member</strong>
              <span>Get more visibility and unlock premium features!</span>
            </span>
            <span className="promo-button">View Plans <FaArrowRight aria-hidden="true" /></span>
          </Link>
          <Link className="promo-card promo-casting" to="/casting-request">
            <FaClapperboard className="promo-icon" aria-hidden="true" />
            <span className="promo-copy">
              <strong>Latest Casting Requirements</strong>
              <span>Find the perfect role for your talent.</span>
            </span>
            <span className="promo-button">View Details <FaArrowRight aria-hidden="true" /></span>
          </Link>
          <Link className="promo-card promo-advertise" to="/advertisement-request">
            <FaBullhorn className="promo-icon" aria-hidden="true" />
            <span className="promo-copy">
              <strong>Advertise with VIN Creations</strong>
              <span>Grow your brand with us.</span>
            </span>
            <span className="promo-button">Get Started <FaArrowRight aria-hidden="true" /></span>
          </Link>
        </section>

        <section className="trust-section">
          <div className="content-container trust-inner">
            <h2>Why VIN Creations?</h2>
            <div className="trust-features">
              {trustFeatures.map(({ label, icon }) => (
                <div className="trust-feature" key={label}>
                  <span aria-hidden="true">{icon}</span>
                  <strong>{label}</strong>
                </div>
              ))}
            </div>
            <Link to="/join" className="artist-callout">
              <span>
                <strong>Are you an Artist?</strong>
                <span>Showcase your talent to the world.</span>
              </span>
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default HomePage
