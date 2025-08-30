import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  return (
    <div>
      <h2>Task Manager</h2>
      <TaskForm />
      <TaskList />
    </div>
  );
}
