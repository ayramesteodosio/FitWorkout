import { useEffect, useState } from "react";
import storage from "../utils/storage";
import type { Workout, WaterLog } from "../utils/storage";

type Props = {
  onNavigate?: (page: "water" | "workouts") => void;
};

export default function Home({ onNavigate }: Props) {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [water, setWater] = useState<WaterLog[]>([]);
  const [waterGoal, setWaterGoal] = useState(2000);

  useEffect(() => {
    setWorkouts(storage.getWorkouts());
    setWater(storage.getWater());
    setWaterGoal(storage.getWaterGoal().dailyGoalMl);
  }, []);

  const todayDate = new Date();
  const today = todayDate.toISOString().slice(0, 10);
  const weekdayKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const todayKey = weekdayKeys[todayDate.getDay()];

  const todayWorkouts = workouts.filter((w) => {
    if (w.date && w.date.slice(0, 10) === today) return true;
    if (w.days && w.days.includes(todayKey)) return true;
    return false;
  });
  const totalToday = water.filter((w) => w.date.slice(0, 10) === today).reduce((a, b) => a + b.amountMl, 0);

  const waterPercent = Math.min(100, Math.round((totalToday / waterGoal) * 100));

  // Treinos na semana (últimos 7 dias)
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 7);
  // count workouts in last 7 days considering scheduled days
  const weekWorkouts = workouts.filter((w) => {
    if (w.date) {
      const d = new Date(w.date);
      return d >= weekStart;
    }
    // if recurring, approximate by checking if any weekday in last 7 days matches
    if (w.days && w.days.length > 0) {
      for (let i = 0; i < 7; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = weekdayKeys[d.getDay()];
        if (w.days.includes(key)) return true;
      }
    }
    return false;
  }).length;

  return (
    <div className="page">
      <div className="hero-title">
        <h1 className="gradient-text">FitWorkout</h1>
        <p className="subtitle">Seu progresso fitness</p>
      </div>

      {/* Card Água */}
      <div className="card card-gradient">
        <div className="card-header">
          <span className="icon">💧</span>
          <h3>Consumo de água</h3>
        </div>
        <div className="water-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${waterPercent}%` }} />
          </div>
          <div className="progress-stats">
            <span className="big-number">{waterPercent}%</span>
            <span className="progress-label">
              {totalToday} ml / {waterGoal} ml
            </span>
          </div>
        </div>
      </div>

      {/* Treinos de hoje */}
      <div className="card">
        <div className="card-header">
          <span className="icon">🏋️</span>
          <h3>Treino de hoje</h3>
        </div>
        {todayWorkouts.length === 0 ? (
          <p className="muted">Nenhum treino agendado para hoje</p>
        ) : (
          <ul className="workout-list">
            {todayWorkouts.map((w) => {
              const done = w.exercises.every((e) => e.done);
              return (
                <li key={w.id} className="workout-item">
                  <span>{w.name}</span>
                  <span className={done ? "badge badge-success" : "badge badge-pending"}>
                    {done ? "✓ Completo" : "Pendente"}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Cards lado a lado */}
      <div className="grid-2">
        <div className="card card-small">
          <div className="stat-icon">📅</div>
          <div className="stat-number">{weekWorkouts}</div>
          <div className="stat-label">Treinos na semana</div>
        </div>
        <div className="card card-small">
          <div className="stat-icon">📋</div>
          <div className="stat-number">{workouts.length}</div>
          <div className="stat-label">Treinos criados</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button className="btn btn-primary btn-block" onClick={() => onNavigate?.("water")}>
          <span className="icon">💧</span>
          Registrar água
        </button>
        <button className="btn btn-secondary btn-block" onClick={() => onNavigate?.("workouts")}>
          <span className="icon">🏋️</span>
          Ver treinos
        </button>
      </div>
    </div>
  );
}
