import { Link } from "react-router";

export function LoginPage() {
  return (
    <main>
      <h1>Log in</h1>
      <p>
        No account yet? <Link to="/register">Register</Link>
      </p>
    </main>
  );
} 