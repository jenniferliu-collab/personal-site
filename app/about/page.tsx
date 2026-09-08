export default function About() {
  return (
    <main className="page-shell">
      <section className="content-page about-page">
        <h1>About me</h1>

        <div className="about-timeline">
          <span className="timeline-line" aria-hidden="true" />

          <section className="about-section">
            <p className="timeline-placeholder">My interests</p>
          </section>

          <section className="about-section">
            <p className="timeline-placeholder">ADD YOUR TEXT HERE</p>
          </section>

          <section className="about-section">
            <p className="timeline-placeholder">ADD YOUR TEXT HERE</p>
          </section>
        </div>
      </section>
    </main>
  );
}