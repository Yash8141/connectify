import { api } from '@/lib/axios'
import type { RegisterFormValues, SignInFormValues } from '@/validation/auth'
import type { LoginResponse, RegisterResponse } from '@/types/api'

export const authApi = {
  register: async (data: RegisterFormValues): Promise<RegisterResponse> => {
    const response = await api.post('/users/register', data)
    return response.data
  },

  signIn: async (data: SignInFormValues): Promise<LoginResponse> => {
    const response = await api.post('/users/login', data)
    return response.data
  },
}