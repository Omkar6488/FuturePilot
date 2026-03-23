import { AnimatePresence, motion } from 'framer-motion';

function Modal({ open, title, children, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 8, opacity: 0 }}
            className="glass w-full max-w-lg rounded-md p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="panel-titlebar">
              <h3 className="panel-title">{title}</h3>
              <button onClick={onClose} className="text-xs font-semibold uppercase tracking-[0.08em] text-muted" type="button">
                Close
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Modal;
