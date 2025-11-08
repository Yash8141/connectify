export interface User {
  _id: string
  name: string
  email: string
  password?: string
  createdAt: string
  updatedAt?: string
  __v?: number
}

export interface LoginResponse {
  message: string
  data: User
  token: string
  success: boolean
}

export interface RegisterResponse {
  message: string
  data: Omit<User, '_id' | 'password' | '__v'>
  success: boolean
}