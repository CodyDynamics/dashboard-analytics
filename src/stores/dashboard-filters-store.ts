import { create } from "zustand"

export type SportFilter = "all" | "tennis" | "pickleball"

export type DashboardFiltersState = {
  organizationId: string | "all"
  locationId: string | "all"
  sport: SportFilter
  setOrganizationId: (id: string | "all") => void
  setLocationId: (id: string | "all") => void
  setSport: (sport: SportFilter) => void
  reset: () => void
}

export const useDashboardFilters = create<DashboardFiltersState>((set) => ({
  organizationId: "all",
  locationId: "all",
  sport: "all",
  setOrganizationId: (organizationId) =>
    set({ organizationId, locationId: "all" }),
  setLocationId: (locationId) => set({ locationId }),
  setSport: (sport) => set({ sport }),
  reset: () =>
    set({ organizationId: "all", locationId: "all", sport: "all" }),
}))
