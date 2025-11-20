import { useState } from "react";

const initialValues = { title: "", subject: "", details: "", dueDate: "" };

export default function TaskForm({ onSubmit }) {
  const [values, setValues] = useState(initialValues);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit?.(values);
    setValues(initialValues);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-lavender/40 grid gap-3 shadow-pastel">
      <input
        className="bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
        placeholder="Title"
        value={values.title}
        onChange={e => setValues(v => ({ ...v, title: e.target.value }))}
        required
      />
      <div className="grid grid-cols-2 gap-3">
        <input
          className="bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
          placeholder="Subject"
          value={values.subject}
          onChange={e => setValues(v => ({ ...v, subject: e.target.value }))}
        />
        <input
          type="date"
          className="bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
          value={values.dueDate}
          onChange={e => setValues(v => ({ ...v, dueDate: e.target.value }))}
        />
      </div>
      <textarea
        className="bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
        placeholder="Details"
        value={values.details}
        onChange={e => setValues(v => ({ ...v, details: e.target.value }))}
      />
      <button className="bg-brandBlue text-white rounded-full py-2 font-semibold shadow-pastel hover:opacity-90 transition" type="submit">
        Add Task
      </button>
    </form>
  );
}