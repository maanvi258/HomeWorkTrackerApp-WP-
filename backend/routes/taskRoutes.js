const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  incrementPomodoro
} = require("../controllers/taskController");

router.use(auth);
router.route("/").get(getTasks).post(createTask);
router.route("/:id").put(updateTask).delete(deleteTask);
router.post("/:id/pomodoro", incrementPomodoro);

module.exports = router;