import { useCallback, useEffect, useState } from "react";
import Calendar from "../components/Calendar";
import TaskForm from "../components/TaskForm";
import { apiFetch } from "../api/apiClient";
import { useAuth } from "../context/AuthContext";

export default function CalendarPage() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState([]);

  const loadTasks = useCallback(async () => {
    const data = await apiFetch("/tasks", { token });
    setTasks(data);
  }, [token]);

  useEffect(() => {
    const handle = setTimeout(() => {
      loadTasks();
    }, 0);
    return () => clearTimeout(handle);
  }, [loadTasks]);

  const handleAddTask = async values => {
    await apiFetch("/tasks", { method: "POST", body: values, token });
    loadTasks();
  };

  return (
    <main className="p-6 lg:p-10 grid lg:grid-cols-2 gap-6 text-midnight">
      <Calendar tasks={tasks} />
      <TaskForm onSubmit={handleAddTask} />
    </main>
  );
}