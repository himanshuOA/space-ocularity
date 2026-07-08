import { motion } from "framer-motion";
const reveal = { hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22,1,0.36,1] } } };
const stats = [
  { n: "50+", l: "Brands grown" },
  { n: "12", l: "Countries" },
  { n: "8", l: "Years in focus" },
  { n: "∞", l: "Curiosity" },
];
export default function About() {
  return (
    <section id="about" className="section about">
      <motion.p className="eyebrow" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>The studio</motion.p>
      <motion.h2 className="big-statement" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
        A team of bright, creative minds who understand the <em>fabric of every business</em> — from global corporations to founders with nothing but an idea.
      </motion.h2>
      <div className="stats">
        {stats.map((s, i) => (
          <motion.div className="stat hoverable" key={s.l} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.7, delay: i * 0.12 }}>
            <div className="stat-n">{s.n}</div>
            <div className="stat-l">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
