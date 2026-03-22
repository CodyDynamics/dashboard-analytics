"use client"

import { Fragment } from "react"
import { PageHeader } from "@/components/dashboard/page-header"
import { ReportCard } from "@/components/dashboard/report-card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Skeleton } from "@/components/ui/skeleton"
import {
  mockBookingHealthRadial,
  mockHourSportIntensity,
} from "@/data/mock-dashboard"
import { useOperationsHeatmapQuery } from "@/hooks/use-dashboard-queries"
import { cn } from "@/lib/utils"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts"

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

const hourlyChartConfig = {
  bookings: { label: "Bookings", color: "var(--chart-1)" },
} satisfies ChartConfig

const stackConfig = {
  tennis: { label: "Tennis", color: "var(--chart-1)" },
  pickleball: { label: "Pickleball", color: "var(--chart-3)" },
} satisfies ChartConfig

export default function OperationsDashboardPage() {
  const q = useOperationsHeatmapQuery()
  const heat = q.data ?? []
  const hours = Array.from({ length: 17 }, (_, i) => i + 6)
  const max = Math.max(...heat.map((c) => c.bookings), 1)

  function at(day: number, hour: number) {
    return heat.find((c) => c.dayOfWeek === day && c.hour === hour)
      ?.bookings ?? 0
  }

  const hourlyTotals = hours.map((hour) => ({
    hour: `${hour}h`,
    bookings: DAY_LABELS.reduce((s, _, d) => s + at(d, hour), 0),
  }))

  return (
    <div className="space-y-8">
      <PageHeader
        title="Demand & capacity"
        subtitle="Heatmap of intent, stacked sport intensity by day-part, throughput line, and ops pulse dial."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <ReportCard
          title="Booking heatmap"
          description="Darker cells = higher relative demand (filtered slice)"
          className="lg:col-span-2"
          contentClassName="space-y-3"
        >
          {q.isPending ? (
            <Skeleton className="h-64 w-full rounded-lg" />
          ) : (
            <div className="overflow-x-auto pb-2">
              <div
                className="grid min-w-[640px] gap-1"
                style={{
                  gridTemplateColumns: `3.5rem repeat(${hours.length}, minmax(0, 1fr))`,
                }}
              >
                <div />
                {hours.map((h) => (
                  <div
                    key={h}
                    className="text-muted-foreground text-center text-[10px] font-medium"
                  >
                    {h}
                  </div>
                ))}
                {DAY_LABELS.map((label, d) => (
                  <Fragment key={d}>
                    <div className="text-muted-foreground flex items-center text-xs font-medium">
                      {label}
                    </div>
                    {hours.map((h) => {
                      const v = at(d, h)
                      const intensity = v / max
                      const heatClass =
                        intensity >= 0.6
                          ? "bg-[color-mix(in_oklab,var(--chart-1)_90%,transparent)]"
                          : intensity >= 0.35
                            ? "bg-[color-mix(in_oklab,var(--chart-3)_70%,transparent)]"
                            : intensity >= 0.15
                              ? "bg-[color-mix(in_oklab,var(--chart-4)_45%,transparent)]"
                              : "bg-muted"
                      return (
                        <div
                          key={`${d}-${h}`}
                          title={`${label} · ${h}:00 — ${v} bookings`}
                          className={cn(
                            "aspect-square max-h-8 rounded-sm border border-transparent transition-transform hover:scale-105",
                            heatClass
                          )}
                          aria-label={`${label} ${h}h — ${v} bookings`}
                        />
                      )
                    })}
                  </Fragment>
                ))}
              </div>
            </div>
          )}
        </ReportCard>

        <ReportCard
          title="Ops pulse"
          description="Composite health (mock) — staffing trigger"
          contentClassName="flex flex-col items-center"
        >
          <ChartContainer
            config={{ score: { label: "Pulse", color: "var(--chart-1)" } }}
            className="aspect-square h-[200px] w-full"
          >
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="100%"
              data={mockBookingHealthRadial}
              startAngle={180}
              endAngle={0}
            >
              <RadialBar dataKey="value" cornerRadius={6} />
            </RadialBarChart>
          </ChartContainer>
        </ReportCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ReportCard
          title="Sport mix by day-part"
          description="Stacked bars — tennis vs pickleball intensity"
          contentClassName="pl-0"
        >
          <ChartContainer config={stackConfig} className="h-[260px] w-full">
            <BarChart data={mockHourSportIntensity} margin={{ left: 8, right: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="bucket" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar
                dataKey="tennis"
                stackId="a"
                fill="var(--color-tennis)"
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="pickleball"
                stackId="a"
                fill="var(--color-pickleball)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        </ReportCard>

        <ReportCard
          title="Hourly load curve"
          description="Aggregate bookings across weekdays"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[260px] rounded-lg" />
          ) : (
            <ChartContainer config={hourlyChartConfig} className="h-[260px] w-full">
              <LineChart data={hourlyTotals} margin={{ left: 8, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="hour" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} width={36} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke="var(--color-bookings)"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ChartContainer>
          )}
        </ReportCard>
      </div>

      <ReportCard
        title="Peak window highlight"
        description="Bar snapshot — same data as line, different cognition"
        contentClassName="pl-0"
      >
        {q.isPending ? (
          <Skeleton className="mx-4 h-[180px] rounded-lg" />
        ) : (
          <ChartContainer config={hourlyChartConfig} className="h-[180px] w-full">
            <BarChart data={hourlyTotals} margin={{ left: 8, right: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="hour" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={32} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar
                dataKey="bookings"
                fill="var(--color-bookings)"
                radius={[3, 3, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        )}
      </ReportCard>
    </div>
  )
}
