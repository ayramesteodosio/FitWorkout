import { useState } from "react";
import "./AppLayout.css";
import Home from "./components/Home";
import WaterScreen from "./components/WaterScreen";
import WorkoutsScreen from "./components/WorkoutsScreen";
import CalendarScreen from "./components/CalendarScreen";

type Page = "home" | "water" | "workouts" | "calendar";

function App() {
  const [page, setPage] = useState<Page>("home");

  return (
    <div className="app">
      <main>
        {page === "home" && <Home onNavigate={setPage} />}
        {page === "water" && <WaterScreen />}
        {page === "workouts" && <WorkoutsScreen />}
        {page === "calendar" && <CalendarScreen />}
      </main>

      <nav className="bottom-nav">
        <div className="nav-container">
          <button className={`nav-item ${page === "home" ? "active" : ""}`} onClick={() => setPage("home")}>
            <span className="nav-icon">🏠</span>
            <span>Home</span>
          </button>
          <button className={`nav-item ${page === "water" ? "active" : ""}`} onClick={() => setPage("water")}>
            <span className="nav-icon">💧</span>
            <span>Água</span>
          </button>
          <button className={`nav-item ${page === "workouts" ? "active" : ""}`} onClick={() => setPage("workouts")}>
            <span className="nav-icon">🏋️</span>
            <span>Treinos</span>
          </button>
          <button className={`nav-item ${page === "calendar" ? "active" : ""}`} onClick={() => setPage("calendar")}>
            <span className="nav-icon">📅</span>
            <span>Calendário</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
