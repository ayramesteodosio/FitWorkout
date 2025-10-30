import { useEffect, useState } from "react";
import storage from "../utils/storage";
import type { Workout } from "../utils/storage";

export default function CalendarScreen() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));

  useEffect(() => {
    setWorkouts(storage.getWorkouts());
  }, []);

  // Get current month days
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay();

  const days = [];
  for (let i = 0; i < startDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const weekdayKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

  function isoToWeekdayKey(isoDate: string) {
    // interpret as local date by adding midnight
    const d = new Date(isoDate + "T00:00:00");
    return weekdayKeys[d.getDay()];
  }

  const selectedWorkouts = workouts.filter((w) => {
    if (w.date && w.date.slice(0, 10) === selectedDate) return true;
    const key = isoToWeekdayKey(selectedDate);
    if (w.days && w.days.includes(key)) return true;
    return false;
  });

  function getDayClass(day: number | null) {
    if (!day) return "calendar-day empty";
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const key = isoToWeekdayKey(dateStr);
    const hasWorkout = workouts.some(
      (w) => (w.date && w.date.slice(0, 10) === dateStr) || (w.days && w.days.includes(key))
    );
    const isToday = dateStr === new Date().toISOString().slice(0, 10);
    const isSelected = dateStr === selectedDate;

    return `calendar-day ${hasWorkout ? "has-workout" : ""} ${isToday ? "today" : ""} ${isSelected ? "selected" : ""}`;
  }

  return (
    <div className="page">
      <h2>📅 Calendário</h2>

      <div className="card">
        <h3>{today.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}</h3>
        <div className="calendar">
          <div className="calendar-header">
            <span>Dom</span>
            <span>Seg</span>
            <span>Ter</span>
            <span>Qua</span>
            <span>Qui</span>
            <span>Sex</span>
            <span>Sáb</span>
          </div>
          <div className="calendar-grid">
            {days.map((day, i) => (
              <div
                key={i}
                className={getDayClass(day)}
                onClick={() => {
                  if (day) {
                    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                    setSelectedDate(dateStr);
                  }
                }}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Treinos em {new Date(selectedDate + "T00:00:00").toLocaleDateString("pt-BR")}</h3>
        {selectedWorkouts.length === 0 ? (
          <p className="muted">Nenhum treino neste dia</p>
        ) : (
          <ul className="workout-list">
            {selectedWorkouts.map((w) => {
              const done = w.exercises.every((e) => e.done);
              const doneCount = w.exercises.filter((e) => e.done).length;
              return (
                <li key={w.id} className="workout-item">
                  <div>
                    <strong>{w.name}</strong>
                    <div className="muted">
                      {doneCount}/{w.exercises.length} exercícios completos
                    </div>
                  </div>
                  <span className={done ? "badge badge-success" : "badge badge-pending"}>
                    {done ? "✓" : `${doneCount}/${w.exercises.length}`}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
