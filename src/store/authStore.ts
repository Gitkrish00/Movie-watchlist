import { create } from 'zustand'

interface AuthState {
  token: string | null
  username: string | null
  login: (token: string, username: string) => void
  logout: () => void
}

function readStored(key: string): string | null {
  try {
    return sessionStorage.getItem(key)
  } catch {
    return null
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  token: readStored('token'),
  username: readStored('username'),
  login: (token, username) => {
    try {
      sessionStorage.setItem('token', token)
      sessionStorage.setItem('username', username)
    } catch {
      // storage unavailable: login still works for this page view
    }
    set({ token, username })
  },
  logout: () => {
    try {
      sessionStorage.removeItem('token')
      sessionStorage.removeItem('username')
    } catch {
      // ignore
    }
    set({ token: null, username: null })
  },
}))