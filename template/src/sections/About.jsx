/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { about } from "../data/portfolio.config";


/* Animation variants */
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const About = () => {
  return (
    <motion.section
      className="about"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {/* LEFT */}
      <motion.div className="about-left" variants={fadeUp}>
        <h2>
          About <span>Me</span>
        </h2>

        <p className="about-summary">{about.summary}</p>

        <motion.div className="about-highlights" variants={container}>
          {about.highlights.map((item, index) => (
            <motion.div
              key={index}
              className="about-pill"
              variants={fadeUp}
              whileHover={{ y: -4 }}
            >
              {item}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* RIGHT */}
      <motion.div
        className="about-right"
        variants={fadeUp}
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        <div className="about-exp-card">
          <h3>{about.experience}</h3>
          <p>Professional Experience</p>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default About;