const { randomUUID } = require("crypto");

const users = [];
const tasks = [];

function createUser(data) {
  const now = new Date();
  const user = { _id: randomUUID(), ...data, createdAt: now, updatedAt: now };
  users.push(user);
  return user;
}

function findUserByEmail(email) {
  return users.find(user => user.email.toLowerCase() === email.toLowerCase());
}

function createTask(data) {
  const now = new Date();
  const task = {
    _id: randomUUID(),
    title: data.title,
    subject: data.subject || "",
    details: data.details || "",
    dueDate: data.dueDate ? new Date(data.dueDate) : null,
    completed: Boolean(data.completed),
    completedAt: data.completedAt ? new Date(data.completedAt) : null,
    pomodoroSessions: data.pomodoroSessions || 0,
    userId: data.userId,
    createdAt: now,
    updatedAt: now
  };
  tasks.push(task);
  return task;
}

function listTasks(filter = {}) {
  return tasks.filter(task => {
    if (filter.userId && task.userId !== filter.userId) return false;
    if (filter.subject && task.subject !== filter.subject) return false;
    if (filter.completed !== undefined && task.completed !== filter.completed) return false;
    if (filter.from || filter.to) {
      const due = task.dueDate ? new Date(task.dueDate) : null;
      if (filter.from && (!due || due < new Date(filter.from))) return false;
      if (filter.to && (!due || due > new Date(filter.to))) return false;
    }
    return true;
  });
}

function updateTask(taskId, userId, updates) {
  const task = tasks.find(t => t._id === taskId && t.userId === userId);
  if (!task) return null;
  Object.assign(task, updates, { updatedAt: new Date() });
  return task;
}

function findTask(taskId, userId) {
  return tasks.find(t => t._id === taskId && t.userId === userId) || null;
}

function deleteTask(taskId, userId) {
  const index = tasks.findIndex(t => t._id === taskId && t.userId === userId);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

module.exports = {
  users,
  tasks,
  createUser,
  findUserByEmail,
  createTask,
  listTasks,
  updateTask,
  deleteTask,
  findTask
};

