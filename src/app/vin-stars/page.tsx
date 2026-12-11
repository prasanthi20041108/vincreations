import Link from "next/link";
import { DirectoryCatalog, PageHero, SectionIntro } from "@/components/pages/PageBlocks";
import { stars } from "@/components/pages/data";

export default function VinStarsPage() {
  return (
    <main>
      <PageHero
        eyebrow="VIN Stars · directory preview"
        title="Meet the people"
        accent="behind the spotlight."
        description="A considered home for performers and creative voices. Profiles here are illustrative samples, not endorsements or confirmed VIN members."
        variant="stars"
      >
        <Link className="button button-gold" href="/contact">Enquire about collaboration</Link>
      </PageHero>
      <section className="page-section page-section-paper">
        <div className="page-shell">
          <SectionIntro
            eyebrow="The directory"
            title="Stories, craft and possibility."
            description="Search sample profiles by name or explore performer categories. Collaboration enquiries are welcome; specific availability is not represented."
          />
          <DirectoryCatalog entries={stars} basePath="/vin-stars" noun="VIN Stars" />
        </div>
      </section>
      <section className="page-section page-section-dark">
        <div className="page-shell profile-enquiry">
          <div>
            <span className="section-kicker">For brands & collaborators</span>
            <h2>Start a thoughtful conversation.</h2>
            <p>Tell us what you have in mind. We can discuss the platform and its future collaboration process.</p>
          </div>
          <Link className="button button-outline" href="/contact">Make an enquiry</Link>
        </div>
      </section>
    </main>
  );
}
