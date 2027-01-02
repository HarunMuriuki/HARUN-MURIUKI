"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function SectionDrop({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: -64 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      // viewport={{ once: true, amount: 0.12, margin: "0px 0px -60px 0px" }}
      transition={{
        y: { type: "spring", stiffness: 165, damping: 19, mass: 0.9 },
        opacity: { duration: 0.32, ease: "easeOut" },
      }}
    >
      {children}
    </motion.div>
  );
}
