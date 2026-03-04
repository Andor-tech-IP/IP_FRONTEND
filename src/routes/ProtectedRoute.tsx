import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../lib/context/UserDataProvider";
import { Loader } from "../commonComponents/loader";

interface ProtectedRouteProps {
 status: boolean | undefined;
}

export function ProtectedRoute({ status}: ProtectedRouteProps) {
  const { loading } = useAuth();

  if (loading)  return <Loader/>

  if (status) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

