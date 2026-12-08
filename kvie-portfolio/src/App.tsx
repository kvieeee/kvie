import "./App.css";
import { Self } from "./components/Self";
import { About } from "./components/About";
import { Things } from "./components/Things";
import { SideProjects } from "./components/SideProjects";
import { PhotoStrip } from "./components/PhotoStrip";
import { Nav } from "./components/Nav";

const App: React.FC = () => {
  return (
    <>
    <Nav />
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
      <SideProjects />
      <PhotoStrip />
      <footer className="footer-section">
        <div>© Kvie Nguyen, 2026.</div>
        <a href="#kvie" className="back-to-top">↑ Back to top</a>
      </footer>
    </div>
    </>
  );
};

export default App;
