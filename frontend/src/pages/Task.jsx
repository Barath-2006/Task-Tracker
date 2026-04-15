import React, { useState, useEffect } from "react";
import axios from "axios";
import { TaskCard } from "../component/TaskCard";
import { InputTaskCard } from "../component/InputTaskCard";
import { Navbar } from "../component/Navbar";
import "./Task.css";

export const Task = () => {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id;

  // 🔐 Protect route
  useEffect(() => {
    if (!user) {
      window.location.href = "/login";
    }
  }, [user]);

  // 🔹 Fetch Tasks
  useEffect(() => {
    if (!userId) return;

    const fetchTasks = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/tasks/${userId}`
        );
        setTasks(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [userId]);

  // 🔹 Add Task
  const handleAddTask = async (newTask) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/tasks/add",
        { ...newTask, userId }
      );

      setTasks((prev) => [...prev, res.data.task]);
      setShowForm(false);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔹 Update Task
  const handleUpdateTask = async (updatedTask) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/tasks/${editTask._id}`,
        updatedTask
      );

      setTasks((prev) =>
        prev.map((task) =>
          task._id === editTask._id ? res.data : task
        )
      );

      setEditTask(null);
      setShowForm(false);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔹 Edit Click
  const handleEditClick = (task) => {
    setEditTask(task);
    setShowForm(true);
  };

  // 🔹 Delete Task
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);

      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  // 🔹 Toggle Complete
  const handleToggleComplete = async (task) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/tasks/${task._id}`,
        { completed: !task.completed }
      );

      setTasks((prev) =>
        prev.map((t) =>
          t._id === task._id ? res.data : t
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar isLoggedIn={!!user} />

      <div className="task-container">

        {/* Add Button */}
        <button
          className="add-btn"
          onClick={() => {
            setEditTask(null);
            setShowForm(true);
          }}
        >
          + Add Task
        </button>

        {/* Loading */}
        {loading ? (
          <div className="no-task">Loading tasks...</div>
        ) : (
          <>
            {/* Blur Background */}
            <div className={showForm ? "blur" : ""}>

              {/* No Tasks */}
              {tasks.length === 0 ? (
                <div className="no-task">No Tasks Available</div>
              ) : (
                <div className="task-list">
                  {tasks.map((task) => (
                    <TaskCard
                      key={task._id}
                      title={task.title}
                      description={task.description}
                      dueDate={task.dueDate}
                      completed={task.completed}
                      onEdit={() => handleEditClick(task)}
                      onDelete={() => handleDelete(task._id)}
                      onToggleComplete={() => handleToggleComplete(task)}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Modal Form */}
        {showForm && (
          <div className="modal">
            <InputTaskCard
              onSave={editTask ? handleUpdateTask : handleAddTask}
              editData={editTask}
              onClose={() => {
                setShowForm(false);
                setEditTask(null);
              }}
            />
          </div>
        )}

      </div>
    </>
  );
};