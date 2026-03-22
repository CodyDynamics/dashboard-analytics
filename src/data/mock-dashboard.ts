/**
 * Mock analytics dataset aligned with DATABASE_ERD.md (Booking Tennis).
 * Single source for all dashboard templates — swap for API responses later.
 */

export type Organization = {
  id: string
  name: string
  status: "active" | "inactive"
}

export type Branch = {
  id: string
  organizationId: string
  name: string
}

export type LocationVisibility = "public" | "private"

export type Location = {
  id: string
  branchId: string
  name: string
  timezone: string
  visibility: LocationVisibility
  membershipMonthlyFeeCents: number
  memberCourtDiscountPercent: number
  status: "active" | "inactive"
}

export type Court = {
  id: string
  locationId: string
  name: string
  sport: "tennis" | "pickleball"
  type: "indoor" | "outdoor"
  pricePerHourPublic: number
  status: "active" | "inactive"
}

export type BookingStatus = "confirmed" | "cancelled" | "completed"

export type CourtBookingRow = {
  id: string
  bookingDate: string
  locationId: string
  courtId: string
  sport: "tennis" | "pickleball"
  courtType: "indoor" | "outdoor"
  pricingTier: "public" | "member"
  totalPrice: number
  durationMinutes: number
  bookingStatus: BookingStatus
  hourOfDay: number
  dayOfWeek: number
}

export type MembershipStatus =
  | "pending_payment"
  | "active"
  | "grace"
  | "lapsed"
  | "cancelled"

export type UserLocationMembership = {
  id: string
  userId: string
  locationId: string
  status: MembershipStatus
}

export type MembershipTransaction = {
  id: string
  userLocationMembershipId: string
  locationId: string
  type: "initiation" | "monthly" | "refund" | "adjustment" | "promo"
  amountCents: number
  currency: string
  periodLabel: string | null
  createdAt: string
}

export type Coach = {
  id: string
  locationId: string
  fullName: string
}

export type CoachSession = {
  id: string
  coachId: string
  locationId: string
  sessionDate: string
  revenue: number
  durationMinutes: number
}

export type ExecutiveSummary = {
  totalRevenue: number
  revenueChangePct: number
  totalBookings: number
  bookingsChangePct: number
  activeMembers: number
  membersChangePct: number
  courtUtilizationPct: number
  utilizationChangePct: number
  coachSessionRevenue: number
  avgBookingValue: number
  cancellationRatePct: number
  memberShareOfBookingsPct: number
}

export type TimeSeriesPoint = {
  date: string
  revenue: number
  bookings: number
  cancellations: number
}

export type LocationPerformance = {
  locationId: string
  locationName: string
  visibility: LocationVisibility
  revenue: number
  bookings: number
  utilizationPct: number
  activeMembers: number
}

export type CourtUtilization = {
  courtId: string
  courtName: string
  locationName: string
  sport: "tennis" | "pickleball"
  type: "indoor" | "outdoor"
  bookedHours: number
  availableHours: number
  utilizationPct: number
}

export type MembershipOverview = {
  byStatus: { status: MembershipStatus; count: number }[]
  mrrCents: number
  initiationRevenueCents: number
  churnedLast30d: number
  newMembersLast30d: number
}

export type FunnelStep = {
  step: string
  users: number
  dropOffPct: number | null
}

export type CoachPerformance = {
  coachId: string
  coachName: string
  sessions: number
  revenue: number
  avgRating: number
}

export type CustomerTier = {
  tier: string
  users: number
  avgBookings: number
  avgSpend: number
}

export type TopCustomer = {
  userId: string
  displayName: string
  bookings: number
  totalSpend: number
  memberLocations: number
}

export type HeatCell = {
  dayOfWeek: number
  hour: number
  bookings: number
}

export const mockOrganizations: Organization[] = [
  { id: "org-1", name: "Ace Tennis Group", status: "active" },
  { id: "org-2", name: "Pickle & Roll Co.", status: "active" },
]

export const mockBranches: Branch[] = [
  { id: "br-1", organizationId: "org-1", name: "Metro North" },
  { id: "br-2", organizationId: "org-1", name: "Metro South" },
  { id: "br-3", organizationId: "org-2", name: "Coastal" },
]

export const mockLocations: Location[] = [
  {
    id: "loc-riverside",
    branchId: "br-1",
    name: "Riverside Club",
    timezone: "America/Chicago",
    visibility: "private",
    membershipMonthlyFeeCents: 12900,
    memberCourtDiscountPercent: 20,
    status: "active",
  },
  {
    id: "loc-downtown",
    branchId: "br-1",
    name: "Downtown Courts",
    timezone: "America/Chicago",
    visibility: "public",
    membershipMonthlyFeeCents: 0,
    memberCourtDiscountPercent: 0,
    status: "active",
  },
  {
    id: "loc-lakeside",
    branchId: "br-2",
    name: "Lakeside Arena",
    timezone: "America/Chicago",
    visibility: "public",
    membershipMonthlyFeeCents: 0,
    memberCourtDiscountPercent: 0,
    status: "active",
  },
  {
    id: "loc-harbor",
    branchId: "br-3",
    name: "Harbor Pickle Hub",
    timezone: "America/Los_Angeles",
    visibility: "private",
    membershipMonthlyFeeCents: 9900,
    memberCourtDiscountPercent: 15,
    status: "active",
  },
  {
    id: "loc-sunset",
    branchId: "br-3",
    name: "Sunset Public Courts",
    timezone: "America/Los_Angeles",
    visibility: "public",
    membershipMonthlyFeeCents: 0,
    memberCourtDiscountPercent: 0,
    status: "inactive",
  },
]

export const mockCourts: Court[] = [
  {
    id: "court-r1",
    locationId: "loc-riverside",
    name: "Court 1 — Indoor",
    sport: "tennis",
    type: "indoor",
    pricePerHourPublic: 48,
    status: "active",
  },
  {
    id: "court-r2",
    locationId: "loc-riverside",
    name: "Court 2 — Outdoor",
    sport: "tennis",
    type: "outdoor",
    pricePerHourPublic: 42,
    status: "active",
  },
  {
    id: "court-d1",
    locationId: "loc-downtown",
    name: "Center Court",
    sport: "tennis",
    type: "indoor",
    pricePerHourPublic: 55,
    status: "active",
  },
  {
    id: "court-d2",
    locationId: "loc-downtown",
    name: "Pickle A",
    sport: "pickleball",
    type: "indoor",
    pricePerHourPublic: 36,
    status: "active",
  },
  {
    id: "court-l1",
    locationId: "loc-lakeside",
    name: "Lake View",
    sport: "tennis",
    type: "outdoor",
    pricePerHourPublic: 40,
    status: "active",
  },
  {
    id: "court-h1",
    locationId: "loc-harbor",
    name: "Harbor 1",
    sport: "pickleball",
    type: "outdoor",
    pricePerHourPublic: 32,
    status: "active",
  },
  {
    id: "court-h2",
    locationId: "loc-harbor",
    name: "Harbor 2",
    sport: "pickleball",
    type: "indoor",
    pricePerHourPublic: 38,
    status: "active",
  },
]

const locName = (id: string) =>
  mockLocations.find((l) => l.id === id)?.name ?? id

export const mockCourtBookings: CourtBookingRow[] = [
  {
    id: "bk-1",
    bookingDate: "2026-03-01",
    locationId: "loc-riverside",
    courtId: "court-r1",
    sport: "tennis",
    courtType: "indoor",
    pricingTier: "member",
    totalPrice: 38.4,
    durationMinutes: 60,
    bookingStatus: "completed",
    hourOfDay: 9,
    dayOfWeek: 6,
  },
  {
    id: "bk-2",
    bookingDate: "2026-03-02",
    locationId: "loc-downtown",
    courtId: "court-d1",
    sport: "tennis",
    courtType: "indoor",
    pricingTier: "public",
    totalPrice: 55,
    durationMinutes: 60,
    bookingStatus: "confirmed",
    hourOfDay: 18,
    dayOfWeek: 0,
  },
  {
    id: "bk-3",
    bookingDate: "2026-03-02",
    locationId: "loc-downtown",
    courtId: "court-d2",
    sport: "pickleball",
    courtType: "indoor",
    pricingTier: "public",
    totalPrice: 54,
    durationMinutes: 90,
    bookingStatus: "confirmed",
    hourOfDay: 19,
    dayOfWeek: 0,
  },
  {
    id: "bk-4",
    bookingDate: "2026-03-03",
    locationId: "loc-lakeside",
    courtId: "court-l1",
    sport: "tennis",
    courtType: "outdoor",
    pricingTier: "public",
    totalPrice: 40,
    durationMinutes: 60,
    bookingStatus: "cancelled",
    hourOfDay: 17,
    dayOfWeek: 1,
  },
  {
    id: "bk-5",
    bookingDate: "2026-03-04",
    locationId: "loc-harbor",
    courtId: "court-h1",
    sport: "pickleball",
    courtType: "outdoor",
    pricingTier: "member",
    totalPrice: 27.2,
    durationMinutes: 60,
    bookingStatus: "completed",
    hourOfDay: 12,
    dayOfWeek: 2,
  },
  {
    id: "bk-6",
    bookingDate: "2026-03-05",
    locationId: "loc-riverside",
    courtId: "court-r2",
    sport: "tennis",
    courtType: "outdoor",
    pricingTier: "member",
    totalPrice: 33.6,
    durationMinutes: 60,
    bookingStatus: "completed",
    hourOfDay: 7,
    dayOfWeek: 3,
  },
  {
    id: "bk-7",
    bookingDate: "2026-03-06",
    locationId: "loc-harbor",
    courtId: "court-h2",
    sport: "pickleball",
    courtType: "indoor",
    pricingTier: "public",
    totalPrice: 38,
    durationMinutes: 60,
    bookingStatus: "confirmed",
    hourOfDay: 20,
    dayOfWeek: 4,
  },
  {
    id: "bk-8",
    bookingDate: "2026-03-07",
    locationId: "loc-downtown",
    courtId: "court-d2",
    sport: "pickleball",
    courtType: "indoor",
    pricingTier: "public",
    totalPrice: 72,
    durationMinutes: 120,
    bookingStatus: "completed",
    hourOfDay: 10,
    dayOfWeek: 5,
  },
  {
    id: "bk-9",
    bookingDate: "2026-03-08",
    locationId: "loc-riverside",
    courtId: "court-r1",
    sport: "tennis",
    courtType: "indoor",
    pricingTier: "member",
    totalPrice: 57.6,
    durationMinutes: 90,
    bookingStatus: "confirmed",
    hourOfDay: 16,
    dayOfWeek: 6,
  },
  {
    id: "bk-10",
    bookingDate: "2026-03-09",
    locationId: "loc-lakeside",
    courtId: "court-l1",
    sport: "tennis",
    courtType: "outdoor",
    pricingTier: "public",
    totalPrice: 80,
    durationMinutes: 120,
    bookingStatus: "completed",
    hourOfDay: 8,
    dayOfWeek: 0,
  },
]

export const mockMemberships: UserLocationMembership[] = [
  { id: "m-1", userId: "u-1", locationId: "loc-riverside", status: "active" },
  { id: "m-2", userId: "u-2", locationId: "loc-riverside", status: "active" },
  { id: "m-3", userId: "u-3", locationId: "loc-harbor", status: "active" },
  { id: "m-4", userId: "u-4", locationId: "loc-harbor", status: "grace" },
  { id: "m-5", userId: "u-5", locationId: "loc-riverside", status: "lapsed" },
  {
    id: "m-6",
    userId: "u-6",
    locationId: "loc-harbor",
    status: "pending_payment",
  },
]

export const mockMembershipTransactions: MembershipTransaction[] = [
  {
    id: "tx-1",
    userLocationMembershipId: "m-1",
    locationId: "loc-riverside",
    type: "initiation",
    amountCents: 25000,
    currency: "USD",
    periodLabel: null,
    createdAt: "2026-01-05T14:00:00Z",
  },
  {
    id: "tx-2",
    userLocationMembershipId: "m-1",
    locationId: "loc-riverside",
    type: "monthly",
    amountCents: 12900,
    currency: "USD",
    periodLabel: "2026-02",
    createdAt: "2026-02-01T08:00:00Z",
  },
  {
    id: "tx-3",
    userLocationMembershipId: "m-1",
    locationId: "loc-riverside",
    type: "monthly",
    amountCents: 12900,
    currency: "USD",
    periodLabel: "2026-03",
    createdAt: "2026-03-01T08:00:00Z",
  },
  {
    id: "tx-4",
    userLocationMembershipId: "m-3",
    locationId: "loc-harbor",
    type: "initiation",
    amountCents: 15000,
    currency: "USD",
    periodLabel: null,
    createdAt: "2026-02-10T11:30:00Z",
  },
  {
    id: "tx-5",
    userLocationMembershipId: "m-3",
    locationId: "loc-harbor",
    type: "monthly",
    amountCents: 9900,
    currency: "USD",
    periodLabel: "2026-03",
    createdAt: "2026-03-01T09:00:00Z",
  },
  {
    id: "tx-6",
    userLocationMembershipId: "m-4",
    locationId: "loc-harbor",
    type: "adjustment",
    amountCents: -1500,
    currency: "USD",
    periodLabel: "2026-03",
    createdAt: "2026-03-12T16:20:00Z",
  },
  {
    id: "tx-7",
    userLocationMembershipId: "m-2",
    locationId: "loc-riverside",
    type: "promo",
    amountCents: -2900,
    currency: "USD",
    periodLabel: "2026-03",
    createdAt: "2026-03-15T10:00:00Z",
  },
]

export const mockCoaches: Coach[] = [
  { id: "c-1", locationId: "loc-riverside", fullName: "Jordan Lee" },
  { id: "c-2", locationId: "loc-downtown", fullName: "Sam Rivera" },
  { id: "c-3", locationId: "loc-harbor", fullName: "Taylor Kim" },
]

export const mockCoachSessions: CoachSession[] = [
  {
    id: "cs-1",
    coachId: "c-1",
    locationId: "loc-riverside",
    sessionDate: "2026-03-01",
    revenue: 120,
    durationMinutes: 60,
  },
  {
    id: "cs-2",
    coachId: "c-1",
    locationId: "loc-riverside",
    sessionDate: "2026-03-03",
    revenue: 90,
    durationMinutes: 45,
  },
  {
    id: "cs-3",
    coachId: "c-2",
    locationId: "loc-downtown",
    sessionDate: "2026-03-02",
    revenue: 150,
    durationMinutes: 90,
  },
  {
    id: "cs-4",
    coachId: "c-2",
    locationId: "loc-downtown",
    sessionDate: "2026-03-05",
    revenue: 200,
    durationMinutes: 120,
  },
  {
    id: "cs-5",
    coachId: "c-3",
    locationId: "loc-harbor",
    sessionDate: "2026-03-04",
    revenue: 85,
    durationMinutes: 60,
  },
  {
    id: "cs-6",
    coachId: "c-3",
    locationId: "loc-harbor",
    sessionDate: "2026-03-06",
    revenue: 110,
    durationMinutes: 60,
  },
]

export const mockExecutiveSummary: ExecutiveSummary = {
  totalRevenue: 428_750,
  revenueChangePct: 12.4,
  totalBookings: 1842,
  bookingsChangePct: 5.1,
  activeMembers: 312,
  membersChangePct: 3.2,
  courtUtilizationPct: 71.3,
  utilizationChangePct: -1.8,
  coachSessionRevenue: 48_920,
  avgBookingValue: 232.8,
  cancellationRatePct: 3.8,
  memberShareOfBookingsPct: 41.2,
}

export const mockRevenueSeries: TimeSeriesPoint[] = [
  {
    date: "2026-02-20",
    revenue: 11800,
    bookings: 52,
    cancellations: 3,
  },
  {
    date: "2026-02-21",
    revenue: 13240,
    bookings: 61,
    cancellations: 2,
  },
  {
    date: "2026-02-22",
    revenue: 14500,
    bookings: 68,
    cancellations: 4,
  },
  {
    date: "2026-02-23",
    revenue: 12100,
    bookings: 55,
    cancellations: 5,
  },
  {
    date: "2026-02-24",
    revenue: 13880,
    bookings: 63,
    cancellations: 2,
  },
  {
    date: "2026-02-25",
    revenue: 15200,
    bookings: 70,
    cancellations: 3,
  },
  {
    date: "2026-02-26",
    revenue: 14920,
    bookings: 67,
    cancellations: 4,
  },
  {
    date: "2026-02-27",
    revenue: 16800,
    bookings: 74,
    cancellations: 2,
  },
  {
    date: "2026-02-28",
    revenue: 18120,
    bookings: 81,
    cancellations: 6,
  },
  {
    date: "2026-03-01",
    revenue: 17540,
    bookings: 78,
    cancellations: 3,
  },
  {
    date: "2026-03-02",
    revenue: 16200,
    bookings: 72,
    cancellations: 4,
  },
  {
    date: "2026-03-03",
    revenue: 15880,
    bookings: 69,
    cancellations: 5,
  },
  {
    date: "2026-03-04",
    revenue: 17100,
    bookings: 76,
    cancellations: 2,
  },
  {
    date: "2026-03-05",
    revenue: 18920,
    bookings: 84,
    cancellations: 3,
  },
  {
    date: "2026-03-06",
    revenue: 19240,
    bookings: 86,
    cancellations: 4,
  },
  {
    date: "2026-03-07",
    revenue: 20100,
    bookings: 91,
    cancellations: 5,
  },
  {
    date: "2026-03-08",
    revenue: 19680,
    bookings: 88,
    cancellations: 3,
  },
  {
    date: "2026-03-09",
    revenue: 18340,
    bookings: 82,
    cancellations: 4,
  },
  {
    date: "2026-03-10",
    revenue: 17890,
    bookings: 79,
    cancellations: 2,
  },
  {
    date: "2026-03-11",
    revenue: 18550,
    bookings: 83,
    cancellations: 3,
  },
  {
    date: "2026-03-12",
    revenue: 19120,
    bookings: 85,
    cancellations: 4,
  },
  {
    date: "2026-03-13",
    revenue: 20400,
    bookings: 92,
    cancellations: 2,
  },
  {
    date: "2026-03-14",
    revenue: 21200,
    bookings: 96,
    cancellations: 5,
  },
]

export const mockLocationPerformance: LocationPerformance[] = [
  {
    locationId: "loc-riverside",
    locationName: locName("loc-riverside"),
    visibility: "private",
    revenue: 128400,
    bookings: 412,
    utilizationPct: 78,
    activeMembers: 142,
  },
  {
    locationId: "loc-downtown",
    locationName: locName("loc-downtown"),
    visibility: "public",
    revenue: 156200,
    bookings: 521,
    utilizationPct: 82,
    activeMembers: 0,
  },
  {
    locationId: "loc-lakeside",
    locationName: locName("loc-lakeside"),
    visibility: "public",
    revenue: 89400,
    bookings: 298,
    utilizationPct: 64,
    activeMembers: 0,
  },
  {
    locationId: "loc-harbor",
    locationName: locName("loc-harbor"),
    visibility: "private",
    revenue: 54750,
    bookings: 198,
    utilizationPct: 69,
    activeMembers: 89,
  },
]

export const mockCourtUtilization: CourtUtilization[] = mockCourts
  .filter((c) => c.status === "active")
  .map((c, i) => {
    const booked = 42 + i * 7 + (i % 3) * 12
    const available = 90
    return {
      courtId: c.id,
      courtName: c.name,
      locationName: locName(c.locationId),
      sport: c.sport,
      type: c.type,
      bookedHours: booked,
      availableHours: available,
      utilizationPct: Math.min(100, Math.round((booked / available) * 100)),
    }
  })

export const mockMembershipOverview: MembershipOverview = {
  byStatus: [
    { status: "active", count: 3 },
    { status: "grace", count: 1 },
    { status: "lapsed", count: 1 },
    { status: "pending_payment", count: 1 },
    { status: "cancelled", count: 0 },
  ],
  mrrCents: 12900 * 2 + 9900 * 1,
  initiationRevenueCents: 40000,
  churnedLast30d: 4,
  newMembersLast30d: 11,
}

export const mockBookingFunnel: FunnelStep[] = [
  { step: "Sport selected", users: 10000, dropOffPct: null },
  { step: "Indoor / outdoor", users: 8200, dropOffPct: 18 },
  { step: "Date picked", users: 7100, dropOffPct: 13.4 },
  { step: "Window + duration", users: 5400, dropOffPct: 23.9 },
  { step: "Court selected", users: 4800, dropOffPct: 11.1 },
  { step: "Confirmed", users: 3620, dropOffPct: 24.6 },
]

export const mockCoachPerformance: CoachPerformance[] = [
  {
    coachId: "c-1",
    coachName: "Jordan Lee",
    sessions: 42,
    revenue: 9840,
    avgRating: 4.8,
  },
  {
    coachId: "c-2",
    coachName: "Sam Rivera",
    sessions: 56,
    revenue: 14220,
    avgRating: 4.6,
  },
  {
    coachId: "c-3",
    coachName: "Taylor Kim",
    sessions: 38,
    revenue: 8960,
    avgRating: 4.9,
  },
]

export const mockCustomerTiers: CustomerTier[] = [
  { tier: "VIP (20+ bookings)", users: 28, avgBookings: 26, avgSpend: 1840 },
  { tier: "Regular (8–19)", users: 96, avgBookings: 12, avgSpend: 720 },
  { tier: "Casual (1–7)", users: 412, avgBookings: 3, avgSpend: 180 },
]

export const mockTopCustomers: TopCustomer[] = [
  {
    userId: "u-10",
    displayName: "Morgan Ellis",
    bookings: 34,
    totalSpend: 2120,
    memberLocations: 1,
  },
  {
    userId: "u-11",
    displayName: "Chris Porter",
    bookings: 29,
    totalSpend: 1890,
    memberLocations: 0,
  },
  {
    userId: "u-12",
    displayName: "Riley Chen",
    bookings: 24,
    totalSpend: 1650,
    memberLocations: 2,
  },
  {
    userId: "u-13",
    displayName: "Alex M.",
    bookings: 21,
    totalSpend: 1420,
    memberLocations: 0,
  },
  {
    userId: "u-14",
    displayName: "Jordan K.",
    bookings: 19,
    totalSpend: 1280,
    memberLocations: 1,
  },
]

function buildHeatmap(): HeatCell[] {
  const cells: HeatCell[] = []
  for (let d = 0; d < 7; d++) {
    for (let h = 6; h <= 22; h++) {
      const peak =
        (d >= 1 && d <= 5 && h >= 17 && h <= 20 ? 22 : 0) +
        (d === 0 || d === 6 ? (h >= 8 && h <= 12 ? 18 : 8) : 4)
      const noise = ((d * 13 + h * 7) % 9) - 4
      cells.push({
        dayOfWeek: d,
        hour: h,
        bookings: Math.max(0, peak + noise),
      })
    }
  }
  return cells
}

export const mockOperationsHeatmap: HeatCell[] = buildHeatmap()

/** Stacked sport revenue share — aligned to `mockRevenueSeries` dates */
export const mockSportRevenueStack = mockRevenueSeries.map((p, i) => {
  const tennisRatio = 0.38 + ((i * 3) % 7) * 0.03
  const t = Math.round(p.revenue * tennisRatio)
  return {
    date: p.date,
    label: p.date.slice(5),
    tennis: t,
    pickleball: p.revenue - t,
  }
})

/** Normalized scorecard — compare flagship locations (0–100) */
export const mockFacilityRadar = [
  { axis: "Utilization", riverside: 78, downtown: 84, lakeside: 62, harbor: 71 },
  { axis: "Revenue index", riverside: 74, downtown: 92, lakeside: 56, harbor: 49 },
  { axis: "Member NPS", riverside: 71, downtown: 58, lakeside: 54, harbor: 76 },
  { axis: "Ops uptime", riverside: 94, downtown: 89, lakeside: 86, harbor: 91 },
  { axis: "YoY growth", riverside: 66, downtown: 73, lakeside: 61, harbor: 68 },
]

export const mockRevenueTreemap = [
  { name: "Downtown", size: 156200 },
  { name: "Riverside", size: 128400 },
  { name: "Lakeside", size: 89400 },
  { name: "Harbor", size: 54750 },
]

/** Semi-circle radial — portfolio “booking health” */
export const mockBookingHealthRadial = [
  { name: "track", value: 100, fill: "var(--muted)" },
  { name: "score", value: 71, fill: "var(--chart-1)" },
]

export const mockFunnelConversionCurve = mockBookingFunnel.map((s, i, arr) => ({
  step: s.step,
  short: s.step.slice(0, 14),
  users: s.users,
  conversionFromStart: Math.round((s.users / arr[0].users) * 1000) / 10,
}))

export const mockMembershipCashflowMonth = [
  { month: "Nov", initiation: 12000, monthly: 31000, adjustments: -800 },
  { month: "Dec", initiation: 18000, monthly: 33500, adjustments: -1200 },
  { month: "Jan", initiation: 22000, monthly: 35200, adjustments: -400 },
  { month: "Feb", initiation: 15000, monthly: 36800, adjustments: -2100 },
  { month: "Mar", initiation: 25000, monthly: 38100, adjustments: -1500 },
]

export const mockHourSportIntensity = [
  { bucket: "6–9", tennis: 42, pickleball: 28 },
  { bucket: "9–12", tennis: 55, pickleball: 61 },
  { bucket: "12–15", tennis: 38, pickleball: 44 },
  { bucket: "15–18", tennis: 48, pickleball: 36 },
  { bucket: "18–21", tennis: 72, pickleball: 58 },
  { bucket: "21–24", tennis: 22, pickleball: 19 },
]

export const mockFinanceByType = [
  { type: "monthly", amount: 35700 },
  { type: "initiation", amount: 40000 },
  { type: "adjustment", amount: -3600 },
  { type: "promo", amount: -2900 },
  { type: "refund", amount: 0 },
]

export const mockCoachSkillRadar = [
  { skill: "Retention", jordan: 88, sam: 82, taylor: 91 },
  { skill: "Upsell", jordan: 72, sam: 90, taylor: 78 },
  { skill: "Beginners", jordan: 95, sam: 76, taylor: 84 },
  { skill: "Competition", jordan: 68, sam: 88, taylor: 72 },
  { skill: "Punctuality", jordan: 92, sam: 85, taylor: 89 },
]

export const mockCustomerRfmRadar = [
  { dim: "Recency", vip: 92, regular: 64, casual: 38 },
  { dim: "Frequency", vip: 95, regular: 71, casual: 42 },
  { dim: "Monetary", vip: 96, regular: 68, casual: 35 },
  { dim: "Engagement", vip: 88, regular: 62, casual: 48 },
  { dim: "Advocacy", vip: 84, regular: 55, casual: 40 },
]

export const mockNetMarginSeries = mockRevenueSeries.map((p) => ({
  label: p.date.slice(5),
  marginPct: Math.round((1 - p.cancellations / Math.max(p.bookings, 1)) * 28 * 10) / 10,
  arpu: Math.round(p.revenue / Math.max(p.bookings, 1)),
}))

export const mockBookingDurationMix = [
  { name: "30 min", value: 18 },
  { name: "60 min", value: 52 },
  { name: "90 min", value: 22 },
  { name: "120 min", value: 8 },
]

export const mockLocationSparklines = mockLocationPerformance.map((l) => ({
  id: l.locationId,
  name: l.locationName,
  points: [0.82, 0.85, 0.79, 0.88, 0.91, 0.87, 0.9].map((k, i) => ({
    i,
    v: Math.round(l.utilizationPct * k),
  })),
}))

export const mockFinanceLedger: MembershipTransaction[] =
  mockMembershipTransactions

/** Single bundle export for API-shaped responses */
export const mockDashboardBundle = {
  organizations: mockOrganizations,
  branches: mockBranches,
  locations: mockLocations,
  courts: mockCourts,
  courtBookings: mockCourtBookings,
  memberships: mockMemberships,
  membershipTransactions: mockMembershipTransactions,
  coaches: mockCoaches,
  coachSessions: mockCoachSessions,
  executiveSummary: mockExecutiveSummary,
  revenueSeries: mockRevenueSeries,
  locationPerformance: mockLocationPerformance,
  courtUtilization: mockCourtUtilization,
  membershipOverview: mockMembershipOverview,
  bookingFunnel: mockBookingFunnel,
  coachPerformance: mockCoachPerformance,
  customerTiers: mockCustomerTiers,
  topCustomers: mockTopCustomers,
  operationsHeatmap: mockOperationsHeatmap,
  financeLedger: mockFinanceLedger,
  sportRevenueStack: mockSportRevenueStack,
  facilityRadar: mockFacilityRadar,
  revenueTreemap: mockRevenueTreemap,
  bookingHealthRadial: mockBookingHealthRadial,
  funnelConversionCurve: mockFunnelConversionCurve,
  membershipCashflowMonth: mockMembershipCashflowMonth,
  hourSportIntensity: mockHourSportIntensity,
  financeByType: mockFinanceByType,
  coachSkillRadar: mockCoachSkillRadar,
  customerRfmRadar: mockCustomerRfmRadar,
  netMarginSeries: mockNetMarginSeries,
  bookingDurationMix: mockBookingDurationMix,
  locationSparklines: mockLocationSparklines,
} as const

export type MockDashboardBundle = typeof mockDashboardBundle
