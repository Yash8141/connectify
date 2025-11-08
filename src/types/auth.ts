export interface AuthProps {
  initialMode?: "login" | "register";
}

export interface SignInFormProps {
  onToggleToRegister: () => void;
}

export interface RegisterFormProps {
  onToggleToSignIn: () => void;
}
