// Fade + slide up
// Fade only (NO translate)
export const fadeUp = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};


// Stagger children
export const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

// Scale in (cards)
export const scaleIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};
<motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
/>
