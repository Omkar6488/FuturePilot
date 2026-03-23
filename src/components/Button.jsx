import { motion } from 'framer-motion';

function Button({ children, className = '', variant = 'primary', ...props }) {
  const variantClass = {
    primary: 'border border-accent/40 bg-accent/20 text-text hover:bg-accent/30',
    ghost: 'border border-[#2A3B57] bg-transparent text-muted hover:text-text hover:border-accent/45',
    subtle: 'border border-[#2A3B57] bg-surface/80 text-text hover:border-accent/35',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -1 }}
      className={`rounded-md px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition ${
        variantClass[variant] || variantClass.primary
      } ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default Button;
