// Photos live in public/photo-strip/ (photo-01.jpg ... photo-24.jpg).
// The strip starts at photo 10, then wraps round to photos 1-9.
const START_AT = 10;
const COUNT = 24;
const photos = Array.from({ length: COUNT }, (_, i) => {
  const n = ((START_AT - 1 + i) % COUNT) + 1;
  return { src: `photo-strip/photo-${String(n).padStart(2, "0")}.jpg`, alt: `Photo ${n}` };
});

export const PhotoStrip = () => (
  <section id="photos" className="photo-strip">
    <h1 className="built-heading">Built from my camera roll</h1>
    <p>A few snapshots from trips and everyday moments, in no particular order.</p>
    <div className="photo-track-wrapper">
      <div className="photo-track">
        {/* Rendered twice so the loop is seamless */}
        {[...photos, ...photos].map((p, i) => (
          <img key={i} src={p.src} alt={p.alt} aria-hidden={i >= photos.length} />
        ))}
      </div>
    </div>
  </section>
);
