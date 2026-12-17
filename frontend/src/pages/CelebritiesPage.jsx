import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaArrowRight,
  FaClapperboard,
  FaFilm,
  FaGears,
  FaMicrophone,
  FaMusic,
  FaPenNib,
  FaPersonWalking,
  FaMasksTheater,
  FaMagnifyingGlass,
} from 'react-icons/fa6'
import './CelebritiesPage.css'

const categories = [
  {
    name: 'Actors',
    slug: 'actors',
    description: 'Screen presence and stagecraft for stories worth telling.',
    image: '/images/categories/actors.jpg',
    icon: <FaMasksTheater aria-hidden="true" />,
  },
  {
    name: 'Singers',
    slug: 'singers',
    description: 'Distinctive voices, from intimate sets to centre stage.',
    image: '/images/categories/singers.jpg',
    icon: <FaMicrophone aria-hidden="true" />,
  },
  {
    name: 'Dancers',
    slug: 'dancers',
    description: 'Movement, expression and performers who own the frame.',
    image: '/images/categories/dancers.jpg',
    icon: <FaPersonWalking aria-hidden="true" />,
  },
  {
    name: 'Directors',
    slug: 'directors',
    description: 'Creative visionaries bringing every scene to life.',
    image: '/images/categories/directors.jpg',
    icon: <FaClapperboard aria-hidden="true" />,
  },
  {
    name: 'Writers',
    slug: 'writers',
    description: 'Original voices shaping the stories we remember.',
    image: '/images/categories/writers.jpg',
    icon: <FaPenNib aria-hidden="true" />,
  },
  {
    name: 'Producers',
    slug: 'producers',
    description: 'The people turning bold ideas into finished work.',
    image: '/images/categories/producers.jpg',
    icon: <FaFilm aria-hidden="true" />,
  },
  {
    name: 'Music',
    slug: 'music',
    description: 'Composers, musicians and sound behind the moment.',
    image: '/images/categories/music.jpg',
    icon: <FaMusic aria-hidden="true" />,
  },
  {
    name: 'Technical Team',
    slug: 'technical-team',
    description: 'Skilled crew bringing the craft behind the camera.',
    image: '/images/categories/technical-team.jpg',
    icon: <FaGears aria-hidden="true" />,
  },
]

function CelebritiesPage() {
  const [query, setQuery] = useState('')
  const filteredCategories = categories.filter((category) =>
    `${category.name} ${category.description}`.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div className="celebrities-page">
      <section className="celebrities-hero">
        <div className="celebrities-hero-glow" aria-hidden="true" />
        <div className="celebrities-container celebrities-hero-content">
          <div className="celebrities-breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Celebrities</span>
          </div>
          <p className="celebrities-eyebrow"><span /> THE VIN CREATIONS DIRECTORY</p>
          <h1>Find your kind of <em>talent.</em></h1>
          <p className="celebrities-intro">
            From the spotlight to the crew behind it, discover the creative talent
            shaping entertainment.
          </p>
          <label className="category-search">
            <FaMagnifyingGlass aria-hidden="true" />
            <span className="visually-hidden">Search talent categories</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a category..."
            />
            <span className="category-search-hint">8 DISCIPLINES</span>
          </label>
        </div>
      </section>

      <section className="category-directory">
        <div className="celebrities-container">
          <div className="category-directory-heading">
            <div>
              <p className="directory-eyebrow">EXPLORE THE DIRECTORY</p>
              <h2>Every craft has its <em>place.</em></h2>
            </div>
            <p className="category-directory-note">
              Choose a discipline to explore its talent.
            </p>
          </div>

          {filteredCategories.length > 0 ? (
            <div className="celebrities-category-grid">
              {filteredCategories.map((category, index) => (
                <Link
                  className="celebrities-category-card"
                  to={`/celebrities/${category.slug}`}
                  key={category.slug}
                  aria-label={`Explore ${category.name} subcategories`}
                >
                  <img className="category-card-image" src={category.image} alt="" />
                  <span className="category-card-overlay" aria-hidden="true" />
                  <span className="category-card-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="category-card-icon">{category.icon}</span>
                  <span className="category-card-content">
                    <span className="category-card-title">{category.name}</span>
                    <span className="category-card-description">{category.description}</span>
                    <span className="category-card-link">
                      Explore category <FaArrowRight aria-hidden="true" />
                    </span>
                  </span>
                  <span className="category-card-arrow" aria-hidden="true">
                    <FaArrowRight />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="category-search-empty" role="status">
              <span>No categories match “{query}”.</span>
              <button type="button" onClick={() => setQuery('')}>Clear search</button>
            </div>
          )}

          <div className="directory-footnote">
            <span className="directory-footnote-line" />
            <span>ONE DIRECTORY. EVERY SIDE OF THE STORY.</span>
            <span className="directory-footnote-line" />
          </div>
        </div>
      </section>
    </div>
  )
}

export default CelebritiesPage
