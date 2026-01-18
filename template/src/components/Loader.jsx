/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const loaderVariants = {
  hidden: { y: 0 },
  exit: {
    y: "-100%",
    transition: {
      duration: 1.2,
      ease: [0.77, 0, 0.175, 1],
    },
  },
};

const textVariants = {
  hidden: { y: "120%" },
  visible: {
    y: 0,
    transition: {
      duration: 1,
      ease: [0.77, 0, 0.175, 1],
    },
  },
};

const Loader = () => {
  return (
    <motion.div
      className="loader"
      variants={loaderVariants}
      initial="hidden"
      animate="hidden"
      exit="exit"
    >
      <div className="loader-inner">
        <div className="loader-text">
          <motion.span
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            Jayaprem
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;