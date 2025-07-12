import { motion } from "framer-motion";
import "../App.css";
import inspire from "../data/inspire";

const InspirationJar = ({inspireIndex } : {inspireIndex: number}) => {
  const { quote, author } = inspire[inspireIndex]
  return (
    <motion.div
      className="inspiration-jar"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <p>{quote}</p>
      {author && <p className="inspiration-author">— {author}</p>}
    </motion.div>
  );
  
};

export default InspirationJar;
