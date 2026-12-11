import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/pages/PageBlocks";
import { stars } from "@/components/pages/data";

export function generateStaticParams() {
  return stars.map(({ slug }) => ({ slug }));
}

export default async function StarProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = stars.find((entry) => entry.slug === slug);
  if (!profile) notFound();

  return (
    <main>
      <PageHero
        eyebrow={`VIN Stars · ${profile.label}`}
        title={profile.name}
        accent="Profile preview"
        description={profile.summary}
        variant="profile"
      />
      <section className="page-section page-section-paper">
        <div className="page-shell detail-layout">
          <div>
            <span className="section-kicker">{profile.category}</span>
            <h2>A profile format for a future directory.</h2>
            <p>
              This sample entry demonstrates how a VIN Stars profile may
              introduce a person&apos;s work and interests. It does not represent
              a real performer, endorsement, membership or availability.
            </p>
          </div>
          <aside className="detail-aside">
            <span>Profile status</span>
            <strong>Illustrative sample</strong>
            <Link className="button button-gold" href="/contact">Collaboration enquiry</Link>
          </aside>
        </div>
      </section>
      <div className="page-shell detail-back"><Link href="/vin-stars">← Back to VIN Stars</Link></div>
    </main>
  );
}
