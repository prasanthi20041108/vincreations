import Link from "next/link";
import OrbitLottie from "@/components/animations/OrbitLottie";
import Reveal from "@/components/animations/Reveal";
import ShowcaseCarousel, {
  type ShowcaseCard,
} from "@/components/home/ShowcaseCarousel";

const pillars = [
  {
    title: "VIN Stars",
    description: "A considered showcase for established and emerging artists.",
  },
  {
    title: "Brand Connect",
    description: "A meeting point for brands, talent and meaningful campaigns.",
  },
  {
    title: "VIN Podcasts",
    description: "A platform for conversations, ideas and creative voices.",
  },
  {
    title: "VIN Dreams",
    description: "A discovery space for the next generation of storytellers.",
  },
  {
    title: "VIN Business",
    description: "Visibility and connection for entrepreneurs and growing brands.",
  },
];

const featuredArtists: ShowcaseCard[] = [
  {
    category: "Illustrative profile · sample",
    title: "Featured artist",
    href: "/vin-stars/sample-actor",
    description: "A sample profile for a performer with a story to tell.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85",
    imagePosition: "center 30%",
  },
  {
    category: "Illustrative profile · sample",
    title: "Creative voice",
    href: "/vin-stars/sample-actress",
    description: "A sample profile for a creator ready to meet new audiences.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85",
    imagePosition: "center 35%",
  },
  {
    category: "Illustrative profile · sample",
    title: "On the rise",
    href: "/vin-stars/sample-stage-artist",
    description: "A sample profile celebrating the work behind the spotlight.",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=85",
    imagePosition: "center 30%",
  },
];

const podcastIdeas: ShowcaseCard[] = [
  {
    category: "Sample episode concept",
    title: "The first yes",
    href: "/podcasts/the-first-step",
    description: "A conversation about beginnings, belief and the work in between.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=85",
    imagePosition: "center",
  },
  {
    category: "Sample episode concept",
    title: "Made with purpose",
    href: "/podcasts/building-with-purpose",
    description: "An imagined conversation on turning a point of view into a craft.",
    image:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1000&q=85",
    imagePosition: "center",
  },
  {
    category: "Sample episode concept",
    title: "Behind the idea",
    href: "/podcasts/behind-the-story",
    description: "A place for thoughtful voices and the stories behind their work.",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=85",
    imagePosition: "center",
  },
];

const opportunities = [
  {
    slug: "audition-preview",
    title: "Auditions & open calls",
    detail: "For performers and aspiring actors",
  },
  {
    slug: "creative-collaboration",
    title: "Creative collaborations",
    detail: "For writers, filmmakers and makers",
  },
  {
    slug: "brand-partnership",
    title: "Brand partnerships",
    detail: "For businesses and brand ambassadors",
  },
  {
    slug: "founder-feature",
    title: "Stories worth sharing",
    detail: "For founders and growing businesses",
  },
];

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path
        d="M4 12 12 4M5 4h7v7"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  description,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-kicker">{eyebrow}</span>
      <h2 id={id}>
        {title} {accent && <em>{accent}</em>}
      </h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function HomePage() {
  return (
    <main id="top">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-backdrop" data-parallax aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />
        <div className="page-shell hero-inner">
          <div className="hero-copy">
            <span className="eyebrow" data-hero-reveal>
              A stage for what comes next
            </span>
            <h1 className="hero-title" id="hero-title" data-hero-reveal>
              <span>EVERY DREAM</span>
              <em>DESERVES A STAGE.</em>
            </h1>
            <p className="hero-subtitle" data-hero-reveal>
              Connecting Stars. Empowering Dreams.
            </p>
            <p className="hero-description" data-hero-reveal>
              From celebrated personalities to emerging talent, from ambitious
              entrepreneurs to growing brands — VIN CREATIONS brings everyone
              together on one powerful platform.
            </p>
            <div className="hero-actions" data-hero-reveal>
              <a className="button button-gold" href="#introduction">
                Discover VIN <ArrowUpRight />
              </a>
              <Link className="button button-outline" href="/register">
                Become a part of VIN <ArrowUpRight />
              </Link>
            </div>
          </div>
          <span className="hero-signature" aria-hidden="true">
            Where every dream gets a stage
          </span>
        </div>
      </section>

      <section
        className="paper-section section-pad"
        id="introduction"
        aria-labelledby="intro-title"
      >
        <div className="page-shell intro-grid">
          <Reveal className="intro-copy">
            <SectionHeading
              id="intro-title"
              eyebrow="The VIN vision"
              title="One platform."
              accent="Many possibilities."
              description="VIN CREATIONS brings entertainment, business and opportunity into one connected space. A place to be discovered, to find collaborators and to take the next step — whatever your starting point."
            />
            <a className="text-link" href="#pillars">
              Explore the VIN world <ArrowUpRight />
            </a>
          </Reveal>
          <Reveal className="intro-aside" delay={0.12}>
            <OrbitLottie />
            <blockquote>
              “Your starting point should never define your possibilities.”
            </blockquote>
            <p>A belief at the heart of VIN</p>
          </Reveal>
        </div>
      </section>

      <section
        className="dark-section section-pad pillars-section"
        id="pillars"
        aria-labelledby="pillars-title"
      >
        <div className="page-shell">
          <Reveal className="section-heading">
            <SectionHeading
              id="pillars-title"
              eyebrow="Five ways to find your stage"
              title="A world of"
              accent="possibility."
              description="Five connected pillars, built around the people and ideas that move culture and business forward."
            />
          </Reveal>
          <div className="pillar-grid">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <article className="pillar-card" data-gsap-reveal>
                  <span className="pillar-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="soft-dark-section section-pad showcase-section"
        id="stars"
        aria-labelledby="stars-title"
      >
        <div className="page-shell">
          <div className="showcase-topline">
            <Reveal className="section-heading">
              <SectionHeading
                id="stars-title"
                eyebrow="VIN Stars"
                title="Every story has"
                accent="a spotlight."
                description="A glimpse of the artist profiles this space is being built to celebrate. All people pictured and profiles shown here are illustrative samples."
              />
            </Reveal>
            <Link className="text-link" href="/vin-stars">
              Discover the vision <ArrowUpRight />
            </Link>
          </div>
          <ShowcaseCarousel cards={featuredArtists} label="Sample artist profiles" />
        </div>
      </section>

      <section
        className="paper-section section-pad"
        id="brand-connect"
        aria-labelledby="brand-connect-title"
      >
        <div className="page-shell brand-connect-grid">
          <Reveal className="brand-connect-copy">
            <SectionHeading
              id="brand-connect-title"
              eyebrow="VIN Brand Connect"
              title="Good stories"
              accent="bring people together."
              description="A meeting place for businesses, creators and brand ambassadors to explore thoughtful partnerships. The right introduction can turn a shared idea into something memorable."
            />
            <Link className="button button-dark-outline" href="/brand-connect">
              Explore Brand Connect <ArrowUpRight />
            </Link>
          </Reveal>
          <Reveal>
            <div
              className="feature-visual brand-connect-visual"
              data-parallax
              aria-label="Temporary stock image of a creative team collaborating"
              role="img"
            >
              <div className="visual-caption">
                <span>Where a brand story meets its next chapter.</span>
                <small>VIN Brand Connect</small>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="dark-section section-pad podcast-section"
        id="podcasts"
        aria-labelledby="podcasts-title"
      >
        <div className="page-shell">
          <div className="showcase-topline">
            <Reveal className="section-heading">
              <SectionHeading
                id="podcasts-title"
                eyebrow="VIN Podcasts"
                title="Conversations"
                accent="that move us."
                description="A future home for candid conversations, creative perspectives and the ideas that stay with us. Episodes below are sample concepts, not published shows."
              />
            </Reveal>
            <Link className="text-link" href="/podcasts">
              Hear the vision <ArrowUpRight />
            </Link>
          </div>
          <ShowcaseCarousel cards={podcastIdeas} label="Sample podcast concepts" />
        </div>
      </section>

      <section
        className="dreams-section section-pad"
        id="dreams"
        aria-labelledby="dreams-title"
      >
        <div className="page-shell dreams-grid">
          <Reveal className="dreams-copy">
            <SectionHeading
              id="dreams-title"
              eyebrow="VIN Dreams"
              title="Make room"
              accent="for the next voice."
              description="A discovery space for aspiring actors, writers and filmmakers — designed to help emerging talent share their work and find a path forward."
            />
            <Link className="button button-gold" href="/vin-dreams">
              Bring your dream <ArrowUpRight />
            </Link>
          </Reveal>
          <Reveal>
            <div className="dreams-art" data-parallax>
              <div className="dreams-art-note">
                <strong>The next story could start with you.</strong>
                <span>A space for emerging talent</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="paper-section section-pad"
        id="opportunities"
        aria-labelledby="opportunities-title"
      >
        <div className="page-shell">
          <div className="opportunity-intro">
            <Reveal className="section-heading">
              <SectionHeading
                id="opportunities-title"
                eyebrow="Opportunities"
                title="A first step"
                accent="can change everything."
                description="A future home for calls, collaborations and introductions across entertainment and business."
              />
            </Reveal>
            <p className="opportunity-note">
              These are illustrative categories, not live listings or confirmed
              openings.
            </p>
          </div>
          <div className="opportunity-list">
            {opportunities.map((opportunity, index) => (
              <Link
                className="opportunity-row"
                href={`/opportunities/${opportunity.slug}`}
                key={opportunity.title}
              >
                <span className="opportunity-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{opportunity.title}</h3>
                <p>{opportunity.detail}</p>
                <ArrowUpRight />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="dark-section section-pad"
        id="entrepreneurs"
        aria-labelledby="entrepreneurs-title"
      >
        <div className="page-shell entrepreneur-grid">
          <Reveal>
            <div
              className="feature-visual entrepreneur-visual"
              data-parallax
              aria-label="Temporary stock image representing a small business team"
              role="img"
            >
              <div className="visual-caption">
                <span>Built for the ambition behind every business.</span>
                <small>VIN Business</small>
              </div>
            </div>
          </Reveal>
          <Reveal className="entrepreneur-copy">
            <SectionHeading
              id="entrepreneurs-title"
              eyebrow="Entrepreneurs"
              title="Big ambition."
              accent="Room to grow."
              description="VIN CREATIONS is creating a platform where entrepreneurs and growing brands can share their stories, build visibility and meet the right collaborators."
            />
            <Link className="button button-outline" href="/entrepreneurs">
              Find your next connection <ArrowUpRight />
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        className="paper-section section-pad founder-section"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="page-shell founder-grid">
          <Reveal>
            <div className="founder-monogram" aria-hidden="true">
              <span>NK</span>
            </div>
          </Reveal>
          <Reveal className="founder-copy">
            <span className="founder-name">Founder · Naveen Kumar Kolukuluri</span>
            <SectionHeading
              id="about-title"
              eyebrow="A vision with purpose"
              title="A bigger stage"
              accent="for every dream."
              description="VIN CREATIONS is founded on a simple belief: talent and ambition deserve the chance to be seen. The platform brings people from entertainment and business together, creating room for visibility, opportunity and connection."
            />
            <blockquote className="founder-quote">
              “Where every dream gets a stage.”
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section
        className="final-cta section-pad"
        id="join"
        aria-labelledby="join-title"
      >
        <div className="page-shell">
          <Reveal className="section-heading">
            <SectionHeading
              id="join-title"
              eyebrow="Your story belongs here"
              title="The next chapter"
              accent="starts with you."
              description="Whether you create, perform, build or back bold ideas — there is a place for your ambition in the VIN world."
            />
          </Reveal>
          <div className="final-cta-actions">
            <Link className="button button-gold" href="/register">
              Join VIN <ArrowUpRight />
            </Link>
            <Link className="button button-outline" href="/">
              Back to the beginning <ArrowUpRight />
            </Link>
          </div>
          <p className="final-cta-note">
            Account registration and member experiences are planned for a later
            development phase.
          </p>
        </div>
      </section>
    </main>
  );
}
