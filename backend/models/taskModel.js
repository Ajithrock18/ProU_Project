const db = require("../config/db");

// CREATE Task
const createTask = (title, description, priority, due_date, callback) => {
  const sql = `
    INSERT INTO tasks (title, description, priority, due_date)
    VALUES (?, ?, ?, ?)
  `;
  db.query(sql, [title, description, priority, due_date], callback);
};

// GET All Tasks
const getAllTasks = (callback) => {
  const sql = "SELECT * FROM tasks ORDER BY created_at DESC";
  db.query(sql, callback);
};

// UPDATE Task Status
const updateTaskStatus = (id, status, callback) => {
  const sql = "UPDATE tasks SET status = ? WHERE id = ?";
  db.query(sql, [status, id], callback);
};

// DELETE Task
const deleteTask = (id, callback) => {
  const sql = "DELETE FROM tasks WHERE id = ?";
  db.query(sql, [id], callback);
};

module.exports = {
  createTask,
  getAllTasks,
  updateTaskStatus,
  deleteTask
};
