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
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  mockLocationSparklines,
  mockLocations,
  mockRevenueTreemap,
} from "@/data/mock-dashboard"
import { useLocationsPerformanceQuery } from "@/hooks/use-dashboard-queries"
import { usd } from "@/lib/format"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  Treemap,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts"

const barConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  bookings: { label: "Bookings", color: "var(--chart-3)" },
  members: { label: "Active members", color: "var(--chart-2)" },
} satisfies ChartConfig

const radarConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  util: { label: "Utilization", color: "var(--chart-2)" },
  bookings: { label: "Bookings", color: "var(--chart-3)" },
} satisfies ChartConfig

export default function LocationsDashboardPage() {
  const q = useLocationsPerformanceQuery()
  const rows = q.data ?? []

  const chartData = rows.map((r) => ({
    name:
      r.locationName.length > 12
        ? `${r.locationName.slice(0, 10)}…`
        : r.locationName,
    revenue: r.revenue / 1000,
    bookings: r.bookings,
    members: r.activeMembers + 8,
  }))

  const radarRows = rows.map((r) => ({
    subject: r.locationName.slice(0, 12),
    revenue: Math.round(r.revenue / 2500),
    util: r.utilizationPct,
    bookings: Math.min(100, Math.round(r.bookings / 6)),
  }))

  return (
    <div className="space-y-8">
      <PageHeader
        title="Location portfolio"
        subtitle="Treemap share, radar posture, spark trends, and matrix detail — inspired by high-density BI shells."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <ReportCard
          title="Revenue share treemap"
          description="Relative contribution by facility"
          className="lg:col-span-2"
          contentClassName="pl-0"
        >
          <ChartContainer
            config={{ size: { label: "Revenue", color: "var(--chart-1)" } }}
            className="h-[280px] w-full"
          >
            <Treemap
              data={mockRevenueTreemap}
              dataKey="size"
              nameKey="name"
              aspectRatio={4 / 3}
              stroke="hsl(var(--background))"
              fill="var(--chart-2)"
            >
              <RechartsTooltip
                formatter={(value: number) => usd(value)}
                contentStyle={{ borderRadius: 8, fontSize: 12 }}
              />
            </Treemap>
          </ChartContainer>
        </ReportCard>

        <ReportCard
          title="7-day utilization micro-trends"
          description="Synthetic sparklines per venue"
        >
          <div className="flex max-h-[280px] flex-col gap-3 overflow-y-auto pr-1">
            {mockLocationSparklines.map((loc) => (
              <div key={loc.id} className="flex items-center gap-3">
                <span className="text-muted-foreground w-24 shrink-0 truncate text-xs font-medium">
                  {loc.name}
                </span>
                <ChartContainer
                  config={{ v: { label: "u%", color: "var(--chart-1)" } }}
                  className="h-10 flex-1"
                >
                  <LineChart data={loc.points}>
                    <Line
                      type="monotone"
                      dataKey="v"
                      stroke="var(--color-v)"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ChartContainer>
              </div>
            ))}
          </div>
        </ReportCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ReportCard
          title="Tri-axis comparison"
          description="Grouped bars: revenue ($k), bookings, synthetic member lift"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[280px] rounded-lg" />
          ) : (
            <ChartContainer config={barConfig} className="h-[280px] w-full">
              <BarChart data={chartData} margin={{ left: 8, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="revenue" fill="var(--color-revenue)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="bookings" fill="var(--color-bookings)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="members" fill="var(--color-members)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ChartContainer>
          )}
        </ReportCard>

        <ReportCard
          title="Shape radar — scaled indices"
          description="Each spoke is normalized for storytelling (mock)"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[280px] rounded-lg" />
          ) : (
            <ChartContainer config={radarConfig} className="h-[280px] w-full">
              <RadarChart data={radarRows}>
                <ChartTooltip content={<ChartTooltipContent />} />
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9 }} />
                <Radar
                  name="Revenue idx"
                  dataKey="revenue"
                  stroke="var(--color-revenue)"
                  fill="var(--color-revenue)"
                  fillOpacity={0.15}
                />
                <Radar
                  name="Utilization"
                  dataKey="util"
                  stroke="var(--color-util)"
                  fill="var(--color-util)"
                  fillOpacity={0.12}
                />
                <Radar
                  name="Booking idx"
                  dataKey="bookings"
                  stroke="var(--color-bookings)"
                  fill="var(--color-bookings)"
                  fillOpacity={0.1}
                />
                <Legend />
              </RadarChart>
            </ChartContainer>
          )}
        </ReportCard>
      </div>

      <ReportCard
        title="Detail matrix"
        description="`locations.visibility`, `memberCourtPriceBasis`, and initiation fee (ERD §8)"
      >
        {q.isPending ? (
          <Skeleton className="h-56 w-full rounded-lg" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Location</TableHead>
                <TableHead>Visibility</TableHead>
                <TableHead>Member price basis</TableHead>
                <TableHead className="text-right">Init fee</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
                <TableHead className="text-right">Bookings</TableHead>
                <TableHead className="text-right">Utilization</TableHead>
                <TableHead className="text-right">Members</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => {
                const loc = mockLocations.find((l) => l.id === r.locationId)
                return (
                <TableRow key={r.locationId}>
                  <TableCell className="font-medium">{r.locationName}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        r.visibility === "private" ? "default" : "secondary"
                      }
                    >
                      {r.visibility}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground max-w-[200px] text-xs">
                    {loc?.memberCourtPriceBasis.replaceAll("_", " ") ?? "—"}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-sm">
                    {loc
                      ? usd(loc.membershipInitiationFeeCents / 100)
                      : "—"}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {usd(r.revenue)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {r.bookings}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {r.utilizationPct}%
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {r.activeMembers}
                  </TableCell>
                </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </ReportCard>
    </div>
  )
}
