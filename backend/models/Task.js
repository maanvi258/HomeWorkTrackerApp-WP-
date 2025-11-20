const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    subject: { type: String, trim: true },
    details: { type: String, trim: true },
    dueDate: { type: Date },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date },
    pomodoroSessions: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);