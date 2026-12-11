import Link from "next/link";
import { DemoForm, PageHero, SectionIntro } from "@/components/pages/PageBlocks";

const campaignTypes = [
  ["01", "Digital storytelling", "Explore content ideas that connect a brand point of view with an audience."],
  ["02", "Events & appearances", "Discuss event concepts, participation and practical requirements."],
  ["03", "Creative partnerships", "Bring businesses and creative talent together around a shared brief."],
];

export default function BrandConnectPage() {
  return (
    <main>
      <PageHero
        eyebrow="VIN Brand Connect"
        title="Make a connection"
        accent="worth remembering."
        description="A place for businesses to explore considered partnerships with creative communities. No campaign inventory or celebrity availability is currently represented."
        variant="brand"
      >
        <a className="button button-gold" href="#business-enquiry">Discuss a brief</a>
      </PageHero>
      <section className="page-section page-section-paper">
        <div className="page-shell">
          <SectionIntro eyebrow="Campaign possibilities" title="Start with the story." description="Share your goals, audience and budget range. The form below is a demo and does not send an enquiry." />
          <div className="campaign-grid">
            {campaignTypes.map(([number, title, copy]) => (
              <article className="campaign-card" key={number}>
                <span>{number}</span><h3>{title}</h3><p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="page-section page-section-dark" id="business-enquiry">
        <div className="page-shell form-section-grid">
          <div>
            <span className="section-kicker">Business enquiry</span>
            <h2>Tell us what you are building.</h2>
            <p>Choose an indicative budget range to help frame the conversation. This does not confirm pricing, talent or campaign availability.</p>
            <Link className="text-link" href="/contact">General contact <span aria-hidden="true">↗</span></Link>
          </div>
          <DemoForm variant="brand" />
        </div>
      </section>
    </main>
  );
}
