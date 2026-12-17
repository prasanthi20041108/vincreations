import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  FaArrowRight,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaHeart,
  FaLocationDot,
  FaMagnifyingGlass,
  FaRotate,
  FaSliders,
  FaStar,
  FaXmark,
} from 'react-icons/fa6'
import { artistPortraits, talentCategories } from '../data/talentDirectory.js'
import './CategoryDestinationPage.css'

const pageSize = 8
const experienceOptions = ['0–2 Years', '3–5 Years', '6–10 Years', '10+ Years']
const languageOptions = ['Telugu', 'Hindi', 'English', 'Tamil', 'Bengali', 'Kannada']
const locations = ['Hyderabad', 'Mumbai', 'Chennai', 'Bengaluru', 'Pune', 'Kolkata']
const actorSubcategoryCounts = {
  'All Actors': '2,850',
  Heroes: '420',
  Heroines: '380',
  'Supporting Artists': '860',
  Comedians: '250',
  'Child Artists': '180',
}
const actorExperienceYears = [10, 8, 6, 7, 5, 12, 3, 15, 9, 6, 4, 11, 5, 7, 3, 8]
const actorGenders = ['Male', 'Female', 'Male', 'Male', 'Female', 'Male', 'Female', 'Male', 'Male', 'Female', 'Male', 'Male', 'Female', 'Male', 'Female', 'Male']
const actorLanguages = ['Telugu', 'Hindi', 'English', 'Telugu', 'Tamil', 'Hindi', 'Telugu', 'Bengali', 'Kannada', 'Hindi', 'Tamil', 'English', 'Telugu', 'Bengali', 'Hindi', 'Kannada']

function getExperienceBand(years) {
  if (years <= 2) return '0–2 Years'
  if (years <= 5) return '3–5 Years'
  if (years <= 10) return '6–10 Years'
  return '10+ Years'
}

function matchesSubcategory(talent, selected, category) {
  if (selected === 'All' || selected === `All ${category.name}`) return true
  const role = talent.role.toLowerCase()
  if (category.slug === 'actors') {
    if (selected === 'Heroes') return role.includes('(hero)')
    if (selected === 'Heroines') return role.includes('heroine')
    if (selected === 'Supporting Artists') return role.includes('supporting')
    if (selected === 'Comedians') return role.includes('comedian')
    if (selected === 'Child Artists') return role.includes('child')
  }
  return role.includes(selected.toLowerCase().replace(/s$/, ''))
}

function FilterGroup({ title, options, selectedValues, onChange }) {
  return (
    <fieldset className="directory-filter-group">
      <legend>{title}</legend>
      {options.map((option) => (
        <label className="directory-checkbox" key={option}>
          <input
            type="checkbox"
            checked={selectedValues.includes(option)}
            onChange={() => onChange(option)}
          />
          <span>{option}</span>
        </label>
      ))}
    </fieldset>
  )
}

function CategoryDestinationPage() {
  const { categorySlug } = useParams()
  const category = talentCategories.find((item) => item.slug === categorySlug)
  const defaultSubcategory = category?.slug === 'actors' ? 'All Actors' : 'All'
  const subcategories = category?.slug === 'actors'
    ? category.subcategories
    : ['All', ...(category?.subcategories ?? [])]
  const [query, setQuery] = useState('')
  const [subcategory, setSubcategory] = useState(defaultSubcategory)
  const [location, setLocation] = useState('All Locations')
  const [experience, setExperience] = useState('All Experience')
  const [language, setLanguage] = useState('All Languages')
  const [skill, setSkill] = useState('All Skills')
  const [genderFilters, setGenderFilters] = useState([])
  const [experienceFilters, setExperienceFilters] = useState([])
  const [languageFilters, setLanguageFilters] = useState([])
  const [sortOrder, setSortOrder] = useState('Latest')
  const [page, setPage] = useState(1)
  const [listView, setListView] = useState(false)
  const [shortlisted, setShortlisted] = useState([])
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const talents = category
    ? category.talents.map(([name, role, skills, city], index) => {
      const years = category.slug === 'actors'
        ? actorExperienceYears[index % actorExperienceYears.length]
        : 3 + ((index * 3) % 12)
      const profileSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      return {
        name,
        role,
        skills: skills.split(' · '),
        city,
        years,
        experience: getExperienceBand(years),
        gender: category.slug === 'actors' ? actorGenders[index % actorGenders.length] : index % 2 === 0 ? 'Male' : 'Female',
        language: category.slug === 'actors' ? actorLanguages[index % actorLanguages.length] : languageOptions[index % languageOptions.length],
        image: artistPortraits[index % artistPortraits.length],
        profileSlug,
        index,
      }
    })
    : []

  const filteredTalents = category
    ? talents
      .filter((talent) => {
        const normalizedQuery = query.trim().toLowerCase()
        const matchesSearch = !normalizedQuery
          || `${talent.name} ${talent.role} ${talent.skills.join(' ')} ${talent.city} ${talent.language}`.toLowerCase().includes(normalizedQuery)
        const matchesLocation = location === 'All Locations' || talent.city === location
        const matchesExperience = experience === 'All Experience' || talent.experience === experience
        const matchesLanguage = language === 'All Languages' || talent.language === language
        const matchesSkill = skill === 'All Skills' || talent.skills.includes(skill)
        const matchesGender = genderFilters.length === 0 || genderFilters.includes(talent.gender)
        const matchesExperienceGroup = experienceFilters.length === 0 || experienceFilters.includes(talent.experience)
        const matchesLanguageGroup = languageFilters.length === 0 || languageFilters.includes(talent.language)
        return matchesSearch
          && matchesSubcategory(talent, subcategory, category)
          && matchesLocation
          && matchesExperience
          && matchesLanguage
          && matchesSkill
          && matchesGender
          && matchesExperienceGroup
          && matchesLanguageGroup
      })
      .sort((left, right) => {
        if (sortOrder === 'Name A–Z') return left.name.localeCompare(right.name)
        if (sortOrder === 'Name Z–A') return right.name.localeCompare(left.name)
        if (sortOrder === 'Experience') return right.years - left.years
        return left.index - right.index
      })
    : []

  if (!category) {
    return (
      <section className="directory-not-found">
        <div>
          <p className="directory-kicker">VIN CREATIONS DIRECTORY</p>
          <h1>We couldn’t find that category.</h1>
          <Link className="directory-gold-button" to="/celebrities">Browse all categories <FaArrowRight /></Link>
        </div>
      </section>
    )
  }

  const totalPages = Math.max(1, Math.ceil(filteredTalents.length / pageSize))
  const visibleTalents = filteredTalents.slice((page - 1) * pageSize, page * pageSize)
  const skillOptions = [...new Set(talents.flatMap((talent) => talent.skills))]
  const activeFilters = location !== 'All Locations'
    || experience !== 'All Experience'
    || language !== 'All Languages'
    || skill !== 'All Skills'
    || genderFilters.length > 0
    || experienceFilters.length > 0
    || languageFilters.length > 0
    || query !== ''
    || subcategory !== defaultSubcategory

  function updateFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  function toggleFilter(setter, selectedValues, value) {
    setter(selectedValues.includes(value)
      ? selectedValues.filter((selected) => selected !== value)
      : [...selectedValues, value])
    setPage(1)
  }

  function resetFilters() {
    setQuery('')
    setSubcategory(defaultSubcategory)
    setLocation('All Locations')
    setExperience('All Experience')
    setLanguage('All Languages')
    setSkill('All Skills')
    setGenderFilters([])
    setExperienceFilters([])
    setLanguageFilters([])
    setPage(1)
  }

  return (
    <div className="talent-directory-page">
      <section className="talent-directory-hero">
        <img className="talent-directory-hero-image" src={category.image} alt="" />
        <div className="talent-directory-hero-shade" />
        <div className="talent-directory-container talent-directory-hero-inner">
          <nav className="directory-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>›</span>
            <Link to="/celebrities">Celebrities</Link><span>›</span>
            <span aria-current="page">{category.name}</span>
          </nav>
          <div className="directory-hero-copy">
            <p className="directory-kicker"><span /> THE VIN CREATIONS DIRECTORY</p>
            <h1>{category.name}</h1>
            <p className="directory-intro">{category.description}</p>
            <div className="directory-talent-count"><strong>{category.count}</strong> Profiles</div>
          </div>
        </div>
      </section>

      <section className="talent-directory-content">
        <div className="talent-directory-container">
          <div className="directory-category-switcher" aria-label={`${category.name} subcategories`}>
            {subcategories.map((item) => (
              <button
                type="button"
                className={`directory-category-link${item === subcategory || (item === `All ${category.name}` && subcategory === 'All') ? ' is-active' : ''}`}
                key={item}
                aria-pressed={subcategory === item || (item === `All ${category.name}` && subcategory === 'All')}
                onClick={() => updateFilter(setSubcategory, item)}
              >
                {item}
                {category.slug === 'actors' && <span>({actorSubcategoryCounts[item]})</span>}
              </button>
            ))}
          </div>

          <div className="directory-filter-toolbar">
            <label className="directory-search">
              <FaMagnifyingGlass aria-hidden="true" />
              <span className="visually-hidden">Search {category.name.toLowerCase()} by name</span>
              <input
                type="search"
                value={query}
                onChange={(event) => updateFilter(setQuery, event.target.value)}
                placeholder={`Search ${category.name.toLowerCase()} by name...`}
              />
              {query && (
                <button type="button" aria-label="Clear search" onClick={() => updateFilter(setQuery, '')}>
                  <FaXmark />
                </button>
              )}
            </label>
            <label className="directory-select-filter">
              <FaLocationDot aria-hidden="true" />
              <span className="visually-hidden">Filter by location</span>
              <select value={location} onChange={(event) => updateFilter(setLocation, event.target.value)}>
                <option>All Locations</option>
                {locations.map((item) => <option key={item}>{item}</option>)}
              </select>
              <FaChevronDown aria-hidden="true" />
            </label>
            <label className="directory-select-filter">
              <FaSliders aria-hidden="true" />
              <span className="visually-hidden">Filter by experience</span>
              <select value={experience} onChange={(event) => updateFilter(setExperience, event.target.value)}>
                <option>All Experience</option>
                {experienceOptions.map((item) => <option key={item}>{item}</option>)}
              </select>
              <FaChevronDown aria-hidden="true" />
            </label>
            <label className="directory-select-filter">
              <FaStar aria-hidden="true" />
              <span className="visually-hidden">Filter by language</span>
              <select value={language} onChange={(event) => updateFilter(setLanguage, event.target.value)}>
                <option>All Languages</option>
                {languageOptions.map((item) => <option key={item}>{item}</option>)}
              </select>
              <FaChevronDown aria-hidden="true" />
            </label>
            <label className="directory-select-filter directory-skill-filter">
              <FaStar aria-hidden="true" />
              <span className="visually-hidden">Filter by skill</span>
              <select value={skill} onChange={(event) => updateFilter(setSkill, event.target.value)}>
                <option>All Skills</option>
                {skillOptions.map((item) => <option key={item}>{item}</option>)}
              </select>
              <FaChevronDown aria-hidden="true" />
            </label>
            <button className="directory-reset-button" type="button" onClick={resetFilters} disabled={!activeFilters}>
              <FaRotate aria-hidden="true" /> Reset
            </button>
          </div>

          <div className="directory-main-layout">
            <aside className={`directory-refinements${mobileFiltersOpen ? ' is-open' : ''}`} aria-label="Refine results">
              <div className="directory-refinement-heading">
                <h2>Refine Results</h2>
                <button type="button" aria-label="Close filters" onClick={() => setMobileFiltersOpen(false)}><FaXmark /></button>
              </div>
              <FilterGroup
                title="Gender"
                options={['Male', 'Female']}
                selectedValues={genderFilters}
                onChange={(value) => toggleFilter(setGenderFilters, genderFilters, value)}
              />
              <FilterGroup
                title="Experience"
                options={experienceOptions}
                selectedValues={experienceFilters}
                onChange={(value) => toggleFilter(setExperienceFilters, experienceFilters, value)}
              />
              <FilterGroup
                title="Languages"
                options={languageOptions}
                selectedValues={languageFilters}
                onChange={(value) => toggleFilter(setLanguageFilters, languageFilters, value)}
              />
            </aside>

            <div className="directory-results">
              <div className="directory-results-heading">
                <button
                  type="button"
                  className="directory-mobile-filter-button"
                  aria-expanded={mobileFiltersOpen}
                  onClick={() => setMobileFiltersOpen((open) => !open)}
                >
                  <FaSliders aria-hidden="true" /> Filters
                </button>
                <p>
                  Showing {filteredTalents.length === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, filteredTalents.length)} of {filteredTalents.length} sample {category.name}
                </p>
                <div className="directory-results-actions">
                  <label className="directory-sort">
                    <span>Sort by:</span>
                    <select value={sortOrder} onChange={(event) => updateFilter(setSortOrder, event.target.value)}>
                      <option>Latest</option>
                      <option>Experience</option>
                      <option>Name A–Z</option>
                      <option>Name Z–A</option>
                    </select>
                    <FaChevronDown aria-hidden="true" />
                  </label>
                  <div className="directory-view-toggle" aria-label="Profile view">
                    <button type="button" className={!listView ? 'is-active' : ''} aria-label="Grid view" aria-pressed={!listView} onClick={() => setListView(false)}>▦</button>
                    <button type="button" className={listView ? 'is-active' : ''} aria-label="List view" aria-pressed={listView} onClick={() => setListView(true)}>☷</button>
                  </div>
                </div>
              </div>

              {visibleTalents.length > 0 ? (
                <div className={`talent-profile-grid${listView ? ' is-list-view' : ''}`}>
                  {visibleTalents.map((talent) => {
                    const isShortlisted = shortlisted.includes(talent.profileSlug)
                    return (
                      <article className="talent-profile-card" key={talent.profileSlug}>
                        <Link
                          className="talent-profile-photo-link"
                          to={`/celebrities/${category.slug}/${talent.profileSlug}`}
                          aria-label={`View ${talent.name}'s profile`}
                        >
                          <img className="talent-profile-photo" src={talent.image} alt={talent.name} />
                          <span className="talent-profile-verified"><FaStar aria-hidden="true" /> Verified</span>
                        </Link>
                        <button
                          className={`talent-shortlist-button${isShortlisted ? ' is-active' : ''}`}
                          type="button"
                          aria-label={`${isShortlisted ? 'Remove' : 'Add'} ${talent.name} ${isShortlisted ? 'from' : 'to'} shortlist`}
                          aria-pressed={isShortlisted}
                          onClick={() => setShortlisted((current) => (
                            isShortlisted
                              ? current.filter((slug) => slug !== talent.profileSlug)
                              : [...current, talent.profileSlug]
                          ))}
                        >
                          <FaHeart aria-hidden="true" />
                        </button>
                        <div className="talent-profile-info">
                          <h3>
                            <Link to={`/celebrities/${category.slug}/${talent.profileSlug}`}>{talent.name}</Link>
                            <span className="talent-verified" title="Verified profile" aria-label="Verified profile">✓</span>
                          </h3>
                          <p className="talent-profile-role">{talent.role}</p>
                          <p className="talent-profile-location"><FaLocationDot aria-hidden="true" /> {talent.city}</p>
                          <p className="talent-profile-experience"><FaSliders aria-hidden="true" /> {talent.years}+ Years</p>
                          <Link className="talent-profile-view" to={`/celebrities/${category.slug}/${talent.profileSlug}`}>
                            View profile <FaArrowRight aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <div className="directory-empty-state" role="status">
                  <FaMagnifyingGlass aria-hidden="true" />
                  <h3>No matching profiles</h3>
                  <p>Try a different search or clear some filters.</p>
                  <button type="button" onClick={resetFilters}>Reset filters</button>
                </div>
              )}

              {filteredTalents.length > pageSize && (
                <nav className="directory-pagination" aria-label="Profile pages">
                  <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage((current) => current - 1)}>
                    <FaChevronLeft />
                  </button>
                  {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                    <button
                      type="button"
                      className={page === pageNumber ? 'is-active' : ''}
                      aria-current={page === pageNumber ? 'page' : undefined}
                      key={pageNumber}
                      onClick={() => setPage(pageNumber)}
                    >
                      {pageNumber}
                    </button>
                  ))}
                  <button type="button" aria-label="Next page" disabled={page === totalPages} onClick={() => setPage((current) => current + 1)}>
                    <FaChevronRight />
                  </button>
                </nav>
              )}
            </div>
          </div>

          <div className="directory-join-callout">
            <div>
              <p className="directory-section-eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
              <h2>Are you part of the <em>story?</em></h2>
              <p>Create a profile and let the industry discover your talent.</p>
            </div>
            <Link className="directory-gold-button" to="/join">Join the directory <FaArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CategoryDestinationPage
