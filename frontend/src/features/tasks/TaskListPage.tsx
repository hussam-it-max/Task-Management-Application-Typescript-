import { Button, ButtonLink } from "../../component/Button/Button"

export function TaskListPage() {
  return (
    <main style={{ padding: 32, display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <ButtonLink to="/register">Create account</ButtonLink>
      <ButtonLink to="/login" variant="outline">Log in</ButtonLink>
      <Button variant="mono">LAUNCH →</Button>
      <Button size="large">New mission</Button>
      <Button disabled>Disabled</Button>
    </main>
  );
}