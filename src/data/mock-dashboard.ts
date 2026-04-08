/**
 * Mock analytics aligned with DATABASE_ERD.md (§7–§8, registered TypeORM entities).
 * `organizations` / `branches` are not in the live API — omitted. Swap for API later.
 */

export type LocationVisibility = "public" | "private"

export type LocationKind = "root" | "child"

export type MemberCourtPriceBasis = "discount_from_public" | "fixed_member_rate"

export type SportCode = "tennis" | "pickleball"

export type Location = {
  id: string
  parentLocationId: string | null
  kind: LocationKind
  name: string
  address: string | null
  timezone: string
  visibility: LocationVisibility
  membershipInitiationFeeCents: number
  membershipMonthlyFeeCents: number
  memberCourtDiscountPercent: number
  memberCourtPriceBasis: MemberCourtPriceBasis
  status: "active" | "inactive"
}

/** Sub-venue under a location (`areas` table). */
export type Area = {
  id: string
  locationId: string
  name: string
  description: string | null
  status: "active" | "inactive"
  visibility: LocationVisibility
}

/** Catalog row (`sports` table). Courts reference codes in `courts.sports[]`. */
export type SportCatalogRow = {
  id: string
  code: SportCode
  name: string
}

/** `location_booking_windows` — slot policy rows. */
export type LocationBookingWindow = {
  id: string
  locationId: string
  courtId: string | null
  sport: string
  courtType: "indoor" | "outdoor"
  windowStartTime: string
  windowEndTime: string
  allowedDurationMinutes: string
  slotGridMinutes: number
  sortOrder: number
  isActive: boolean
}

export type Court = {
  id: string
  locationId: string
  areaId: string | null
  name: string
  courtTypes: ("indoor" | "outdoor")[]
  sports: SportCode[]
  pricePerHourPublic: number
  pricePerHourMember: number | null
  status: "active" | "inactive" | "maintenance"
}

export function courtPrimarySport(c: Court): SportCode {
  return c.sports[0] ?? "tennis"
}

export function courtPrimaryCourtType(c: Court): "indoor" | "outdoor" {
  return c.courtTypes[0] ?? "outdoor"
}

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed"

export type PaymentStatus = "unpaid" | "paid" | "refunded"

export type CourtBookingType = "COURT_ONLY" | "COURT_COACH"

export type CourtBookingRow = {
  id: string
  bookingDate: string
  locationId: string
  courtId: string
  sport: SportCode
  courtType: "indoor" | "outdoor"
  pricingTier: "public" | "member"
  bookingType: CourtBookingType
  paymentStatus: PaymentStatus
  totalPrice: number
  durationMinutes: number
  bookingStatus: BookingStatus
  coachId: string | null
  userLocationMembershipId: string | null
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

/** Ledger rows — location comes from `user_location_memberships` via FK. */
export type MembershipTransaction = {
  id: string
  userLocationMembershipId: string
  type: "initiation" | "monthly" | "refund" | "adjustment" | "promo"
  amountCents: number
  currency: string
  periodLabel: string | null
  createdAt: string
}

export type Coach = {
  id: string
  userId: string
  fullName: string
  hourlyRate: number
  experienceYears: number
}

export type CoachSession = {
  id: string
  coachId: string
  locationId: string
  courtId: string | null
  sessionDate: string
  durationMinutes: number
  sessionType: "private" | "group"
  status: "scheduled" | "completed" | "cancelled"
}

export function coachSessionRevenueUsd(
  session: CoachSession,
  coaches: Pick<Coach, "id" | "hourlyRate">[]
): number {
  if (session.status === "cancelled") return 0
  const coach = coaches.find((c) => c.id === session.coachId)
  if (!coach) return 0
  return (
    Math.round(((coach.hourlyRate * session.durationMinutes) / 60) * 100) / 100
  )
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
  /** Primary label when `courts.sports[]` has multiple codes */
  sport: SportCode
  type: "indoor" | "outdoor"
  sportsOffered: SportCode[]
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

export const mockSportsCatalog: SportCatalogRow[] = [
  { id: "sp-tennis", code: "tennis", name: "Tennis" },
  { id: "sp-pickle", code: "pickleball", name: "Pickleball" },
]

export const mockAreas: Area[] = [
  {
    id: "area-r-indoor",
    locationId: "loc-riverside",
    name: "Riverside — Indoor hall",
    description: "Climate-controlled bank",
    status: "active",
    visibility: "private",
  },
  {
    id: "area-d-main",
    locationId: "loc-downtown",
    name: "Downtown — Main campus",
    description: null,
    status: "active",
    visibility: "public",
  },
  {
    id: "area-h-pickle",
    locationId: "loc-harbor",
    name: "Harbor — Pickle campus",
    description: null,
    status: "active",
    visibility: "private",
  },
]

export const mockLocations: Location[] = [
  {
    id: "loc-riverside",
    parentLocationId: null,
    kind: "child",
    name: "Riverside Club",
    address: "1200 River Rd, Chicago, IL",
    timezone: "America/Chicago",
    visibility: "private",
    membershipInitiationFeeCents: 25000,
    membershipMonthlyFeeCents: 12900,
    memberCourtDiscountPercent: 20,
    memberCourtPriceBasis: "discount_from_public",
    status: "active",
  },
  {
    id: "loc-downtown",
    parentLocationId: null,
    kind: "child",
    name: "Downtown Courts",
    address: "400 N State St, Chicago, IL",
    timezone: "America/Chicago",
    visibility: "public",
    membershipInitiationFeeCents: 0,
    membershipMonthlyFeeCents: 0,
    memberCourtDiscountPercent: 0,
    memberCourtPriceBasis: "discount_from_public",
    status: "active",
  },
  {
    id: "loc-lakeside",
    parentLocationId: null,
    kind: "child",
    name: "Lakeside Arena",
    address: "88 Lake Dr, Evanston, IL",
    timezone: "America/Chicago",
    visibility: "public",
    membershipInitiationFeeCents: 0,
    membershipMonthlyFeeCents: 0,
    memberCourtDiscountPercent: 0,
    memberCourtPriceBasis: "discount_from_public",
    status: "active",
  },
  {
    id: "loc-harbor",
    parentLocationId: null,
    kind: "child",
    name: "Harbor Pickle Hub",
    address: "55 Pier Ave, Los Angeles, CA",
    timezone: "America/Los_Angeles",
    visibility: "private",
    membershipInitiationFeeCents: 15000,
    membershipMonthlyFeeCents: 9900,
    memberCourtDiscountPercent: 15,
    memberCourtPriceBasis: "fixed_member_rate",
    status: "active",
  },
  {
    id: "loc-sunset",
    parentLocationId: null,
    kind: "child",
    name: "Sunset Public Courts",
    address: null,
    timezone: "America/Los_Angeles",
    visibility: "public",
    membershipInitiationFeeCents: 0,
    membershipMonthlyFeeCents: 0,
    memberCourtDiscountPercent: 0,
    memberCourtPriceBasis: "discount_from_public",
    status: "inactive",
  },
]

/** Sample booking windows — matches `location_booking_windows` JSON durations string. */
export const mockLocationBookingWindows: LocationBookingWindow[] = [
  {
    id: "lbw-r-tennis-in",
    locationId: "loc-riverside",
    courtId: null,
    sport: "tennis",
    courtType: "indoor",
    windowStartTime: "07:00",
    windowEndTime: "22:00",
    allowedDurationMinutes: "[30,60,90]",
    slotGridMinutes: 30,
    sortOrder: 0,
    isActive: true,
  },
  {
    id: "lbw-d-pb-in",
    locationId: "loc-downtown",
    courtId: null,
    sport: "pickleball",
    courtType: "indoor",
    windowStartTime: "06:00",
    windowEndTime: "23:00",
    allowedDurationMinutes: "[30,60,90,120]",
    slotGridMinutes: 30,
    sortOrder: 0,
    isActive: true,
  },
  {
    id: "lbw-h-pb-out",
    locationId: "loc-harbor",
    courtId: "court-h1",
    sport: "pickleball",
    courtType: "outdoor",
    windowStartTime: "08:00",
    windowEndTime: "20:00",
    allowedDurationMinutes: "[30,60]",
    slotGridMinutes: 30,
    sortOrder: 0,
    isActive: true,
  },
]

export const mockCourts: Court[] = [
  {
    id: "court-r1",
    locationId: "loc-riverside",
    areaId: "area-r-indoor",
    name: "Court 1 — Indoor",
    courtTypes: ["indoor"],
    sports: ["tennis"],
    pricePerHourPublic: 48,
    pricePerHourMember: 40,
    status: "active",
  },
  {
    id: "court-r2",
    locationId: "loc-riverside",
    areaId: null,
    name: "Court 2 — Outdoor",
    courtTypes: ["outdoor"],
    sports: ["tennis", "pickleball"],
    pricePerHourPublic: 42,
    pricePerHourMember: null,
    status: "active",
  },
  {
    id: "court-d1",
    locationId: "loc-downtown",
    areaId: "area-d-main",
    name: "Center Court",
    courtTypes: ["indoor"],
    sports: ["tennis"],
    pricePerHourPublic: 55,
    pricePerHourMember: null,
    status: "active",
  },
  {
    id: "court-d2",
    locationId: "loc-downtown",
    areaId: "area-d-main",
    name: "Pickle A",
    courtTypes: ["indoor"],
    sports: ["pickleball"],
    pricePerHourPublic: 36,
    pricePerHourMember: null,
    status: "active",
  },
  {
    id: "court-l1",
    locationId: "loc-lakeside",
    areaId: null,
    name: "Lake View",
    courtTypes: ["outdoor"],
    sports: ["tennis"],
    pricePerHourPublic: 40,
    pricePerHourMember: null,
    status: "active",
  },
  {
    id: "court-h1",
    locationId: "loc-harbor",
    areaId: "area-h-pickle",
    name: "Harbor 1",
    courtTypes: ["outdoor"],
    sports: ["pickleball"],
    pricePerHourPublic: 32,
    pricePerHourMember: 28,
    status: "active",
  },
  {
    id: "court-h2",
    locationId: "loc-harbor",
    areaId: "area-h-pickle",
    name: "Harbor 2",
    courtTypes: ["indoor"],
    sports: ["pickleball"],
    pricePerHourPublic: 38,
    pricePerHourMember: 32,
    status: "maintenance",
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
    bookingType: "COURT_ONLY",
    paymentStatus: "paid",
    totalPrice: 40,
    durationMinutes: 60,
    bookingStatus: "completed",
    coachId: null,
    userLocationMembershipId: "m-1",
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
    bookingType: "COURT_COACH",
    paymentStatus: "paid",
    totalPrice: 145,
    durationMinutes: 60,
    bookingStatus: "confirmed",
    coachId: "c-2",
    userLocationMembershipId: null,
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
    bookingType: "COURT_ONLY",
    paymentStatus: "paid",
    totalPrice: 54,
    durationMinutes: 90,
    bookingStatus: "confirmed",
    coachId: null,
    userLocationMembershipId: null,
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
    bookingType: "COURT_ONLY",
    paymentStatus: "refunded",
    totalPrice: 40,
    durationMinutes: 60,
    bookingStatus: "cancelled",
    coachId: null,
    userLocationMembershipId: null,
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
    bookingType: "COURT_ONLY",
    paymentStatus: "paid",
    totalPrice: 28,
    durationMinutes: 60,
    bookingStatus: "completed",
    coachId: null,
    userLocationMembershipId: "m-3",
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
    bookingType: "COURT_ONLY",
    paymentStatus: "paid",
    totalPrice: 33.6,
    durationMinutes: 60,
    bookingStatus: "completed",
    coachId: null,
    userLocationMembershipId: "m-2",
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
    bookingType: "COURT_ONLY",
    paymentStatus: "unpaid",
    totalPrice: 38,
    durationMinutes: 60,
    bookingStatus: "pending",
    coachId: null,
    userLocationMembershipId: null,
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
    bookingType: "COURT_ONLY",
    paymentStatus: "paid",
    totalPrice: 72,
    durationMinutes: 120,
    bookingStatus: "completed",
    coachId: null,
    userLocationMembershipId: null,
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
    bookingType: "COURT_COACH",
    paymentStatus: "paid",
    totalPrice: 175,
    durationMinutes: 90,
    bookingStatus: "confirmed",
    coachId: "c-1",
    userLocationMembershipId: "m-1",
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
    bookingType: "COURT_ONLY",
    paymentStatus: "paid",
    totalPrice: 80,
    durationMinutes: 120,
    bookingStatus: "completed",
    coachId: null,
    userLocationMembershipId: null,
    hourOfDay: 8,
    dayOfWeek: 0,
  },
  {
    id: "bk-11",
    bookingDate: "2026-03-10",
    locationId: "loc-riverside",
    courtId: "court-r2",
    sport: "pickleball",
    courtType: "outdoor",
    pricingTier: "public",
    bookingType: "COURT_ONLY",
    paymentStatus: "paid",
    totalPrice: 21,
    durationMinutes: 30,
    bookingStatus: "completed",
    coachId: null,
    userLocationMembershipId: null,
    hourOfDay: 14,
    dayOfWeek: 1,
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
    type: "initiation",
    amountCents: 25000,
    currency: "USD",
    periodLabel: null,
    createdAt: "2026-01-05T14:00:00Z",
  },
  {
    id: "tx-2",
    userLocationMembershipId: "m-1",
    type: "monthly",
    amountCents: 12900,
    currency: "USD",
    periodLabel: "2026-02",
    createdAt: "2026-02-01T08:00:00Z",
  },
  {
    id: "tx-3",
    userLocationMembershipId: "m-1",
    type: "monthly",
    amountCents: 12900,
    currency: "USD",
    periodLabel: "2026-03",
    createdAt: "2026-03-01T08:00:00Z",
  },
  {
    id: "tx-4",
    userLocationMembershipId: "m-3",
    type: "initiation",
    amountCents: 15000,
    currency: "USD",
    periodLabel: null,
    createdAt: "2026-02-10T11:30:00Z",
  },
  {
    id: "tx-5",
    userLocationMembershipId: "m-3",
    type: "monthly",
    amountCents: 9900,
    currency: "USD",
    periodLabel: "2026-03",
    createdAt: "2026-03-01T09:00:00Z",
  },
  {
    id: "tx-6",
    userLocationMembershipId: "m-4",
    type: "adjustment",
    amountCents: -1500,
    currency: "USD",
    periodLabel: "2026-03",
    createdAt: "2026-03-12T16:20:00Z",
  },
  {
    id: "tx-7",
    userLocationMembershipId: "m-2",
    type: "promo",
    amountCents: -2900,
    currency: "USD",
    periodLabel: "2026-03",
    createdAt: "2026-03-15T10:00:00Z",
  },
]

/** Resolve `locations.id` via `user_location_memberships` (ERD: no location on ledger row). */
export function membershipTransactionLocationId(
  t: MembershipTransaction
): string | undefined {
  const m = mockMemberships.find((x) => x.id === t.userLocationMembershipId)
  return m?.locationId
}

export const mockCoaches: Coach[] = [
  {
    id: "c-1",
    userId: "user-coach-jordan",
    fullName: "Jordan Lee",
    hourlyRate: 90,
    experienceYears: 8,
  },
  {
    id: "c-2",
    userId: "user-coach-sam",
    fullName: "Sam Rivera",
    hourlyRate: 85,
    experienceYears: 12,
  },
  {
    id: "c-3",
    userId: "user-coach-taylor",
    fullName: "Taylor Kim",
    hourlyRate: 78,
    experienceYears: 5,
  },
]

export const mockCoachSessions: CoachSession[] = [
  {
    id: "cs-1",
    coachId: "c-1",
    locationId: "loc-riverside",
    courtId: "court-r1",
    sessionDate: "2026-03-01",
    durationMinutes: 60,
    sessionType: "private",
    status: "completed",
  },
  {
    id: "cs-2",
    coachId: "c-1",
    locationId: "loc-riverside",
    courtId: "court-r1",
    sessionDate: "2026-03-03",
    durationMinutes: 45,
    sessionType: "private",
    status: "completed",
  },
  {
    id: "cs-3",
    coachId: "c-2",
    locationId: "loc-downtown",
    courtId: "court-d1",
    sessionDate: "2026-03-02",
    durationMinutes: 90,
    sessionType: "group",
    status: "completed",
  },
  {
    id: "cs-4",
    coachId: "c-2",
    locationId: "loc-downtown",
    courtId: "court-d1",
    sessionDate: "2026-03-05",
    durationMinutes: 120,
    sessionType: "private",
    status: "scheduled",
  },
  {
    id: "cs-5",
    coachId: "c-3",
    locationId: "loc-harbor",
    courtId: "court-h1",
    sessionDate: "2026-03-04",
    durationMinutes: 60,
    sessionType: "group",
    status: "completed",
  },
  {
    id: "cs-6",
    coachId: "c-3",
    locationId: "loc-harbor",
    courtId: "court-h1",
    sessionDate: "2026-03-06",
    durationMinutes: 60,
    sessionType: "private",
    status: "cancelled",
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
      sport: courtPrimarySport(c),
      type: courtPrimaryCourtType(c),
      sportsOffered: [...c.sports],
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

/** Slot-first wizard (ERD §1.4) — auto court assignment on confirm. */
export const mockBookingFunnel: FunnelStep[] = [
  { step: "Sport (activity)", users: 10000, dropOffPct: null },
  { step: "Indoor / outdoor", users: 8350, dropOffPct: 16.5 },
  { step: "Duration", users: 7680, dropOffPct: 8 },
  { step: "Date picked", users: 6920, dropOffPct: 9.9 },
  { step: "Slot selected", users: 5180, dropOffPct: 25.1 },
  { step: "Confirmed booking", users: 3840, dropOffPct: 25.9 },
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
  sportsCatalog: mockSportsCatalog,
  areas: mockAreas,
  locationBookingWindows: mockLocationBookingWindows,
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
