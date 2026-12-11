import Link from "next/link";
import { PageHero, SectionIntro } from "@/components/pages/PageBlocks";

const talentAreas = [
  ["01", "Actors", "For performers looking to introduce their craft and experience."],
  ["02", "Writers", "For storytellers with scripts, treatments and original ideas."],
  ["03", "Directors", "For visual creators with a point of view and work to share."],
  ["04", "Technicians", "For the skilled crew members who bring productions to life."],
];

export default function VinDreamsPage() {
  return (
    <main>
      <PageHero
        eyebrow="VIN Dreams · talent discovery"
        title="Your next chapter"
        accent="starts with a story."
        description="A discovery platform concept for emerging talent across film, performance and production. Share your portfolio or story idea when submissions open."
        variant="dreams"
      >
        <Link className="button button-gold" href="/register">Register your interest</Link>
      </PageHero>
      <section className="page-section page-section-paper">
        <div className="page-shell">
          <SectionIntro eyebrow="Find your place" title="Every craft belongs on screen." description="VIN Dreams is being shaped to help talent present their work clearly and discover relevant next steps." />
          <div className="talent-grid">
            {talentAreas.map(([number, title, copy]) => (
              <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="page-section page-section-dark">
        <div className="page-shell story-submission">
          <div><span className="section-kicker">Story submissions</span><h2>Bring us the idea you cannot stop thinking about.</h2></div>
          <div>
            <p>Original story and portfolio submissions are planned. Submission review, file upload and account services are not live yet.</p>
            <Link className="button button-outline" href="/register">Explore talent registration</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
