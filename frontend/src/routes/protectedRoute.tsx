import { Outlet } from "react-router";

export function ProtectedRoute() {
  // Temporary: everyone may pass. The real check comes with AuthContext.
  return <Outlet />;
}