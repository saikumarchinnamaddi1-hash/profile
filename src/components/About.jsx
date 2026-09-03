import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>About Me</span>
          <h2>Building modern web experiences</h2>
        </motion.div>

        <div className="about-grid">

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p>
              I am a passionate Frontend Developer with 2 years
              of experience working with React.js and Next.js.
            </p>

            <p>
              I focus on creating responsive, scalable and
              user-friendly web applications using modern
              frontend technologies.
            </p>

            <p>
              I have hands-on experience with reusable components,
              API integration, state management and third-party
              libraries.
            </p>
          </motion.div>

          <div className="about-cards">

            <motion.div
              className="info-card"
              whileHover={{ y: -8 }}
            >
              <i className="fa-solid fa-code"></i>

              <h3>Clean Code</h3>

              <p>
                Reusable and maintainable React components.
              </p>
            </motion.div>

            <motion.div
              className="info-card"
              whileHover={{ y: -8 }}
            >
              <i className="fa-solid fa-layer-group"></i>

              <h3>Modern UI</h3>

              <p>
                Responsive interfaces with clean layouts.
              </p>
            </motion.div>

            <motion.div
              className="info-card"
              whileHover={{ y: -8 }}
            >
              <i className="fa-solid fa-bolt"></i>

              <h3>Performance</h3>

              <p>
                Optimized applications with better user experience.
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;