import { Link } from "react-router";

export function TaskListPage() {
  return (
    <main>
      <h1>My tasks</h1>
      <Link to="/tasks/example-id">Open an example task</Link>
    </main>
  );
}