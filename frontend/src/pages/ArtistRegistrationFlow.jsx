import { createContext, useContext, useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaCircleCheck,
  FaClapperboard,
  FaCloudArrowUp,
  FaCrown,
  FaFilm,
  FaImage,
  FaLocationDot,
  FaMicrophone,
  FaPenToSquare,
  FaPlus,
  FaStar,
  FaTrashCan,
  FaTrophy,
  FaUser,
  FaUserGroup,
  FaVideo,
} from 'react-icons/fa6'
import { talentCategories } from '../data/talentDirectory.js'
import './ArtistRegistrationFlow.css'

const RegistrationContext = createContext(null)

const initialDraft = {
  account: {
    fullName: '',
    email: '',
    mobile: '',
    termsAccepted: false,
    categoryInterest: '',
  },
  basics: {
    fullName: '',
    dateOfBirth: '',
    gender: '',
    height: '',
    weight: '',
    city: '',
    languages: [],
    about: '',
    profilePhoto: null,
  },
  professional: {
    category: '',
    subcategory: '',
    role: '',
    experience: '',
    languages: [],
    availability: 'Full Time',
    skills: [],
    projects: [],
  },
  portfolio: {
    photos: [],
    videos: [],
    showreel: null,
  },
  membership: 'Free',
  reviewAccepted: false,
  submitted: false,
}

const registrationSteps = [
  { label: 'Register', description: 'Create your account', path: '/join', icon: <FaUser /> },
  { label: 'Basic Details', description: 'Personal information', path: '/join/basic-details', icon: <FaUserGroup /> },
  { label: 'Professional Info', description: 'Category, experience & skills', path: '/join/professional-info', icon: <FaClapperboard /> },
  { label: 'Portfolio', description: 'Photos, videos & showreel', path: '/join/portfolio', icon: <FaImage /> },
  { label: 'Membership', description: 'Choose a membership plan', path: '/join/membership', icon: <FaCrown /> },
  { label: 'Review & Submit', description: 'Preview and submit for approval', path: '/join/review', icon: <FaCircleCheck /> },
]

const categories = talentCategories.map(({ name, slug, image }) => ({ name, slug, image }))
const benefitIcons = [FaUserGroup, FaClapperboard, FaMicrophone, FaVideo, FaStar]
const basicLanguages = ['Telugu', 'Hindi', 'English', 'Tamil', 'Kannada', 'Bengali']
const skillOptions = ['Acting', 'Dialogue Delivery', 'Dancing', 'Action', 'Martial Arts', 'Singing', 'Voice Over', 'Hosting', 'Stunts', 'Writing', 'Production']
const professionalSubcategories = {
  actors: ['Hero', 'Heroine', 'Supporting Artist', 'Comedian', 'Child Artist', 'Voice Artist'],
  singers: ['Playback Singer', 'Classical Singer', 'Independent Artist', 'Live Performer', 'Backing Vocalist'],
  dancers: ['Classical Dancer', 'Contemporary', 'Bollywood Dancer', 'Folk Artist', 'Choreographer'],
  directors: ['Film Director', 'Assistant Director', 'Television Director', 'Ad Film Director'],
  writers: ['Screenwriter', 'Dialogue Writer', 'Story Writer', 'Script Consultant'],
  producers: ['Film Producer', 'Executive Producer', 'Line Producer', 'Creative Producer'],
  music: ['Music Director', 'Composer', 'Session Musician', 'Sound Designer'],
  'technical-team': ['Cinematographer', 'Film Editor', 'Art Director', 'Sound Engineer', 'Lighting Crew'],
}

const membershipPlans = [
  {
    name: 'Free',
    price: '₹0',
    term: 'Lifetime',
    detail: 'Create your profile and get started.',
    icon: <FaStar />,
    features: ['Create Artist Profile', 'Upload Photos (up to 5)', 'Upload Videos (up to 1)', 'Appear in Search', 'Receive Basic Enquiries'],
  },
  {
    name: 'Basic',
    price: '₹999',
    term: '3 Months',
    detail: 'Increase your visibility and reach.',
    icon: <FaStar />,
    features: ['All Free Plan Features', 'Upload Photos (up to 20)', 'Upload Videos (up to 5)', 'Apply to Casting Calls', 'Higher Profile Visibility'],
  },
  {
    name: 'Premium',
    price: '₹2,999',
    term: '6 Months',
    detail: 'Get maximum exposure and more opportunities.',
    icon: <FaCrown />,
    recommended: true,
    features: ['All Basic Plan Features', 'Upload Photos (Unlimited)', 'Upload Videos (Unlimited)', 'Featured in Category Listing', 'Priority in Casting Calls', 'Profile Analytics'],
  },
  {
    name: 'Featured',
    price: '₹4,999',
    term: '12 Months',
    detail: 'Be highlighted and get direct industry attention.',
    icon: <FaTrophy />,
    features: ['All Premium Plan Features', 'Top Featured Placement', 'Higher Visibility to Directors', 'Priority Enquiry Support', 'Dedicated Account Support'],
  },
]

function useRegistration() {
  const context = useContext(RegistrationContext)
  if (!context) throw new Error('Artist registration screens must be rendered inside ArtistRegistrationFlow.')
  return context
}

function ArtistRegistrationFlow() {
  const [draft, setDraft] = useState(initialDraft)

  function updateSection(section, changes) {
    setDraft((current) => ({
      ...current,
      [section]: typeof changes === 'function' ? changes(current[section]) : { ...current[section], ...changes },
    }))
  }

  function updateDraft(changes) {
    setDraft((current) => ({ ...current, ...changes }))
  }

  return (
    <RegistrationContext.Provider value={{ draft, updateSection, updateDraft }}>
      <Outlet />
    </RegistrationContext.Provider>
  )
}

function RegistrationHero({ title, subtitle, registerScreen = false }) {
  return (
    <section className="artist-registration-hero">
      <img src="/images/home/hero-talent-clean.png" alt="" />
      <div className="artist-registration-hero-shade" />
      <div className="artist-registration-container artist-registration-hero-content">
        <div>
          <p className="artist-registration-eyebrow"><span /> VIN CREATIONS · ARTIST NETWORK</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {registerScreen && (
          <ul className="artist-registration-benefits">
            <li><FaCircleCheck /> Build your profile</li>
            <li><FaCircleCheck /> Showcase your portfolio</li>
            <li><FaCircleCheck /> Apply to casting opportunities</li>
            <li><FaCircleCheck /> Grow your career</li>
          </ul>
        )}
      </div>
    </section>
  )
}

function RegistrationProgress({ currentStep }) {
  return (
    <nav className="artist-registration-progress" aria-label="Artist profile setup steps">
      {registrationSteps.map((step, index) => {
        const stepNumber = index + 1
        const complete = stepNumber < currentStep
        const active = stepNumber === currentStep
        return (
          <Link
            className={`registration-progress-step${active ? ' is-active' : ''}${complete ? ' is-complete' : ''}`}
            to={step.path}
            aria-current={active ? 'step' : undefined}
            key={step.label}
          >
            <span className="registration-progress-marker">{complete ? <FaCheck /> : stepNumber}</span>
            <span className="registration-progress-label">{step.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

function RegistrationStepList({ currentStep, variant = 'sidebar' }) {
  return (
    <aside className={`registration-step-list ${variant === 'aside' ? 'is-aside' : ''}`}>
      <h2>{variant === 'aside' ? 'Registration Steps' : 'Profile Setup Steps'}</h2>
      {registrationSteps.map((step, index) => {
        const stepNumber = index + 1
        const active = stepNumber === currentStep
        const complete = stepNumber < currentStep
        return (
          <Link
            className={`registration-step-item${active ? ' is-active' : ''}${complete ? ' is-complete' : ''}`}
            to={step.path}
            aria-current={active ? 'step' : undefined}
            key={step.label}
          >
            <span className="registration-step-number">{complete ? <FaCheck /> : stepNumber}</span>
            <span><strong>{step.label}</strong><small>{step.description}</small></span>
          </Link>
        )
      })}
    </aside>
  )
}

function RegistrationPreview() {
  const { draft } = useRegistration()
  const category = talentCategories.find(({ slug }) => slug === draft.professional.category)
  const name = draft.basics.fullName || draft.account.fullName || 'Your name'
  const city = draft.basics.city || 'Your city'
  const photo = draft.basics.profilePhoto?.preview || '/images/home/artist-avatar-1.png'

  return (
    <aside className="registration-live-preview">
      <p className="registration-preview-label">PROFILE PREVIEW</p>
      <img className="registration-preview-photo" src={photo} alt="" />
      <h2>{name}</h2>
      <p>{draft.professional.role || category?.name || 'Artist'} <span>·</span> {city}</p>
      <div className="registration-preview-status"><FaCircleCheck /> Draft profile</div>
      {draft.membership && <div className="registration-preview-plan"><FaCrown /> {draft.membership} Plan</div>}
      <div className="registration-preview-completion">
        <span>Profile progress</span><strong>In progress</strong>
        <i><span style={{ width: `${Math.min(96, 20 + (category ? 20 : 0) + (draft.basics.profilePhoto ? 20 : 0) + draft.portfolio.photos.length * 5)}%` }} /></i>
      </div>
    </aside>
  )
}

function RegistrationFrame({ currentStep, title, description, children, registerScreen = false, categoryCards = false }) {
  return (
    <div className="artist-registration-page">
      <RegistrationHero title={title} subtitle={description} registerScreen={registerScreen} />
      <div className="artist-registration-container">
        <RegistrationProgress currentStep={currentStep} />
        {registerScreen ? (
          <div className="artist-register-columns">
            <aside className="why-register-panel">
              <h2><FaStar /> Why Register?</h2>
              {[
                ['Professional Visibility', 'Be discovered by top production houses.'],
                ['Casting Opportunities', 'Apply for movies, ads, web series and events.'],
                ['Industry Enquiries', 'Connect with directors and producers.'],
                ['Showcase Your Talent', 'Add photos, videos and showreels.'],
                ['Grow Your Network', 'Connect with industry professionals.'],
              ].map(([heading, copy], index) => {
                const Icon = benefitIcons[index]
                return (
                  <div className="why-register-item" key={heading}>
                    <span><Icon /></span>
                    <p><strong>{heading}</strong><small>{copy}</small></p>
                  </div>
                )
              })}
              <div className="why-register-image" aria-hidden="true">
                <img src="/images/categories/actors.jpg" alt="" />
                <span>VIN CREATIONS</span>
              </div>
            </aside>
            <main className="artist-registration-main">{children}</main>
            <RegistrationStepList currentStep={currentStep} variant="aside" />
          </div>
        ) : (
          <div className="artist-wizard-columns">
            <RegistrationStepList currentStep={currentStep} />
            <main className="artist-registration-main">{children}</main>
            <RegistrationPreview />
          </div>
        )}
        {categoryCards && <PopularCategories />}
      </div>
    </div>
  )
}

function FormField({ label, required = false, hint, className = '', children }) {
  return (
    <label className={`artist-form-field${className ? ` ${className}` : ''}`}>
      <span>{label}{required && <b aria-hidden="true"> *</b>}</span>
      {children}
      {hint && <small className="artist-field-hint">{hint}</small>}
    </label>
  )
}

function FormActions({ previous, nextLabel, disabled = false }) {
  return (
    <div className="artist-form-actions">
      {previous ? (
        <Link className="artist-back-button" to={previous}><FaArrowLeft /> Previous</Link>
      ) : <span />}
      <button className="artist-continue-button" type="submit" disabled={disabled}>
        {nextLabel}<FaArrowRight />
      </button>
    </div>
  )
}

function PopularCategories() {
  const { draft, updateSection } = useRegistration()
  return (
    <section className="artist-popular-categories">
      <h2><FaClapperboard /> Popular Artist Categories on VIN Creations</h2>
      <div className="artist-category-cards">
        {categories.map((category) => (
          <button
            type="button"
            className={draft.account.categoryInterest === category.slug ? 'is-selected' : ''}
            key={category.slug}
            onClick={() => updateSection('account', { categoryInterest: category.slug })}
            aria-pressed={draft.account.categoryInterest === category.slug}
          >
            <img src={category.image} alt="" />
            <span>{category.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

function ArtistRegistrationScreen() {
  const { draft, updateSection } = useRegistration()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const formData = new FormData(form)
    const password = String(formData.get('password'))
    const confirmPassword = String(formData.get('confirmPassword'))
    if (password.length < 8 || !/\d/.test(password)) {
      setError('Use at least 8 characters and include at least one number.')
      return
    }
    if (password !== confirmPassword) {
      setError('Your passwords do not match. Please check and try again.')
      return
    }
    const { fullName, email, mobile, termsAccepted } = draft.account
    updateSection('account', { fullName, email, mobile, termsAccepted })
    setError('')
    navigate('/join/basic-details')
  }

  return (
    <RegistrationFrame
      currentStep={1}
      title={<>Join VIN Creations as an <em>Artist</em></>}
      description="Create your professional profile, showcase your talent, get discovered by directors, producers and casting teams."
      registerScreen
      categoryCards
    >
      <div className="artist-registration-panel">
        <div className="artist-panel-heading">
          <span><FaUser /></span>
          <div><h2>Step 1: Create Your Account</h2><p>Start your journey with VIN Creations.</p></div>
          <span className="artist-existing-account">Already have an account? <Link to="/login">Login</Link></span>
        </div>
        <form className="artist-registration-form" onSubmit={handleSubmit}>
          <FormField label="Full Name" required>
            <input name="fullName" autoComplete="name" placeholder="Enter your full name" value={draft.account.fullName} onChange={(event) => updateSection('account', { fullName: event.target.value })} required />
          </FormField>
          <FormField label="Email Address" required>
            <input name="email" type="email" autoComplete="email" placeholder="Enter your email address" value={draft.account.email} onChange={(event) => updateSection('account', { email: event.target.value })} required />
          </FormField>
          <FormField label="Mobile Number" required>
            <span className="artist-phone-input"><span aria-hidden="true">🇮🇳</span><span>+91</span><input name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="Enter mobile number" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number" value={draft.account.mobile} onChange={(event) => updateSection('account', { mobile: event.target.value.replace(/\D/g, '').slice(0, 10) })} required /></span>
          </FormField>
          <FormField label="Password" required hint="At least 8 characters, including one number.">
            <input name="password" type="password" autoComplete="new-password" placeholder="Create password" minLength="8" required />
          </FormField>
          <FormField label="Confirm Password" required>
            <input name="confirmPassword" type="password" autoComplete="new-password" placeholder="Confirm your password" minLength="8" required />
          </FormField>
          <FormField label="Account Type" required>
            <select name="accountType" value="Artist / Celebrity" disabled>
              <option>Artist / Celebrity</option>
            </select>
          </FormField>
          <label className="artist-terms-checkbox">
            <input type="checkbox" checked={draft.account.termsAccepted} onChange={(event) => updateSection('account', { termsAccepted: event.target.checked })} required />
            <span>I agree to the <Link to="/terms">Terms &amp; Conditions</Link>, <Link to="/privacy">Privacy Policy</Link> and acknowledge the platform usage guidelines of VIN Creations.</span>
          </label>
          {error && <p className="artist-form-error" role="alert">{error}</p>}
          <button className="artist-continue-button artist-create-account-button" type="submit">Create Account &amp; Continue <FaArrowRight /></button>
        </form>
      </div>
    </RegistrationFrame>
  )
}

function BasicDetailsScreen() {
  const { draft, updateSection } = useRegistration()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const basic = draft.basics

  function toggleLanguage(language) {
    const languages = basic.languages.includes(language)
      ? basic.languages.filter((item) => item !== language)
      : [...basic.languages, language]
    updateSection('basics', { languages })
  }

  function selectProfilePhoto(event) {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Choose a JPG, PNG or WebP profile photo.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Your profile photo must be 5 MB or smaller.')
      return
    }
    updateSection('basics', { profilePhoto: { name: file.name, preview: URL.createObjectURL(file), file } })
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    if (basic.languages.length === 0) {
      setError('Select at least one language you speak.')
      return
    }
    if (!basic.profilePhoto) {
      setError('Add a profile photo to continue.')
      return
    }
    setError('')
    navigate('/join/professional-info')
  }

  return (
    <RegistrationFrame currentStep={2} title="Create Your Artist Profile" description="Build a professional profile, showcase your experience, skills and get connected with top production houses.">
      <div className="artist-registration-panel">
        <div className="artist-panel-heading">
          <span><FaUser /></span>
          <div><h2>Basic Details</h2><p>Tell us about yourself and add your profile photo.</p></div>
        </div>
        <form className="artist-registration-form" onSubmit={handleSubmit}>
          <FormField label="Full Name" required>
            <input autoComplete="name" value={basic.fullName || draft.account.fullName} onChange={(event) => updateSection('basics', { fullName: event.target.value })} required />
          </FormField>
          <FormField label="Date of Birth" required>
            <input type="date" value={basic.dateOfBirth} onChange={(event) => updateSection('basics', { dateOfBirth: event.target.value })} required />
          </FormField>
          <FormField label="Gender" required>
            <select value={basic.gender} onChange={(event) => updateSection('basics', { gender: event.target.value })} required>
              <option value="">Select gender</option><option>Male</option><option>Female</option><option>Non-binary</option><option>Prefer not to say</option>
            </select>
          </FormField>
          <FormField label="Height" hint="Optional">
            <input inputMode="decimal" placeholder="e.g. 5' 8&quot; or 173 cm" value={basic.height} onChange={(event) => updateSection('basics', { height: event.target.value })} />
          </FormField>
          <FormField label="Weight" hint="Optional">
            <input inputMode="decimal" placeholder="e.g. 68 kg" value={basic.weight} onChange={(event) => updateSection('basics', { weight: event.target.value })} />
          </FormField>
          <FormField label="Location (City)" required>
            <span className="artist-input-icon"><FaLocationDot /><input placeholder="Enter your city" value={basic.city} onChange={(event) => updateSection('basics', { city: event.target.value })} required /></span>
          </FormField>
          <fieldset className="artist-language-field">
            <legend>Languages Known <b aria-hidden="true">*</b></legend>
            <div className="artist-language-options">
              {basicLanguages.map((language) => (
                <button className={basic.languages.includes(language) ? 'is-selected' : ''} type="button" aria-pressed={basic.languages.includes(language)} key={language} onClick={() => toggleLanguage(language)}>
                  {language}{basic.languages.includes(language) && <FaCheck />}
                </button>
              ))}
            </div>
          </fieldset>
          <FormField label="About Me" required className="artist-field-wide" hint={`${basic.about.length}/500 characters`}>
            <textarea maxLength="500" rows="4" placeholder="Tell us about your experience, skills and the kind of projects you love..." value={basic.about} onChange={(event) => updateSection('basics', { about: event.target.value })} required />
          </FormField>
          <div className="artist-profile-photo-field artist-field-wide">
            <div><strong>Profile Photo <b>*</b></strong><small>JPG, PNG or WebP · Up to 5 MB</small></div>
            {basic.profilePhoto && <img src={basic.profilePhoto.preview} alt="Profile photo preview" />}
            <label className="artist-upload-control">
              <FaCloudArrowUp /> {basic.profilePhoto ? 'Change Photo' : 'Upload Photo'}
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={selectProfilePhoto} />
            </label>
          </div>
          {error && <p className="artist-form-error artist-field-wide" role="alert">{error}</p>}
          <FormActions previous="/join" nextLabel="Save & Continue to Professional Info" />
        </form>
      </div>
    </RegistrationFrame>
  )
}

function ProfessionalInfoScreen() {
  const { draft, updateSection } = useRegistration()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const professional = draft.professional
  const subcategories = professionalSubcategories[professional.category] ?? []

  function toggleChoice(key, value) {
    const current = professional[key]
    const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    updateSection('professional', { [key]: next })
  }

  function updateProject(id, field, value) {
    updateSection('professional', {
      projects: professional.projects.map((project) => project.id === id ? { ...project, [field]: value } : project),
    })
  }

  function addProject() {
    updateSection('professional', {
      projects: [...professional.projects, { id: `${Date.now()}-${professional.projects.length}`, title: '', type: 'Feature Film', role: '', year: '' }],
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    if (professional.languages.length === 0 || professional.skills.length === 0) {
      setError('Choose at least one working language and one skill.')
      return
    }
    setError('')
    navigate('/join/portfolio')
  }

  return (
    <RegistrationFrame currentStep={3} title="Create Your Artist Profile" description="Add your professional information, experience and skills.">
      <div className="artist-registration-panel">
        <div className="artist-panel-heading">
          <span><FaClapperboard /></span>
          <div><h2>Professional Information</h2><p>Tell us about your craft and the work you do.</p></div>
        </div>
        <form className="artist-registration-form" onSubmit={handleSubmit}>
          <FormField label="Main Category" required>
            <select value={professional.category} onChange={(event) => updateSection('professional', { category: event.target.value, subcategory: '' })} required>
              <option value="">Choose a category</option>{categories.map((category) => <option value={category.slug} key={category.slug}>{category.name}</option>)}
            </select>
          </FormField>
          <FormField label="Subcategory" required>
            <select value={professional.subcategory} onChange={(event) => updateSection('professional', { subcategory: event.target.value })} disabled={!professional.category} required>
              <option value="">Choose a subcategory</option>{subcategories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </FormField>
          <FormField label="Profession / Role" required>
            <input placeholder="e.g. Film Actor" value={professional.role} onChange={(event) => updateSection('professional', { role: event.target.value })} required />
          </FormField>
          <FormField label="Years of Experience" required>
            <select value={professional.experience} onChange={(event) => updateSection('professional', { experience: event.target.value })} required>
              <option value="">Select experience</option><option>Less than 1 year</option><option>1–2 Years</option><option>3–5 Years</option><option>6–10 Years</option><option>10+ Years</option>
            </select>
          </FormField>
          <fieldset className="artist-language-field">
            <legend>Working Languages <b aria-hidden="true">*</b></legend>
            <div className="artist-language-options">
              {basicLanguages.map((language) => (
                <button className={professional.languages.includes(language) ? 'is-selected' : ''} type="button" aria-pressed={professional.languages.includes(language)} key={language} onClick={() => toggleChoice('languages', language)}>
                  {language}{professional.languages.includes(language) && <FaCheck />}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="artist-availability-field">
            <legend>Availability <b aria-hidden="true">*</b></legend>
            {['Full Time', 'Part Time', 'Project Based'].map((option) => (
              <label key={option}><input type="radio" name="availability" checked={professional.availability === option} onChange={() => updateSection('professional', { availability: option })} />{option}</label>
            ))}
          </fieldset>
          <fieldset className="artist-skills-field artist-field-wide">
            <legend><FaStar /> Skills &amp; Specializations <small>(Select all that apply)</small></legend>
            <div className="artist-skill-grid">
              {skillOptions.map((skill) => (
                <label key={skill} className={professional.skills.includes(skill) ? 'is-selected' : ''}>
                  <input type="checkbox" checked={professional.skills.includes(skill)} onChange={() => toggleChoice('skills', skill)} />{skill}
                </label>
              ))}
            </div>
          </fieldset>
          <section className="artist-projects-field artist-field-wide">
            <div className="artist-project-heading"><div><h3><FaClapperboard /> Previous Experience / Notable Works</h3><p>Add your key projects, films, web series, TV shows, ads, etc.</p></div><button type="button" onClick={addProject}><FaPlus /> Add Another Project</button></div>
            {professional.projects.map((project) => (
              <div className="artist-project-row" key={project.id}>
                <FormField label="Project / Film Name"><input value={project.title} onChange={(event) => updateProject(project.id, 'title', event.target.value)} placeholder="Project name" /></FormField>
                <FormField label="Type"><select value={project.type} onChange={(event) => updateProject(project.id, 'type', event.target.value)}><option>Feature Film</option><option>Web Series</option><option>Television</option><option>Advertisement</option><option>Theatre</option></select></FormField>
                <FormField label="Your Role"><input value={project.role} onChange={(event) => updateProject(project.id, 'role', event.target.value)} placeholder="Your role" /></FormField>
                <FormField label="Year"><input type="number" min="1950" max={new Date().getFullYear()} value={project.year} onChange={(event) => updateProject(project.id, 'year', event.target.value)} placeholder="2025" /></FormField>
                <button className="artist-remove-project" type="button" aria-label={`Remove ${project.title || 'project'}`} onClick={() => updateSection('professional', { projects: professional.projects.filter((item) => item.id !== project.id) })}><FaTrashCan /></button>
              </div>
            ))}
            {professional.projects.length === 0 && <p className="artist-empty-projects">No projects added yet. This section is optional.</p>}
          </section>
          {error && <p className="artist-form-error artist-field-wide" role="alert">{error}</p>}
          <FormActions previous="/join/basic-details" nextLabel="Save & Continue to Portfolio" />
        </form>
      </div>
    </RegistrationFrame>
  )
}

function PortfolioUploadScreen() {
  const { draft, updateSection } = useRegistration()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const portfolio = draft.portfolio

  function onFilesSelected(event, collection, maximum, types, maxMegabytes) {
    const files = Array.from(event.currentTarget.files ?? [])
    event.currentTarget.value = ''
    if (files.length === 0) return
    const existing = collection === 'showreel' ? (portfolio.showreel ? 1 : 0) : portfolio[collection].length
    if (existing + files.length > maximum) {
      setError(`You can add up to ${maximum} ${collection === 'photos' ? 'photos' : collection === 'videos' ? 'videos' : 'showreel'}.`)
      return
    }
    const validFiles = []
    for (const file of files) {
      if (!types.includes(file.type)) {
        setError(`${file.name}: choose a supported ${collection === 'photos' ? 'image' : 'video'} format.`)
        return
      }
      if (file.size > maxMegabytes * 1024 * 1024) {
        setError(`${file.name}: file must be ${maxMegabytes} MB or smaller.`)
        return
      }
      validFiles.push({ id: `${file.name}-${file.lastModified}`, name: file.name, size: file.size, url: URL.createObjectURL(file), file })
    }
    if (collection === 'showreel') updateSection('portfolio', { showreel: validFiles[0] })
    else updateSection('portfolio', { [collection]: [...portfolio[collection], ...validFiles] })
    setError('')
  }

  function removeFile(collection, id) {
    const item = portfolio[collection].find((file) => file.id === id)
    if (item) URL.revokeObjectURL(item.url)
    updateSection('portfolio', { [collection]: portfolio[collection].filter((file) => file.id !== id) })
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (portfolio.photos.length === 0) {
      setError('Upload at least one portfolio photo to continue.')
      return
    }
    setError('')
    navigate('/join/membership')
  }

  return (
    <RegistrationFrame currentStep={4} title="Create Your Artist Profile" description="Upload high-quality photos, videos and a showreel to make your profile stand out.">
      <div className="artist-registration-panel">
        <div className="artist-panel-heading">
          <span><FaImage /></span>
          <div><h2>Portfolio — Upload Your Work</h2><p>Add your best work to help casting teams discover you.</p></div>
        </div>
        <form className="artist-upload-form" onSubmit={handleSubmit}>
          <section className="artist-upload-section">
            <div className="artist-upload-heading"><div><h3><FaImage /> Photo Gallery</h3><p>Upload professional photos, portfolio shots, event photos, etc.</p></div><strong>Uploaded: {portfolio.photos.length} / 6</strong></div>
            <div className="artist-upload-gallery">
              {portfolio.photos.map((photo) => (
                <figure key={photo.id}><img src={photo.url} alt={photo.name} /><figcaption>{photo.name}</figcaption><button type="button" aria-label={`Remove ${photo.name}`} onClick={() => removeFile('photos', photo.id)}><FaTrashCan /></button></figure>
              ))}
              <label className="artist-file-drop"><FaCloudArrowUp /><strong>Upload Photos</strong><small>JPG, PNG, WebP · Max 10 MB each</small><input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => onFilesSelected(event, 'photos', 6, ['image/jpeg', 'image/png', 'image/webp'], 10)} /></label>
            </div>
          </section>

          <section className="artist-upload-section">
            <div className="artist-upload-heading"><div><h3><FaVideo /> Video Gallery</h3><p>Upload acting clips, performance videos or auditions.</p></div><strong>Uploaded: {portfolio.videos.length} / 2</strong></div>
            <div className="artist-upload-gallery artist-video-gallery">
              {portfolio.videos.map((video) => (
                <figure key={video.id}><video src={video.url} controls preload="metadata" /><figcaption>{video.name}</figcaption><button type="button" aria-label={`Remove ${video.name}`} onClick={() => removeFile('videos', video.id)}><FaTrashCan /></button></figure>
              ))}
              <label className="artist-file-drop"><FaCloudArrowUp /><strong>Upload Videos</strong><small>MP4, MOV · Max 200 MB each</small><input type="file" accept="video/mp4,video/quicktime" multiple onChange={(event) => onFilesSelected(event, 'videos', 2, ['video/mp4', 'video/quicktime'], 200)} /></label>
            </div>
          </section>

          <section className="artist-upload-section artist-showreel-section">
            <div className="artist-upload-heading"><div><h3><FaFilm /> Showreel <small>(Recommended)</small></h3><p>Your best 1–3 minute showreel that highlights your skills.</p></div><strong>{portfolio.showreel ? 'Uploaded: 1 / 1' : 'Uploaded: 0 / 1'}</strong></div>
            {portfolio.showreel ? (
              <div className="artist-showreel-file"><FaVideo /><span><strong>{portfolio.showreel.name}</strong><small>Showreel uploaded and ready for preview</small></span><button type="button" aria-label="Remove showreel" onClick={() => { URL.revokeObjectURL(portfolio.showreel.url); updateSection('portfolio', { showreel: null }) }}><FaTrashCan /></button></div>
            ) : (
              <label className="artist-file-drop artist-showreel-drop"><FaCloudArrowUp /><strong>Upload Showreel</strong><small>MP4, MOV · Max 1 GB</small><input type="file" accept="video/mp4,video/quicktime" onChange={(event) => onFilesSelected(event, 'showreel', 1, ['video/mp4', 'video/quicktime'], 1024)} /></label>
            )}
          </section>
          {error && <p className="artist-form-error" role="alert">{error}</p>}
          <FormActions previous="/join/professional-info" nextLabel="Save & Continue to Membership" />
        </form>
      </div>
    </RegistrationFrame>
  )
}

function MembershipPlansScreen() {
  const { draft, updateDraft } = useRegistration()
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    navigate('/join/review')
  }

  return (
    <RegistrationFrame currentStep={5} title={<>Choose Your <em>Membership Plan</em></>} description="Get more visibility, better opportunities and direct access to casting calls, directors and producers.">
      <div className="artist-registration-panel artist-membership-panel">
        <div className="artist-panel-heading">
          <span><FaCrown /></span>
          <div><h2>Choose Your Membership Plan</h2><p>Select the plan that best fits your career goals. You can upgrade anytime.</p></div>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="artist-membership-grid">
            {membershipPlans.map((plan) => (
              <label className={`artist-membership-card plan-${plan.name.toLowerCase()}${draft.membership === plan.name ? ' is-selected' : ''}`} key={plan.name}>
                {plan.recommended && <span className="artist-plan-ribbon">★ Recommended</span>}
                <input type="radio" name="membership" value={plan.name} checked={draft.membership === plan.name} onChange={() => updateDraft({ membership: plan.name })} />
                <span className="artist-plan-icon">{plan.icon}</span>
                <strong className="artist-plan-name">{plan.name}</strong>
                <span className="artist-plan-detail">{plan.detail}</span>
                <span className="artist-plan-price">{plan.price}<small> / {plan.term}</small></span>
                <span className="artist-plan-features">
                  {plan.features.map((feature) => <span key={feature}><FaCheck /> {feature}</span>)}
                </span>
                <span className="artist-plan-select">{draft.membership === plan.name ? <><FaCircleCheck /> Selected</> : 'Choose Plan'}</span>
              </label>
            ))}
          </div>
          <div className="artist-membership-benefits"><strong>Why choose a membership?</strong><span><FaStar /> More Visibility</span><span><FaClapperboard /> Genuine Casting Calls</span><span><FaUserGroup /> Direct Industry Connect</span><span><FaTrophy /> Grow Your Career</span></div>
          <FormActions previous="/join/portfolio" nextLabel="Save & Continue to Review" />
        </form>
      </div>
    </RegistrationFrame>
  )
}

function ReviewSubmitScreen() {
  const { draft, updateDraft } = useRegistration()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const category = talentCategories.find(({ slug }) => slug === draft.professional.category)
  const portfolioCount = draft.portfolio.photos.length + draft.portfolio.videos.length + (draft.portfolio.showreel ? 1 : 0)

  function submitForApproval(event) {
    event.preventDefault()
    if (!draft.reviewAccepted) {
      setError('Confirm the declaration to submit your profile for review.')
      return
    }
    if (!draft.basics.profilePhoto || !draft.professional.category || draft.portfolio.photos.length === 0) {
      setError('Complete your personal details, professional information and at least one portfolio photo before submitting.')
      return
    }
    updateDraft({ submitted: true })
    setError('')
    navigate('/join/success')
  }

  return (
    <RegistrationFrame currentStep={6} title="Review & Submit Your Profile" description="Review your details, portfolio and membership plan before final submission.">
      <div className="artist-registration-panel artist-review-panel">
        <div className="artist-panel-heading">
          <span><FaCircleCheck /></span>
          <div><h2>Review Your Details</h2><p>Please review all your information. You can go back and edit if needed.</p></div>
        </div>
        <section className="artist-review-card artist-review-account">
          <img src={draft.basics.profilePhoto?.preview || '/images/home/artist-avatar-1.png'} alt="" />
          <div><strong>{draft.basics.fullName || draft.account.fullName || 'Your name'}</strong><span>{draft.professional.role || 'Artist'} · {draft.basics.city || 'Location not set'}</span><small>{draft.account.email}</small></div>
          <Link to="/join/basic-details" aria-label="Edit basic details"><FaPenToSquare /></Link>
        </section>
        <section className="artist-review-section">
          <div className="artist-review-section-heading"><h3><FaUser /> Personal Details</h3><Link to="/join/basic-details"><FaPenToSquare /> Edit</Link></div>
          <dl><div><dt>Date of Birth</dt><dd>{draft.basics.dateOfBirth || 'Not provided'}</dd></div><div><dt>Gender</dt><dd>{draft.basics.gender || 'Not provided'}</dd></div><div><dt>City</dt><dd>{draft.basics.city || 'Not provided'}</dd></div><div><dt>Languages</dt><dd>{draft.basics.languages.join(', ') || 'Not provided'}</dd></div></dl>
        </section>
        <section className="artist-review-section">
          <div className="artist-review-section-heading"><h3><FaClapperboard /> Professional Information</h3><Link to="/join/professional-info"><FaPenToSquare /> Edit</Link></div>
          <dl><div><dt>Category</dt><dd>{category?.name || 'Not selected'}</dd></div><div><dt>Specialization</dt><dd>{draft.professional.subcategory || 'Not selected'}</dd></div><div><dt>Experience</dt><dd>{draft.professional.experience || 'Not provided'}</dd></div><div><dt>Skills</dt><dd>{draft.professional.skills.join(', ') || 'Not provided'}</dd></div></dl>
        </section>
        <section className="artist-review-section artist-review-portfolio">
          <div className="artist-review-section-heading"><h3><FaImage /> Portfolio Preview</h3><Link to="/join/portfolio"><FaPenToSquare /> Edit</Link></div>
          <div className="artist-review-thumbnail-row">
            {draft.portfolio.photos.slice(0, 5).map((photo) => <img src={photo.url} alt={photo.name} key={photo.id} />)}
            <span>{portfolioCount} media item{portfolioCount === 1 ? '' : 's'}</span>
          </div>
        </section>
        <section className="artist-review-section artist-review-membership">
          <div className="artist-review-section-heading"><h3><FaCrown /> Membership Plan</h3><Link to="/join/membership"><FaPenToSquare /> Edit</Link></div>
          <p><strong>{draft.membership} Plan</strong><span>{membershipPlans.find((plan) => plan.name === draft.membership)?.price} · {membershipPlans.find((plan) => plan.name === draft.membership)?.term}</span></p>
        </section>
        <form className="artist-review-submit" onSubmit={submitForApproval}>
          <label className="artist-terms-checkbox">
            <input type="checkbox" checked={draft.reviewAccepted} onChange={(event) => updateDraft({ reviewAccepted: event.target.checked })} />
            <span>I confirm that the information provided is accurate and agree to the <Link to="/terms">Terms &amp; Conditions</Link> and <Link to="/privacy">Privacy Policy</Link>.</span>
          </label>
          {error && <p className="artist-form-error" role="alert">{error}</p>}
          <FormActions previous="/join/membership" nextLabel="Submit for Approval" />
        </form>
      </div>
    </RegistrationFrame>
  )
}

function RegistrationSuccessScreen() {
  const { draft } = useRegistration()
  const plan = membershipPlans.find(({ name }) => name === draft.membership)
  if (!draft.submitted) {
    return (
      <div className="artist-registration-page artist-registration-success-page">
        <section className="artist-success-card">
          <FaCircleCheck />
          <h1>No profile submission found</h1>
          <p>Complete the review step before viewing the submission status.</p>
          <Link className="artist-continue-button" to="/join/review">Return to Review <FaArrowRight /></Link>
        </section>
      </div>
    )
  }
  return (
    <div className="artist-registration-page artist-registration-success-page">
      <section className="artist-registration-hero">
        <img src="/images/home/hero-talent-clean.png" alt="" />
        <div className="artist-registration-hero-shade" />
        <div className="artist-registration-container artist-registration-hero-content">
          <div>
            <p className="artist-registration-eyebrow"><span /> VIN CREATIONS · ARTIST NETWORK</p>
            <h1>Registration Submitted <em>Successfully!</em></h1>
            <p>Your artist profile has been received in this frontend preview and is awaiting admin review.</p>
          </div>
        </div>
      </section>
      <div className="artist-registration-container artist-success-content">
        <div className="artist-success-main">
          <FaCircleCheck className="artist-success-check" />
          <h2>Thank You, <em>{draft.basics.fullName || draft.account.fullName || 'Artist'}!</em></h2>
          <p>Your profile is ready for review in this preview.</p>
          <span className="artist-pending-badge"><FaCircleCheck /> Status: Pending Approval</span>
          <p className="artist-success-note">Our team will review your profile, portfolio and membership selection. Live submission and notifications will be connected during the backend phase.</p>
        </div>
        <aside className="artist-success-next">
          <h2>What Happens Next?</h2>
          {[
            ['Profile Submitted', 'Your profile details and documents are ready for review.'],
            ['Under Review', 'The team will verify your details and portfolio.'],
            ['Approval / Update', 'We will approve your profile or request changes.'],
            ['Go Live on Platform', 'Your profile can be discovered after approval.'],
          ].map(([heading, text], index) => (
            <div className="artist-success-timeline-item" key={heading}><span>{index === 0 ? <FaCheck /> : index + 1}</span><p><strong>{heading}</strong><small>{text}</small></p></div>
          ))}
        </aside>
        <section className="artist-submission-summary">
          <div><img src={draft.basics.profilePhoto?.preview || '/images/home/artist-avatar-1.png'} alt="" /><span><strong>{draft.basics.fullName || draft.account.fullName}</strong><small>{draft.professional.role || 'Artist'} · {draft.basics.city}</small></span></div>
          <div><FaCrown /><span><strong>{plan?.name} Plan</strong><small>{plan?.price} · {plan?.term}</small></span></div>
          <div><FaLocationDot /><span><strong>Submitted</strong><small>Today · Preview</small></span></div>
        </section>
        <div className="artist-success-actions">
          <Link className="artist-continue-button" to="/join/review"><FaUser /> View Submission Details</Link>
          <Link className="artist-back-button" to="/">Go to VIN Creations Home</Link>
        </div>
      </div>
    </div>
  )
}

export {
  ArtistRegistrationFlow,
  ArtistRegistrationScreen,
  BasicDetailsScreen,
  ProfessionalInfoScreen,
  PortfolioUploadScreen,
  MembershipPlansScreen,
  ReviewSubmitScreen,
  RegistrationSuccessScreen,
}
