// Photos live in public/photo-strip/ (photo-02.jpg ... photo-30.jpg; photos 01 and 26 were removed).
// The strip starts at photo 10, runs to the end, then wraps round to photos 2-9.
const START_AT = 10;
const NUMBERS = Array.from({ length: 29 }, (_, i) => i + 2).filter((n) => n !== 26); // 2..30 without 26
const start = NUMBERS.indexOf(START_AT);
const photos = [...NUMBERS.slice(start), ...NUMBERS.slice(0, start)].map((n) => ({
  src: `photo-strip/photo-${String(n).padStart(2, "0")}.jpg`,
  alt: `Photo ${n}`,
}));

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
