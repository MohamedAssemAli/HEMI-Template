"use client"

import { createContext, useContext } from "react"

export type AppNav = {
  openNotifications: () => void
  openSupport: () => void
  openProfileView: () => void
  openEditProfile: () => void
  logout: () => void
  unreadCount: number
}

const AppNavContext = createContext<AppNav | null>(null)

export function AppNavProvider({
  value,
  children,
}: {
  value: AppNav
  children: React.ReactNode
}) {
  return <AppNavContext.Provider value={value}>{children}</AppNavContext.Provider>
}

export function useAppNav() {
  const ctx = useContext(AppNavContext)
  if (!ctx) throw new Error("useAppNav must be used within AppNavProvider")
  return ctx
}
