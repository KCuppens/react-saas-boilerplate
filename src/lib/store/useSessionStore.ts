import { createStore } from './createStore'

interface SessionState {
  user: {
    id: string
    email: string
    name: string
  } | null
  isAuthenticated: boolean
  setUser: (user: SessionState['user']) => void
  clearSession: () => void
}

export const useSessionStore = createStore<SessionState>(
  'session',
  (set) => ({
    user: null,
    isAuthenticated: false,
    setUser: (user) => set({ user, isAuthenticated: !!user }),
    clearSession: () => set({ user: null, isAuthenticated: false }),
  }),
  {
    persist: true,
    devtools: true,
  }
// eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return
)