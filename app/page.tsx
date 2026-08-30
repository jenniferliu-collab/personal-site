import Image from "next/image";

export default function Home() {
  return (
    <main className="home">
      <div className="hero">
        <div className="hero-copy">
          <h1>Jennifer Liu</h1>

          <p className="intro">
            Hi! I&apos;m an undergrad at Yale majoring in computer science and
            economics. I&apos;m interested in deep learning, complex systems, and
            creative uses of technology. Most of all, I like following interesting
            questions wherever they lead. This site is a home for some of the
            things I&apos;m working on and thinking about, from research and essays
            to poetry and music.
          </p>
        </div>

        <div className="portrait-frame">
          <Image
            src="/portrait.jpg"
            alt="Jennifer Liu"
            width={340}
            height={420}
            priority
            className="portrait"
          />
        </div>
      </div>
    </main>
  );
}