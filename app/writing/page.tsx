import Link from "next/link";
import { writingEntries } from "@/data/content";

export default function Writing() {
  return (
    <main className="page-shell">
      <section className="content-page">
        <h1>Writing</h1>

        <div className="entry-list">
          {writingEntries.map((entry) => (
            <article key={`${entry.date}-${entry.title}`} className="entry-card">
              <div className="entry-meta">
                <span>{entry.date}</span>
                {entry.tag ? <span>{entry.tag}</span> : null}
              </div>

              <Link href={`/writing/${entry.slug}`} className="entry-link">
                <h2>{entry.title}</h2>
              </Link>

              <p>{entry.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}