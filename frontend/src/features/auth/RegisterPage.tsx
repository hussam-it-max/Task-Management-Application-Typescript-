import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, Navigate, useNavigate } from "react-router";
import { Button } from "../../component/Button/Button";
import { TextField } from "../../component/TextField/TextField";
import { AuthLayout } from "./components/AuthLayout";
import { registerFormSchema, type RegisterInput } from "./schemas";
import { applyServerErrors } from "./serverError";
import { useAuth } from "./useAuth";

export function RegisterPage() {
  const { register: registerUser, status } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerFormSchema) });

  if (status === "authenticated") {
    return <Navigate to="/tasks" replace />;
  }

  const onSubmit = async (values: RegisterInput) => {
    try {
      await registerUser(values);
      navigate("/tasks", { replace: true });
    } catch (error) {
      applyServerErrors(error, setError, ["username", "email", "password"]);
    }
  };

  return (
    <AuthLayout
      eyebrow="NEW COMMANDER"
      title="Create account"
      footer={<>Already have an account? <Link to="/login">Log in</Link></>}
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <TextField label="Username" autoComplete="username" error={errors.username?.message} {...register("username")} />
        <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <TextField label="Password" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />

        {errors.root && (
          <p role="alert" style={{ margin: 0, color: "var(--color-signal)" }}>{errors.root.message}</p>
        )}

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </AuthLayout>
  );
}