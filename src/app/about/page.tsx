import Link from "next/link";
import { PageHero, SectionIntro } from "@/components/pages/PageBlocks";

const pillars = [
  ["01", "VIN Stars", "A future directory for celebrated and emerging performers."],
  ["02", "Brand Connect", "A place for brands and creative talent to explore partnerships."],
  ["03", "VIN Podcasts", "A home for conversations, ideas and creative voices."],
  ["04", "VIN Dreams", "A discovery space for storytellers and production talent."],
  ["05", "VIN Business", "Visibility and connection for entrepreneurs and growing brands."],
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About VIN CREATIONS"
        title="One connected world"
        accent="for many ambitions."
        description="VIN CREATIONS is being built around a simple belief: talent, ideas and enterprise deserve the opportunity to be seen."
        variant="about"
      />
      <section className="page-section page-section-paper">
        <div className="page-shell story-layout">
          <div><span className="section-kicker">Our story</span><h2>A platform in the making.</h2></div>
          <p>VIN CREATIONS brings entertainment, business and opportunity into one connected vision. It is designed as a place to discover people, share stories and make new connections, while recognising that each meaningful partnership begins with listening.</p>
        </div>
      </section>
      <section className="page-section page-section-dark">
        <div className="page-shell">
          <SectionIntro eyebrow="What guides us" title="A vision with purpose." description="A platform should make room for the people and ideas that move culture and business forward." light />
          <div className="vision-grid">
            <article><span>Our vision</span><h3>Where every dream gets a stage.</h3><p>Make opportunity and visibility more accessible across creative work and enterprise.</p></article>
            <article><span>Our mission</span><h3>Connect talent, stories and ambition.</h3><p>Build thoughtful pathways for people to introduce their work and meet collaborators.</p></article>
          </div>
        </div>
      </section>
      <section className="page-section page-section-paper">
        <div className="page-shell">
          <SectionIntro eyebrow="Five pillars" title="A world of possibility." description="Five complementary spaces, united by the people who make things happen." />
          <div className="about-pillars">
            {pillars.map(([number, title, copy]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
          </div>
        </div>
      </section>
      <section className="page-section page-section-dark founder-story">
        <div className="page-shell founder-story-grid">
          <div className="founder-seal" aria-hidden="true">NK</div>
          <div><span className="section-kicker">Founder introduction</span><h2>Naveen Kumar Kolukuluri</h2><p>VIN CREATIONS is founded on the belief that a person&apos;s starting point should not define their possibilities. The platform is being shaped to create room for talent, enterprise and stories to meet.</p><blockquote>“Where every dream gets a stage.”</blockquote><Link className="text-link" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>
    </main>
  );
}
