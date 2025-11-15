const express = require("express");
const router = express.Router();

const {
  addTask,
  getTasks,
  updateStatus,
  deleteTask
} = require("../controllers/taskController");

// CREATE Task
router.post("/", addTask);

// GET All Tasks
router.get("/", getTasks);

// UPDATE Task Status
router.put("/:id", updateStatus);

// DELETE Task
router.delete("/:id", deleteTask);

module.exports = router;
