import { useEffect, useState } from "react";
import inspires from "./data/inspire";
import "./App.css";
import { Self } from "./components/Self";
import { About } from "./components/About";
import { Things } from "./components/Things";
import { SoshiCorner } from "./components/SoshiCorner";

const App: React.FC = () => {
  const [inspireIndex, setInspireIndex] = useState<number>(0);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * inspires.length);
    setInspireIndex(randomIndex);
  }, []);

  const handleNewInspire = () => {
    const randomIndex = Math.floor(Math.random() * inspires.length);
    setInspireIndex(randomIndex);
  };

  return (
    <div className="container">
      <section id="kvie">
        <Self />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="things">
        <Things />
      </section>
      <div className="footer-content">
        <SoshiCorner inspireIndex={inspireIndex} onNewInspire={handleNewInspire} />
      </div>
      <footer className="footer-section">
        <div>© kvie, July 2025.</div>
      </footer>
    </div>
  );
};

export default App;
