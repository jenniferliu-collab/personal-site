import Image from "next/image";
import { mediaItems } from "@/data/content";

export default function Media() {
  return (
    <main className="page-shell">
      <section className="content-page">
        <h1>Media</h1>

        <div className="timeline">
          {mediaItems.map((item) => (
            <article key={item.title} className="timeline-item">
              <div className="timeline-content">
                <h2>{item.title}</h2>
                {item.summary ? <p>{item.summary}</p> : null}

                {item.type === "image" && item.image ? (
                  <div className="media-frame image-frame">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={900}
                      height={700}
                      className="media-image"
                    />
                  </div>
                ) : item.embed ? (
                  <div className="media-frame video-frame compact-video">
                    <iframe
                      src={item.embed}
                      title={item.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="media-video"
                    />
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}