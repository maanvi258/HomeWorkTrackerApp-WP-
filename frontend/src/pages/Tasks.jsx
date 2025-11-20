import { useCallback, useEffect, useMemo, useState } from "react";
import TaskCard from "../components/TaskCard";
import Filters from "../components/Filters";
import { apiFetch } from "../api/apiClient";
import { useAuth } from "../context/AuthContext";

export default function Tasks() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ subject: null, from: null, to: null, sort: "asc" });

  const loadTasks = useCallback(async () => {
    const params = new URLSearchParams();
    if (filters.subject) params.set("subject", filters.subject);
    if (filters.from) params.set("from", filters.from);
    if (filters.to) params.set("to", filters.to);

    const query = params.toString();
    const url = query ? `/tasks?${query}` : "/tasks";
    const data = await apiFetch(url, { token });
    setTasks(data);
  }, [filters.from, filters.subject, filters.to, token]);

  useEffect(() => {
    const handle = setTimeout(() => {
      loadTasks();
    }, 0);
    return () => clearTimeout(handle);
  }, [loadTasks]);

  const sortedTasks = useMemo(() => {
    const copy = [...tasks];
    return copy.sort((a, b) => {
      const first = new Date(a.dueDate || 0).getTime();
      const second = new Date(b.dueDate || 0).getTime();
      return filters.sort === "asc" ? first - second : second - first;
    });
  }, [tasks, filters.sort]);

  const subjects = [...new Set(tasks.map(task => task.subject).filter(Boolean))];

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

  return (
    <main className="p-6 lg:p-10 grid gap-6 text-midnight">
      <Filters filters={filters} setFilters={setFilters} subjects={subjects} />
      <div className="grid gap-4">
        {sortedTasks.map(task => (
          <TaskCard key={task._id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
        ))}
        {!sortedTasks.length && <p className="text-midnight/60">No tasks match the selected filters.</p>}
      </div>
    </main>
  );
}