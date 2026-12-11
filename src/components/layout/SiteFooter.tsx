import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label="VIN Creations home">
              <Image
                src="/logos/vin-creations.png"
                alt="VIN Creations — Where Every Dream Gets a Stage"
                width={560}
                height={180}
                sizes="210px"
              />
            </Link>
            <p>
              Connecting stars, empowering dreams and bringing ambitious people
              together.
            </p>
          </div>

          <div>
            <span className="footer-label">Explore VIN</span>
            <nav className="footer-nav" aria-label="Footer navigation">
              <Link href="/vin-stars">VIN Stars</Link>
              <Link href="/brand-connect">Brand Connect</Link>
              <Link href="/podcasts">Podcasts</Link>
              <Link href="/vin-dreams">VIN Dreams</Link>
              <Link href="/opportunities">Opportunities</Link>
              <Link href="/entrepreneurs">Entrepreneurs</Link>
              <Link href="/about">About VIN</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/register">Join VIN</Link>
            </nav>
          </div>

          <div className="footer-contact">
            <span className="footer-label">The idea behind it all</span>
            <p>
              A platform in the making for the people who make things happen.
            </p>
            <strong>Where every dream gets a stage.</strong>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© VIN CREATIONS</span>
          <span>Connecting stars. Empowering dreams.</span>
        </div>
      </div>
    </footer>
  );
}
