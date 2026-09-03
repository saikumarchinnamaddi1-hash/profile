import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-circle circle-one"></div>
      <div className="hero-bg-circle circle-two"></div>

      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-small">Hello, I'm</p>

          <h1>
            Sai <span>Kumar</span>
          </h1>

          <h2>Frontend Developer</h2>

          <p className="hero-description">
            Results-driven Frontend Developer with 2 years of experience in
            React.js and Next.js, building responsive and scalable web
            applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Work
              <i className="fa-solid fa-arrow-right"></i>
            </a>

            <a href="/resume.pdf" download className="secondary-btn">
              Download CV
              <i className="fa-solid fa-download"></i>
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa-brands fa-github"></i>
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-card-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className="hero-card"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="profile-circle">
              SK
            </div>

            <h3>React Developer</h3>

            <p>React.js • Next.js • JavaScript</p>

            <div className="code-box">
              <span>&lt;</span>
              <strong>Developer</strong>
              <span>/&gt;</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;