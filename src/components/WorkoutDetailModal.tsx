import { useState, useEffect } from "react";
import type { Workout, Exercise } from "../utils/storage";

type Props = {
  workout: Workout | null;
  onClose: () => void;
  onSave: (w: Workout) => void;
};

export default function WorkoutDetailModal({ workout, onClose, onSave }: Props) {
  const [local, setLocal] = useState<Workout | null>(workout);

  useEffect(() => setLocal(workout ? { ...workout } : null), [workout]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, []);

  if (!local) return null;

  function toggleDone(exId: string) {
    setLocal((l) => {
      if (!l) return l;
      return { ...l, exercises: l.exercises.map((e) => (e.id === exId ? { ...e, done: !e.done } : e)) };
    });
  }

  function save() {
    if (!local) return;
    onSave(local);
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              className="color-pill"
              style={{
                background: `hsl(${
                  (local.id || "").split("").reduce((a, c) => a + c.charCodeAt(0), 0) % 360
                }deg 70% 55%)`,
                width: 14,
                height: 40,
                borderRadius: 8,
              }}
            />
            <h3 style={{ margin: 0, fontSize: 18 }}>{local.name}</h3>
          </div>
          <button className="modal-close" onClick={onClose}>
            Fechar
          </button>
        </div>
        <div className="modal-body">
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 8 }}>Exercícios</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {local.exercises.map((e: Exercise) => (
              <div key={e.id} className="modal-exercise-row">
                <label className="fancy-checkbox" style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
                  <input type="checkbox" checked={!!e.done} onChange={() => toggleDone(e.id)} />
                  <span aria-hidden className="fancy-box">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </label>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{e.name}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>
                    {e.sets ?? "-"} séries · {e.reps ?? "-"} reps · {e.weightKg ?? 0}kg
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn btn-primary" onClick={save}>
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}
