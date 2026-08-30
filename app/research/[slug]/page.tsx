import Link from "next/link";
import { researchEntries } from "@/data/content";

export default function ResearchEntryPage({
  params,
}: {
  params: { slug: string };
}) {
  const entry = researchEntries.find((item) => item.slug === params.slug);

  if (!entry) {
    return (
      <main className="page-shell">
        <section className="content-page">
          <h1>Research</h1>
          <p>Entry not found.</p>
          <Link href="/research">Back to research</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="content-page entry-page">
        <Link href="/research" className="back-link">
          ← Back to research
        </Link>

        <div className="entry-meta">
          <span>{entry.date}</span>
          {entry.tag ? <span>{entry.tag}</span> : null}
        </div>

        <h1>{entry.title}</h1>
        <p>{entry.body}</p>
      </section>
    </main>
  );
}
