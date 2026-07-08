import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const acts = [
  "I · Sphere of Data",
  "II · Structured Grid",
  "III · The Helix",
  "IV · Galaxy of Growth",
];

export default function ActLabel({ progress }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    return progress.on("change", (v) => {
      const i = Math.min(acts.length - 1, Math.floor(v * acts.length));
      setIdx(i);
    });
  }, [progress]);

  return (
    <div className="act-label">
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
        >
          {acts[idx]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
