import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// import Lenis from "@studio-freight/lenis";
import "./styles/globals.css";

// const lenis = new Lenis({
//   smooth: true,
//   lerp: 0.08,
//   wheelMultiplier: 1,
//   smoothTouch: false,
// });

// function raf(time) {
//   lenis.raf(time);
//   requestAnimationFrame(raf);
// }
// requestAnimationFrame(raf);

// /* OPTIONAL BUT PRO */
// window.addEventListener("resize", () => {
//   lenis.resize();
// });

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);