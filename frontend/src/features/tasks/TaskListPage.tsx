import { Button, ButtonLink } from "../../component/Button/Button";
import { LaunchKey } from "../../component/LunchKey/LaunchKey";

export function TaskListPage() {
  return (
    <main style={{ padding: 48, display: "flex", gap: 64, flexWrap: "wrap", alignItems: "flex-start" }}>
      {/* Landing page version */}
<LaunchKey label="LAUNCH KEY">
  <ButtonLink to="/login" variant="dark">Log in</ButtonLink>
  <ButtonLink to="/register" variant="outlineDark">Create account</ButtonLink>
</LaunchKey>

<LaunchKey label="COMMANDER">
  <strong style={{ fontSize: 18 }}>Ahmad</strong>
  <Button variant="outlineDark">Log out</Button>
</LaunchKey>
    </main>
  );
}