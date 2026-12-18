import { Link } from "react-router";

export function RegisterPage() {
  return (
    <main>
      <h1>Register</h1>
      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </main>
  );
}