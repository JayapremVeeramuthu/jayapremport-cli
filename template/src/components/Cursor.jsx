/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const Cursor = () => {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const smoothX = useSpring(x, { stiffness: 300, damping: 30 });
  const smoothY = useSpring(y, { stiffness: 300, damping: 30 });

  const [variant, setVariant] = useState("default");
  const [label, setLabel] = useState("");
useEffect(() => {
  let isScrolling = false;

  const onScroll = () => {
    isScrolling = true;
    clearTimeout(window.__scrollTimer);
    window.__scrollTimer = setTimeout(() => {
      isScrolling = false;
    }, 120);
  };

  const move = (e) => {
    if (isScrolling) return; // 🔥 SCROLL TIME = NO CURSOR UPDATE
    x.set(e.clientX - 8);
    y.set(e.clientY - 8);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("mousemove", move);

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("mousemove", move);
  };
}, [x, y]);


  return (
    <>
      <motion.div
        className={`cursor-dot ${variant}`}
        style={{ x: smoothX, y: smoothY }}
      />
      <motion.div
        className={`cursor-ring ${variant}`}
        style={{ x: smoothX, y: smoothY }}
      >
        {label && <span className="cursor-label">{label}</span>}
      </motion.div>
    </>
  );
};

export default Cursor;
