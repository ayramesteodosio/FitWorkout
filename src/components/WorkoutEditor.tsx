import { useState } from "react";
import type { Workout, Exercise } from "../utils/storage";
import CategorySelect from "./CategorySelect";

type Props = {
  workout?: Workout | null;
  onCancel: () => void;
  onSave: (w: Workout) => void;
};

export default function WorkoutEditor({ workout, onCancel, onSave }: Props) {
  const [name, setName] = useState(workout?.name ?? "");
  const [exercises, setExercises] = useState<Exercise[]>(workout?.exercises ?? []);
  const [categories, setCategories] = useState<string[]>(workout?.categories ?? []);
  const [days, setDays] = useState<string[]>(workout?.days ?? []);

  function addExercise() {
    setExercises((s) => [...s, { id: String(Date.now()), name: "Novo exercício" } as Exercise]);
  }

  function updateExercise(id: string, patch: Partial<Exercise>) {
    setExercises((s) => s.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  }

  function removeExercise(id: string) {
    setExercises((s) => s.filter((e) => e.id !== id));
  }

  function save() {
    const w: Workout = {
      id: workout?.id ?? String(Date.now()),
      date: workout?.date ?? new Date().toISOString(),
      name,
      exercises,
      categories,
      days,
    };
    onSave(w);
  }

  const hasValidName = name.trim().length > 0;
  const hasAtLeastOneExerciseWithName = exercises.some((ex) => (ex.name || "").trim().length > 0);
  const formValid = hasValidName && hasAtLeastOneExerciseWithName;

  return (
    <div className="page">
      <h2>✏️ {workout?.id ? "Editar Treino" : "Novo Treino"}</h2>

      <div className="card">
        <label style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>Nome do treino</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Treino A - Peito e Tríceps" />
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Configuração</h3>
        <label style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>Categorias (selecione várias)</label>
        <div style={{ marginBottom: 12 }}>
          <CategorySelect
            options={["Força", "Cardio", "Mobilidade", "Fullbody", "Pernas", "Peito", "Costas"]}
            value={categories}
            onChange={setCategories}
          />
        </div>

        <label style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>Dias da semana</label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
          {[
            ["sun", "Dom"],
            ["mon", "Seg"],
            ["tue", "Ter"],
            ["wed", "Qua"],
            ["thu", "Qui"],
            ["fri", "Sex"],
            ["sat", "Sáb"],
          ].map(([k, label]) => (
            <button
              key={String(k)}
              onClick={() => {
                const ks = String(k);
                setDays((prev) => (prev.includes(ks) ? prev.filter((x) => x !== ks) : [...prev, ks]));
              }}
              className={`btn ${days.includes(String(k)) ? "btn-primary" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>

        <h3 style={{ marginTop: 0 }}>Exercícios</h3>
        {exercises.length === 0 && <p className="muted">Nenhum exercício adicionado</p>}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {exercises.map((ex) => (
            <div key={ex.id} className="exercise-editor">
              <input
                value={ex.name}
                onChange={(e) => updateExercise(ex.id, { name: e.target.value })}
                placeholder="Nome do exercício"
                style={{ marginBottom: 8 }}
              />
              <div className="exercise-inputs">
                <input
                  type="number"
                  placeholder="Séries"
                  value={ex.sets ?? ""}
                  onChange={(e) => updateExercise(ex.id, { sets: e.target.value ? Number(e.target.value) : undefined })}
                />
                <input
                  type="number"
                  placeholder="Reps"
                  value={ex.reps ?? ""}
                  onChange={(e) => updateExercise(ex.id, { reps: e.target.value ? Number(e.target.value) : undefined })}
                />
                <input
                  type="number"
                  placeholder="Peso (kg)"
                  value={ex.weightKg ?? ""}
                  onChange={(e) =>
                    updateExercise(ex.id, { weightKg: e.target.value ? Number(e.target.value) : undefined })
                  }
                />
                <button className="btn btn-sm" onClick={() => removeExercise(ex.id)}>
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
          <button className="btn btn-secondary" onClick={addExercise}>
            + Adicionar exercício
          </button>
          {!formValid && (
            <div style={{ color: "var(--danger)", marginTop: 6, fontSize: 13 }}>
              Preencha um nome para o treino e adicione pelo menos 1 exercício com nome.
            </div>
          )}
          <button className="btn btn-primary" onClick={save} disabled={!formValid}>
            💾 Salvar treino
          </button>
          <button className="btn" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
