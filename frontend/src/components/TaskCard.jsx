export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <div className="bg-white rounded-2xl p-4 flex justify-between items-start border border-lavender/40 shadow-pastel">
      <div>
        <h3 className="text-lg font-semibold text-midnight">{task.title}</h3>
        {task.subject && <p className="text-sm text-midnight/70">{task.subject}</p>}
        {task.dueDate && (
          <p className="text-xs text-midnight/60 mt-1">
            Due {new Date(task.dueDate).toLocaleDateString()}
          </p>
        )}
        {task.details && <p className="text-sm mt-2 text-midnight/80">{task.details}</p>}
      </div>
      <div className="flex flex-col gap-2 items-end">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle?.(task)}
            className="accent-brandBlue w-4 h-4"
          />
          Completed
        </label>
        <button onClick={() => onDelete?.(task)} className="text-xs text-rose-500 hover:underline">
          Delete
        </button>
      </div>
    </div>
  );
}