import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { Button } from "../../component/Button/Button";
import { TextField } from "../../component/TextField/TextField";
import { AuthLayout } from "./components/AuthLayout";
import { loginFormSchema, type LoginInput } from "./schemas";
import { applyServerErrors } from "./serverError";
import { useAuth } from "./useAuth";

function getRedirectPath(state: unknown): string {
  if (typeof state === "object" && state !== null && "from" in state && typeof state.from === "string") {
    return state.from;
  }
  return "/tasks";
}

export function LoginPage() {
  const { login, status } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = getRedirectPath(location.state);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginFormSchema) });

  if (status === "authenticated") {
    return <Navigate to={redirectTo} replace />;
  }

  const onSubmit = async (values: LoginInput) => {
    try {
      await login(values);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      applyServerErrors(error, setError, ["email", "password"]);
    }
  };

  return (
    <AuthLayout
      eyebrow="LAUNCH KEY REQUIRED"
      title="Log in"
      footer={<>No account yet? <Link to="/register">Create one</Link></>}
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <TextField label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />

        {errors.root && (
          <p role="alert" style={{ margin: 0, color: "var(--color-signal)" }}>{errors.root.message}</p>
        )}

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Logging in…" : "Log in"}
        </Button>
      </form>
    </AuthLayout>
  );
}