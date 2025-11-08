import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "@/utils/auth";
import type { ProtectedRouteProps } from "@/types/routes";

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [isAuth, setIsAuth] = useState(isAuthenticated());

  useEffect(() => {
    const checkAuth = () => setIsAuth(isAuthenticated());
    
    // Check auth status on various events
    window.addEventListener('focus', checkAuth);
    document.addEventListener('visibilitychange', checkAuth);
    window.addEventListener('storage', checkAuth);
    
    // Check auth on mouse movement (lightweight detection)
    let mouseTimer: number;
    const handleMouseMove = () => {
      clearTimeout(mouseTimer);
      mouseTimer = setTimeout(checkAuth, 100);
    };
    document.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('focus', checkAuth);
      document.removeEventListener('visibilitychange', checkAuth);
      window.removeEventListener('storage', checkAuth);
      document.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(mouseTimer);
    };
  }, []);

  return isAuth ? <>{children}</> : <Navigate to="/auth" replace />;
}
