import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { FilterStatus, Task } from "../../types";

const STORAGE_KEY = "tasks_pv511";

const DEFAULT_TASKS: Task[] = [
  {
    id: 1,
    text: "Опанувати контрольовані та неконтрольовані елементи",
    completed: false,
    priority: "high",
    date: "2026-11-14",
  },
  {
    id: 2,
    text: "Навчитись використовувати хук useRef для DOM-фокусу",
    completed: true,
    priority: "normal",
    date: "2026-11-13",
  },
];

interface TasksState {
  tasks: Task[];
  filter: FilterStatus;
}

function getInitialTasks(): Task[] {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    return savedTasks ? (JSON.parse(savedTasks) as Task[]) : DEFAULT_TASKS;
  } catch (error) {
    console.error("Помилка читання localStorage:", error);
    return DEFAULT_TASKS;
  }
}

const initialState: TasksState = {
  tasks: getInitialTasks(),
  filter: "all",
};

export const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<Task>) {
      state.tasks.unshift(action.payload);
    },
    toggleTask(state, action: PayloadAction<number | string>) {
      const task = state.tasks.find((item) => item.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    deleteTask(state, action: PayloadAction<number | string>) {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    setFilter(state, action: PayloadAction<FilterStatus>) {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, deleteTask, setFilter } = tasksSlice.actions;

export default tasksSlice.reducer;