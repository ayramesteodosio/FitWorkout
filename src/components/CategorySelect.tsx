import { useState, useRef, useEffect } from "react";

type Props = {
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  single?: boolean;
};

export default function CategorySelect({
  options,
  value,
  onChange,
  placeholder = "Selecionar...",
  single = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  function toggleOpt(opt: string) {
    if (single) {
      onChange([opt]);
      setOpen(false);
      return;
    }

    const idx = value.indexOf(opt);
    if (idx >= 0) onChange(value.filter((v) => v !== opt));
    else onChange([...value, opt]);
  }

  return (
    <div className="category-select" ref={ref}>
      <div className="chip-row" onClick={() => setOpen((s) => !s)}>
        {value.length === 0 ? (
          <div className="placeholder">{placeholder}</div>
        ) : (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {value.map((v) => (
              <div key={v} className="chip">
                {v}
              </div>
            ))}
          </div>
        )}
        <div className="caret">▾</div>
      </div>

      {open && (
        <div className="dropdown">
          {options.map((opt) => {
            const sel = value.includes(opt);
            return (
              <div key={opt} className={`option ${sel ? "selected" : ""}`} onClick={() => toggleOpt(opt)}>
                <div>{opt}</div>
                {sel && <div className="tick">✓</div>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
