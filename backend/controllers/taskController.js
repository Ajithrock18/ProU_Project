const {
  createTask,
  getAllTasks,
  updateTaskStatus,
  deleteTask
} = require("../models/taskModel");

// CREATE Task Controller
exports.addTask = (req, res) => {
  const { title, description, priority, due_date } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  createTask(title, description, priority, due_date, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Failed to add task" });
    }
    res.status(201).json({ message: "Task created successfully" });
  });
};

// GET All Tasks Controller
exports.getTasks = (req, res) => {
  getAllTasks((err, results) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch tasks" });
    }
    res.status(200).json(results);
  });
};

// UPDATE Task Status Controller
exports.updateStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  updateTaskStatus(id, status, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Failed to update status" });
    }
    res.status(200).json({ message: "Status updated successfully" });
  });
};

// DELETE Task Controller
exports.deleteTask = (req, res) => {
  const { id } = req.params;

  deleteTask(id, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Failed to delete task" });
    }
    res.status(200).json({ message: "Task deleted successfully" });
  });
};
