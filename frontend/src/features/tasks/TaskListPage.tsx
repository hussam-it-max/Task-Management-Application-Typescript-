import { Button } from "../../component/Button/Button";
import { useAuth } from "../auth/useAuth";

export function TaskListPage() {
  const { user, logout } = useAuth();

  return (
    <main style={{ padding: 32, display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
      <h1>Welcome, commander {user?.username}</h1>
      <Button variant="outline" onClick={logout}>Log out</Button>
    </main>
  );
}