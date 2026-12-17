import { createContext, useContext, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import {
  FaArrowRight,
  FaBell,
  FaBriefcase,
  FaCalendarDays,
  FaChartColumn,
  FaCheck,
  FaChevronDown,
  FaCircleCheck,
  FaClapperboard,
  FaCrown,
  FaEnvelope,
  FaEye,
  FaFilter,
  FaImage,
  FaLocationDot,
  FaMagnifyingGlass,
  FaPenToSquare,
  FaRegClock,
  FaStar,
  FaTrashCan,
  FaUpload,
  FaUser,
  FaUserGroup,
  FaVideo,
  FaXmark,
} from 'react-icons/fa6'
import './ArtistDashboard.css'

const DashboardContext = createContext(null)

const dashboardNav = [
  { label: 'Dashboard', path: '/artist/dashboard', icon: <FaChartColumn />, end: true },
  { label: 'My Profile', path: '/artist/profile', icon: <FaUser /> },
  { label: 'Portfolio', path: '/artist/portfolio', icon: <FaImage /> },
  { label: 'Membership', path: '/artist/membership', icon: <FaCrown /> },
  { label: 'Enquiries', path: '/artist/enquiries', icon: <FaEnvelope />, badge: 5 },
  { label: 'Casting Calls', path: '/artist/casting-calls', icon: <FaClapperboard />, badge: 12 },
  { label: 'My Applications', path: '/artist/applications', icon: <FaBriefcase /> },
  { label: 'Messages', path: '/artist/messages', icon: <FaEnvelope />, badge: 3 },
  { label: 'Notifications', path: '/artist/notifications', icon: <FaBell /> },
  { label: 'Analytics', path: '/artist/analytics', icon: <FaChartColumn /> },
  { label: 'Settings', path: '/artist/settings', icon: <FaFilter /> },
]

const mockEnquiries = [
  { id: 'enq-1', title: 'Feature Film – Lead Role', company: 'Sree Movies', date: 'Today', status: 'New', message: 'We are casting for a Telugu feature film shooting in Hyderabad. Please share your availability for an audition.' },
  { id: 'enq-2', title: 'Web Series – Male Lead', company: 'Vin Creations', date: 'Yesterday', status: 'In Discussion', message: 'Our production team would like to discuss a lead role in an upcoming streaming series.' },
  { id: 'enq-3', title: 'Brand Ad – TVC', company: 'Bright Ads', date: '12 Dec 2026', status: 'In Discussion', message: 'We are looking for a lead performer for a regional television campaign.' },
  { id: 'enq-4', title: 'Independent Film – Supporting Role', company: 'Lotus Pictures', date: '10 Dec 2026', status: 'Responded', message: 'The director would like to review your latest showreel for a supporting character.' },
  { id: 'enq-5', title: 'Music Video – Featured Performer', company: 'Blue Note Studio', date: '08 Dec 2026', status: 'Archived', message: 'We are looking for a featured performer for an upcoming music video.' },
]

const mockCastingCalls = [
  { id: 'cast-1', title: 'Telugu Feature Film – Hero', type: 'Feature Film', category: 'Actors', role: 'Lead Role (Hero)', city: 'Hyderabad', language: 'Telugu', deadline: '28 Dec 2026', company: 'Sree Movies', description: 'Seeking a confident male lead for an upcoming Telugu drama. Audition shortlisted artists in person.' },
  { id: 'cast-2', title: 'OTT Web Series – Lead Actor', type: 'Web Series', category: 'Actors', role: 'Male Lead', city: 'Mumbai', language: 'Telugu / Hindi', deadline: '02 Jan 2027', company: 'Vin Creations', description: 'A new streaming series is looking for a versatile performer with strong dialogue delivery.' },
  { id: 'cast-3', title: 'Brand Commercial – Male Lead', type: 'Advertisement', category: 'Actors', role: 'Commercial Lead', city: 'Hyderabad', language: 'Telugu / English', deadline: '22 Dec 2026', company: 'Bright Ads', description: 'A lifestyle campaign is casting a natural, energetic lead performer.' },
  { id: 'cast-4', title: 'Period Drama – Supporting Artist', type: 'Feature Film', category: 'Actors', role: 'Supporting Artist', city: 'Chennai', language: 'Tamil / Telugu', deadline: '06 Jan 2027', company: 'Lotus Pictures', description: 'Casting experienced supporting artists for an upcoming period drama.' },
  { id: 'cast-5', title: 'Music Video – Dancer', type: 'Music Video', category: 'Dancers', role: 'Featured Dancer', city: 'Bengaluru', language: 'Kannada / English', deadline: '30 Dec 2026', company: 'Blue Note Studio', description: 'Seeking expressive performers for a contemporary music video.' },
  { id: 'cast-6', title: 'Voice Artist – Animation Series', type: 'Animation', category: 'Actors', role: 'Voice Artist', city: 'Remote', language: 'Hindi / English', deadline: '05 Jan 2027', company: 'Studio Mango', description: 'Looking for character voices for a family-friendly animated series.' },
]

const mockApplications = [
  { id: 'app-1', title: 'Telugu Feature Film – Hero', company: 'Sree Movies', applied: '14 Dec 2026', status: 'Under Review' },
  { id: 'app-2', title: 'OTT Web Series – Lead Actor', company: 'Vin Creations', applied: '12 Dec 2026', status: 'Shortlisted' },
  { id: 'app-3', title: 'Brand Commercial – Male Lead', company: 'Bright Ads', applied: '10 Dec 2026', status: 'Audition Scheduled' },
]

const mockThreads = [
  { id: 'thread-1', name: 'Sree Movies', subject: 'Feature Film – Lead Role', unread: 2, messages: [{ from: 'Sree Movies', text: 'Hello! We have reviewed your artist profile and would like to invite you for an audition.', time: '10:24 AM' }, { from: 'You', text: 'Thank you for reaching out. I am available this week and would be happy to attend.', time: '10:38 AM' }, { from: 'Sree Movies', text: 'Wonderful. We will share the audition schedule shortly.', time: '11:02 AM' }] },
  { id: 'thread-2', name: 'Vin Creations', subject: 'Web Series – Male Lead', unread: 1, messages: [{ from: 'Vin Creations', text: 'The production team is reviewing your showreel.', time: 'Yesterday' }] },
  { id: 'thread-3', name: 'Bright Ads', subject: 'Brand Ad – TVC', unread: 0, messages: [{ from: 'Bright Ads', text: 'Thank you for your interest. The casting call is still open.', time: '12 Dec' }] },
]

const mockNotifications = [
  { id: 'note-1', type: 'enquiry', title: 'New enquiry from Sree Movies', detail: 'Feature Film – Lead Role · 24 minutes ago', read: false },
  { id: 'note-2', type: 'casting', title: 'A casting call matches your profile', detail: 'OTT Web Series – Lead Actor · 3 hours ago', read: false },
  { id: 'note-3', type: 'application', title: 'Your application was shortlisted', detail: 'Web Series – Male Lead · Yesterday', read: false },
  { id: 'note-4', type: 'profile', title: 'Your profile received 48 new views', detail: 'Profile analytics · 1 day ago', read: true },
  { id: 'note-5', type: 'membership', title: 'Your Premium plan is active', detail: 'Membership · 3 days ago', read: true },
]

function useDashboard() {
  const context = useContext(DashboardContext)
  if (!context) throw new Error('Artist dashboard screens must be rendered inside ArtistDashboardLayout.')
  return context
}

function ArtistDashboardLayout() {
  const [artist, setArtist] = useState({
    name: 'Arjun Varma',
    role: 'Actor (Hero)',
    city: 'Hyderabad, Telangana',
    about: 'A versatile actor with 10+ years of experience in Telugu and pan-Indian films. Passionate about performance, strong in emotional and action roles, and always eager to take up challenging characters.',
    email: 'arjun.varma@example.com',
    phone: '+91 98765 43210',
    gender: 'Male',
    languages: ['Telugu', 'Hindi', 'English'],
    category: 'Actors',
    subcategory: 'Hero',
    experience: '10+ Years',
    skills: ['Acting', 'Dialogue Delivery', 'Dancing', 'Action', 'Stunts'],
  })
  const [membership, setMembership] = useState({ plan: 'Premium', validTill: '14 Jun 2027', status: 'Active' })
  const [portfolio, setPortfolio] = useState([
    { id: 'photo-1', name: 'Hero Look', type: 'Photo', url: '/images/home/artist-avatar-1.png' },
    { id: 'photo-2', name: 'Portrait', type: 'Photo', url: '/images/home/artist-avatar-2.png' },
    { id: 'photo-3', name: 'On Set', type: 'Photo', url: '/images/home/artist-avatar-3.png' },
    { id: 'video-1', name: 'Acting Showreel', type: 'Video', url: '' },
  ])
  const [enquiries, setEnquiries] = useState(mockEnquiries)
  const [applications, setApplications] = useState(mockApplications)
  const [appliedIds, setAppliedIds] = useState(['cast-1', 'cast-2', 'cast-3'])
  const [threads, setThreads] = useState(mockThreads)
  const [selectedThread, setSelectedThread] = useState(mockThreads[0].id)
  const [notifications, setNotifications] = useState(mockNotifications)
  const [toast, setToast] = useState('')

  function showToast(message) {
    setToast(message)
    window.setTimeout(() => setToast(''), 2800)
  }

  return (
    <DashboardContext.Provider value={{
      artist, setArtist, membership, setMembership, portfolio, setPortfolio,
      enquiries, setEnquiries, applications, setApplications, appliedIds,
      setAppliedIds, threads, setThreads, selectedThread, setSelectedThread,
      notifications, setNotifications, showToast,
    }}>
      <div className="artist-dashboard-shell">
        <aside className="artist-dashboard-sidebar">
          <div className="dashboard-artist-identity">
            <img src="/images/home/artist-avatar-1.png" alt="" />
            <strong>{artist.name} <FaCircleCheck aria-label="Verified artist" /></strong>
            <span>{artist.role}</span>
          </div>
          <nav aria-label="Artist dashboard navigation">
            {dashboardNav.map((item) => (
              <NavLink
                to={item.path}
                end={item.end}
                className={({ isActive }) => `dashboard-nav-link${isActive ? ' is-active' : ''}`}
                key={item.label}
              >
                {item.icon}<span>{item.label}</span>{item.badge && <small>{item.badge}</small>}
              </NavLink>
            ))}
            <Link to="/contact" className="dashboard-nav-link"><FaCircleCheck /><span>Help &amp; Support</span></Link>
          </nav>
          <div className="dashboard-membership-mini"><FaCrown /><span><strong>{membership.plan} Plan</strong><small>Valid till {membership.validTill}</small></span><Link to="/artist/membership" aria-label="Manage membership"><FaArrowRight /></Link></div>
          <Link className="dashboard-logout" to="/login">Log out</Link>
        </aside>
        <main className="artist-dashboard-main">
          <Outlet />
        </main>
        {toast && <div className="artist-dashboard-toast" role="status"><FaCircleCheck />{toast}</div>}
      </div>
    </DashboardContext.Provider>
  )
}

function DashboardPageHeader({ eyebrow, title, description, action, to, children }) {
  return (
    <header className="artist-dashboard-page-header">
      <div>
        <p>{eyebrow || 'ARTIST WORKSPACE'}</p>
        <h1>{title}</h1>
        <span>{description}</span>
      </div>
      <div className="artist-dashboard-header-actions">
        {children}
        {action && <Link className="dashboard-gold-button" to={to}>{action}<FaArrowRight /></Link>}
      </div>
    </header>
  )
}

function DashboardSection({ title, icon, to, children, className = '' }) {
  return (
    <section className={`dashboard-panel${className ? ` ${className}` : ''}`}>
      <div className="dashboard-panel-heading">
        <h2>{icon}{title}</h2>
        {to && <Link to={to}>View all <FaArrowRight /></Link>}
      </div>
      {children}
    </section>
  )
}

function StatusBadge({ children }) {
  return <span className={`dashboard-status-badge status-${children.toLowerCase().replace(/[^a-z]+/g, '-')}`}>{children}</span>
}

function DashboardOverviewScreen() {
  const { artist, enquiries, applications, membership, appliedIds, showToast } = useDashboard()
  const stats = [
    { label: 'New Enquiries', value: enquiries.filter((item) => item.status === 'New').length, icon: <FaEnvelope />, tone: 'purple', to: '/artist/enquiries' },
    { label: 'Casting Calls', value: 12, icon: <FaClapperboard />, tone: 'blue', to: '/artist/casting-calls' },
    { label: 'Applications Sent', value: applications.length, icon: <FaArrowRight />, tone: 'green', to: '/artist/applications' },
    { label: 'Profile Views', value: '2,480', icon: <FaEye />, tone: 'gold', to: '/artist/analytics' },
    { label: 'Profile Followers', value: '120', icon: <FaUserGroup />, tone: 'pink', to: '/artist/analytics' },
  ]
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>Artist <em>Dashboard</em></>} description="Manage your profile, portfolio, enquiries and casting opportunities in one place." action="Edit Profile" to="/artist/edit-profile" />
      <section className="dashboard-profile-banner">
        <img src="/images/home/artist-avatar-1.png" alt="" />
        <div className="dashboard-profile-identity">
          <h2>{artist.name} <FaCircleCheck /></h2>
          <p>{artist.role} <span>·</span> <FaLocationDot /> {artist.city}</p>
          <Link to="/artist/profile">View profile <FaArrowRight /></Link>
        </div>
        <div className="dashboard-profile-status"><span><FaRegClock /> Profile Status</span><StatusBadge>Pending Approval</StatusBadge><small>Your profile is under review. You’ll be notified once it is approved.</small></div>
        <div className="dashboard-profile-membership"><span><FaCrown /> Membership</span><strong>{membership.plan} Plan</strong><small>Valid till: {membership.validTill}</small><Link to="/artist/membership">Manage Membership</Link></div>
      </section>
      <div className="dashboard-stats-grid">
        {stats.map((stat) => (
          <Link className={`dashboard-stat-card tone-${stat.tone}`} to={stat.to} key={stat.label}>
            <span>{stat.icon}</span><strong>{stat.value}</strong><small>{stat.label}</small>
          </Link>
        ))}
      </div>
      <div className="dashboard-overview-grid">
        <DashboardSection title="Recent Enquiries" icon={<FaEnvelope />} to="/artist/enquiries">
          <div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Project / Requirement</th><th>From</th><th>Date</th><th>Status</th></tr></thead><tbody>
            {enquiries.slice(0, 3).map((item) => <tr key={item.id}><td>{item.title}</td><td>{item.company}</td><td>{item.date}</td><td><StatusBadge>{item.status}</StatusBadge></td></tr>)}
          </tbody></table></div>
        </DashboardSection>
        <DashboardSection title="Profile Completion" icon={<FaCircleCheck />}>
          <div className="dashboard-completion-score"><strong>92%</strong><span>Almost there — complete your profile</span></div>
          <div className="dashboard-progress-track"><span style={{ width: '92%' }} /></div>
          <ul className="dashboard-completion-list">{['Basic Details', 'Professional Info', 'Portfolio (Photos & Videos)', 'Membership'].map((item) => <li key={item}><FaCheck />{item}<span>Complete</span></li>)}<li className="is-pending"><FaRegClock />Verification<span>Pending</span></li></ul>
        </DashboardSection>
        <DashboardSection title="Casting Calls for You" icon={<FaClapperboard />} to="/artist/casting-calls" className="dashboard-calls-overview">
          {mockCastingCalls.slice(0, 3).map((call) => (
            <div className="dashboard-call-row" key={call.id}>
              <img src="/images/home/talent-actor.png" alt="" />
              <span><strong>{call.title}</strong><small>{call.type} · {call.language} · {call.city}</small></span>
              <StatusBadge>Open</StatusBadge>
              <button type="button" disabled={appliedIds.includes(call.id)} onClick={() => showToast(`Application started for ${call.title}`)}>{appliedIds.includes(call.id) ? 'Applied' : 'Apply Now'}</button>
            </div>
          ))}
        </DashboardSection>
        <DashboardSection title="Quick Actions" icon={<FaStar />} className="dashboard-quick-actions">
          <div>{[
            ['Edit Profile', <FaPenToSquare key="edit" />, '/artist/edit-profile'],
            ['Upload Portfolio', <FaImage key="portfolio" />, '/artist/portfolio'],
            ['Apply for Casting Calls', <FaClapperboard key="casting" />, '/artist/casting-calls'],
            ['View Enquiries', <FaEnvelope key="enquiries" />, '/artist/enquiries'],
            ['Messages', <FaEnvelope key="messages" />, '/artist/messages'],
            ['Profile Analytics', <FaChartColumn key="analytics" />, '/artist/analytics'],
          ].map(([label, icon, to]) => <Link to={to} key={label}>{icon}<span>{label}</span></Link>)}</div>
        </DashboardSection>
      </div>
    </div>
  )
}

function ArtistProfileScreen() {
  const { artist, membership, portfolio, applications } = useDashboard()
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>My <em>Profile</em></>} description="View your artist profile and keep your professional information up to date." action="Edit Profile" to="/artist/edit-profile" />
      <section className="dashboard-profile-banner dashboard-profile-banner-large">
        <img src="/images/home/artist-avatar-1.png" alt="" />
        <div className="dashboard-profile-identity"><h2>{artist.name} <FaCircleCheck /></h2><p>{artist.role} <span>·</span><FaLocationDot /> {artist.city}</p><p className="dashboard-profile-about">{artist.about}</p><Link to="/celebrities/actors/arjun-varma">Public Profile Preview <FaArrowRight /></Link></div>
        <div className="dashboard-profile-status"><span><FaRegClock /> Profile Status</span><StatusBadge>Pending Approval</StatusBadge><small>Public visibility begins after admin approval.</small></div>
        <div className="dashboard-profile-membership"><span><FaCrown /> Membership</span><strong>{membership.plan} Plan</strong><small>Valid till: {membership.validTill}</small><Link to="/artist/membership">Manage Membership</Link></div>
      </section>
      <div className="dashboard-overview-grid profile-detail-grid">
        <DashboardSection title="Personal Details" icon={<FaUser />}><dl className="dashboard-details-list"><div><dt>Full Name</dt><dd>{artist.name}</dd></div><div><dt>Email Address</dt><dd>{artist.email}</dd></div><div><dt>Mobile</dt><dd>{artist.phone}</dd></div><div><dt>Gender</dt><dd>{artist.gender}</dd></div><div><dt>Languages</dt><dd>{artist.languages.join(', ')}</dd></div><div><dt>Location</dt><dd>{artist.city}</dd></div></dl></DashboardSection>
        <DashboardSection title="Professional Details" icon={<FaClapperboard />}><dl className="dashboard-details-list"><div><dt>Main Category</dt><dd>{artist.category}</dd></div><div><dt>Subcategory</dt><dd>{artist.subcategory}</dd></div><div><dt>Profession / Role</dt><dd>{artist.role}</dd></div><div><dt>Experience</dt><dd>{artist.experience}</dd></div><div><dt>Skills</dt><dd>{artist.skills.join(', ')}</dd></div></dl></DashboardSection>
        <DashboardSection title={`Portfolio (${portfolio.length})`} icon={<FaImage />} to="/artist/portfolio"><div className="dashboard-portfolio-thumbs">{portfolio.slice(0, 4).map((item) => item.type === 'Photo' ? <img src={item.url} alt={item.name} key={item.id} /> : <span key={item.id}><FaVideo />{item.name}</span>)}</div></DashboardSection>
        <DashboardSection title="Recent Activity" icon={<FaCalendarDays />} to="/artist/applications"><ul className="dashboard-activity-list"><li><FaCircleCheck />Your profile is pending admin approval<span>Today</span></li><li><FaClapperboard />{applications.length} casting applications submitted<span>This month</span></li><li><FaEye />Your profile is receiving views<span>Recently</span></li></ul></DashboardSection>
      </div>
    </div>
  )
}

function ArtistEditProfileScreen() {
  const { artist, setArtist, showToast } = useDashboard()
  const [form, setForm] = useState(artist)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  function submit(event) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    if (form.languages.length === 0 || form.skills.length === 0) {
      setError('Select at least one language and one professional skill.')
      return
    }
    setArtist(form)
    setError('')
    setSaved(true)
    showToast('Profile changes saved in this preview.')
  }
  function toggleList(field, value) {
    setForm((current) => ({ ...current, [field]: current[field].includes(value) ? current[field].filter((item) => item !== value) : [...current[field], value] }))
  }
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>Edit <em>Profile</em></>} description="Update the details casting teams use to discover you." />
      <form className="dashboard-panel dashboard-edit-form" onSubmit={submit}>
        <h2><FaUser /> Personal Information</h2>
        <div className="dashboard-edit-grid">
          <label>Full Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label>
          <label>Email Address<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label>
          <label>Mobile Number<input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} required /></label>
          <label>Gender<select value={form.gender} onChange={(event) => setForm({ ...form, gender: event.target.value })}><option>Male</option><option>Female</option><option>Non-binary</option><option>Prefer not to say</option></select></label>
          <label>Location<input value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} required /></label>
          <label>About Me<textarea rows="4" maxLength="500" value={form.about} onChange={(event) => setForm({ ...form, about: event.target.value })} required /></label>
        </div>
        <h2><FaClapperboard /> Professional Information</h2>
        <div className="dashboard-edit-grid">
          <label>Category<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{['Actors', 'Singers', 'Dancers', 'Directors', 'Writers', 'Producers', 'Music', 'Technical Team'].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Subcategory<input value={form.subcategory} onChange={(event) => setForm({ ...form, subcategory: event.target.value })} required /></label>
          <label>Profession / Role<input value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} required /></label>
          <label>Experience<select value={form.experience} onChange={(event) => setForm({ ...form, experience: event.target.value })}>{['Less than 1 year', '1–2 Years', '3–5 Years', '6–10 Years', '10+ Years'].map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
        <div className="dashboard-checklist-field"><strong>Languages</strong><div>{['Telugu', 'Hindi', 'English', 'Tamil', 'Kannada', 'Bengali'].map((item) => <label key={item}><input type="checkbox" checked={form.languages.includes(item)} onChange={() => toggleList('languages', item)} />{item}</label>)}</div></div>
        <div className="dashboard-checklist-field"><strong>Skills</strong><div>{['Acting', 'Dialogue Delivery', 'Dancing', 'Action', 'Martial Arts', 'Singing', 'Voice Over', 'Hosting', 'Stunts'].map((item) => <label key={item}><input type="checkbox" checked={form.skills.includes(item)} onChange={() => toggleList('skills', item)} />{item}</label>)}</div></div>
        {error && <p className="dashboard-error" role="alert">{error}</p>}
        {saved && <p className="dashboard-saved" role="status"><FaCheck /> Changes saved locally.</p>}
        <button className="dashboard-gold-button" type="submit">Save Profile Changes <FaArrowRight /></button>
      </form>
    </div>
  )
}

function ArtistPortfolioScreen() {
  const { portfolio, setPortfolio, showToast } = useDashboard()
  const [filter, setFilter] = useState('All')
  const [error, setError] = useState('')
  const filtered = portfolio.filter((item) => filter === 'All' || item.type === filter)
  function addFiles(event) {
    const files = Array.from(event.currentTarget.files ?? [])
    event.currentTarget.value = ''
    if (!files.length) return
    const next = []
    for (const file of files) {
      const photo = file.type.startsWith('image/')
      const video = file.type.startsWith('video/')
      if ((!photo && !video) || file.size > (photo ? 10 : 200) * 1024 * 1024) {
        setError(`${file.name}: select an image up to 10 MB or video up to 200 MB.`)
        return
      }
      next.push({ id: `${file.name}-${file.lastModified}`, name: file.name, type: photo ? 'Photo' : 'Video', url: URL.createObjectURL(file) })
    }
    setPortfolio((current) => [...current, ...next])
    setError('')
    showToast(`${next.length} portfolio item${next.length === 1 ? '' : 's'} added.`)
  }
  function removeItem(item) {
    if (item.url.startsWith('blob:')) URL.revokeObjectURL(item.url)
    setPortfolio((current) => current.filter(({ id }) => id !== item.id))
  }
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>My <em>Portfolio</em></>} description="Showcase your best work to casting directors and production teams." />
      <section className="dashboard-panel">
        <div className="dashboard-portfolio-toolbar"><div><button className={filter === 'All' ? 'is-active' : ''} onClick={() => setFilter('All')} type="button">All ({portfolio.length})</button><button className={filter === 'Photo' ? 'is-active' : ''} onClick={() => setFilter('Photo')} type="button">Photos ({portfolio.filter(({ type }) => type === 'Photo').length})</button><button className={filter === 'Video' ? 'is-active' : ''} onClick={() => setFilter('Video')} type="button">Videos ({portfolio.filter(({ type }) => type === 'Video').length})</button></div><label className="dashboard-gold-button"><FaUpload /> Add Media<input type="file" accept="image/*,video/mp4,video/quicktime" multiple onChange={addFiles} /></label></div>
        {error && <p className="dashboard-error" role="alert">{error}</p>}
        <div className="dashboard-portfolio-grid">{filtered.map((item) => (
          <article className="dashboard-portfolio-item" key={item.id}>
            {item.type === 'Photo' ? <img src={item.url} alt={item.name} /> : <div className="dashboard-video-placeholder"><FaVideo /><span>Video</span></div>}
            <div><span><strong>{item.name}</strong><small>{item.type} · {item.type === 'Photo' ? 'Portfolio image' : 'Showreel / video'}</small></span><button type="button" aria-label={`Remove ${item.name}`} onClick={() => removeItem(item)}><FaTrashCan /></button></div>
          </article>
        ))}{filtered.length === 0 && <p className="dashboard-empty-state">No {filter.toLowerCase()} items yet.</p>}</div>
        <div className="dashboard-upload-guidelines"><FaCircleCheck /><span>Use clear, high-quality files. Photos up to 10 MB; videos up to 200 MB. Files stay in this local preview.</span></div>
      </section>
    </div>
  )
}

function ArtistMembershipScreen() {
  const { membership, setMembership, showToast } = useDashboard()
  const [selected, setSelected] = useState(membership.plan)
  const plans = [
    { name: 'Free', price: '₹0', duration: 'Lifetime', features: ['Artist profile', '5 photos', 'Basic enquiries'] },
    { name: 'Basic', price: '₹999', duration: '3 Months', features: ['20 photos', 'Casting applications', 'Higher visibility'] },
    { name: 'Premium', price: '₹2,999', duration: '6 Months', features: ['Unlimited portfolio', 'Featured category listing', 'Profile analytics'] },
    { name: 'Featured', price: '₹4,999', duration: '12 Months', features: ['Top placement', 'Priority enquiries', 'Dedicated support'] },
  ]
  function activate() {
    const plan = plans.find(({ name }) => name === selected)
    setMembership({ plan: plan.name, validTill: plan.name === 'Free' ? 'Lifetime' : '14 Jun 2027', status: 'Active' })
    showToast(`${plan.name} membership selected in this preview.`)
  }
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>Membership <em>Management</em></>} description="Manage your plan and visibility benefits." />
      <section className="dashboard-membership-current"><FaCrown /><span><small>CURRENT PLAN</small><strong>{membership.plan}</strong></span><span><small>STATUS</small><StatusBadge>{membership.status}</StatusBadge></span><span><small>VALID UNTIL</small><strong>{membership.validTill}</strong></span></section>
      <div className="dashboard-membership-grid">{plans.map((plan) => (
        <button type="button" className={`dashboard-membership-plan${selected === plan.name ? ' is-selected' : ''}`} key={plan.name} onClick={() => setSelected(plan.name)}>
          <FaCrown /><strong>{plan.name}</strong><span>{plan.price} <small>/ {plan.duration}</small></span><ul>{plan.features.map((feature) => <li key={feature}><FaCheck />{feature}</li>)}</ul><i>{selected === plan.name ? 'Selected' : 'Choose plan'}</i>
        </button>
      ))}</div>
      <div className="dashboard-membership-action"><p>Plan selection is a frontend preview. Payments will be connected after backend implementation.</p><button className="dashboard-gold-button" type="button" disabled={selected === membership.plan} onClick={activate}>{selected === membership.plan ? 'Current Plan' : `Choose ${selected}`} <FaArrowRight /></button></div>
      <DashboardSection title="Payment History" icon={<FaCrown />}><div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Transaction</th><th>Plan</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody><tr><td>VC-2026-0184</td><td>Premium · 6 Months</td><td>14 Dec 2026</td><td>₹2,999</td><td><StatusBadge>Paid</StatusBadge></td></tr><tr><td>VC-2026-0112</td><td>Basic · 3 Months</td><td>14 Jun 2026</td><td>₹999</td><td><StatusBadge>Paid</StatusBadge></td></tr></tbody></table></div></DashboardSection>
    </div>
  )
}

function ArtistEnquiriesScreen() {
  const { enquiries, setEnquiries } = useDashboard()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [selected, setSelected] = useState(null)
  const filtered = enquiries.filter((item) => (status === 'All' || item.status === status) && `${item.title} ${item.company}`.toLowerCase().includes(query.toLowerCase()))
  function updateStatus(id, nextStatus) {
    setEnquiries((current) => current.map((item) => item.id === id ? { ...item, status: nextStatus } : item))
    setSelected((current) => current ? { ...current, status: nextStatus } : current)
  }
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>My <em>Enquiries</em></>} description="Manage opportunities and messages sent directly to your profile." />
      <section className="dashboard-panel">
        <div className="dashboard-list-toolbar"><label className="dashboard-search"><FaMagnifyingGlass /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search enquiries..." /></label><label className="dashboard-filter"><FaFilter /><select value={status} onChange={(event) => setStatus(event.target.value)}><option>All</option>{['New', 'In Discussion', 'Responded', 'Archived'].map((item) => <option key={item}>{item}</option>)}</select><FaChevronDown /></label><span>{filtered.length} enquiries</span></div>
        <div className="dashboard-table-wrap"><table className="dashboard-table dashboard-interactive-table"><thead><tr><th>Project / Requirement</th><th>From</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.id}><td><strong>{item.title}</strong></td><td>{item.company}</td><td>{item.date}</td><td><StatusBadge>{item.status}</StatusBadge></td><td><button className="dashboard-text-button" type="button" onClick={() => setSelected(item)}>View details</button></td></tr>)}</tbody></table>{filtered.length === 0 && <p className="dashboard-empty-state">No enquiries match your filters.</p>}</div>
      </section>
      {selected && <div className="dashboard-modal-backdrop" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setSelected(null) }}><section className="dashboard-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-dialog-title"><button type="button" className="dashboard-modal-close" aria-label="Close enquiry details" onClick={() => setSelected(null)}><FaXmark /></button><p>ARTIST ENQUIRY</p><h2 id="enquiry-dialog-title">{selected.title}</h2><span className="dashboard-modal-company">{selected.company} · {selected.date}</span><StatusBadge>{selected.status}</StatusBadge><p className="dashboard-modal-message">{selected.message}</p><div className="dashboard-modal-actions"><button type="button" onClick={() => updateStatus(selected.id, 'Responded')}>Mark Responded</button><button type="button" onClick={() => updateStatus(selected.id, 'Archived')}>Archive</button><Link to="/artist/messages">Open Messages <FaArrowRight /></Link></div></section></div>}
    </div>
  )
}

function ArtistCastingCallsScreen() {
  const { appliedIds, setAppliedIds, showToast } = useDashboard()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All Categories')
  const [selected, setSelected] = useState(null)
  const filtered = mockCastingCalls.filter((call) => (
    (category === 'All Categories' || call.category === category)
    && `${call.title} ${call.company} ${call.city} ${call.language}`.toLowerCase().includes(query.toLowerCase())
  ))
  function apply(call) {
    if (appliedIds.includes(call.id)) return
    setAppliedIds((current) => [...current, call.id])
    showToast(`Application submitted for ${call.title}. Booking is not automatic.`)
  }
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>Casting Calls <em>for You</em></>} description="Find productions looking for your experience and skills." />
      <section className="dashboard-panel">
        <div className="dashboard-list-toolbar"><label className="dashboard-search"><FaMagnifyingGlass /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search casting calls..." /></label><label className="dashboard-filter"><FaFilter /><select value={category} onChange={(event) => setCategory(event.target.value)}><option>All Categories</option><option>Actors</option><option>Dancers</option></select><FaChevronDown /></label><span>{filtered.length} opportunities</span></div>
        <div className="dashboard-casting-grid">{filtered.map((call) => {
          const applied = appliedIds.includes(call.id)
          return <article className="dashboard-casting-card" key={call.id}><img src="/images/home/talent-actor.png" alt="" /><div className="dashboard-casting-card-content"><div className="dashboard-casting-card-top"><StatusBadge>Open</StatusBadge><small><FaRegClock /> Deadline {call.deadline}</small></div><h2>{call.title}</h2><p>{call.company} <span>·</span> {call.type}</p><div className="dashboard-casting-tags"><span>{call.category}</span><span>{call.language}</span><span><FaLocationDot />{call.city}</span></div><div className="dashboard-casting-actions"><button type="button" onClick={() => setSelected(call)}>View Details</button><button className="dashboard-gold-button" type="button" disabled={applied} onClick={() => apply(call)}>{applied ? 'Applied' : 'Apply Now'} <FaArrowRight /></button></div></div></article>
        })}</div>
      </section>
      {selected && <div className="dashboard-modal-backdrop" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setSelected(null) }}><section className="dashboard-modal" role="dialog" aria-modal="true" aria-labelledby="casting-dialog-title"><button type="button" className="dashboard-modal-close" aria-label="Close casting call details" onClick={() => setSelected(null)}><FaXmark /></button><p>CASTING OPPORTUNITY · {selected.type}</p><h2 id="casting-dialog-title">{selected.title}</h2><span className="dashboard-modal-company">{selected.company} · {selected.city} · Deadline {selected.deadline}</span><p className="dashboard-modal-message">{selected.description}</p><div className="dashboard-modal-actions"><button className="dashboard-gold-button" type="button" disabled={appliedIds.includes(selected.id)} onClick={() => apply(selected)}>{appliedIds.includes(selected.id) ? 'Already Applied' : 'Submit Application'} <FaArrowRight /></button></div><small className="dashboard-application-note">Submitting an application does not mean you are booked. Booking must be confirmed separately.</small></section></div>}
    </div>
  )
}

function ArtistApplicationsScreen() {
  const { applications, setApplications, showToast } = useDashboard()
  const [status, setStatus] = useState('All')
  const filtered = applications.filter((app) => status === 'All' || app.status === status)
  function withdraw(app) {
    setApplications((current) => current.filter(({ id }) => id !== app.id))
    showToast(`Application withdrawn from ${app.title}.`)
  }
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>My <em>Applications</em></>} description="Track application progress. Applying does not guarantee selection or booking." />
      <section className="dashboard-panel">
        <div className="dashboard-list-toolbar"><label className="dashboard-filter"><FaFilter /><select value={status} onChange={(event) => setStatus(event.target.value)}><option>All</option><option>Under Review</option><option>Shortlisted</option><option>Audition Scheduled</option></select><FaChevronDown /></label><span>{filtered.length} applications</span></div>
        <div className="dashboard-table-wrap"><table className="dashboard-table dashboard-interactive-table"><thead><tr><th>Project</th><th>Production Team</th><th>Applied On</th><th>Status</th><th>Action</th></tr></thead><tbody>{filtered.map((app) => <tr key={app.id}><td><strong>{app.title}</strong></td><td>{app.company}</td><td>{app.applied}</td><td><StatusBadge>{app.status}</StatusBadge></td><td><button className="dashboard-text-button" type="button" onClick={() => withdraw(app)}>Withdraw</button></td></tr>)}</tbody></table>{filtered.length === 0 && <p className="dashboard-empty-state">No applications in this status.</p>}</div>
      </section>
    </div>
  )
}

function ArtistMessagesScreen() {
  const { threads, setThreads, selectedThread, setSelectedThread } = useDashboard()
  const [message, setMessage] = useState('')
  const activeThread = threads.find(({ id }) => id === selectedThread) ?? threads[0]
  function sendMessage(event) {
    event.preventDefault()
    if (!message.trim()) return
    setThreads((current) => current.map((thread) => thread.id === activeThread.id ? { ...thread, messages: [...thread.messages, { from: 'You', text: message.trim(), time: 'Just now' }] } : thread))
    setMessage('')
  }
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>Messages <em>&amp; Conversations</em></>} description="Communicate with production teams about active projects." />
      <section className="dashboard-messages-panel">
        <aside className="dashboard-thread-list"><label className="dashboard-search"><FaMagnifyingGlass /><input placeholder="Search messages..." /></label>{threads.map((thread) => <button type="button" className={activeThread?.id === thread.id ? 'is-active' : ''} key={thread.id} onClick={() => setSelectedThread(thread.id)}><span className="dashboard-thread-avatar">{thread.name.slice(0, 1)}</span><span><strong>{thread.name}</strong><small>{thread.subject}</small><small>{thread.messages.at(-1)?.text}</small></span>{thread.unread > 0 && <i>{thread.unread}</i>}</button>)}</aside>
        {activeThread ? <div className="dashboard-conversation"><header><span className="dashboard-thread-avatar">{activeThread.name.slice(0, 1)}</span><span><strong>{activeThread.name}</strong><small>{activeThread.subject}</small></span><StatusBadge>Active</StatusBadge></header><div className="dashboard-message-list">{activeThread.messages.map((item, index) => <div className={`dashboard-message-bubble${item.from === 'You' ? ' is-mine' : ''}`} key={`${item.time}-${index}`}><small>{item.from}</small><p>{item.text}</p><time>{item.time}</time></div>)}</div><form className="dashboard-message-compose" onSubmit={sendMessage}><input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write a message..." aria-label="Write a message" /><button className="dashboard-gold-button" type="submit" disabled={!message.trim()}>Send <FaArrowRight /></button></form></div> : <div className="dashboard-empty-state">Select a conversation to view messages.</div>}
      </section>
      <p className="dashboard-private-contact-note">Keep communication and private contact details within the platform.</p>
    </div>
  )
}

function ArtistNotificationsScreen() {
  const { notifications, setNotifications } = useDashboard()
  const [filter, setFilter] = useState('All')
  const visible = notifications.filter((item) => filter === 'All' || (filter === 'Unread' ? !item.read : item.type === filter.toLowerCase()))
  function markRead(id) {
    setNotifications((current) => current.map((item) => item.id === id ? { ...item, read: true } : item))
  }
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>Your <em>Notifications</em></>} description="Stay up to date with enquiries, applications and profile activity." />
      <section className="dashboard-panel">
        <div className="dashboard-portfolio-toolbar"><div>{['All', 'Unread', 'Enquiry', 'Casting', 'Application'].map((item) => <button type="button" className={filter === item ? 'is-active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div><button className="dashboard-text-button" type="button" onClick={() => setNotifications((current) => current.map((item) => ({ ...item, read: true })))}>Mark all as read</button></div>
        <div className="dashboard-notification-list">{visible.map((item) => <article className={`dashboard-notification${item.read ? '' : ' is-unread'}`} key={item.id}><span>{item.type === 'enquiry' ? <FaEnvelope /> : item.type === 'casting' ? <FaClapperboard /> : item.type === 'application' ? <FaBriefcase /> : item.type === 'membership' ? <FaCrown /> : <FaEye />}</span><div><strong>{item.title}</strong><p>{item.detail}</p></div>{!item.read && <button type="button" onClick={() => markRead(item.id)}>Mark read</button>}</article>)}</div>
        {visible.length === 0 && <p className="dashboard-empty-state">No notifications to display.</p>}
      </section>
    </div>
  )
}

function ArtistAnalyticsScreen() {
  const [period, setPeriod] = useState('Last 30 Days')
  const metrics = [{ label: 'Profile Views', value: '2,480', change: '+36%', icon: <FaEye />, color: 'gold' }, { label: 'Profile Followers', value: '120', change: '+28%', icon: <FaUserGroup />, color: 'blue' }, { label: 'Enquiries', value: '5', change: '+42%', icon: <FaEnvelope />, color: 'pink' }, { label: 'Casting Applications', value: '12', change: '+20%', icon: <FaClapperboard />, color: 'green' }, { label: 'Shortlisted', value: '6', change: '+50%', icon: <FaStar />, color: 'purple' }, { label: 'Selected / Booked', value: '3', change: '+100%', icon: <FaCrown />, color: 'gold' }]
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>Profile <em>Analytics</em></>} description="Track your profile performance, reach, engagement and opportunities.">
        <label className="dashboard-filter"><FaCalendarDays /><select value={period} onChange={(event) => setPeriod(event.target.value)}><option>Last 7 Days</option><option>Last 30 Days</option><option>Last 90 Days</option><option>This Year</option></select><FaChevronDown /></label>
      </DashboardPageHeader>
      <div className="dashboard-analytics-metrics">{metrics.map((metric) => <article className={`dashboard-analytics-card analytics-${metric.color}`} key={metric.label}><span>{metric.icon}</span><strong>{metric.value}</strong><small>{metric.label}</small><b>↑ {metric.change}</b></article>)}</div>
      <div className="dashboard-analytics-grid">
        <DashboardSection title={`Profile Views Trend · ${period}`} icon={<FaChartColumn />}><div className="dashboard-chart" role="img" aria-label="Profile views rising over the last 30 days"><div className="dashboard-chart-y"><span>2,500</span><span>2,000</span><span>1,500</span><span>1,000</span><span>500</span><span>0</span></div><div className="dashboard-chart-bars">{[22, 38, 31, 48, 69, 54, 75, 63, 94, 72, 83].map((height, index) => <span key={index} style={{ height: `${height}%` }} title={`${height * 24} profile views`} />)}</div><div className="dashboard-chart-x"><span>Nov 15</span><span>Nov 22</span><span>Nov 29</span><span>Dec 06</span><span>Dec 14</span></div></div></DashboardSection>
        <DashboardSection title="Profile Reach by Source" icon={<FaUserGroup />}><div className="dashboard-source-list">{[['Casting Directory', '42%'], ['Search Results', '24%'], ['Advertisements', '12%'], ['External Links', '10%'], ['Others', '12%']].map(([label, percent], index) => <div key={label}><i className={`source-color-${index}`} /><span>{label}</span><strong>{percent}</strong></div>)}</div></DashboardSection>
        <DashboardSection title="Audience Insights" icon={<FaUserGroup />}><div className="dashboard-audience-bars">{[['18–24', '8%'], ['25–34', '42%'], ['35–44', '28%'], ['45–54', '16%'], ['55+', '6%']].map(([label, value]) => <div key={label}><span>{label}</span><i><b style={{ width: value }} /></i><strong>{value}</strong></div>)}</div></DashboardSection>
        <DashboardSection title="Recent Activity" icon={<FaRegClock />}><ul className="dashboard-activity-list"><li><FaStar />You have been shortlisted for “Web Series – Male Lead”<span>2 hours ago</span></li><li><FaEnvelope />New enquiry from Sree Movies for a feature film<span>5 hours ago</span></li><li><FaClapperboard />Your application for “Brand Ad – TVC” is under review<span>1 day ago</span></li><li><FaUserGroup />You gained 48 new profile followers<span>2 days ago</span></li></ul></DashboardSection>
      </div>
      <p className="dashboard-preview-data-note">Analytics use illustrative sample data for {period}.</p>
    </div>
  )
}

function ArtistSettingsScreen() {
  const [settings, setSettings] = useState({ emailNotifications: true, castingAlerts: true, enquiryAlerts: true, profileVisibility: true, showPhone: false })
  const [saved, setSaved] = useState(false)
  const { showToast } = useDashboard()
  function saveSettings(event) {
    event.preventDefault()
    setSaved(true)
    showToast('Account settings saved in this preview.')
  }
  return (
    <div className="artist-dashboard-content">
      <DashboardPageHeader title={<>Account <em>Settings</em></>} description="Manage privacy, notification preferences and account security." />
      <form className="dashboard-panel dashboard-settings-form" onSubmit={saveSettings}>
        <h2><FaBell /> Notifications</h2>
        {[['emailNotifications', 'Email notifications', 'Receive important updates about your artist profile.'], ['castingAlerts', 'Casting call alerts', 'Get notified about relevant new casting opportunities.'], ['enquiryAlerts', 'New enquiry alerts', 'Receive an update when a production team contacts you.']].map(([key, title, description]) => <label className="dashboard-setting-row" key={key}><span><strong>{title}</strong><small>{description}</small></span><input type="checkbox" checked={settings[key]} onChange={(event) => setSettings({ ...settings, [key]: event.target.checked })} /></label>)}
        <h2><FaUser /> Profile Privacy</h2>
        {[['profileVisibility', 'Public profile visibility', 'Your profile is shown publicly only after admin approval.'], ['showPhone', 'Show phone number on public profile', 'When disabled, production teams can contact you through enquiries.']].map(([key, title, description]) => <label className="dashboard-setting-row" key={key}><span><strong>{title}</strong><small>{description}</small></span><input type="checkbox" checked={settings[key]} onChange={(event) => setSettings({ ...settings, [key]: event.target.checked })} /></label>)}
        <h2><FaCrown /> Account Security</h2>
        <div className="dashboard-security-info"><span><strong>Password</strong><small>For this frontend preview, password changes are not persisted.</small></span><button type="button" onClick={() => showToast('Password management will be connected during backend development.')}>Change Password</button></div>
        {saved && <p className="dashboard-saved" role="status"><FaCheck /> Settings saved locally.</p>}
        <button className="dashboard-gold-button" type="submit">Save Settings <FaArrowRight /></button>
      </form>
    </div>
  )
}

function ArtistProfilePreviewScreen() {
  const { artist, membership } = useDashboard()
  return <div className="artist-dashboard-content"><DashboardPageHeader title={<>Public Profile <em>Preview</em></>} description="This sample public profile demonstrates the approved profile layout." action="Edit Profile" to="/artist/edit-profile" /><section className="dashboard-profile-banner dashboard-profile-banner-large"><img src="/images/home/artist-avatar-1.png" alt="" /><div className="dashboard-profile-identity"><h2>{artist.name} <FaCircleCheck /></h2><p>{artist.role} · {artist.city}</p><p className="dashboard-profile-about">{artist.about}</p><span className="dashboard-preview-pending">Public profile preview · Pending approval</span></div><div className="dashboard-profile-membership"><span><FaCrown /> Membership</span><strong>{membership.plan} Plan</strong><small>Valid till: {membership.validTill}</small></div></section><DashboardSection title="Skills & Specializations" icon={<FaStar />}><div className="dashboard-chip-list">{artist.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></DashboardSection></div>
}

function ArtistDashboardNotFound() {
  return <section className="dashboard-empty-route"><FaMagnifyingGlass /><h1>Dashboard page not found</h1><Link to="/artist/dashboard">Back to dashboard <FaArrowRight /></Link></section>
}

export {
  ArtistDashboardLayout,
  DashboardOverviewScreen,
  ArtistProfileScreen,
  ArtistEditProfileScreen,
  ArtistPortfolioScreen,
  ArtistMembershipScreen,
  ArtistEnquiriesScreen,
  ArtistCastingCallsScreen,
  ArtistApplicationsScreen,
  ArtistMessagesScreen,
  ArtistNotificationsScreen,
  ArtistAnalyticsScreen,
  ArtistSettingsScreen,
  ArtistProfilePreviewScreen,
  ArtistDashboardNotFound,
}
