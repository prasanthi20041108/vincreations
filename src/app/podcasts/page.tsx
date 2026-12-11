import { DirectoryCatalog, EpisodePreview, PageHero, SectionIntro } from "@/components/pages/PageBlocks";
import { episodes } from "@/components/pages/data";

export default function PodcastsPage() {
  return (
    <main>
      <PageHero
        eyebrow="VIN Podcasts · library preview"
        title="Conversations"
        accent="with room to think."
        description="A future home for creative journeys, culture and business. Everything shown here is a proposed sample concept, not a released episode."
        variant="podcasts"
      />
      <section className="page-section page-section-dark">
        <div className="page-shell">
          <SectionIntro eyebrow="Featured concept" title="A voice for every beginning." description="Explore the visual direction for a future VIN Podcasts episode." light />
          <EpisodePreview />
        </div>
      </section>
      <section className="page-section page-section-paper">
        <div className="page-shell">
          <SectionIntro eyebrow="Episode gallery" title="Ideas in conversation." description="Filter the sample concepts by theme or search for a title." />
          <DirectoryCatalog entries={episodes} basePath="/podcasts" noun="Episodes" />
        </div>
      </section>
    </main>
  );
}
