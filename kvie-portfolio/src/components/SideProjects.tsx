import { motion } from "framer-motion";

const projects = [
  {
    title: "PocketPop",
    image: "side-projects/pocketpop-trip.png",
    link: "https://kvieeee.github.io/PocketPop/",
    description:
      "I was getting bored of Notion, so I made PocketPop. It holds every flight, hotel and place for my upcoming trips and shows me how much I'm spending.",
  },
];

export const SideProjects = () => (
  <motion.section
    id="side-projects"
    className="side-projects"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
  >
    <h1 className="built-heading">Built for fun</h1>
    <p>Little things I make on the side.</p>
    <div className="side-project-list">
      {projects.map((p) => (
        <a
          key={p.title}
          className="side-project"
          href={p.link}
          target="_blank"
          rel="noreferrer"
        >
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
          <div className="side-project-text">
            <h2 className="side-project-title">{p.title}</h2>
            <p>{p.description}</p>
            <span className="side-project-link">Check out PocketPop →</span>
          </div>
        </a>
      ))}
    </div>
  </motion.section>
);
