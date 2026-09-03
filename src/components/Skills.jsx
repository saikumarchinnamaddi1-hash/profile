import { motion } from "framer-motion";

const skills = [
  {
    name: "React.js",
    icon: "fa-brands fa-react",
  },
  {
    name: "Next.js",
    icon: "fa-solid fa-n",
  },
  {
    name: "JavaScript",
    icon: "fa-brands fa-js",
  },
  {
    name: "TypeScript",
    icon: "fa-solid fa-code",
  },
  {
    name: "HTML",
    icon: "fa-brands fa-html5",
  },
  {
    name: "CSS",
    icon: "fa-brands fa-css3-alt",
  },
  {
    name: "Bootstrap",
    icon: "fa-brands fa-bootstrap",
  },
  {
    name: "Redux Toolkit",
    icon: "fa-solid fa-database",
  },
  {
    name: "Node.js",
    icon: "fa-brands fa-node-js",
  },
  {
    name: "NPM",
    icon: "fa-brands fa-npm",
  },
  {
    name: "FastAPI",
    icon: "fa-solid fa-server",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section section-gray">
      <div className="container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>My Skills</span>
          <h2>Technologies I work with</h2>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -7 }}
            >
              <div className="skill-icon">
                <i className={skill.icon}></i>
              </div>

              <h3>{skill.name}</h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;