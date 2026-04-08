"use client"

import { useQuery } from "@tanstack/react-query"
import {
  coachSessionRevenueUsd,
  mockBookingFunnel,
  mockCoachPerformance,
  mockCoachSessions,
  mockCoaches,
  mockCustomerTiers,
  mockExecutiveSummary,
  mockLocationPerformance,
  mockLocations,
  mockMembershipOverview,
  mockOperationsHeatmap,
  mockTopCustomers,
} from "@/data/mock-dashboard"
import {
  filterCourtBookings,
  filterCourtUtilization,
  filterMembershipTransactions,
  filterRevenueSeries,
} from "@/lib/dashboard/apply-filters"
import { mockLatency } from "@/lib/dashboard/mock-fetch"
import { dashboardKeys } from "@/lib/dashboard/query-keys"
import {
  useDashboardFilters,
  type LocationVisibilityFilter,
} from "@/stores/dashboard-filters-store"
import { useMemo } from "react"

function useFilterKey() {
  const visibility = useDashboardFilters((s) => s.visibility)
  const locationId = useDashboardFilters((s) => s.locationId)
  const sport = useDashboardFilters((s) => s.sport)
  return useMemo(
    () => ({ visibility, locationId, sport }),
    [visibility, locationId, sport]
  )
}

function filterLocationsPerformance(fk: ReturnType<typeof useFilterKey>) {
  return mockLocationPerformance.filter((row) => {
    if (fk.locationId !== "all" && row.locationId !== fk.locationId)
      return false
    if (fk.visibility !== "all") {
      const loc = mockLocations.find((l) => l.id === row.locationId)
      if (!loc || loc.visibility !== fk.visibility) return false
    }
    return true
  })
}

function locationIdsForVisibility(visibility: LocationVisibilityFilter) {
  if (visibility === "all") return null
  return new Set(
    mockLocations
      .filter((l) => l.visibility === visibility)
      .map((l) => l.id)
  )
}

export function useExecutiveQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.executive(fk),
    queryFn: async () => {
      const locRows = filterLocationsPerformance(fk)
      const base = { ...mockExecutiveSummary }
      const totalRev = mockLocationPerformance.reduce((s, r) => s + r.revenue, 0)
      if (fk.locationId !== "all" || fk.visibility !== "all") {
        const ratio =
          locRows.length > 0
            ? locRows.reduce((s, r) => s + r.revenue, 0) / totalRev
            : 0.4
        return mockLatency({
          ...base,
          totalRevenue: Math.round(base.totalRevenue * ratio),
          totalBookings: Math.round(base.totalBookings * ratio),
          activeMembers: Math.round(base.activeMembers * ratio),
          coachSessionRevenue: Math.round(base.coachSessionRevenue * ratio),
          avgBookingValue:
            base.totalBookings > 0
              ? Math.round(
                  (base.totalRevenue * ratio) /
                    Math.max(1, Math.round(base.totalBookings * ratio)) *
                    10
                ) / 10
              : base.avgBookingValue,
        })
      }
      if (fk.sport !== "all") {
        return mockLatency({
          ...base,
          totalBookings: Math.round(base.totalBookings * 0.62),
          courtUtilizationPct: Math.min(
            95,
            base.courtUtilizationPct + (fk.sport === "tennis" ? 2 : -3)
          ),
        })
      }
      return mockLatency(base)
    },
  })
}

export function useRevenueSeriesQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.revenue(fk),
    queryFn: () => mockLatency(filterRevenueSeries(fk)),
  })
}

export function useLocationsPerformanceQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.locations(fk),
    queryFn: () => mockLatency(filterLocationsPerformance(fk)),
  })
}

export function useCourtUtilizationQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.courts(fk),
    queryFn: () => mockLatency(filterCourtUtilization(fk)),
  })
}

export function useMembershipOverviewQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.membership(fk),
    queryFn: () => mockLatency(mockMembershipOverview),
  })
}

export function useBookingFunnelQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.funnel(fk),
    queryFn: () => mockLatency(mockBookingFunnel),
  })
}

export function useCoachAnalyticsQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.coaches(fk),
    queryFn: async () => {
      let coaches = mockCoachPerformance
      let sessions = mockCoachSessions.map((s) => ({
        ...s,
        revenue: coachSessionRevenueUsd(s, mockCoaches),
      }))
      const visSet = locationIdsForVisibility(fk.visibility)
      if (fk.locationId !== "all") {
        const cids = new Set(
          mockCoachSessions
            .filter((s) => s.locationId === fk.locationId)
            .map((s) => s.coachId)
        )
        coaches = coaches.filter((c) => cids.has(c.coachId))
        sessions = sessions.filter((s) => s.locationId === fk.locationId)
      } else if (visSet) {
        const cids = new Set(
          mockCoachSessions
            .filter((s) => visSet.has(s.locationId))
            .map((s) => s.coachId)
        )
        coaches = coaches.filter((c) => cids.has(c.coachId))
        sessions = sessions.filter((s) => visSet.has(s.locationId))
      }
      return mockLatency({ coaches, sessions })
    },
  })
}

export function useCustomerAnalyticsQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.customers(fk),
    queryFn: () =>
      mockLatency({
        tiers: mockCustomerTiers,
        top: mockTopCustomers,
      }),
  })
}

export function useOperationsHeatmapQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.operations(fk),
    queryFn: async () => {
      const bookings = filterCourtBookings(fk)
      const heat = mockOperationsHeatmap.map((cell) => ({
        ...cell,
        bookings: Math.max(
          0,
          Math.round(cell.bookings * (0.5 + bookings.length / 20))
        ),
      }))
      return mockLatency(heat)
    },
  })
}

export function useFinanceLedgerQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.finance(fk),
    queryFn: () => mockLatency(filterMembershipTransactions(fk)),
  })
}

export function useBookingsSampleQuery() {
  const fk = useFilterKey()
  return useQuery({
    queryKey: dashboardKeys.bookingsSample(fk),
    queryFn: () =>
      mockLatency(filterCourtBookings(fk, { includeCancelled: true })),
  })
}
