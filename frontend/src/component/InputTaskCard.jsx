import React, { useState } from "react";
import "./InputTaskCard.css";

export const InputTaskCard = ({ onSave, onClose, editData }) => {
  
  const [title, setTitle] = useState(editData?.title || "");
  const [description, setDescription] = useState(editData?.description || "");
  const [dueDate, setDueDate] = useState(editData?.dueDate || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      title,
      description,
      dueDate,
    };

    onSave(newTask);   // send data to parent
    onClose();         // close form

    // clear inputs
    setTitle("");
    setDescription("");
    setDueDate("");
  };

  return (
    <div className="input-card">
      <h3>{editData ? "Edit Task" : "Add New Task"}</h3>

      <form onSubmit={handleSubmit}>
        
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button type="submit">
          {editData ? "Update Task" : "Add Task"}
        </button>

        {/* Optional Cancel Button */}
        <button type="button" onClick={onClose}>
          Cancel
        </button>

      </form>
    </div>
  );
};