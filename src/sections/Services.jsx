import { motion } from "framer-motion";
const services = [
  { id: "01", title: "Data & Analytics", desc: "We read the signals others miss — turning behaviour into decisions." },
  { id: "02", title: "Performance Marketing", desc: "Campaigns engineered for growth, measured to the last rupee." },
  { id: "03", title: "Creative & Web", desc: "Design and build that make a brand impossible to forget." },
  { id: "04", title: "Strategy", desc: "We learn your business before we touch a single pixel." },
];
export default function Services() {
  return (
    <section id="services" className="section services">
      <motion.p className="eyebrow" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>What we craft</motion.p>
      <div className="services-grid">
        {services.map((s, i) => (
          <motion.article className="svc-card hoverable" key={s.id} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22,1,0.36,1] }} whileHover={{ y: -10 }}>
            <span className="svc-id">{s.id}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <span className="svc-arrow">→</span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
