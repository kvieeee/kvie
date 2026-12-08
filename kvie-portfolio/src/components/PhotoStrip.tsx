// Photos live in public/photo-strip/ (photo-01.jpg ... photo-24.jpg)
const photos = Array.from({ length: 24 }, (_, i) => ({
  src: `photo-strip/photo-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: `Photo ${i + 1}`,
}));

export const PhotoStrip = () => (
  <section id="photos" className="photo-strip">
    <h1 className="built-heading">Built from my camera roll</h1>
    <p>A few snapshots from trips and everyday moments, in no particular order.</p>
    <div className="photo-track-wrapper">
      <div className="photo-track">
        {/* Rendered twice so the loop is seamless */}
        {[...photos, ...photos].map((p, i) => (
          <img key={i} src={p.src} alt={p.alt} loading="lazy" aria-hidden={i >= photos.length} />
        ))}
      </div>
    </div>
  </section>
);
