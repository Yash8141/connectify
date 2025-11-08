/* eslint-disable @typescript-eslint/no-explicit-any */

import { useMutation } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { authApi } from "@/api/auth";
import type { LoginResponse, RegisterResponse } from "@/types/api";

export const useRegister = () => {
  return useMutation<RegisterResponse, Error, Parameters<typeof authApi.register>[0]>({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message);
      }
    },
    onError: (error: any) => {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to create account. Please try again.";
      toast.error("Registration failed", {
        description: errorMessage,
      });
    },
  });
};

export const useSignIn = () => {
  return useMutation<LoginResponse, Error, Parameters<typeof authApi.signIn>[0]>({
    mutationFn: authApi.signIn,
    onSuccess: (data) => {
      if (data.success && data.token) {
        Cookies.set("token", data.token, { expires: 7 });
        Cookies.set("user", JSON.stringify(data.data), { expires: 7 });
        toast.success(data.message);
        setTimeout(() => {
          window.location.href = "#/dashboard";
        }, 1000);
      }
    },
    onError: (error: any) => {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Invalid email or password. Please try again.";
      toast.error("Sign in failed", {
        description: errorMessage,
      });
    },
  });
};
