import { Pencil, CheckCircle, Trash2 } from "lucide-react";
import "./TaskCard.css";

export const TaskCard = ({
  title,
  description,
  dueDate,
  onEdit,
  onDelete,
  onToggleComplete,
  completed
}) => {
  return (
    <div className={`task-card ${completed ? "completed" : ""}`}>

      {/* Top Section */}
      <div className="task-header">
        <h3 className="task-title">{title}</h3>

        <div className="task-actions">
          <Pencil 
            className="icon edit" 
            size={18} 
            onClick={onEdit}
          />

          <CheckCircle 
            className={`icon complete ${completed ? "active" : ""}`} 
            size={18} 
            onClick={onToggleComplete}
          />

          <Trash2 
            className="icon delete" 
            size={18} 
            onClick={onDelete}
          />
        </div>
      </div>

      <p className="task-desc">{description}</p>

      <div className="task-footer">
        <span className="task-date">{dueDate}</span>
      </div>

    </div>
  );
};