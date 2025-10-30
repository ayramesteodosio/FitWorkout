export type Exercise = {
  id: string;
  name: string;
  sets?: number;
  reps?: number;
  weightKg?: number;
  done?: boolean;
};

export type Workout = {
  id: string;
  date?: string; // optional ISO date for single-instance workouts
  name: string;
  exercises: Exercise[];
  categories?: string[];
  days?: string[]; // weekdays, e.g. ['mon','wed']
};

export type WaterLog = {
  id: string;
  date: string; // ISO date-time
  amountMl: number;
};

export type WaterGoal = {
  dailyGoalMl: number;
};

const STORAGE_KEYS = {
  WORKOUTS: "fw:workouts",
  WATER: "fw:water",
  WATER_GOAL: "fw:water_goal",
};

function readJson<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw) as T;
  } catch (e) {
    console.error("storage read error", e);
    return defaultValue;
  }
}

function writeJson<T>(key: string, data: T) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error("storage write error", e);
  }
}

export const storage = {
  getWorkouts(): Workout[] {
    return readJson<Workout[]>(STORAGE_KEYS.WORKOUTS, []);
  },
  saveWorkouts(items: Workout[]) {
    writeJson(STORAGE_KEYS.WORKOUTS, items);
  },
  addWorkout(w: Workout) {
    const items = storage.getWorkouts();
    items.push(w);
    storage.saveWorkouts(items);
  },
  updateWorkout(updated: Workout) {
    const items = storage.getWorkouts().map((w) => (w.id === updated.id ? updated : w));
    storage.saveWorkouts(items);
  },
  removeWorkout(id: string) {
    const items = storage.getWorkouts().filter((w) => w.id !== id);
    storage.saveWorkouts(items);
  },
  getWater(): WaterLog[] {
    return readJson<WaterLog[]>(STORAGE_KEYS.WATER, []);
  },
  addWater(log: WaterLog) {
    const items = storage.getWater();
    items.push(log);
    writeJson(STORAGE_KEYS.WATER, items);
  },
  getWaterGoal(): WaterGoal {
    return readJson<WaterGoal>(STORAGE_KEYS.WATER_GOAL, { dailyGoalMl: 2000 });
  },
  setWaterGoal(goal: WaterGoal) {
    writeJson(STORAGE_KEYS.WATER_GOAL, goal);
  },
};

export default storage;
