import { motion } from "framer-motion";

const line = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 1.8 } } };
const word = {
  hidden: { opacity: 0, y: 70, rotateX: -50 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
};
const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (d) => ({ opacity: 1, y: 0, transition: { delay: 1.8 + d, duration: 0.8 } }),
};

export default function Hero() {
  const headline = ["We", "see", "what", "data", "hides."];
  return (
    <section id="hero" className="section hero">
      <motion.p className="eyebrow" variants={fade} custom={0.1} initial="hidden" animate="show">
        Data-driven creative studio · Jaipur → Worldwide
      </motion.p>
      <motion.h1 className="hero-title" variants={line} initial="hidden" animate="show">
        {headline.map((w, i) => (
          <span className="word-wrap" key={i}>
            <motion.span className={`word ${w === "hides." ? "grad" : ""}`} variants={word}>{w}</motion.span>
          </span>
        ))}
      </motion.h1>
      <motion.p className="hero-sub" variants={fade} custom={1.0} initial="hidden" animate="show">
        Ocularity Analytics turns raw numbers into brands that grow — data science,
        performance marketing and creative craft, orbiting one idea: clarity.
      </motion.p>
      <motion.div className="hero-cta" variants={fade} custom={1.3} initial="hidden" animate="show">
        <a href="#work" className="btn btn-solid hoverable">Explore the work</a>
        <a href="#contact" className="btn btn-line hoverable">Let's talk</a>
      </motion.div>
      <motion.div className="scroll-cue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 1 }}>
        <span>Scroll · the data takes shape</span>
      </motion.div>
    </section>
  );
}
