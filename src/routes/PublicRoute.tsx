import { Navigate } from "react-router-dom";
import { isAuthenticated } from "@/utils/auth";
import type { PublicRouteProps } from "@/types/routes";

export function PublicRoute({ children }: PublicRouteProps) {
  return isAuthenticated() ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <>{children}</>
  );
}
