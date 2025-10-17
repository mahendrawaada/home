import Link from 'next/link';

export default function Home() {
  return (
    <section className="home">
      <div className="hero">
        <div className="hero-content">
          <h2>Mahendrwada Sri Rama Chandra Murthy</h2>
          <p className="lead">
            Celebrated musician, teacher, and performer. Welcome to the official site showcasing performances,
            biography, gallery and lesson offerings.
          </p>
          <div className="hero-actions">
            <Link href="/biography"><a className="btn">Learn more</a></Link>
            <Link href="/lessons"><a className="btn btn-outline">Lessons</a></Link>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://picsum.photos/seed/murthy/900/500" alt="Mahendrwada Sri Rama Chandra Murthy" />
        </div>
      </div>

      <section className="highlights">
        <article>
          <h3>Performances</h3>
          <p>Selected live recordings and recitals from concerts and festivals.</p>
        </article>
        <article>
          <h3>Teaching</h3>
          <p>One-on-one and group lessons in classical techniques and repertoire.</p>
        </article>
        <article>
          <h3>Gallery</h3>
          <p>Photos, sheet music scans and behind-the-scenes images.</p>
        </article>
      </section>

      <section className="cta">
        <h3>Book a Lesson or Invite for a Performance</h3>
        <p>Email: <a href="mailto:contact@example.com">contact@example.com</a></p>
      </section>
    </section>
  );
}