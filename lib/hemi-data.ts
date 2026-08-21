export type Tier = "Express" | "Signature" | "Ultimate"

export const member = {
  name: "Omar Khaled",
  memberId: "HS-2049",
  tier: "Signature" as Tier,
  homeBranch: "Zamalek Flagship",
  avatar: "/member-avatar.png",
  planStart: "01 Jan 2026",
  planEnd: "31 Dec 2026",
  billing: "EGP 3,200 / mo",
  visitsThisMonth: 3,
}

export const branches = [
  { id: "zamalek", name: "Zamalek Flagship", area: "Cairo", home: true },
  { id: "newcairo", name: "New Cairo Studio", area: "Fifth Settlement", home: false },
  { id: "sheikhzayed", name: "Sheikh Zayed Lounge", area: "6th of October", home: false },
]

export const nextSession = {
  service: "Signature Cut & Beard Sculpt",
  barber: "Karim Adel",
  branch: "Zamalek Flagship",
  station: "Chair 04",
  date: "Today",
  time: "6:30 PM",
  countdownMinutes: 142,
}

export const pastHaircuts = [
  { id: 1, title: "Skin Fade", guard: "Guard 0.5 → 3", date: "24 May", photo: "/haircuts/fade.png" },
  { id: 2, title: "Textured Pompadour", guard: "Guard 2 → Scissor", date: "02 May", photo: "/haircuts/pompadour.png" },
  { id: 3, title: "French Crop", guard: "Guard 1.5 → 4", date: "10 Apr", photo: "/haircuts/crop.png" },
]

export const beverages = [
  { id: "esp", name: "Double Espresso", note: "L-Bar signature", included: true },
  { id: "mint", name: "Moroccan Mint Tea", note: "House pour", included: true },
  { id: "old", name: "Old Fashioned", note: "Add-on • EGP 180", included: false },
  { id: "water", name: "Sparkling Water", note: "Chilled", included: true },
]

export const activeBookings = [
  {
    id: "b1",
    service: "Signature Cut & Beard Sculpt",
    barber: "Karim Adel",
    branch: "Zamalek Flagship",
    date: "Today",
    time: "6:30 PM",
    status: "Confirmed",
  },
  {
    id: "b2",
    service: "Express Line-Up",
    barber: "First Available",
    branch: "Zamalek Flagship",
    date: "31 May",
    time: "1:00 PM",
    status: "Confirmed",
  },
]

export const pastBookings = [
  {
    id: "p1",
    service: "Skin Fade",
    barber: "Karim Adel",
    branch: "Zamalek Flagship",
    date: "24 May",
    time: "5:00 PM",
    status: "Completed",
  },
  {
    id: "p2",
    service: "Textured Pompadour",
    barber: "Youssef Nabil",
    branch: "New Cairo Studio",
    date: "02 May",
    time: "7:30 PM",
    status: "Completed",
  },
]

export const barbers = [
  { id: "auto", name: "First Available", role: "Auto-assigned", rating: 4.9 },
  { id: "karim", name: "Karim Adel", role: "Master Barber", rating: 5.0 },
  { id: "youssef", name: "Youssef Nabil", role: "Senior Barber", rating: 4.8 },
]

export const tierConfig: Record<
  Tier,
  {
    color: string
    branchAccess: string
    barberChoice: boolean
    crossBranch: string
  }
> = {
  Express: {
    color: "Express",
    branchAccess: "Home branch only",
    barberChoice: false,
    crossBranch: "Locked",
  },
  Signature: {
    color: "Signature",
    branchAccess: "1 cross-branch pass / month",
    barberChoice: true,
    crossBranch: "1 / month",
  },
  Ultimate: {
    color: "Ultimate",
    branchAccess: "Full multi-branch access",
    barberChoice: true,
    crossBranch: "Unlimited",
  },
}

export const referral = {
  ring: 6,
  filled: 4,
  reward: "1 free Signature session",
  code: "OMAR-HEMI",
}

export type NotificationKind = "booking" | "membership" | "offer" | "support"

export const notifications: {
  id: string
  kind: NotificationKind
  title: string
  body: string
  time: string
  unread: boolean
}[] = [
  {
    id: "n1",
    kind: "booking",
    title: "Session confirmed",
    body: "Signature Cut & Beard Sculpt with Karim Adel · Today 6:30 PM.",
    time: "2m ago",
    unread: true,
  },
  {
    id: "n2",
    kind: "offer",
    title: "Your L-Bar cocktail is on us",
    body: "Enjoy a complimentary Old Fashioned on your next Signature visit.",
    time: "1h ago",
    unread: true,
  },
  {
    id: "n3",
    kind: "membership",
    title: "Referral reward unlocked",
    body: "You're 2 invites away from a free Signature session.",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "n4",
    kind: "support",
    title: "Concierge replied",
    body: "We've noted your preference for a low taper. See you soon, Omar.",
    time: "2d ago",
    unread: false,
  },
  {
    id: "n5",
    kind: "booking",
    title: "Rate your last visit",
    body: "How was your Skin Fade with Karim on 24 May?",
    time: "3d ago",
    unread: false,
  },
]

export const supportTopics = [
  "Booking issue",
  "Billing & payments",
  "Service quality",
  "App feedback",
  "Other",
]

export const profileDetails = {
  phone: "+20 100 204 9315",
  email: "omar.khaled@hemi.studio",
  gender: "Male",
  birthday: "14 Aug 1994",
  city: "Cairo",
  memberSince: "Jan 2024",
}
