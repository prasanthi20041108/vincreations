import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/pages/PageBlocks";
import { entrepreneurs } from "@/components/pages/data";

export function generateStaticParams() {
  return entrepreneurs.map(({ slug }) => ({ slug }));
}

export default async function EntrepreneurProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const business = entrepreneurs.find((entry) => entry.slug === slug);
  if (!business) notFound();

  return (
    <main>
      <PageHero
        eyebrow={`VIN Business · ${business.label}`}
        title={business.name}
        accent="Showcase preview"
        description={business.summary}
        variant="entrepreneurs"
      />
      <section className="page-section page-section-paper">
        <div className="page-shell detail-layout">
          <div>
            <span className="section-kicker">{business.category}</span>
            <h2>A space for the story behind a business.</h2>
            <p>
              This fictional showcase entry demonstrates how a future VIN
              Business profile may introduce a company, its work and its
              founder. It is not a real business listing or endorsement.
            </p>
          </div>
          <aside className="detail-aside">
            <span>Showcase status</span>
            <strong>Illustrative sample</strong>
            <Link className="button button-gold" href="/contact">Networking enquiry</Link>
          </aside>
        </div>
      </section>
      <div className="page-shell detail-back">
        <Link href="/entrepreneurs">← Back to entrepreneurs</Link>
      </div>
    </main>
  );
}
