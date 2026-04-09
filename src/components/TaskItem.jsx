import React from "react";
import { useTasks } from "../context/TaskContext";

const TaskItem = React.memo(({ task }) => {
  const { deleteTask, toggleTask } = useTasks();

  return (
    <div className="task">
  <div>
    <input
      type="checkbox"
      checked={task.completed}
      onChange={() => toggleTask(task.id)}
    />
    <span className={task.completed ? "completed" : ""}>
      {task.text}
    </span>
  </div>

  <button onClick={() => deleteTask(task.id)}>Delete</button>
</div>
  );
});

export default TaskItem;