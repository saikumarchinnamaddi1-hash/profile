import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
} from "react-icons/fi";

const Contact = () => {
  return (
    <section id="contact" className="section section-gray">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>Contact</span>
          <h2>Let's work together</h2>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Have a project or opportunity?</h3>

            <p>
              I'm currently open to discussing React Developer and Frontend
              Developer opportunities.
            </p>

            <div className="contact-item">
              <div>
                <FiMail />
              </div>

              <span>saikumarchinnamaddi1@gmail.com</span>
            </div>

            <div className="contact-item">
              <div>
                <FiPhone />
              </div>

              <span>+91 7416514509</span>
            </div>

            <div className="contact-item">
              <div>
                <FiMapPin />
              </div>

              <span>Hyderabad, Telangana</span>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              placeholder="Your Message"
              rows="6"
              required
            ></textarea>

            <button type="submit" className="primary-btn">
              Send Message <FiSend />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;