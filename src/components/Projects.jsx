import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const Projects = () => {
  return (
    <section id="projects" className="section section-gray">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>Projects</span>
          <h2>Some things I've built</h2>
        </motion.div>

        <motion.div
          className="project-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="project-image">
            <div className="project-window">
              <div className="window-top">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="dashboard-preview">
                <div className="preview-sidebar"></div>

                <div className="preview-content">
                  <div className="preview-title"></div>

                  <div className="preview-cards">
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>

                  <div className="preview-chart"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="project-content">
            <span className="project-label">Featured Project</span>

            <h3>HelpDesk Management System</h3>

            <p>
              A multi-layout support management application designed with
              separate Admin, Client and Guest experiences.
            </p>

            <div className="project-tags">
              <span>React</span>
              <span>Next.js</span>
              <span>Bootstrap</span>
              <span>Redux</span>
              <span>Firebase</span>
            </div>

            <div className="project-buttons">
              <a href="#contact" className="project-btn">
                <FiExternalLink /> Live Demo
              </a>

              <a href="#contact" className="project-btn outline">
                <FiGithub /> Source Code
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;