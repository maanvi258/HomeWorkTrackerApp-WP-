import { useCallback, useEffect, useMemo, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import Pomodoro from "../components/Pomodoro";
import Heatmap from "../components/Heatmap";
import { apiFetch } from "../api/apiClient";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetch("/tasks", { token });
      setTasks(data);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const upcoming = useMemo(() => {
    return [...tasks]
      .filter(task => !task.completed)
      .sort((a, b) => new Date(a.dueDate || 0) - new Date(b.dueDate || 0))
      .slice(0, 3);
  }, [tasks]);

  const completionCounts = useMemo(() => {
    const counts = {};
    tasks.forEach(task => {
      if (task.completed && task.completedAt) {
        const key = task.completedAt.slice(0, 10);
        counts[key] = (counts[key] || 0) + 1;
      }
    });
    return counts;
  }, [tasks]);

  const handleAddTask = async values => {
    await apiFetch("/tasks", { method: "POST", body: values, token });
    loadTasks();
  };

  const toggleTask = async task => {
    await apiFetch(`/tasks/${task._id}`, {
      method: "PUT",
      body: { completed: !task.completed },
      token
    });
    loadTasks();
  };

  const deleteTask = async task => {
    await apiFetch(`/tasks/${task._id}`, { method: "DELETE", token });
    loadTasks();
  };

  const handlePomodoroComplete = async () => {
    if (!tasks.length) return;
    await apiFetch(`/tasks/${tasks[0]._id}/pomodoro`, { method: "POST", token });
    loadTasks();
  };

  return (
    <main className="p-6 lg:p-10 grid gap-6 text-midnight">
      <section className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid gap-6">
          <TaskForm onSubmit={handleAddTask} />
          <div className="bg-white rounded-2xl border border-lavender/40 p-4 shadow-pastel">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Upcoming Tasks</h2>
              <span className="text-sm text-midnight/60">{tasks.length} total</span>
            </div>
            {loading ? (
              <p className="text-midnight/60">Loading...</p>
            ) : upcoming.length ? (
              <div className="grid gap-4">
                {upcoming.map(task => (
                  <TaskCard key={task._id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
                ))}
              </div>
            ) : (
              <p className="text-midnight/60">No upcoming tasks</p>
            )}
          </div>
        </div>
        <div className="grid gap-6">
          <Pomodoro onComplete={handlePomodoroComplete} />
          <div className="bg-white rounded-2xl border border-lavender/40 p-4 shadow-pastel">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">Streak Heatmap</h3>
              <span className="text-sm text-midnight/60">Last 365 days</span>
            </div>
            <Heatmap completions={completionCounts} />
          </div>
        </div>
      </section>
    </main>
  );
}