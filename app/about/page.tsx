import {
  clubs,
  favoriteSongs,
  intellectualInterests,
} from "@/data/content";

export default function About() {
  return (
    <main className="page-shell">
      <section className="content-page about-page">
        <h1>About me</h1>

        <div className="stacked-sections">
          <section className="about-section">
            <h2>What I’m interested in</h2>
            <ul>
              {intellectualInterests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </section>

          <section className="about-section">
            <h2>Clubs and activities</h2>
            <ul>
              {clubs.map((club) => (
                <li key={club}>{club}</li>
              ))}
            </ul>
          </section>

          <section className="about-section">
            <h2>Favorite songs</h2>
            <ul>
              {favoriteSongs.map((song) => (
                <li key={song}>{song}</li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}