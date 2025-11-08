import { useState, useEffect } from "react";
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
  registerDefaultValue,
  registerSchema,
  type RegisterFormValues,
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
import type { RegisterFormProps } from "@/types/auth";
import { useRegister } from "@/utils/useAuth";

export function RegisterForm({ onToggleToSignIn }: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const registerMutation = useRegister();

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: registerDefaultValue,
  });

  const onSubmit = (values: RegisterFormValues) => {
    registerMutation.mutate(values);
  };

  useEffect(() => {
    if (registerMutation.isSuccess) {
      registerForm.reset();
    }
  }, [registerMutation.isSuccess, registerForm]);

  return (
    <Card
      className="border-2 shadow-xl backdrop-blur-md bg-white/90 border-purple-200/50"
      role="main"
      aria-labelledby="register-title"
    >
      <CardHeader className="space-y-2">
        <CardTitle
          id="register-title"
          className="text-3xl font-bold bg-linear-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent"
        >
          Create Account
        </CardTitle>
        <CardDescription className="text-base text-purple-600/70">
          Fill in your details to get started
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...registerForm}>
          <form
            onSubmit={registerForm.handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <FormField
              control={registerForm.control}
              name="name"
              render={({ field }) => (
                <FormItem className="animate-in fade-in slide-in-from-top-2 duration-500">
                  <FormLabel className="text-sm font-medium text-purple-700">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="Enter your full name"
                      className="h-11 transition-all focus:scale-[1.02]"
                      autoComplete="name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-sm text-red-500" />
                </FormItem>
              )}
            />

            <FormField
              control={registerForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-purple-700">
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
              control={registerForm.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-purple-700">
                    Password
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        className="h-11 transition-all focus:scale-[1.02] pr-10"
                        placeholder="Create a strong password"
                        autoComplete="new-password"
                        {...field}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        aria-pressed={showPassword}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded"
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
        {registerMutation.isError && (
          <div
            role="alert"
            aria-live="polite"
            aria-atomic="true"
            className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg p-3"
          >
            {registerMutation.error instanceof Error
              ? registerMutation.error.message
              : "An error occurred. Please try again."}
          </div>
        )}
        <Button
          disabled={registerMutation.isPending}
          type="submit"
          onClick={registerForm.handleSubmit(onSubmit)}
          aria-label="Create a new account"
          aria-busy={registerMutation.isPending}
          className="cursor-pointer w-full h-11 text-base font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
        >
          {registerMutation.isPending ? "Creating account..." : "Sign Up"}
        </Button>
        <div className="relative w-full">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-purple-200/50" />
          </div>
        </div>
        <div className="text-center text-sm text-purple-600/70">
          Already have an account?{" "}
          <button
            onClick={onToggleToSignIn}
            aria-label="Switch to sign in form"
            className="cursor-pointer text-purple-600 font-semibold hover:text-indigo-600 hover:underline transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded px-1"
          >
            Sign In
          </button>
        </div>
      </CardFooter>
    </Card>
  );
}
