import Cookies from 'js-cookie'

export const isAuthenticated = (): boolean => {
  return !!Cookies.get('token')
}