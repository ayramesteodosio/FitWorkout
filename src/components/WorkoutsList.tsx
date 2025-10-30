import type { Workout } from "../utils/storage";
import { useState } from "react";
import WorkoutDetailModal from "./WorkoutDetailModal";

type Props = {
  items: Workout[];
  onEdit: (w: Workout) => void;
  onDelete: (id: string) => void;
  onSave?: (w: Workout) => void;
};

const CATEGORY_COLORS: Record<string, string> = {
  Força: "#ef4444",
  Cardio: "#f59e0b",
  Mobilidade: "#10b981",
  Fullbody: "#6366f1",
  Pernas: "#ec4899",
  Peito: "#06b6d4",
  Costas: "#8b5cf6",
};

function colorFromId(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
  return `hsl(${h}deg 70% 55%)`;
}

export default function WorkoutsList({ items, onEdit, onDelete, onSave }: Props) {
  const [open, setOpen] = useState<Workout | null>(null);

  return (
    <>
      <div>
        {items.length === 0 && <div className="card">Nenhum treino registrado</div>}

        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          {items.map((w) => (
            <li key={w.id} className="card" style={{ marginBottom: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <strong>{w.name}</strong>
                  <div style={{ fontSize: 12, color: "#9ca3af" }}>
                    {w.date ? new Date(w.date).toLocaleString() : ""}
                  </div>
                  <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                    {(w.categories || []).map((c) => (
                      <div
                        key={c}
                        className="badge"
                        style={{ background: CATEGORY_COLORS[c] ?? "rgba(255,255,255,0.06)" }}
                      >
                        {c}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn" onClick={() => onEdit(w)}>
                    Editar
                  </button>
                  <button className="btn" onClick={() => onDelete(w.id)}>
                    Remover
                  </button>
                </div>
              </div>

              <div style={{ marginTop: 12 }}>
                <button
                  className="btn open-exercises-btn btn-block"
                  onClick={() => setOpen(w)}
                  aria-label={`Abrir exercícios de ${w.name}`}
                >
                  <div className="label-row">
                    <div className="color-pill" style={{ background: colorFromId(w.id || String(Math.random())) }} />
                    <div
                      style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}
                    >
                      <div style={{ fontWeight: 800, fontSize: 15 }}>{w.name ? "Exercícios" : "Exercícios"}</div>
                      <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 700 }}>
                        {w.exercises.length} itens
                      </div>
                    </div>
                  </div>
                </button>
              </div>

              {w.days && w.days.length > 0 && (
                <div style={{ marginTop: 12, display: "flex", gap: 6 }}>
                  {w.days.map((d) => {
                    const map: Record<string, string> = {
                      sun: "Dom",
                      mon: "Seg",
                      tue: "Ter",
                      wed: "Qua",
                      thu: "Qui",
                      fri: "Sex",
                      sat: "Sáb",
                    };
                    return (
                      <span key={d} className="badge" style={{ background: "rgba(255,255,255,0.03)" }}>
                        {map[d] ?? d}
                      </span>
                    );
                  })}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
      {open && (
        <WorkoutDetailModal
          workout={open}
          onClose={() => setOpen(null)}
          onSave={(updated) => {
            if (typeof onSave === "function") onSave(updated);
          }}
        />
      )}
    </>
  );
}
