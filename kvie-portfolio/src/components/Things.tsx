import { useState } from "react";
import { motion } from "framer-motion";

const builtItems = [
  {
    title: "DRE - Database Engineering",
    image: "DREAMS.jpg",
    description:
      "During the 3-month internship, I worked with technologies that were outside my comfort zone - PowerShell, C# and database. Although it was challenging at first, I embraced the opportunity to learn and grow.",
  },
  {
    title: "Gnocchi - Cloud & DevOps",
    image: "Gnocchi.jpg",
    description:
      "In my first rotation as a graduate, I led a project to deprecate unused AWS services, leveraging Terraform to automate and streamline the process.",
  },
  {
    title: "Mod Podge - Frontend",
    image: "ModPodge.jpg",
    description:
      "I helped deliver the Line Item Grid, a key accounting component in Xero Invoicing, using modern UI practices. After the graduate program, I returned to Mod Podge and continue building accounting features for customers.",
  },
  {
    title: "TBD - Full Stack",
    image: "GlobalTax.jpg",
    description:
      "In my final graduate rotation, I focused on improving the reliability of Global Tax components and monitoring the system performance and health using New Relic.",
  },
];

const loveItems = [
  {
    title: "Vietnam 🇻🇳",
    image: "Vietnam5.jpg",
    description:
      "I had a great time in Vietnam, trying new foods and immersing myself in the culture. I can't wait to go back!",
  },
  {
    title: "South Korea 🇰🇷",
    image: "gwangan-ning.jpeg",
    description:
      "Turning 20, it was my first solo trip to South Korea - from Seoul, Busan to Jeju, discovering local food, beautiful scenery, and making unforgettable memories.",
  },
  {
    title: "Japan 🇯🇵",
    image: "Japan1.jpg",
    description:
      "From Tokyo to Kyoto and Osaka, this solo journey helped me reflect, recharge, and appreciate both tradition and modernity. P/s: I went to Disneyland alone!",
  },

  {
    title: "Thailand 🇹🇭",
    image: "Thailand.jpg",
    description:
      "I had a great time in Thailand, trying new foods and immersing myself in the culture. I can't wait to go back!",
  },
  {
    title: "Taeyeon's concert 🎤",
    image: "Taeyeon.jpg",
    description:
      "I went to see my childhood's idol after 12 years listening to her music and watching her concert online. It was the best night ever!",
  },
  {
    title: "Australia 🇦🇺",
    image: "Australia.jpg",
    description:
      "I went to Australia to visit my friend and wandered around the country.",
  },
  {
    title: "Hong Kong 🇭🇰",
    image: "Hongkong.jpg",
    description:
      "My trip to Hongkong included late-night walks, shopping, and exploring hidden cultural gems all by myself.",
  },
  {
    title: "New Zealand 🇳🇿",
    image: "NZ2.jpg",
    description:
      "Coming to New Zealand when I was 15, and it's been 8 years since then. I am always grateful for all the memories I've made, all the things I've done and all the people I've met in this journey.",
  },

];


// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Card = ({ title, image, description }: any) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      className={`card ${expanded ? "card-expanded" : ""}`}
      onClick={() => setExpanded(!expanded)}
      whileHover={{ scale: 1.03 }}
      transition={{ layout: { duration: 0.3, type: "spring" } }}
    >
      <img src={image} alt={title} />
      <h3>{title}</h3>
      {expanded && <p>{description}</p>}
    </motion.div>
  );
};

export const Things = () => {
  return (
    <motion.div
      id="things"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h1 id="projects" className="built-heading">Built from my projects</h1>
      <p>
      Throughout my journey at Xero, I rotated through 4 teams with 4 different tech stacks, and plenty of learning along the way. <br /> It gave me a hands-on look at different tools, team dynamics, and the ability to stay adaptable in fast-paced environments.      </p>
      <div className="card-grid">
        {builtItems.map((item, index) => (
          <Card key={index} {...item} />
        ))}
      </div>

      <h1 id="twenties" className="built-heading" style={{ marginTop: "4rem" }}>Built from my 20s</h1>
      <p>
        Ten years from now, I’ll be 32 - and hopefully I can look back and be
        proud of what I did in my 20s. <br /> From traveling solo to chasing
        childhood dreams, and navigating through all the highs and lows in the
        middle.
      </p>
      <div className="card-grid">
        {loveItems.map((item, index) => (
          <Card key={index} {...item} />
        ))}
      </div>
    </motion.div>
  );
};
