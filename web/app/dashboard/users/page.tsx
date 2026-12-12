"use client"

import { useCallback, useEffect, useState } from "react"

const roles = ["PASSENGER", "OPERATOR", "ADMIN"] as const
type Role = (typeof roles)[number]

type AdminUser = {
  id: string
  name: string
  email: string
  role: string
}

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [drafts, setDrafts] = useState<Record<string, Role>>({})
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState<string | null>(null)
  const [message, setMessage] = useState("")
  const [failed, setFailed] = useState(false)

  const loadUsers = useCallback(async () => {
    try {
      const response = await fetch("/api/v1/admin/users", {
        credentials: "include",
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setMessage(data?.error?.message ?? "Could not load users.")
        setFailed(true)
        return
      }

      const loaded: AdminUser[] = data.users ?? []
      setUsers(loaded)
      setDrafts(
        Object.fromEntries(
          loaded.map((user) => [
            user.id,
            roles.includes(user.role as Role) ? (user.role as Role) : "PASSENGER",
          ]),
        ),
      )
    } catch {
      setMessage("Could not reach the server.")
      setFailed(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    void Promise.resolve().then(() => {
      if (active) {
        void loadUsers()
      }
    })

    return () => {
      active = false
    }
  }, [loadUsers])

  async function saveRole(user: AdminUser) {
    const role = drafts[user.id]
    if (!role || role === user.role) {
      return
    }

    setSavingId(user.id)
    setMessage("")
    setFailed(false)

    try {
      const response = await fetch(
        `/api/v1/admin/users/${encodeURIComponent(user.id)}/role`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ role }),
        },
      )
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setMessage(data?.error?.message ?? "Could not change the role.")
        setFailed(true)
        return
      }

      setUsers((current) =>
        current.map((item) => (item.id === user.id ? { ...item, role } : item)),
      )
      setMessage(`${user.name} is now ${role}.`)
    } catch {
      setMessage("Could not reach the server.")
      setFailed(true)
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div>
      <p className="text-sm text-muted-foreground">User management</p>
      <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
        Users &amp; roles
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Assign a passenger, operator or admin role to an existing account.
      </p>

      <div aria-live="polite" className="min-h-6">
        {message ? (
          <p
            role={failed ? "alert" : undefined}
            className={`mt-4 text-sm ${failed ? "text-destructive" : "text-brand-cyan"}`}
          >
            {message}
          </p>
        ) : null}
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card">
        {loading ? (
          <div className="space-y-3 p-6">
            <div className="h-4 w-1/3 rounded bg-muted" />
            <div className="h-12 rounded-xl bg-muted" />
            <div className="h-12 rounded-xl bg-muted" />
          </div>
        ) : users.length === 0 ? (
          <p className="p-6 text-sm text-muted-foreground">No accounts found.</p>
        ) : (
          <ul className="divide-y divide-border">
            {users.map((user) => {
              const draft = drafts[user.id] ?? "PASSENGER"
              const changed = draft !== user.role

              return (
                <li
                  key={user.id}
                  className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-heading text-sm font-bold text-foreground">
                      {user.name}
                    </p>
                    <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <label htmlFor={`role-${user.id}`} className="sr-only">
                      Role for {user.name}
                    </label>
                    <select
                      id={`role-${user.id}`}
                      value={draft}
                      onChange={(event) =>
                        setDrafts((current) => ({
                          ...current,
                          [user.id]: event.target.value as Role,
                        }))
                      }
                      className="rounded-lg border border-border bg-ice px-3 py-2 text-sm text-foreground outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    >
                      {roles.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => void saveRole(user)}
                      disabled={!changed || savingId === user.id}
                      className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {savingId === user.id ? "Saving…" : "Save role"}
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
