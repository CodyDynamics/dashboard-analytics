import { create } from "zustand"

export type SportFilter = "all" | "tennis" | "pickleball"

/** Matches `locations.visibility` in the ERD (public vs private venues). */
export type LocationVisibilityFilter = "all" | "public" | "private"

export type DashboardFiltersState = {
  visibility: LocationVisibilityFilter
  locationId: string | "all"
  sport: SportFilter
  setVisibility: (v: LocationVisibilityFilter) => void
  setLocationId: (id: string | "all") => void
  setSport: (sport: SportFilter) => void
  reset: () => void
}

export const useDashboardFilters = create<DashboardFiltersState>((set) => ({
  visibility: "all",
  locationId: "all",
  sport: "all",
  setVisibility: (visibility) => set({ visibility, locationId: "all" }),
  setLocationId: (locationId) => set({ locationId }),
  setSport: (sport) => set({ sport }),
  reset: () =>
    set({ visibility: "all", locationId: "all", sport: "all" }),
}))
