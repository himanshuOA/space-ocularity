import { motion } from "framer-motion";

export default function ScrollProgress({ progress }) {
  return <motion.div className="scroll-progress" style={{ scaleX: progress }} />;
}
