import Link from "next/link";
import { writingEntries } from "@/data/content";

export default function WritingEntryPage({
  params,
}: {
  params: { slug: string };
}) {
  const entry = writingEntries.find((item) => item.slug === params.slug);

  if (!entry) {
    return (
      <main className="page-shell">
        <section className="content-page">
          <h1>Writing</h1>
          <p>Entry not found.</p>
          <Link href="/writing">Back to writing</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="content-page entry-page">
        <Link href="/writing" className="back-link">
          ← Back to writing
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
