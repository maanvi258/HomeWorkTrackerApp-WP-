require("dotenv").config();
const bcrypt = require("bcrypt");
const connectDB = require("./config/db");
const User = require("./models/User");
const Task = require("./models/Task");

async function seed() {
  await connectDB();
  await User.deleteMany();
  await Task.deleteMany();

  const hashed = await bcrypt.hash("password123", 10);
  const user = await User.create({
    name: "Test Student",
    email: "student@example.com",
    password: hashed
  });

  const today = new Date();
  const dayMs = 24 * 60 * 60 * 1000;

  const sampleTasks = [
    { title: "Math Homework", subject: "Math", dueDate: today, completed: true, completedAt: today },
    { title: "English Essay", subject: "English", dueDate: new Date(today.getTime() + dayMs) },
    { title: "Science Lab", subject: "Science", dueDate: new Date(today.getTime() + 2 * dayMs) },
    { title: "History Reading", subject: "History", dueDate: new Date(today.getTime() - dayMs), completed: true, completedAt: new Date(today.getTime() - dayMs) }
  ];

  await Task.insertMany(sampleTasks.map(task => ({ ...task, userId: user._id })));

  console.log("Seed complete");
  process.exit(0);
}

seed().catch(error => {
  console.error(error);
  process.exit(1);
});