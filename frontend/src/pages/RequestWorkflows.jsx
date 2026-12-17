import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  FaArrowRight,
  FaBullhorn,
  FaCheck,
  FaClapperboard,
  FaCopy,
  FaPlus,
  FaTrash,
} from 'react-icons/fa6'
import './RequestWorkflows.css'

const rates = {
  'Homepage hero': 25000,
  'Casting page': 12000,
  'Celebrity profile': 8000,
  'Category page': 6000,
}

function Field({ label, required, children, wide = false }) {
  return (
    <label className={`request-field${wide ? ' request-field-wide' : ''}`}>
      <span>{label}{required ? ' *' : ''}</span>
      {children}
    </label>
  )
}

export function CastingRequestPage() {
  const [characters, setCharacters] = useState([1])
  const [submitted, setSubmitted] = useState(false)
  const [reference, setReference] = useState('')

  const submit = (event) => {
    event.preventEvent?.()
    event.preventDefault()
    const ref = `CAST-${Math.floor(100000 + Math.random() * 900000)}`
    setReference(ref)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <main className="request-page">
        <section className="request-success">
          <span className="success-icon"><FaCheck /></span>
          <p className="request-kicker">Request submitted</p>
          <h1>Your casting requirement is in review</h1>
          <p>VIN Creations will contact you if clarification is needed. Use this secure reference to track status.</p>
          <strong className="reference-number">{reference}</strong>
          <div className="success-actions">
            <Link className="request-primary" to={`/casting-request/tracking/${reference}`}>Track request <FaArrowRight /></Link>
            <Link className="request-secondary" to="/">Back to Home</Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="request-page">
      <section className="request-heading">
        <FaClapperboard />
        <div>
          <p>Public casting service</p>
          <h1>Submit a casting requirement</h1>
          <span>Anyone can submit a request. No director or advertiser account is required.</span>
        </div>
      </section>
      <form className="request-form" onSubmit={submit}>
        <h2>Contact & project</h2>
        <div className="request-grid">
          <Field label="Contact person name" required><input required name="contact" /></Field>
          <Field label="Organization / Production"><input name="organization" /></Field>
          <Field label="Email" required><input required type="email" name="email" /></Field>
          <Field label="Phone number" required><input required type="tel" name="phone" /></Field>
          <Field label="Project name" required><input required name="project" /></Field>
          <Field label="Project type" required><select required defaultValue=""><option value="" disabled>Select type</option><option>Film</option><option>Web Series</option><option>Commercial</option><option>Music Video</option><option>Event</option></select></Field>
          <Field label="Shooting location" required wide><input required name="location" /></Field>
          <Field label="Shooting dates" required><input required type="date" name="dates" /></Field>
          <Field label="Budget (optional)"><input name="budget" /></Field>
        </div>

        <div className="character-heading">
          <h2>Character requirements</h2>
          <button type="button" onClick={() => setCharacters((items) => [...items, items.length + 1])}><FaPlus /> Add character</button>
        </div>
        {characters.map((character, index) => (
          <div className="character-block" key={character}>
            <div className="character-title">
              <strong>Character {index + 1}</strong>
              {characters.length > 1 && <button type="button" aria-label={`Remove character ${index + 1}`} onClick={() => setCharacters((items) => items.filter((item) => item !== character))}><FaTrash /></button>}
            </div>
            <div className="request-grid">
              <Field label="Required artist category" required><select required defaultValue=""><option value="" disabled>Select category</option><option>Actor</option><option>Singer</option><option>Dancer</option><option>Director</option><option>Producer</option></select></Field>
              <Field label="Character name" required><input required /></Field>
              <Field label="Number of artists required" required><input required type="number" min="1" defaultValue="1" /></Field>
              <Field label="Age range"><input placeholder="e.g. 25–35" /></Field>
              <Field label="Gender"><select defaultValue="Any"><option>Any</option><option>Female</option><option>Male</option><option>Non-binary</option></select></Field>
              <Field label="Skills and experience" wide><textarea rows="3" /></Field>
              <Field label="Character description" wide><textarea required rows="4" /></Field>
            </div>
          </div>
        ))}
        <Field label="Additional information" wide><textarea rows="4" /></Field>
        <button className="request-primary request-submit" type="submit">Submit casting request <FaArrowRight /></button>
      </form>
    </main>
  )
}

export function AdvertisementRequestPage() {
  const [placement, setPlacement] = useState('Homepage hero')
  const [days, setDays] = useState(7)
  const [submitted, setSubmitted] = useState(false)
  const [reference, setReference] = useState('')
  const total = useMemo(() => rates[placement] * Number(days || 0), [placement, days])

  const submit = (event) => {
    event.preventDefault()
    const ref = `ADV-${Math.floor(100000 + Math.random() * 900000)}`
    setReference(ref)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <main className="request-page">
        <section className="request-success">
          <span className="success-icon"><FaBullhorn /></span>
          <p className="request-kicker">Request ready for preview</p>
          <h1>Your advertisement request was received</h1>
          <p>Admin review is required before payment and campaign activation.</p>
          <strong className="reference-number">{reference}</strong>
          <div className="success-actions">
            <Link className="request-primary" to={`/advertisement-request/payment/${reference}`}>Continue to payment <FaArrowRight /></Link>
            <Link className="request-secondary" to={`/advertisement-request/tracking/${reference}`}>Track request</Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="request-page">
      <section className="request-heading">
        <FaBullhorn />
        <div><p>Public advertising service</p><h1>Request an advertisement</h1><span>Choose placement and campaign dates to calculate the daily rate.</span></div>
      </section>
      <form className="request-form ad-form" onSubmit={submit}>
        <h2>Your details & creative</h2>
        <div className="request-grid">
          <Field label="Contact name" required><input required /></Field>
          <Field label="Business / Brand name" required><input required /></Field>
          <Field label="Email" required><input required type="email" /></Field>
          <Field label="Phone" required><input required type="tel" /></Field>
          <Field label="Advertisement title" required><input required /></Field>
          <Field label="Advertisement placement" required><select value={placement} onChange={(event) => setPlacement(event.target.value)}>{Object.keys(rates).map((option) => <option key={option}>{option}</option>)}</select></Field>
          <Field label="Advertisement description" wide><textarea rows="4" /></Field>
          <Field label="Banner / creative" required><input required type="file" accept="image/*" /></Field>
          <Field label="Start date" required><input required type="date" /></Field>
          <Field label="Number of days" required><input required type="number" min="1" value={days} onChange={(event) => setDays(event.target.value)} /></Field>
          <Field label="Additional instructions" wide><textarea rows="3" /></Field>
        </div>
        <aside className="price-summary">
          <span>Campaign estimate</span>
          <div><small>Daily rate</small><strong>₹{rates[placement].toLocaleString('en-IN')}</strong></div>
          <div><small>Days</small><strong>{days || 0}</strong></div>
          <div className="price-total"><small>Total</small><strong>₹{total.toLocaleString('en-IN')}</strong></div>
        </aside>
        <button className="request-primary request-submit" type="submit">Submit advertisement request <FaArrowRight /></button>
      </form>
    </main>
  )
}

export function TrackingPage({ type = 'casting' }) {
  const { reference } = useParams()
  const [lookup, setLookup] = useState(reference || '')
  const [found, setFound] = useState(Boolean(reference))
  const isAd = type === 'advertisement'
  const submit = (event) => { event.preventDefault(); setFound(Boolean(lookup.trim())) }

  return (
    <main className="request-page tracking-page">
      <section className="request-heading"><FaCopy /><div><p>Secure request tracking</p><h1>{isAd ? 'Advertisement' : 'Casting'} request status</h1></div></section>
      <form className="tracking-search" onSubmit={submit}>
        <input value={lookup} onChange={(event) => setLookup(event.target.value)} placeholder="Enter reference number" />
        <button type="submit">Track</button>
      </form>
      {found && (
        <section className="tracking-result">
          <div className="tracking-meta"><span>Reference</span><strong>{lookup}</strong><span className="status-pill">In review</span></div>
          <ol className="tracking-timeline">
            <li className="done"><span>1</span><div><strong>Request submitted</strong><small>Details received by VIN Creations</small></div></li>
            <li className="done"><span>2</span><div><strong>{isAd ? 'Creative review' : 'Admin review'}</strong><small>Current stage</small></div></li>
            <li><span>3</span><div><strong>{isAd ? 'Payment & activation' : 'Approval & publication'}</strong><small>Pending</small></div></li>
          </ol>
        </section>
      )}
    </main>
  )
}

export function RequestPaymentPage() {
  const { reference } = useParams()
  return (
    <main className="request-page">
      <section className="request-heading"><FaBullhorn /><div><p>Advertisement payment</p><h1>Payment confirmation</h1><span>Reference {reference}</span></div></section>
      <form className="request-form payment-form" onSubmit={(event) => event.preventDefault()}>
        <h2>Campaign payment</h2>
        <p>Payment is not confirmed until Admin activates the campaign.</p>
        <div className="request-grid">
          <Field label="Payment reference" required wide><input required /></Field>
          <Field label="Payer name" required><input required /></Field>
          <Field label="Amount" required><input required type="number" defaultValue="175000" /></Field>
          <Field label="Payment proof" required wide><input required type="file" /></Field>
        </div>
        <button className="request-primary request-submit" type="submit">Submit payment confirmation <FaArrowRight /></button>
      </form>
    </main>
  )
}

export function MembershipRenewalPage() {
  return (
    <main className="request-page">
      <section className="request-heading"><div><p>Artist membership</p><h1>Renew or upgrade membership</h1></div></section>
      <section className="membership-renewal">
        {[
          ['Basic', '₹2,499 / year', 'Profile listing', 'Standard support'],
          ['Professional', '₹6,999 / year', 'Enhanced visibility', 'Priority applications'],
          ['Premium', '₹14,999 / year', 'Maximum plan benefits', 'Featured opportunities'],
        ].map(([name, price, benefit, extra]) => (
          <article key={name}>
            <h2>{name}</h2><strong>{price}</strong><p>{benefit}</p><p>{extra}</p>
            <button type="button" className="request-primary">Choose plan</button>
          </article>
        ))}
      </section>
    </main>
  )
}
