function Input({ label, className = '', ...props }) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="text-xs font-semibold uppercase tracking-[0.07em] text-muted">{label}</span>}
      <input
        className={`w-full rounded-md border border-[#2A3B57] bg-surface px-3 py-2.5 text-sm text-text outline-none transition focus:border-accent/70 focus:ring-1 focus:ring-accent/35 ${className}`}
        {...props}
      />
    </label>
  );
}

export default Input;
