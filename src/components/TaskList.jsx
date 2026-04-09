import { useState, useMemo } from "react";
import { useTasks } from "../context/TaskContext";
import TaskItem from "./TaskItem";
import Filter from "./Filter";

const TaskList = () => {
  const { tasks } = useTasks();
  const [filter, setFilter] = useState("all");

  const filteredTasks = useMemo(() => {
    if (filter === "completed") return tasks.filter(t => t.completed);
    if (filter === "pending") return tasks.filter(t => !t.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <>
      <Filter setFilter={setFilter} />

      {filteredTasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </>
  );
};

export default TaskList;