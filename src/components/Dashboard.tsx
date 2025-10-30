import { useEffect, useState } from "react";
import storage from "../utils/storage";
import type { WaterLog } from "../utils/storage";

export default function Dashboard() {
  const [water, setWater] = useState<WaterLog[]>([]);
  const [amount, setAmount] = useState(250);

  useEffect(() => {
    setWater(storage.getWater());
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

  const totalToday = water
    .filter((w) => w.date.slice(0, 10) === new Date().toISOString().slice(0, 10))
    .reduce((a, b) => a + b.amountMl, 0);

  return (
    <div className="page">
      <h2>Dashboard</h2>
      <section className="card">
        <h3>Consumo de água</h3>
        <p>
          Total hoje: <strong>{totalToday} ml</strong>
        </p>
        <div style={{ display: "flex", gap: 8 }}>
          <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
          <button onClick={addWater}>Adicionar</button>
        </div>
      </section>

      <section className="card">
        <h3>Registros recentes</h3>
        <ul>
          {water
            .slice()
            .reverse()
            .slice(0, 10)
            .map((w) => (
              <li key={w.id}>
                {new Date(w.date).toLocaleString()} — {w.amountMl} ml
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
