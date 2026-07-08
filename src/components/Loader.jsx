import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let n = 0;
    const iv = setInterval(() => {
      n += Math.random() * 12;
      if (n >= 100) { n = 100; clearInterval(iv); setTimeout(() => setDone(true), 500); }
      setPct(Math.floor(n));
    }, 90);
    return () => clearInterval(iv);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="loader" exit={{ opacity: 0, transition: { duration: 0.8 } }}>
          <motion.div
            className="loader-ring"
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9 }}
          />
          <div className="loader-brand">OCULARITY</div>
          <div className="loader-pct">{pct}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
