"use client"

import { useMemo, useState } from "react"
import { BottomNav, type TabId } from "./bottom-nav"
import { HomeTab } from "./home-tab"
import { BookingsTab } from "./bookings-tab"
import { MembershipTab } from "./membership-tab"
import { ProfileTab } from "./profile-tab"
import { NotificationsScreen } from "./notifications-screen"
import { SupportForm } from "./support-form"
import { ProfileView, EditProfile } from "./profile-detail"
import { OverlayScreen } from "./dialog"
import { AppNavProvider, type AppNav } from "./app-nav"
import { notifications } from "@/lib/hemi-data"

type OverlayKind = "notifications" | "support" | "profileView" | "editProfile" | null

export function AppShell({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<TabId>("home")
  const [overlay, setOverlay] = useState<OverlayKind>(null)

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [],
  )

  const nav: AppNav = {
    openNotifications: () => setOverlay("notifications"),
    openSupport: () => setOverlay("support"),
    openProfileView: () => setOverlay("profileView"),
    openEditProfile: () => setOverlay("editProfile"),
    logout: onLogout,
    unreadCount,
  }

  const close = () => setOverlay(null)

  return (
    <AppNavProvider value={nav}>
      <div className="no-scrollbar h-full overflow-y-auto pb-24">
        {tab === "home" && <HomeTab />}
        {tab === "bookings" && <BookingsTab />}
        {tab === "membership" && <MembershipTab />}
        {tab === "profile" && <ProfileTab />}
      </div>

      <BottomNav active={tab} onChange={setTab} />

      <OverlayScreen open={overlay === "notifications"} onClose={close}>
        <NotificationsScreen onClose={close} />
      </OverlayScreen>
      <OverlayScreen open={overlay === "support"} onClose={close}>
        <SupportForm onClose={close} />
      </OverlayScreen>
      <OverlayScreen open={overlay === "profileView"} onClose={close}>
        <ProfileView onClose={close} onEdit={() => setOverlay("editProfile")} />
      </OverlayScreen>
      <OverlayScreen open={overlay === "editProfile"} onClose={close}>
        <EditProfile onClose={close} />
      </OverlayScreen>
    </AppNavProvider>
  )
}
