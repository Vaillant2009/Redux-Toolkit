// src/App.tsx
import { useEffect, useMemo } from "react";
import { Header } from "./components/Header";
import { TaskForm } from "./components/TaskForm";
import { TaskStats } from "./components/TaskStats";
import { TodoList } from "./components/TodoList";
import { Counter } from "./components/Counter";
import type { Task, Priority } from "./types";
import { addTask, deleteTask, setFilter, toggleTask } from "./store/slices/tasksSlice";
import { useAppDispatch, useAppSelector } from "./store/hooks";

export function App() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const filter = useAppSelector((state) => state.tasks.filter);

  // Зберігаємо стан завдань у localStorage після кожної зміни.
  useEffect(() => {
    try {
      localStorage.setItem("tasks_pv511", JSON.stringify(tasks));
    } catch (error) {
      console.error("Помилка збереження в localStorage:", error);
    }
  }, [tasks]);

  // Похідний стан обчислюємо без додаткового useState.
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const activeCount = total - completed;

  // Синхронізуємо заголовок вкладки з кількістю активних завдань.
  useEffect(() => {
    document.title =
      activeCount > 0
        ? `(${activeCount}) Завдань залишилось | Task List`
        : "Всі справи виконано! 🎉 | Task List";
  }, [activeCount]);

  const handleAddTask = (taskData: {
    text: string;
    priority: Priority;
    date: string;
  }) => {
    const newTask: Task = {
      id: Date.now(),
      text: taskData.text,
      priority: taskData.priority,
      date: taskData.date || undefined,
      completed: false,
    };

    dispatch(addTask(newTask));
  };

  const handleToggleTask = (id: number | string) => {
    dispatch(toggleTask(id));
  };

  const handleDeleteTask = (id: number | string) => {
    dispatch(deleteTask(id));
  };

  const displayedTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <main className="app-container">
      <Header />
      <TaskForm onAddTask={handleAddTask} />
      <TaskStats
        total={total}
        completed={completed}
        currentFilter={filter}
        onFilterChange={(nextFilter) => dispatch(setFilter(nextFilter))}
      />
      <TodoList
        tasks={displayedTasks}
        currentFilter={filter}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
      <Counter />
    </main>
  );
}

export default App;
