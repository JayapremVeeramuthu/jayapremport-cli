/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const TextReveal = ({ children }) => {
  return (
    <span style={{ overflow: "hidden", display: "inline-block" }}>
      <motion.span
        initial={{ y: "120%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ display: "inline-block" }}
      >
        {children}
      </motion.span>
    </span>
  );
};

export default TextReveal;
