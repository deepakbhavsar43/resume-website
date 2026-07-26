import { motion } from "framer-motion";

const easing = [0.19, 1, 0.22, 1];

// Fade-up scroll reveal
export function Reveal({ children, delay = 0, y = 28, className = "", ...rest }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: easing }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

// Masked line reveal — each line slides up from behind an overflow-hidden mask
export function MaskLine({ children, delay = 0, className = "", duration = 0.9 }) {
  return (
    <span className="reveal-mask">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration, delay, ease: easing }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// Masked line that triggers on scroll into view
export function MaskLineInView({ children, delay = 0, className = "", duration = 0.9 }) {
  return (
    <span className="reveal-mask">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "110%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration, delay, ease: easing }}
      >
        {children}
      </motion.span>
    </span>
  );
}
