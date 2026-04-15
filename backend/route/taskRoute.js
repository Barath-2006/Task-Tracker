const express = require("express");
const router = express.Router();
const {
  addTask,
  getTasks,
  updateTask,
  deleteTask
} = require("../control/taskcontrol");

router.post("/add", addTask);
router.get("/:userId", getTasks);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;