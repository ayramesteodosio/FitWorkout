import { useEffect, useState } from "react";
import storage from "../utils/storage";
import type { WaterLog } from "../utils/storage";

export default function WaterScreen() {
  const [water, setWater] = useState<WaterLog[]>([]);
  const [amount, setAmount] = useState(250);
  const [goal, setGoal] = useState(2000);
  const [editingGoal, setEditingGoal] = useState(false);

  useEffect(() => {
    setWater(storage.getWater());
    setGoal(storage.getWaterGoal().dailyGoalMl);
  }, []);

  function addWater() {
    const log: WaterLog = {
      id: String(Date.now()),
      date: new Date().toISOString(),
      amountMl: amount,
    };
    storage.addWater(log);
    setWater((s) => [...s, log]);
  }

  function saveGoal() {
    storage.setWaterGoal({ dailyGoalMl: goal });
    setEditingGoal(false);
  }

  const today = new Date().toISOString().slice(0, 10);
  const totalToday = water.filter((w) => w.date.slice(0, 10) === today).reduce((a, b) => a + b.amountMl, 0);

  const waterPercent = Math.min(100, Math.round((totalToday / goal) * 100));

  return (
    <div className="page">
      <h2>💧 Consumo de água</h2>

      <div className="card card-gradient">
        <div className="water-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${waterPercent}%` }} />
          </div>
          <div className="progress-stats">
            <span className="big-number">{totalToday} ml</span>
            <span className="progress-label">
              de {goal} ml ({waterPercent}%)
            </span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Meta diária</h3>
        {editingGoal ? (
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="number" value={goal} onChange={(e) => setGoal(Number(e.target.value))} style={{ flex: 1 }} />
            <button className="btn btn-primary" onClick={saveGoal}>
              Salvar
            </button>
            <button className="btn" onClick={() => setEditingGoal(false)}>
              Cancelar
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>
              <strong>{goal} ml</strong> por dia
            </span>
            <button className="btn" onClick={() => setEditingGoal(true)}>
              Editar
            </button>
          </div>
        )}
      </div>

      <div className="card">
        <h3>Adicionar consumo</h3>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            placeholder="ml"
            style={{ flex: 1 }}
          />
          <button className="btn btn-primary" onClick={addWater}>
            Adicionar
          </button>
        </div>
        <div className="quick-amounts">
          <button
            className="btn btn-sm"
            onClick={() => {
              const log: WaterLog = { id: String(Date.now()), date: new Date().toISOString(), amountMl: 250 };
              storage.addWater(log);
              setWater((s) => [...s, log]);
            }}
          >
            250ml
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              const log: WaterLog = { id: String(Date.now()), date: new Date().toISOString(), amountMl: 500 };
              storage.addWater(log);
              setWater((s) => [...s, log]);
            }}
          >
            500ml
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              const log: WaterLog = { id: String(Date.now()), date: new Date().toISOString(), amountMl: 1000 };
              storage.addWater(log);
              setWater((s) => [...s, log]);
            }}
          >
            1L
          </button>
        </div>
      </div>

      <div className="card">
        <h3>Histórico de hoje</h3>
        <ul className="water-history">
          {water
            .filter((w) => w.date.slice(0, 10) === today)
            .slice()
            .reverse()
            .map((w) => (
              <li key={w.id}>
                <span className="time">
                  {new Date(w.date).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                </span>
                <span className="amount">{w.amountMl} ml</span>
              </li>
            ))}
          {water.filter((w) => w.date.slice(0, 10) === today).length === 0 && (
            <li className="muted">Nenhum registro hoje</li>
          )}
        </ul>
      </div>
    </div>
  );
}
