import { motion } from "framer-motion";
import "../App.css";  

export const Self = () => {
  return (
    <motion.div
      id="kvie"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ amount: 0.5 }}
    >
      <img src="/kvie-logo.png" alt="Kvie Logo" className="kvie-logo" />
      <div className="kvie-info">
        <p className="kvie-text">
          a dream you dream alone is only a dream, <br /> a dream you dream together is reality.
        </p>
      </div>
    </motion.div>
  );
};