function ProgressBar({ value, max = 100 }) {
  const width = `${Math.max(0, Math.min(100, (value / max) * 100))}%`;

  return (
    <div className="h-1.5 w-full overflow-hidden rounded bg-[#0B1220]">
      <div
        className="h-full rounded bg-accent transition-all duration-500"
        style={{ width }}
      />
    </div>
  );
}

export default ProgressBar;
