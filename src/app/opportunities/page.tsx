import { DirectoryCatalog, PageHero, SectionIntro } from "@/components/pages/PageBlocks";
import { opportunities } from "@/components/pages/data";

export default function OpportunitiesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Opportunities · listing preview"
        title="Find the next"
        accent="step forward."
        description="A future board for auditions, casting calls, film projects and collaborations. No listing shown is currently open for applications."
        variant="opportunities"
      />
      <section className="page-section page-section-paper">
        <div className="page-shell">
          <SectionIntro eyebrow="Preview listings" title="Discover what could be possible." description="These example cards show how auditions and project calls may appear. Each is marked preview-only; application status is not open." />
          <p className="listing-status-note"><strong>Application status:</strong> Listings are previews. Applications are not being accepted.</p>
          <DirectoryCatalog entries={opportunities} basePath="/opportunities" noun="Opportunities" />
        </div>
      </section>
    </main>
  );
}
