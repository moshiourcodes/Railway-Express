"use client"

import { useCallback, useEffect, useState } from "react"

export type SessionUser = {
  id: string
  name: string
  email: string
  image?: string | null
  role: string
}

export function useSession() {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/get-session", {
        credentials: "include",
      })
      const data = await response.json().catch(() => null)
      setUser(response.ok && data?.user ? (data.user as SessionUser) : null)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    void Promise.resolve().then(() => {
      if (active) {
        void refresh()
      }
    })

    return () => {
      active = false
    }
  }, [refresh])

  const signOut = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/sign-out", {
        method: "POST",
        credentials: "include",
      })
      if (response.ok) {
        setUser(null)
        return true
      }
      return false
    } catch {
      return false
    }
  }, [])

  return { user, loading, refresh, signOut }
}
