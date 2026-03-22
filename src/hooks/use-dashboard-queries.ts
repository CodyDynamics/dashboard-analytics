"use client"

import { useQuery } from "@tanstack/react-query"
import {
  mockBookingFunnel,
  mockBranches,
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
import { useDashboardFilters } from "@/stores/dashboard-filters-store"
import { useMemo } from "react"

function useFilterKey() {
  const organizationId = useDashboardFilters((s) => s.organizationId)
  const locationId = useDashboardFilters((s) => s.locationId)
  const sport = useDashboardFilters((s) => s.sport)
  return useMemo(
    () => ({ organizationId, locationId, sport }),
    [organizationId, locationId, sport]
  )
}

function branchIdsForOrg(organizationId: string) {
  return new Set(
    mockBranches
      .filter((b) => b.organizationId === organizationId)
      .map((b) => b.id)
  )
}

function filterLocationsPerformance(fk: ReturnType<typeof useFilterKey>) {
  return mockLocationPerformance.filter((row) => {
    if (fk.locationId !== "all" && row.locationId !== fk.locationId)
      return false
    if (fk.organizationId !== "all") {
      const branches = branchIdsForOrg(fk.organizationId)
      const loc = mockLocations.find((l) => l.id === row.locationId)
      if (!loc || !branches.has(loc.branchId)) return false
    }
    return true
  })
}

function locationIdsForOrg(organizationId: string) {
  const branches = branchIdsForOrg(organizationId)
  return new Set(
    mockLocations.filter((l) => branches.has(l.branchId)).map((l) => l.id)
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
      if (fk.locationId !== "all" || fk.organizationId !== "all") {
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
      let sessions = mockCoachSessions
      if (fk.locationId !== "all") {
        const cids = new Set(
          mockCoaches
            .filter((c) => c.locationId === fk.locationId)
            .map((c) => c.id)
        )
        coaches = coaches.filter((c) => cids.has(c.coachId))
        sessions = sessions.filter((s) => s.locationId === fk.locationId)
      } else if (fk.organizationId !== "all") {
        const locIds = locationIdsForOrg(fk.organizationId)
        coaches = coaches.filter((c) =>
          mockCoaches.some(
            (mc) => mc.id === c.coachId && locIds.has(mc.locationId)
          )
        )
        sessions = sessions.filter((s) => locIds.has(s.locationId))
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
