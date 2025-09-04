import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

export function createStore<T>(
  name: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initializer: (set: any, get: any) => T,
  options?: {
    persist?: boolean
    devtools?: boolean
  }
) {
  const { persist: shouldPersist = false, devtools: enableDevtools = true } = options || {}
  
  let store = initializer

  if (shouldPersist) {
    store = persist(store, {
      name: `${name}-storage`,
    }) as typeof store
  }

  if (enableDevtools && process.env.NODE_ENV === 'development') {
    store = devtools(store, { name }) as typeof store
  }

  return create<T>()(store)
}