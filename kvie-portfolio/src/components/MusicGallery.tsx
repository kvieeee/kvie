import { motion } from "framer-motion";
export const MusicGallery = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true}}
      className="music-gallery"
    >
      <h1 className="built-heading">🎧 Built from my playlist</h1>
      <div className="spotify-grid">
      <iframe style={{ borderRadius: "12px" }} src="https://open.spotify.com/embed/track/5ZkITfPpcNPnyYGTibkO6m?utm_source=generator&theme=0" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        <iframe style={{ borderRadius: "12px" }} src="https://open.spotify.com/embed/track/154owc59jq3USSwpPISBct?utm_source=generator&theme=0" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        <iframe style={{ borderRadius: "12px" }} src="https://open.spotify.com/embed/track/1dHHWJNYz8SfuDnaV11e67?utm_source=generator&theme=0" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        <iframe style={{ borderRadius: "12px" }} src="https://open.spotify.com/embed/track/6wHaswVnTnXSIOiB8t0Rfq?utm_source=generator&theme=0" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        <iframe style={{ borderRadius: "12px" }} src="https://open.spotify.com/embed/track/0OYN3vyfmDDxDknh12zUp8?utm_source=generator&theme=0" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        <iframe style={{ borderRadius: "12px" }} src="https://open.spotify.com/embed/track/5DIZg9QqSdzgHmkZ2k2F1a?utm_source=generator&theme=0" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
      </div>
    </motion.div>
  );
};
