import { motion } from 'framer-motion';

function Card({ children, className = '', hover = false, title, actions, footer }) {
  return (
    <motion.div
      whileHover={hover ? { y: -2 } : undefined}
      transition={{ duration: 0.16 }}
      className={`glass rounded-md p-4 ${className}`}
    >
      {(title || actions) && (
        <div className="panel-titlebar">
          <h3 className="panel-title">{title}</h3>
          {actions}
        </div>
      )}
      {children}
      {footer && <div className="mt-4 border-t border-[#2A3B57] pt-3">{footer}</div>}
    </motion.div>
  );
}

export default Card;
