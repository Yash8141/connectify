import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { useForm } from "react-hook-form";
import {
  signInDefaultValue,
  signInSchema,
  type SignInFormValues,
} from "@/validation/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { SignInFormProps } from "@/types/auth";
import { useSignIn } from "@/utils/useAuth";

export function SignInForm({ onToggleToRegister }: SignInFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const signInMutation = useSignIn();

  const onSubmit = (values: SignInFormValues) => {
    signInMutation.mutate(values);
  };

  const loginForm = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: signInDefaultValue,
  });

  return (
    <Card
      className="border-2 shadow-xl backdrop-blur-md bg-white/90 border-indigo-200/50"
      role="main"
      aria-labelledby="signin-title"
    >
      <CardHeader className="space-y-2">
        <CardTitle
          id="signin-title"
          className="text-3xl font-bold bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          Welcome Back
        </CardTitle>
        <CardDescription className="text-base text-indigo-600/70">
          Enter your credentials to access your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...loginForm}>
          <form
            onSubmit={loginForm.handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <FormField
              control={loginForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-indigo-700">
                    Email
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      className="h-11 transition-all focus:scale-[1.02]"
                      autoComplete="email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-sm text-red-500" />
                </FormItem>
              )}
            />

            <FormField
              control={loginForm.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel className="text-sm font-medium text-indigo-700">
                      Password
                    </FormLabel>
                  </div>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        className="h-11 transition-all focus:scale-[1.02] pr-10"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        {...field}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        aria-pressed={showPassword}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
                      >
                        {showPassword ? (
                          <IoEyeOffOutline
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        ) : (
                          <IoEyeOutline
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage className="text-sm text-red-500" />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        {signInMutation.isError && (
          <div
            role="alert"
            aria-live="polite"
            aria-atomic="true"
            className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg p-3"
          >
            {signInMutation.error instanceof Error
              ? signInMutation.error.message
              : "An error occurred. Please try again."}
          </div>
        )}
        <Button
          disabled={signInMutation.isPending}
          type="submit"
          onClick={loginForm.handleSubmit(onSubmit)}
          aria-label="Sign in to your account"
          aria-busy={signInMutation.isPending}
          className="cursor-pointer w-full h-11 text-base font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          {signInMutation.isPending ? "Signing in..." : "Sign In"}
        </Button>
        <div className="relative w-full">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-indigo-200/50" />
          </div>
        </div>
        <div className="text-center text-sm text-indigo-600/70">
          Don't have an account?{" "}
          <button
            onClick={onToggleToRegister}
            aria-label="Switch to registration form"
            className="text-indigo-600 font-semibold hover:text-purple-600 hover:underline transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded px-1"
          >
            Sign Up
          </button>
        </div>
      </CardFooter>
    </Card>
  );
}
