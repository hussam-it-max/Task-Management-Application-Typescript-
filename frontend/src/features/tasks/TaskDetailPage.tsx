import { Link, useParams } from "react-router";

export function TaskDetailPage() {
  const { id } = useParams();

  return (
    <main>
      <h1>Task {id}</h1>
      <Link to="/tasks">Back to my tasks</Link>
    </main>
  );
}