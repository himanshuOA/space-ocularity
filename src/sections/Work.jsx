import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
const projects = [
  { name: "Longbottom Coffee & Tea", tag: "Web · Performance", year: "2024" },
  { name: "Jaguar Land Rover — AMP", tag: "Performance", year: "2023" },
  { name: "Mauli Cashmere", tag: "Web · Performance", year: "2024" },
  { name: "Nitika Gujral", tag: "Social", year: "2023" },
];
export default function Work() {
  const [h, setH] = useState(null);
  return (
    <section id="work" className="section work">
      <motion.p className="eyebrow" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>Selected work</motion.p>
      <motion.h2 className="big-statement" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8 }}>Brands we brought into focus.</motion.h2>
      <div className="work-list">
        {projects.map((p, i) => (
          <motion.a href="#" className="work-row hoverable" key={p.name} onMouseEnter={() => setH(i)} onMouseLeave={() => setH(null)} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.6, delay: i * 0.08 }}>
            <span className="work-name">{p.name}</span>
            <span className="work-meta"><span className="work-tag">{p.tag}</span><span className="work-year">{p.year}</span></span>
            <AnimatePresence>{h === i && <motion.span className="work-glow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />}</AnimatePresence>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
