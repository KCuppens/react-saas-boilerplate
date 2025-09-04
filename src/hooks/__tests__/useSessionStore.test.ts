import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'

import { useSessionStore } from '@lib/store/useSessionStore'

describe('useSessionStore', () => {
  beforeEach(() => {
    localStorage.clear()
    useSessionStore.getState().clearSession()
  })

  it('initializes with no user', () => {
    const { result } = renderHook(() => useSessionStore())
    
    expect(result.current.user).toBeNull()
    expect(result.current.isAuthenticated).toBe(false)
  })

  it('sets user and updates authentication status', () => {
    const { result } = renderHook(() => useSessionStore())
    
    const testUser = {
      id: '1',
      email: 'test@example.com',
      name: 'Test User'
    }

    act(() => {
      result.current.setUser(testUser)
    })

    expect(result.current.user).toEqual(testUser)
    expect(result.current.isAuthenticated).toBe(true)
  })

  it('clears session', () => {
    const { result } = renderHook(() => useSessionStore())
    
    const testUser = {
      id: '1',
      email: 'test@example.com',
      name: 'Test User'
    }

    act(() => {
      result.current.setUser(testUser)
    })

    act(() => {
      result.current.clearSession()
    })

    expect(result.current.user).toBeNull()
    expect(result.current.isAuthenticated).toBe(false)
  })
})