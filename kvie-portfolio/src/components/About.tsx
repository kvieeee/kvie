import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const skills = [
  "React",
  "TypeScript",
  "JavaScript",
  "HTML & CSS",
  "AWS",
  "Cloud & DevOps",
  "Databases",
];

export const About = () => {
  return (
    <motion.div
      id="about"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true}}
    >
      <div className="about-container">
        {/* Top Centered Section */}
        <div className="center-section">
          <img src="kvie-profile7.jpg" alt="Kvie" className="kvie-profile" />
          <section className="about-text">
            <h1>KVIE NGUYEN</h1>
            <p>I build, break, and learn - usually in that order.</p>
            <div className="connect-container">
              <div className="social-icons">
                <a href="https://www.linkedin.com/in/kvie-nguyen-gra112023/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                <a href="https://github.com/kvieeee" target="_blank" rel="noreferrer"><FaGithub /></a>
                <a href="https://www.instagram.com/kvieeee" target="_blank" rel="noreferrer"><FaInstagram /></a>
              </div>
            </div>
          </section>
        </div>

        {/* 3-Grid Section */}
        <div className="about-grid">
          <section className="experience">
            {/* <h1>Experience</h1> */}
            <img src="experience1.png" alt="Experience" className="things-logo" />
            <div className="entry">
              <h3 className="entry-title">Intermediate Software Engineer</h3>
              <p className="entry-org">Xero Accounting Software, Wellington (HQ)</p>
              <p className="entry-date">Jul 2026 – Present</p>
            </div>
            <div className="entry">
              <h3 className="entry-title">Associate Software Engineer</h3>
              <p className="entry-org">Xero Accounting Software, Wellington (HQ)</p>
              <p className="entry-date">Feb 2025 – Jul 2026</p>
            </div>
            <div className="entry">
              <h3 className="entry-title">Graduate Software Engineer</h3>
              <p className="entry-org">Xero Accounting Software, Wellington (HQ)</p>
              <p className="entry-date">Feb 2024 – Feb 2025</p>
            </div>
            <div className="entry">
              <h3>Intern Software Engineer</h3>
              <p className="entry-org">Xero Accounting Software, Wellington (HQ)</p>
              <p className="entry-date">Nov 2022 – Feb 2023</p>
            </div>
          </section>

          <section className="education">
            {/* <h1>Education</h1> */}
            <img src="education1.png" alt="Education" className="things-logo" />

            <div className="entry">
              <h3>Bachelor of Software Engineering with Honours, BE(Hons) - Third Year</h3>
              <p className="entry-org">University of Canterbury</p>
              <p className="entry-date">2020 – 2023</p>
            </div>
            <div className="entry">
              <h3>Bachelor of Computer Science</h3>
              <p className="entry-org">University of Canterbury</p>
              <p className="entry-date">2023</p>
            </div>
            <div className="entry">
              <h3>NCEA Level 2 & 3 Endorsement</h3>
              <p className="entry-org">Avonside Girls' High School</p>
              <p className="entry-date">2018 – 2019</p>
            </div>
          </section>
          <section className="achievement">
            {/* <h1>Achievements</h1> */}
            <img src="achievement1.png" alt="Achievement" className="things-logo" />
            <div className="entry">
              <h3>AWS Certified Developer - Associate</h3>
              <p className="entry-org">Amazon Web Services (AWS)</p>
              <p className="entry-date">2024</p>
            </div>
            <div className="entry">
              <h3>UC Engineering International Scholarship</h3>
              <p className="entry-org">University of Canterbury</p>
              <p className="entry-date">2020</p>
            </div>
            <div className="entry">
              <h3>AGHS International Student Awards</h3>
              <p className="entry-org">Avonside Girls’ High School</p>
              <p className="entry-date">2019</p>
            </div>
            <div className="entry">
              <h3>NCEA Level 3 Endorsed with Excellence</h3>
              <p className="entry-org">Avonside Girls’ High School</p>
              <p className="entry-date">2019</p>
            </div>

          </section>

         
        </div>

        <div className="skills">
          <h3>Things I work with</h3>
          <ul className="skills-list">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};
