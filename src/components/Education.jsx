import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>Education</span>
          <h2>My academic background</h2>
        </motion.div>

        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="education-icon">
            <FiBookOpen />
          </div>

          <div>
            <h3>Bachelor of Arts</h3>

            <h4>
              Sri Venkateswara Arts College, S.V University, Tirupati
            </h4>

            <p>January 2021 - August 2023</p>

            <strong>67%</strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;