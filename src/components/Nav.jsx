import { motion } from "framer-motion";

const links = [
  { label: "Vision", href: "#hero" },
  { label: "Studio", href: "#about" },
  { label: "Craft", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <motion.header
      className="nav"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.8 }}
    >
      <a href="#hero" className="nav-logo hoverable">
        <span className="nav-dot" />OCULARITY
      </a>
      <nav className="nav-links">
        {links.map((l) => (
          <a key={l.label} href={l.href} className="hoverable">{l.label}</a>
        ))}
      </nav>
      <a href="#contact" className="nav-cta hoverable">Start a project</a>
    </motion.header>
  );
}
