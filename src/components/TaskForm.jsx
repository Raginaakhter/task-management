import { useState } from "react";
import API from "../utils/api";

export default function TaskForm() {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/tasks", { title });
      setTitle("");
      window.location.reload(); // simple refresh to update list
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New Task" />
      <button type="submit">Add Task</button>
    </form>
  );
}
