import { lazy, Suspense } from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { PublicRoute } from "./PublicRoute";
import { ProtectedRoute } from "./ProtectedRoute";
import { Toaster } from "@/components/ui/sonner";

// Lazy load components for code splitting
const Auth = lazy(() =>
  import("@/pages/public/Auth").then((module) => ({ default: module.Auth }))
);
const Dashboard = lazy(() => import("@/pages/private/Dashboard"));

// Loading fallback component
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-indigo-50/50 to-purple-50">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
  </div>
);

function AppRouter() {
  return (
    <>
      <HashRouter>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Navigate to="/auth" replace />} />
            <Route
              path="/auth"
              element={
                <PublicRoute>
                  <Auth initialMode="login" />
                </PublicRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </HashRouter>
      <Toaster position="top-right" richColors />
    </>
  );
}

export default AppRouter;
