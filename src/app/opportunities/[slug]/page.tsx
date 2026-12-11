import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/pages/PageBlocks";
import { opportunities } from "@/components/pages/data";

export function generateStaticParams() {
  return opportunities.map(({ slug }) => ({ slug }));
}

export default async function OpportunityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const opportunity = opportunities.find((entry) => entry.slug === slug);
  if (!opportunity) notFound();

  return (
    <main>
      <PageHero
        eyebrow={`Opportunity · ${opportunity.label}`}
        title={opportunity.name}
        accent="Details"
        description={opportunity.summary}
        variant="opportunity-detail"
      />
      <section className="page-section page-section-paper">
        <div className="page-shell detail-layout">
          <div>
            <span className="section-kicker">{opportunity.category}</span>
            <h2>Example project information.</h2>
            <p>This illustrative detail page shows where eligibility, dates and project requirements will appear once verified listings are available.</p>
          </div>
          <aside className="detail-aside">
            <span>Application status</span>
            <strong>Preview only · not accepting applications</strong>
            <button type="button" className="button button-disabled" disabled>Applications unavailable</button>
          </aside>
        </div>
      </section>
      <div className="page-shell detail-back"><Link href="/opportunities">← Back to opportunities</Link></div>
    </main>
  );
}
