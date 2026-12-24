import { Outlet,Navigate,useLocation } from "react-router";
import { useAuth } from "../features/auth/useAuth";

export function ProtectedRoute() {
    const {status}=useAuth();
    const location=useLocation();

    if(status==="loading"){
        return <p role="status" style={{padding:32}}> Checking Your lunch key...</p>
    }
    if(status==="unauthenticated"){
        return <Navigate to="/login" replace state={{from:location.pathname}}></Navigate>
    }
 
  return <Outlet />;
}