import { eachDayOfInterval, format, subDays } from "date-fns";

const COLORS = ["#f4f4fb", "#ffd6e8", "#fbb7d8", "#d8c7ff", "#8ab4ff"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Heatmap({ completions = {} }) {
  const today = new Date();
  const days = eachDayOfInterval({ start: subDays(today, 364), end: today });
  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="overflow-auto border border-lavender/40 rounded-2xl">
      <table className="min-w-full text-xs text-center">
        <thead className="bg-softWhite">
          <tr>
            <th className="px-3 py-2 text-left text-midnight/60">Week</th>
            {WEEKDAYS.map(day => (
              <th key={day} className="px-2 py-2 text-midnight/60 font-medium">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map(week => (
            <tr key={format(week[0], "yyyy-'W'II")} className="odd:bg-blush/30 even:bg-white">
              <td className="px-3 py-2 text-left text-midnight/50">
                {format(week[0], "MMM d")}
              </td>
              {WEEKDAYS.map((_, idx) => {
                const day = week[idx];
                if (!day) {
                  return <td key={idx} className="px-2 py-2" />;
                }
                const key = format(day, "yyyy-MM-dd");
                const value = completions[key] || 0;
                const color = COLORS[Math.min(value, COLORS.length - 1)];
                return (
                  <td key={key} className="px-2 py-2">
                    <div
                      className="w-6 h-6 rounded-md border border-white/60 mx-auto"
                      style={{ backgroundColor: color }}
                      title={`${key}: ${value} completions`}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}