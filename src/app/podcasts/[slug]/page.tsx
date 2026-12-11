import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/pages/PageBlocks";
import { episodes } from "@/components/pages/data";

export function generateStaticParams() {
  return episodes.map(({ slug }) => ({ slug }));
}

export default async function PodcastEpisodePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const episode = episodes.find((entry) => entry.slug === slug);
  if (!episode) notFound();

  return (
    <main>
      <PageHero
        eyebrow={`VIN Podcasts · ${episode.label}`}
        title={episode.name}
        accent="Episode concept"
        description={episode.summary}
        variant="episode"
      />
      <section className="page-section page-section-dark">
        <div className="page-shell detail-layout detail-layout-light">
          <div>
            <span className="section-kicker">{episode.category}</span>
            <h2>A thoughtful conversation, in development.</h2>
            <p>This page presents an episode concept only. No audio or video is published yet.</p>
          </div>
          <aside className="detail-aside">
            <span>Release status</span>
            <strong>Not yet published</strong>
            <Link className="button button-outline" href="/podcasts">Browse concepts</Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
