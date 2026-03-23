import { useState } from 'react';

function TagInput({ value, onChange, placeholder = 'Type and press Enter' }) {
  const [draft, setDraft] = useState('');

  const addTag = (tag) => {
    const clean = tag.trim();
    if (!clean || value.includes(clean)) return;
    onChange([...value, clean]);
  };

  const removeTag = (tag) => {
    onChange(value.filter((item) => item !== tag));
  };

  return (
    <div className="space-y-3 rounded-md border border-[#2A3B57] bg-surface p-3">
      <div className="flex flex-wrap gap-2">
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-md border border-accent/35 bg-accent/15 px-2 py-1 text-xs text-accent"
          >
            {tag}
            <button className="text-text/80" onClick={() => removeTag(tag)} type="button">
              +
            </button>
          </span>
        ))}
      </div>
      <input
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            addTag(draft);
            setDraft('');
          }
        }}
        placeholder={placeholder}
        className="w-full rounded-md border border-[#2A3B57] bg-[#0B1220] px-2.5 py-2 text-sm text-text outline-none placeholder:text-muted"
      />
    </div>
  );
}

export default TagInput;
