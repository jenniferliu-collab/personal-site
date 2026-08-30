import Link from "next/link";
import { researchEntries } from "@/data/content";

export default function Research() {
  return (
    <main className="page-shell">
      <section className="content-page">
        <h1>Research</h1>

        <div className="entry-list">
          {researchEntries.map((entry) => (
            <article key={`${entry.date}-${entry.title}`} className="entry-card">
              <div className="entry-meta">
                <span>{entry.date}</span>
                {entry.tag ? <span>{entry.tag}</span> : null}
              </div>

              <Link href={`/research/${entry.slug}`} className="entry-link">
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