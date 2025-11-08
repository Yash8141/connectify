import { z } from "zod";

export const signInSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Must be valid emails" }),
  password: z.string().min(1, { message: "Password is required" }),
});

export type SignInFormValues = z.infer<typeof signInSchema>;

export const signInDefaultValue = {
  email: "",
  password: "",
};

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(1, { message: "Name is required" })
      .regex(/^[a-zA-Z\s]+$/, { message: "Name can only contain letters and spaces" }),
    email: z
      .string()
      .min(1, { message: "Email is required" })
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { message: "Must be a valid email address" }),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" })
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
        message: "Password must contain uppercase, lowercase, number and special character"
      }),
  })

export type RegisterFormValues = z.infer<typeof registerSchema>;

export const registerDefaultValue = {
  name: "",
  email: "",
  password: "",
};
