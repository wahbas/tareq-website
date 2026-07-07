import { motion } from "framer-motion";

export const FadeIn = ({ children, delay = 0, y = 40, className = "", ...rest }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ type: "spring", stiffness: 100, damping: 20, delay }}
    className={className}
    {...rest}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children }) => (
  <span className="text-sm uppercase tracking-[0.2em] font-semibold text-indigo-500 mb-4 block">
    {children}
  </span>
);

export const Container = ({ children, className = "" }) => (
  <div className={`max-w-7xl mx-auto px-6 lg:px-8 ${className}`}>{children}</div>
);
