"use client"

import { PageHeader } from "@/components/dashboard/page-header"
import { ReportCard } from "@/components/dashboard/report-card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Skeleton } from "@/components/ui/skeleton"
import { mockBookingDurationMix, mockNetMarginSeries } from "@/data/mock-dashboard"
import { useRevenueSeriesQuery } from "@/hooks/use-dashboard-queries"
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts"

const mainConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  bookings: { label: "Bookings", color: "var(--chart-2)" },
  cancellations: { label: "Cancellations", color: "var(--chart-4)" },
} satisfies ChartConfig

const marginConfig = {
  marginPct: { label: "Net quality %", color: "var(--chart-3)" },
  arpu: { label: "ARPU ($)", color: "var(--chart-5)" },
} satisfies ChartConfig

const durConfig = {
  value: { label: "Share", color: "var(--chart-1)" },
} satisfies ChartConfig

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
]

export default function RevenueDashboardPage() {
  const q = useRevenueSeriesQuery()
  const data =
    q.data?.map((d) => ({
      ...d,
      label: d.date.slice(5),
    })) ?? []

  const scatter =
    q.data?.map((d) => ({
      x: d.bookings,
      y: d.revenue,
      day: d.date.slice(5),
    })) ?? []

  const marginSlice = mockNetMarginSeries.slice(-18)

  return (
    <div className="space-y-8">
      <PageHeader
        title="Revenue intelligence"
        subtitle="Blend velocity, quality, basket economics, and duration mix — mock analytics studio."
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <ReportCard
          title="Revenue vs operational load"
          description="Columns + bookings trend line"
          className="xl:col-span-2"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[320px] rounded-lg" />
          ) : (
            <ChartContainer config={mainConfig} className="h-[320px] w-full">
              <ComposedChart data={data} margin={{ left: 4, right: 12 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis
                  yAxisId="left"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${Number(v) / 1000}k`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tickLine={false}
                  axisLine={false}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  yAxisId="left"
                  dataKey="revenue"
                  fill="var(--color-revenue)"
                  radius={[4, 4, 0, 0]}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="bookings"
                  stroke="var(--color-bookings)"
                  strokeWidth={2}
                  dot={false}
                />
              </ComposedChart>
            </ChartContainer>
          )}
        </ReportCard>

        <ReportCard
          title="Session length mix"
          description="Share of booked durations (mock)"
          contentClassName="flex flex-col items-center"
        >
          <ChartContainer config={durConfig} className="h-[220px] w-full">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Pie
                data={mockBookingDurationMix}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                paddingAngle={2}
              >
                {mockBookingDurationMix.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        </ReportCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ReportCard
          title="Quality & ARPU glide path"
          description="Synthetic margin index + average revenue per booking"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[260px] rounded-lg" />
          ) : (
            <ChartContainer config={marginConfig} className="h-[260px] w-full">
              <ComposedChart data={marginSlice} margin={{ left: 4, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis
                  yAxisId="l"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  yAxisId="r"
                  orientation="right"
                  tickLine={false}
                  axisLine={false}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Area
                  yAxisId="l"
                  type="monotone"
                  dataKey="marginPct"
                  fill="var(--color-marginPct)"
                  stroke="var(--color-marginPct)"
                  fillOpacity={0.2}
                />
                <Line
                  yAxisId="r"
                  type="monotone"
                  dataKey="arpu"
                  stroke="var(--color-arpu)"
                  strokeWidth={2}
                  dot={false}
                />
              </ComposedChart>
            </ChartContainer>
          )}
        </ReportCard>

        <ReportCard
          title="Revenue density cloud"
          description="Scatter: bookings (x) vs revenue (y) per day"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[260px] rounded-lg" />
          ) : (
            <ChartContainer config={mainConfig} className="h-[260px] w-full">
              <ScatterChart margin={{ left: 8, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  type="number"
                  dataKey="x"
                  name="bookings"
                  tickLine={false}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  name="revenue"
                  tickLine={false}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <ZAxis range={[60, 60]} />
                <ChartTooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  content={<ChartTooltipContent />}
                />
                <Scatter data={scatter} fill="var(--chart-2)" />
              </ScatterChart>
            </ChartContainer>
          )}
        </ReportCard>
      </div>

      <ReportCard
        title="Cancellation pulse"
        description="Daily cancellation counts — spike hunting"
        contentClassName="pl-0"
      >
        {q.isPending ? (
          <Skeleton className="mx-4 h-[200px] rounded-lg" />
        ) : (
          <ChartContainer config={mainConfig} className="h-[200px] w-full">
            <BarChart data={data} margin={{ left: 4, right: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="label" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={32} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar
                dataKey="cancellations"
                fill="var(--color-cancellations)"
                radius={[3, 3, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        )}
      </ReportCard>
    </div>
  )
}
