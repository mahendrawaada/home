const IMAGES = [
  { id: 1, src: 'https://picsum.photos/seed/m1/800/600', caption: 'On stage' },
  { id: 2, src: 'https://picsum.photos/seed/m2/800/600', caption: 'Rehearsal' },
  { id: 3, src: 'https://picsum.photos/seed/m3/800/600', caption: 'Portrait' },
  { id: 4, src: 'https://picsum.photos/seed/m4/800/600', caption: 'With students' },
  { id: 5, src: 'https://picsum.photos/seed/m5/800/600', caption: 'Backstage' },
  { id: 6, src: 'https://picsum.photos/seed/m6/800/600', caption: 'Event' }
];

export default function Gallery() {
  return (
    <section className="page gallery">
      <h2>Gallery</h2>
      <p>Click images for a closer look (placeholder images are used).</p>
      <div className="gallery-grid">
        {IMAGES.map(img => (
          <figure key={img.id} className="gallery-item">
            <img src={img.src} alt={img.caption} />
            <figcaption>{img.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}