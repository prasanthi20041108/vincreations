import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FaBars, FaBell, FaChartLine, FaChevronRight, FaGear, FaGavel, FaUsers, FaWallet } from 'react-icons/fa6'
import './AdminDashboard.css'

const groups = [
  {
    title: 'Management',
    items: ['Dashboard Overview', 'Artist Management', 'Artist Profile Approvals', 'Category Management', 'Subcategory Management', 'User Management'],
  },
  {
    title: 'Membership',
    items: ['Membership Plans', 'Membership Subscriptions', 'Membership Payments'],
  },
  {
    title: 'Casting',
    items: ['Casting Requirement Requests', 'Casting Directory Management', 'Casting Applications', 'Shortlisted Artists', 'Auditions and Booking Management'],
  },
  {
    title: 'Advertising',
    items: ['Advertisement Requests', 'Advertisement Approvals', 'Daily Advertisement Pricing', 'Advertisement Campaigns', 'Advertisement Payments'],
  },
  {
    title: 'Website',
    items: ['Homepage Banners', 'Trending and Popular Artists', 'Enquiries and Messages', 'Notifications', 'Reports and Analytics', 'Website Settings', 'Admin Activity Logs'],
  },
]

const counts = [
  ['Artists', '1,248', FaUsers],
  ['Pending approvals', '18', FaGavel],
  ['Active campaigns', '32', FaWallet],
  ['Monthly revenue', '₹18.4L', FaChartLine],
]

const rows = [
  ['ART-1842', 'Aarav Mehta', 'Actor', 'Profile approval', 'Pending'],
  ['CAST-4021', 'Riverstone Films', 'Web Series', 'Casting request', 'Clarification'],
  ['ADV-7714', 'Nova Brands', 'Homepage hero', 'Advertisement', 'Payment pending'],
]

const sectionSlugs = {
  'Dashboard Overview': '',
  'Artist Management': 'artist-management',
  'Artist Profile Approvals': 'artist-profile-approvals',
  'Category Management': 'categories',
  'Subcategory Management': 'subcategories',
  'Membership Plans': 'membership-plans',
  'Membership Subscriptions': 'membership-subscriptions',
  'Membership Payments': 'membership-payments',
  'Casting Requirement Requests': 'casting-requests',
  'Casting Directory Management': 'casting-directory',
  'Casting Applications': 'casting-applications',
  'Shortlisted Artists': 'shortlisted-artists',
  'Auditions and Booking Management': 'auditions-bookings',
  'Advertisement Requests': 'advertisement-requests',
  'Advertisement Approvals': 'advertisement-approvals',
  'Daily Advertisement Pricing': 'advertisement-pricing',
  'Advertisement Campaigns': 'advertisement-campaigns',
  'Advertisement Payments': 'advertisement-payments',
  'Homepage Banners': 'homepage-banners',
  'Trending and Popular Artists': 'trending-popular-artists',
  'User Management': 'users',
  'Enquiries and Messages': 'enquiries-messages',
  'Notifications': 'notifications',
  'Reports and Analytics': 'reports-analytics',
  'Website Settings': 'website-settings',
  'Admin Activity Logs': 'activity-logs',
}

const slugSections = Object.fromEntries(
  Object.entries(sectionSlugs).map(([section, slug]) => [slug, section]),
)

export default function AdminDashboard() {
  const location = useLocation()
  const navigate = useNavigate()
  const routeSlug = location.pathname.replace(/^\/admin\/?/, '')
  const section = slugSections[routeSlug] || 'Dashboard Overview'
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [records, setRecords] = useState(rows)

  const choose = (item) => {
    const slug = sectionSlugs[item]
    navigate(slug ? `/admin/${slug}` : '/admin')
    setMobileOpen(false)
  }

  return (
    <main className="admin-shell">
      <aside className={`admin-sidebar${mobileOpen ? ' is-open' : ''}`}>
        <div className="admin-brand"><strong>VIN</strong><span>Admin Central</span></div>
        <nav aria-label="Admin sections">
          {groups.map((group) => (
            <div className="admin-nav-group" key={group.title}>
              <span>{group.title}</span>
              {group.items.map((item) => (
                <button type="button" className={section === item ? 'active' : ''} onClick={() => choose(item)} key={item}>
                  {item}<FaChevronRight />
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <button className="admin-menu" type="button" aria-label="Toggle admin menu" onClick={() => setMobileOpen((open) => !open)}><FaBars /></button>
          <h1>{section}</h1>
          <div><button type="button" aria-label="Notifications"><FaBell /></button><span className="admin-avatar">A</span></div>
        </header>
        {section === 'Dashboard Overview' ? (
          <div className="admin-content">
            <div className="admin-welcome">
              <div><p>Central administration</p><h2>Good morning, Admin</h2><span>Review requests and keep the platform running.</span></div>
              <button type="button"><FaGear /> Website settings</button>
            </div>
            <div className="admin-stat-grid">
              {counts.map(([label, value, Icon]) => (
                <article key={label}><Icon /><div><span>{label}</span><strong>{value}</strong></div></article>
              ))}
            </div>
            <section className="admin-table-card">
              <div className="admin-card-heading"><h2>Recent activity</h2><button type="button">View all</button></div>
              <div className="admin-table-wrap">
                <table>
                  <thead><tr><th>Reference</th><th>Name</th><th>Type</th><th>Workflow</th><th>Status</th></tr></thead>
                  <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={cell}>{index === 4 ? <span className={`admin-status status-${cell.toLowerCase().replaceAll(' ', '-')}`}>{cell}</span> : cell}</td>)}</tr>)}</tbody>
                </table>
              </div>
            </section>
          </div>
        ) : (
          <div className="admin-content">
            <section className="admin-module">
              <div className="admin-card-heading"><h2>{section}</h2><button type="button" onClick={() => setRecords((current) => [['NEW-' + (Math.floor(Math.random()*900)+100), 'New ' + section.replace(/ management/i, ''), 'Draft entry', 'Draft'], ...current])}>Add / configure</button></div>
              <p>{moduleDescription(section)}</p>
              <div className="admin-module-tools"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${section.toLowerCase()}`} /><select defaultValue="All"><option>All</option><option>Pending</option><option>Approved</option><option>Active</option></select></div>
              <div className="admin-table-wrap">
                <table>
                  <thead><tr><th>Reference</th><th>Name</th><th>Details</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>
                    {records.filter((row) => row.join(' ').toLowerCase().includes(query.toLowerCase())).slice(0, 3).map((row, index) => (
                      <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td><td>{groupDetails(section, index)}</td><td><span className="admin-status">{row[4]}</span></td><td><button type="button" className="admin-action" onClick={() => setRecords((current) => current.map((item) => item[0] === row[0] ? [...item.slice(0, 4), nextStatus(item[4]), ...item.slice(5)] : item))}>{sectionAction(section)}</button></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {moduleControls(section)}
            </section>
          </div>
        )}
      </section>
    </main>
  )
}

function groupDetails(section, index) {
  const details = [
    'Review, edit and manage',
    'Update workflow stage',
    'Configure and track',
  ]
  if (/membership/i.test(section)) return ['Premium plan', 'Annual subscription', 'Payment record'][index]
  if (/casting/i.test(section)) return ['Casting request', 'Character requirements', 'Application shortlist'][index]
  if (/advertisement/i.test(section)) return ['Placement pricing', 'Creative approval', 'Campaign period'][index]
  return details[index]
}

function moduleDescription(section) {
  const descriptions = {
    'Artist Management': 'Search, review, suspend or update registered artist accounts and published profiles.',
    'Artist Profile Approvals': 'Approve, reject or request changes to membership-linked public artist profiles.',
    'Category Management': 'Configure public artist categories and their display/visibility settings.',
    'Subcategory Management': 'Configure subcategories and assign them to parent categories.',
    'Membership Plans': 'Configure plan prices, durations and benefits.',
    'Membership Subscriptions': 'Manage artist subscriptions, expiry and upgrade/renewal states.',
    'Membership Payments': 'Review payment receipts and confirm or reject membership payments.',
    'Casting Requirement Requests': 'Review public requests, contact requesters and approve requirements.',
    'Casting Directory Management': 'Publish approved casting requirements and manage public expiry.',
    'Casting Applications': 'Review artist applications and move candidates through the casting workflow.',
    'Shortlisted Artists': 'Manage shortlists and send candidates to audition stages.',
    'Auditions and Booking Management': 'Schedule auditions, record updates and confirm bookings explicitly.',
    'Advertisement Requests': 'Review advertisement requests, creatives and campaign parameters.',
    'Advertisement Approvals': 'Approve or reject creative and placement requests.',
    'Daily Advertisement Pricing': 'Configure daily prices for each advertisement placement.',
    'Advertisement Campaigns': 'Activate approved campaigns and manage approved date ranges.',
    'Advertisement Payments': 'Confirm payments before advertisement campaign activation.',
    'Homepage Banners': 'Configure homepage banners and campaign ordering.',
    'Trending and Popular Artists': 'Choose and rank trending and popular public artists.',
    'User Management': 'Manage registered user/artist accounts and account access.',
    'Enquiries and Messages': 'Review enquiries and respond through the central admin workspace.',
    'Notifications': 'Create and review platform and artist notifications.',
    'Reports and Analytics': 'Inspect platform metrics and generate operational reports.',
    'Website Settings': 'Configure public website information and operational settings.',
    'Admin Activity Logs': 'Audit central admin actions and status changes.',
  }
  return descriptions[section] || `Manage ${section.toLowerCase()} for the VIN Creations platform.`
}

function nextStatus(status) {
  return status === 'Pending' ? 'Approved' : status === 'Clarification' ? 'Approved' : status === 'Payment pending' ? 'Active' : 'Updated'
}

function sectionAction(section) {
  if (/approval|request/i.test(section)) return 'Review'
  if (/payment/i.test(section)) return 'Confirm'
  if (/pricing|plans|settings|management/i.test(section)) return 'Configure'
  return 'Update'
}

function moduleControls(section) {
  if (/Pricing|Plans/i.test(section)) return <div className="admin-config-row"><label>Daily / plan value<input type="number" defaultValue="25000" /></label><label>Active from<input type="date" /></label><button type="button">Save configuration</button></div>
  if (/Auditions|Booking/i.test(section)) return <div className="admin-config-row"><label>Audition date<input type="date" /></label><label>Time<input type="time" /></label><button type="button">Schedule</button></div>
  if (/Reports|Analytics/i.test(section)) return <div className="admin-config-row"><button type="button">Export CSV</button><button type="button">Generate report</button></div>
  return <div className="admin-config-row"><label>Internal note<input placeholder="Add admin note" /></label><button type="button">Save</button></div>
}
