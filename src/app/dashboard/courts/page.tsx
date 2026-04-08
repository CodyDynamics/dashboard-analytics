"use client"

import { PageHeader } from "@/components/dashboard/page-header"
import { ReportCard } from "@/components/dashboard/report-card"
import { Badge } from "@/components/ui/badge"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { mockCourts } from "@/data/mock-dashboard"
import { useCourtUtilizationQuery } from "@/hooks/use-dashboard-queries"
import { pct } from "@/lib/format"
import { useMemo } from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts"

const barConfig = {
  utilizationPct: { label: "Utilization %", color: "var(--chart-2)" },
} satisfies ChartConfig

const pieConfig = {
  indoor: { label: "Indoor", color: "var(--chart-1)" },
  outdoor: { label: "Outdoor", color: "var(--chart-3)" },
} satisfies ChartConfig

export default function CourtsDashboardPage() {
  const q = useCourtUtilizationQuery()
  const rows = useMemo(() => q.data ?? [], [q.data])

  const chartData = rows.map((r) => ({
    name:
      r.courtName.length > 12
        ? `${r.courtName.slice(0, 10)}…`
        : r.courtName,
    utilizationPct: r.utilizationPct,
  }))

  const scatter = useMemo(
    () =>
      rows.map((r) => {
        const court = mockCourts.find((c) => c.id === r.courtId)
        return {
          name: r.courtName,
          x: court?.pricePerHourPublic ?? 40,
          y: r.utilizationPct,
          sport: r.sport,
        }
      }),
    [rows]
  )

  const envelopePie = useMemo(() => {
    const inC = rows.filter((r) => r.type === "indoor").length
    const out = rows.filter((r) => r.type === "outdoor").length
    return [
      { name: "indoor", value: inC || 1 },
      { name: "outdoor", value: out || 1 },
    ]
  }, [rows])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Court operations lab"
        subtitle="Scatter economics, ranked utilization, and envelope mix — tie back to `courts` + utilization telemetry."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <ReportCard
          title="Rate vs utilization scatter"
          description="Public hourly rate (x) vs utilization (y)"
          className="lg:col-span-2"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[300px] rounded-lg" />
          ) : (
            <ChartContainer config={barConfig} className="h-[300px] w-full">
              <ScatterChart margin={{ left: 8, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  type="number"
                  dataKey="x"
                  name="rate"
                  unit="$/h"
                  tickLine={false}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  name="util"
                  unit="%"
                  tickLine={false}
                />
                <ZAxis range={[80, 80]} />
                <ChartTooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  content={<ChartTooltipContent />}
                />
                <Scatter data={scatter} fill="var(--chart-2)" />
              </ScatterChart>
            </ChartContainer>
          )}
        </ReportCard>

        <ReportCard
          title="Indoor / outdoor mix"
          description="Active courts in slice"
          contentClassName="flex justify-center"
        >
          {q.isPending ? (
            <Skeleton className="size-44 rounded-full" />
          ) : (
            <ChartContainer config={pieConfig} className="h-[240px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={envelopePie}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={54}
                  paddingAngle={3}
                >
                  <Cell fill="var(--color-indoor)" />
                  <Cell fill="var(--color-outdoor)" />
                </Pie>
              </PieChart>
            </ChartContainer>
          )}
        </ReportCard>
      </div>

      <ReportCard
        title="Utilization leaderboard"
        description="Horizontal bars — quick compare across courts"
        contentClassName="pl-0"
      >
        {q.isPending ? (
          <Skeleton className="mx-4 h-[300px] rounded-lg" />
        ) : (
          <ChartContainer config={barConfig} className="h-[300px] w-full">
            <BarChart
              layout="vertical"
              data={chartData}
              margin={{ left: 8, right: 24 }}
            >
              <CartesianGrid horizontal={false} strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
              <YAxis
                type="category"
                dataKey="name"
                width={110}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10 }}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) => [pct(Number(value)), "Utilization"]}
                  />
                }
              />
              <Bar
                dataKey="utilizationPct"
                fill="var(--color-utilizationPct)"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ChartContainer>
        )}
      </ReportCard>

      <ReportCard
        title="Per-court progress rails"
        description="Booked vs available hours + sport badges"
      >
        {q.isPending ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            {rows.map((r) => (
              <div key={r.courtId} className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium">{r.courtName}</p>
                    <p className="text-muted-foreground text-xs">
                      {r.locationName}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{r.sportsOffered.join(" · ")}</Badge>
                    <Badge variant="secondary">{r.type}</Badge>
                    <span className="text-muted-foreground text-xs tabular-nums">
                      {r.bookedHours}h / {r.availableHours}h
                    </span>
                  </div>
                </div>
                <Progress value={r.utilizationPct} className="h-2" />
              </div>
            ))}
          </div>
        )}
      </ReportCard>
    </div>
  )
}
