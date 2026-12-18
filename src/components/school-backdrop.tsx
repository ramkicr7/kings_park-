"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function SchoolBackdrop() {
  const { scrollYProgress } = useScroll();
  const rise = useTransform(scrollYProgress, [0, 1], ["0vh", "-54vh"]);
  const drift = useTransform(scrollYProgress, [0, 1], ["0vw", "16vw"]);
  const turn = useTransform(scrollYProgress, [0, 1], [-12, 28]);

  return (
    <div className="school-backdrop" aria-hidden="true">
      <motion.div className="sun-orbit" style={{ y: rise, rotate: turn }} />
      <motion.div className="dot-arc" style={{ x: drift, rotate: turn }} />
    </div>
  );
}
