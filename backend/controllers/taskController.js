const Task = require("../models/Task");
const { USE_MEMORY } = require("../config/runtime");
const {
  createTask: createMemoryTask,
  listTasks,
  updateTask: updateMemoryTask,
  deleteTask: deleteMemoryTask,
  findTask
} = require("../utils/memoryStore");

exports.createTask = async (req, res) => {
  try {
    if (USE_MEMORY) {
      const task = createMemoryTask({ ...req.body, userId: req.user.id });
      return res.status(201).json(task);
    }

    const task = await Task.create({ ...req.body, userId: req.user.id });
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const { subject, from, to, completed } = req.query;
    const filters = { userId: req.user.id };

    if (subject) filters.subject = subject;
    if (from || to) filters.dueDate = {};
    if (from) filters.dueDate.$gte = new Date(from);
    if (to) filters.dueDate.$lte = new Date(to);
    if (completed !== undefined) filters.completed = completed === "true";

    if (USE_MEMORY) {
      const tasks = listTasks({
        userId: filters.userId,
        subject,
        completed: completed !== undefined ? completed === "true" : undefined,
        from,
        to
      }).sort((a, b) => new Date(a.dueDate || 0) - new Date(b.dueDate || 0));
      return res.json(tasks);
    }

    const tasks = await Task.find(filters).sort({ dueDate: 1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.completed === true) updates.completedAt = new Date();
    if (updates.completed === false) updates.completedAt = null;

    if (USE_MEMORY) {
      const task = updateMemoryTask(req.params.id, req.user.id, updates);
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
      return res.json(task);
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      updates,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    if (USE_MEMORY) {
      const deleted = deleteMemoryTask(req.params.id, req.user.id);
      if (!deleted) {
        return res.status(404).json({ message: "Task not found" });
      }
      return res.json({ message: "Task deleted" });
    }

    const deleted = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!deleted) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.incrementPomodoro = async (req, res) => {
  try {
    if (USE_MEMORY) {
      const existing = findTask(req.params.id, req.user.id);
      if (!existing) {
        return res.status(404).json({ message: "Task not found" });
      }
      const task = updateMemoryTask(req.params.id, req.user.id, {
        pomodoroSessions: (existing.pomodoroSessions || 0) + 1
      });
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
      return res.json(task);
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { $inc: { pomodoroSessions: 1 } },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};