import { useState, lazy, Suspense } from "react";
import { SignInForm } from "../../forms/SignInForm";
import { RegisterForm } from "../../forms/RegisterForm";
import type { AuthProps } from "@/types/auth";

// Lazy load WelcomePanel - only loads on desktop (hidden on mobile)
const WelcomePanel = lazy(() =>
  import("@/components/WelcomePanel").then((module) => ({
    default: module.WelcomePanel,
  }))
);

export function Auth({ initialMode }: AuthProps) {
  const [isLogin, setIsLogin] = useState(initialMode === "login");
  const [isAnimating, setIsAnimating] = useState(false);

  const toggleAuth = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsLogin(!isLogin);
      setIsAnimating(false);
    }, 350);
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-linear-to-br from-blue-50 via-indigo-50/50 to-purple-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-md focus:ring-2 focus:ring-indigo-500"
      >
        Skip to main content
      </a>
      <div className="flex min-h-screen flex-col lg:flex-row">
        {/* Mobile Welcome Message */}
        <header className="lg:hidden pt-8 px-4 text-center space-y-2">
          <h1 className="text-3xl font-bold bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {isLogin ? "Welcome Back!" : "Join Us Today!"}
          </h1>
          <p className="text-sm text-indigo-600/70">
            {isLogin
              ? "We're excited to have you back."
              : "Start your journey with us."}
          </p>
        </header>

        {/* Left Side - Form */}
        <main
          id="main-content"
          className={`flex-1 flex items-center justify-center p-4 md:p-8 lg:p-12 transition-all duration-700 ease-in-out bg-linear-to-br from-blue-50/80 via-indigo-50/60 to-purple-50/80 ${
            isLogin ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div
            key={isLogin ? "login" : "register"}
            className={`w-full max-w-md space-y-8 transition-all duration-500 ${
              isAnimating
                ? `opacity-0 scale-95 ${
                    isLogin ? "-translate-x-4" : "translate-x-4"
                  }`
                : "opacity-100 scale-100 translate-x-0"
            }`}
          >
            {isLogin ? (
              <SignInForm onToggleToRegister={toggleAuth} />
            ) : (
              <RegisterForm onToggleToSignIn={toggleAuth} />
            )}
          </div>
        </main>

        {/* Right Side - Welcome Message with Amazing Animations */}
        <div
          className={`hidden lg:flex flex-1 items-center justify-center p-12 bg-linear-to-br from-indigo-100 via-purple-100 to-pink-100 transition-all duration-700 ease-in-out relative overflow-hidden ${
            isLogin ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="animate-pulse text-indigo-600">Loading...</div>
              </div>
            }
          >
            <WelcomePanel isLogin={isLogin} isAnimating={isAnimating} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
