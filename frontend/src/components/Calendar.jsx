import { format, isSameDay } from "date-fns";

export default function Calendar({ tasks }) {
  const now = new Date();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const weeks = [];
  const current = new Date(firstDay);
  current.setDate(current.getDate() - current.getDay());

  while (current <= lastDay || current.getDay() !== 0) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      const dateCopy = new Date(current);
      const tasksForDay = tasks.filter(task => task.dueDate && isSameDay(new Date(task.dueDate), dateCopy));
      week.push({ date: dateCopy, tasks: tasksForDay });
      current.setDate(current.getDate() + 1);
    }
    weeks.push(week);
  }

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="bg-white rounded-2xl border border-lavender/40 p-4 shadow-pastel">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-midnight">Calendar</h3>
        <span className="text-midnight/60 text-sm">{format(now, "MMMM yyyy")}</span>
      </div>
      <div className="grid grid-cols-7 text-center text-sm text-midnight/60 mb-2">
        {weekdays.map(day => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {weeks.flat().map((day, index) => (
          <div
            key={`${day.date.toISOString()}-${index}`}
            className={`border border-lavender/40 rounded-xl p-2 min-h-[100px] ${
              day.date.getMonth() === now.getMonth()
                ? "bg-blush/50 text-midnight"
                : "bg-softWhite text-midnight/40"
            }`}
          >
            <p className="text-xs">{format(day.date, "d")}</p>
            <div className="mt-1 flex flex-col gap-1">
              {day.tasks.slice(0, 2).map(task => (
                <span key={task._id} className="text-xs bg-brandBlue/20 text-brandBlue rounded px-1 truncate">
                  {task.title}
                </span>
              ))}
              {day.tasks.length > 2 && (
                <span className="text-xs text-midnight/60">+{day.tasks.length - 2} more</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}