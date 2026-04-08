import type {
  LocationVisibilityFilter,
  SportFilter,
} from "@/stores/dashboard-filters-store"

export type DashboardFilterKey = {
  visibility: LocationVisibilityFilter
  locationId: string | "all"
  sport: SportFilter
}

export const dashboardKeys = {
  root: ["dashboard"] as const,
  filters: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "filters", f] as const,
  executive: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "executive", f] as const,
  revenue: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "revenue", f] as const,
  locations: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "locations", f] as const,
  courts: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "courts", f] as const,
  membership: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "membership", f] as const,
  funnel: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "funnel", f] as const,
  coaches: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "coaches", f] as const,
  customers: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "customers", f] as const,
  operations: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "operations", f] as const,
  finance: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "finance", f] as const,
  bookingsSample: (f: DashboardFilterKey) =>
    [...dashboardKeys.root, "bookings-sample", f] as const,
}
