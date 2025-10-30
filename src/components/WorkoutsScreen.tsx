import { useEffect, useState } from "react";
import storage from "../utils/storage";
import type { Workout } from "../utils/storage";
import WorkoutsList from "./WorkoutsList";
import WorkoutEditor from "./WorkoutEditor";
import CategorySelect from "./CategorySelect";

export default function WorkoutsScreen() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [editing, setEditing] = useState<Workout | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const categories = ["Força", "Cardio", "Mobilidade", "Fullbody", "Pernas", "Peito", "Costas"];
  const weekdayKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

  function colorFromId(id: string) {
    // deterministic hue from id hash
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
    const hue = h;
    return `hsl(${hue}deg 70% 55%)`;
  }

  useEffect(() => {
    setWorkouts(storage.getWorkouts());
  }, []);

  function startNew() {
    setEditing({ id: "", date: new Date().toISOString(), name: "", exercises: [] });
  }

  function saveWorkout(w: Workout) {
    if (!w.id || w.id === "") {
      w.id = String(Date.now());
      storage.addWorkout(w);
      setWorkouts((s) => [...s, w]);
    } else {
      storage.updateWorkout(w);
      setWorkouts((s) => s.map((x) => (x.id === w.id ? w : x)));
    }
    setEditing(null);
  }

  function removeWorkout(id: string) {
    storage.removeWorkout(id);
    setWorkouts((s) => s.filter((w) => w.id !== id));
  }

  const visible = categoryFilter ? workouts.filter((w) => (w.categories || []).includes(categoryFilter)) : workouts;

  if (editing) {
    return <WorkoutEditor workout={editing} onCancel={() => setEditing(null)} onSave={saveWorkout} />;
  }

  return (
    <div className="page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h2>🏋️ Treinos</h2>
        <button className="btn btn-primary" onClick={startNew}>
          + Novo treino
        </button>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
        <label style={{ color: "#9ca3af", fontWeight: 600 }}>Filtrar por categoria</label>
        <div style={{ width: 220 }}>
          <CategorySelect
            options={categories}
            value={categoryFilter ? [categoryFilter] : []}
            onChange={(v) => setCategoryFilter(v.length ? v[0] : null)}
            single
          />
        </div>
      </div>

      <WorkoutsList
        items={visible}
        onEdit={(w) => setEditing(w)}
        onDelete={removeWorkout}
        onSave={(w) => {
          storage.updateWorkout(w);
          setWorkouts((s) => s.map((x) => (x.id === w.id ? w : x)));
        }}
      />

      <div style={{ marginTop: 20 }} className="card">
        <h3>Agendamentos</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {weekdayKeys.map((k) => (
            <div key={k} style={{ minWidth: 80 }}>
              <strong style={{ textTransform: "uppercase" }}>{k}</strong>
              <div style={{ fontSize: 12, color: "#9ca3af" }}>
                {workouts
                  .filter((w) => (w.days || []).includes(k))
                  .map((w) => (
                    <div key={w.id} style={{ marginBottom: 6 }}>
                      <span
                        className="badge"
                        style={{
                          background: colorFromId(w.id),
                          color: "#fff",
                          padding: "6px 10px",
                          borderRadius: 10,
                          display: "inline-block",
                        }}
                      >
                        {w.name}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
