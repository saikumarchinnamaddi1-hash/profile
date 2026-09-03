import { motion } from "framer-motion";
import { FiBriefcase, FiCheckCircle } from "react-icons/fi";

const Experience = () => {
  const responsibilities = [
    "Developed responsive web applications using React.js and Next.js.",
    "Built reusable UI components using Tailwind CSS and React-Bootstrap.",
    "Integrated third-party libraries and APIs into web applications.",
    "Worked with TypeScript and JavaScript for scalable frontend development.",
    "Maintained and improved existing application codebases.",
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>Experience</span>
          <h2>My professional journey</h2>
        </motion.div>

        <motion.div
          className="experience-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="experience-header">
            <div className="company-icon">
              <FiBriefcase />
            </div>

            <div>
              <h3>React Developer</h3>
              <h4>Spruko Technologies Pvt Ltd.</h4>
            </div>

            <span className="experience-date">
              July 2024 - July 2026
            </span>
          </div>

          <p className="experience-description">
            Working as a React Developer, contributing to multiple web
            application projects using React.js and Next.js with TypeScript
            and JavaScript.
          </p>

          <div className="responsibilities">
            {responsibilities.map((item) => (
              <div className="responsibility" key={item}>
                <FiCheckCircle />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;