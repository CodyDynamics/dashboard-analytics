import type { CourtBookingRow } from "@/data/mock-dashboard"
import {
  mockBranches,
  mockCourtBookings,
  mockCourtUtilization,
  mockLocations,
  mockMembershipTransactions,
  mockRevenueSeries,
} from "@/data/mock-dashboard"
import type { DashboardFilterKey } from "@/lib/dashboard/query-keys"
import type { SportFilter } from "@/stores/dashboard-filters-store"

function locationIdsForOrg(organizationId: string | "all"): Set<string> | null {
  if (organizationId === "all") return null
  const branchIds = new Set(
    mockBranches.filter((b) => b.organizationId === organizationId).map((b) => b.id)
  )
  return new Set(
    mockLocations.filter((l) => branchIds.has(l.branchId)).map((l) => l.id)
  )
}

function locationAllowed(
  locationId: string,
  filters: DashboardFilterKey
): boolean {
  const orgSet = locationIdsForOrg(filters.organizationId)
  if (orgSet && !orgSet.has(locationId)) return false
  if (filters.locationId !== "all" && filters.locationId !== locationId)
    return false
  return true
}

function sportAllowed(sport: "tennis" | "pickleball", sportFilter: SportFilter) {
  if (sportFilter === "all") return true
  return sport === sportFilter
}

export function filterCourtBookings(
  filters: DashboardFilterKey,
  options?: { includeCancelled?: boolean }
): CourtBookingRow[] {
  return mockCourtBookings.filter((b) => {
    if (
      !locationAllowed(b.locationId, filters) ||
      !sportAllowed(b.sport, filters.sport)
    ) {
      return false
    }
    if (!options?.includeCancelled && b.bookingStatus === "cancelled") {
      return false
    }
    return true
  })
}

export function filterRevenueSeries(filters: DashboardFilterKey) {
  const bookings = filterCourtBookings(filters)
  const factor =
    bookings.length > 0
      ? 0.35 + (bookings.length / mockCourtBookings.length) * 0.65
      : 0.25
  return mockRevenueSeries.map((p) => ({
    ...p,
    revenue: Math.round(p.revenue * factor),
    bookings: Math.max(1, Math.round(p.bookings * factor)),
    cancellations: Math.max(0, Math.round(p.cancellations * factor)),
  }))
}

export function filterCourtUtilization(filters: DashboardFilterKey) {
  return mockCourtUtilization.filter((c) => {
    const loc = mockLocations.find((l) => l.name === c.locationName)
    if (!loc) return true
    return (
      locationAllowed(loc.id, filters) && sportAllowed(c.sport, filters.sport)
    )
  })
}

export function filterMembershipTransactions(filters: DashboardFilterKey) {
  return mockMembershipTransactions.filter((t) =>
    locationAllowed(t.locationId, filters)
  )
}
