import { useEffect, useState } from "react";
import API from "../utils/api";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const { data } = await API.get("/tasks");
      setTasks(data);
    };
    fetchTasks();
  }, []);

  const toggleComplete = async (id) => {
    await API.put(`/tasks/${id}`);
    window.location.reload();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    window.location.reload();
  };

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task._id}>
          <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
            {task.title}
          </span>
          <button onClick={() => toggleComplete(task._id)}>
            {task.completed ? "Undo" : "Complete"}
          </button>
          <button onClick={() => deleteTask(task._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
