import { DemoForm, DirectoryCatalog, PageHero, SectionIntro } from "@/components/pages/PageBlocks";
import { entrepreneurs } from "@/components/pages/data";

export default function EntrepreneursPage() {
  return (
    <main>
      <PageHero
        eyebrow="VIN Business · directory preview"
        title="For the people"
        accent="building what is next."
        description="A directory concept for founders, startups and growing businesses to share their work and find meaningful connections."
        variant="entrepreneurs"
      />
      <section className="page-section page-section-paper">
        <div className="page-shell">
          <SectionIntro eyebrow="Startup showcase" title="Ambition, with a place to grow." description="Explore fictional showcase entries that demonstrate a future entrepreneur directory. No real business listings are implied." />
          <DirectoryCatalog entries={entrepreneurs} basePath="/entrepreneurs" noun="Entrepreneurs" allowCategories={false} />
        </div>
      </section>
      <section className="page-section page-section-dark">
        <div className="page-shell form-section-grid">
          <div><span className="section-kicker">Networking enquiry</span><h2>Open a door to the right conversation.</h2><p>Share what your business is working on. This demo form will not send or store your information.</p></div>
          <DemoForm variant="network" />
        </div>
      </section>
    </main>
  );
}
