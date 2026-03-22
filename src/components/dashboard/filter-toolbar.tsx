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
import { mockBranches, mockLocations, mockOrganizations } from "@/data/mock-dashboard"
import {
  useDashboardFilters,
  type SportFilter,
} from "@/stores/dashboard-filters-store"
import { RotateCcw } from "lucide-react"
import { useMemo } from "react"

export function FilterToolbar() {
  const organizationId = useDashboardFilters((s) => s.organizationId)
  const locationId = useDashboardFilters((s) => s.locationId)
  const sport = useDashboardFilters((s) => s.sport)
  const setOrganizationId = useDashboardFilters((s) => s.setOrganizationId)
  const setLocationId = useDashboardFilters((s) => s.setLocationId)
  const setSport = useDashboardFilters((s) => s.setSport)
  const reset = useDashboardFilters((s) => s.reset)

  const locationOptions = useMemo(() => {
    if (organizationId === "all") return mockLocations
    const branchIds = new Set(
      mockBranches
        .filter((b) => b.organizationId === organizationId)
        .map((b) => b.id)
    )
    return mockLocations.filter((l) => branchIds.has(l.branchId))
  }, [organizationId])

  return (
    <div className="bg-gradient-to-br from-card via-card to-primary/[0.07] flex flex-col gap-4 rounded-xl border border-primary/20 p-4 shadow-md ring-1 ring-primary/10 sm:flex-row sm:flex-wrap sm:items-end dark:to-primary/10">
      <div className="grid flex-1 gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="org-filter">Organization</Label>
          <Select
            value={organizationId}
            onValueChange={(v) => setOrganizationId(v as typeof organizationId)}
          >
            <SelectTrigger id="org-filter" className="w-full">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All organizations</SelectItem>
              {mockOrganizations.map((o) => (
                <SelectItem key={o.id} value={o.id}>
                  {o.name}
                </SelectItem>
              ))}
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
