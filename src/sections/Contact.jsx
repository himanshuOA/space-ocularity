import { motion } from "framer-motion";
export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <motion.p className="eyebrow" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>Let's begin</motion.p>
      <motion.h2 className="contact-title" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}>
        Got a brand worth <span className="grad">growing?</span>
      </motion.h2>
      <motion.a href="mailto:hello@ocularityanalytics.com" className="btn btn-solid big hoverable" initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} whileHover={{ scale: 1.04 }}>Start the conversation</motion.a>
      <footer className="footer">
        <div className="footer-links"><a href="#" className="hoverable">Instagram</a><a href="#" className="hoverable">LinkedIn</a><a href="#" className="hoverable">Journal</a></div>
        <p>© {new Date().getFullYear()} Ocularity Analytics — Jaipur, India</p>
      </footer>
    </section>
  );
}
