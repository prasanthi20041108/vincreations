import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa6'

function ComingSoonPage({ title }) {
  return (
    <section className="placeholder-page">
      <div className="eyebrow"><span /> VIN CREATIONS</div>
      <h1>{title}</h1>
      <p>This part of the VIN Creations experience is coming into focus.</p>
      <Link className="button button-gold" to="/">
        Back to the beginning <FaArrowRight aria-hidden="true" />
      </Link>
    </section>
  )
}

export default ComingSoonPage
