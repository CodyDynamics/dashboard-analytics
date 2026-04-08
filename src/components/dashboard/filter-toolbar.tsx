"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { mockLocations } from "@/data/mock-dashboard"
import {
  useDashboardFilters,
  type LocationVisibilityFilter,
  type SportFilter,
} from "@/stores/dashboard-filters-store"
import { RotateCcw } from "lucide-react"
import { useMemo } from "react"

export function FilterToolbar() {
  const visibility = useDashboardFilters((s) => s.visibility)
  const locationId = useDashboardFilters((s) => s.locationId)
  const sport = useDashboardFilters((s) => s.sport)
  const setVisibility = useDashboardFilters((s) => s.setVisibility)
  const setLocationId = useDashboardFilters((s) => s.setLocationId)
  const setSport = useDashboardFilters((s) => s.setSport)
  const reset = useDashboardFilters((s) => s.reset)

  const locationOptions = useMemo(() => {
    if (visibility === "all") return mockLocations
    return mockLocations.filter((l) => l.visibility === visibility)
  }, [visibility])

  return (
    <div className="bg-gradient-to-br from-card via-card to-primary/[0.07] flex flex-col gap-4 rounded-xl border border-primary/20 p-4 shadow-md ring-1 ring-primary/10 sm:flex-row sm:flex-wrap sm:items-end dark:to-primary/10">
      <div className="grid flex-1 gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="visibility-filter">Location visibility</Label>
          <Select
            value={visibility}
            onValueChange={(v) =>
              setVisibility(v as LocationVisibilityFilter)
            }
          >
            <SelectTrigger id="visibility-filter" className="w-full">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All (public + private)</SelectItem>
              <SelectItem value="public">Public venues</SelectItem>
              <SelectItem value="private">Private venues</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="loc-filter">Location</Label>
          <Select
            value={locationId}
            onValueChange={(v) => setLocationId(v as typeof locationId)}
          >
            <SelectTrigger id="loc-filter" className="w-full">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All locations</SelectItem>
              {locationOptions.map((l) => (
                <SelectItem key={l.id} value={l.id}>
                  {l.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="sport-filter">Sport</Label>
          <Select
            value={sport}
            onValueChange={(v) => setSport(v as SportFilter)}
          >
            <SelectTrigger id="sport-filter" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All sports</SelectItem>
              <SelectItem value="tennis">Tennis</SelectItem>
              <SelectItem value="pickleball">Pickleball</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button type="button" variant="outline" size="sm" onClick={() => reset()}>
        <RotateCcw className="mr-2 size-4" />
        Reset
      </Button>
    </div>
  )
}
