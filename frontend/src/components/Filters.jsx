export default function Filters({ filters, setFilters, subjects }) {
  return (
    <div className="bg-white rounded-2xl border border-lavender/40 p-4 flex flex-wrap gap-4 shadow-pastel">
      <select
        value={filters.subject || ""}
        onChange={e => setFilters(f => ({ ...f, subject: e.target.value || null }))}
        className="bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
      >
        <option value="">All subjects</option>
        {subjects.map(subject => (
          <option key={subject} value={subject}>
            {subject}
          </option>
        ))}
      </select>
      <label className="text-sm flex items-center gap-2">
        From:
        <input
          type="date"
          value={filters.from || ""}
          onChange={e => setFilters(f => ({ ...f, from: e.target.value || null }))}
          className="bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
        />
      </label>
      <label className="text-sm flex items-center gap-2">
        To:
        <input
          type="date"
          value={filters.to || ""}
          onChange={e => setFilters(f => ({ ...f, to: e.target.value || null }))}
          className="bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
        />
      </label>
      <select
        value={filters.sort || "asc"}
        onChange={e => setFilters(f => ({ ...f, sort: e.target.value }))}
        className="bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
      >
        <option value="asc">Due soonest</option>
        <option value="desc">Due latest</option>
      </select>
    </div>
  );
}