export default function About() {
  return (
    <section className="page about">
      <h2>About This Site</h2>
      <p>
        This site is a simple, accessible static website built with Next.js and React to showcase the work and teaching of
        Mahendrwada Sri Rama Chandra Murthy.
      </p>

      <h3>Features</h3>
      <ul>
        <li>Static pages for fast loading and easy hosting</li>
        <li>Simple gallery with placeholder images</li>
        <li>Lessons & contact information</li>
      </ul>

      <h3>Customization</h3>
      <p>
        Replace placeholder images in /public or change URLs in pages/gallery.js. Update contact emails and biography content
        inside the pages folder.
      </p>
    </section>
  );
}