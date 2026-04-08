"use client"

import { PageHeader } from "@/components/dashboard/page-header"
import { ReportNoteForm } from "@/components/dashboard/report-note-form"
import { KpiCard } from "@/components/dashboard/kpi-card"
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
  mockBookingHealthRadial,
  mockFacilityRadar,
  mockSportRevenueStack,
} from "@/data/mock-dashboard"
import { mockCourts, mockLocations } from "@/data/mock-dashboard"
import {
  useBookingsSampleQuery,
  useExecutiveQuery,
  useRevenueSeriesQuery,
} from "@/hooks/use-dashboard-queries"
import { usd } from "@/lib/format"
import {
  Activity,
  CalendarCheck,
  Gauge,
  Percent,
  Receipt,
  UserRound,
  Wallet,
} from "lucide-react"
import { useMemo } from "react"
import {
  Area,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts"

const mixConfig = {
  tennis: { label: "Tennis revenue", color: "var(--chart-1)" },
  pickleball: { label: "Pickleball revenue", color: "var(--chart-3)" },
  revenue: { label: "Total revenue", color: "var(--chart-2)" },
} satisfies ChartConfig

const radarConfig = {
  riverside: { label: "Riverside", color: "var(--chart-1)" },
  downtown: { label: "Downtown", color: "var(--chart-2)" },
  lakeside: { label: "Lakeside", color: "var(--chart-3)" },
  harbor: { label: "Harbor", color: "var(--chart-4)" },
} satisfies ChartConfig

const tierPieConfig = {
  public: { label: "Public rate", color: "var(--chart-2)" },
  member: { label: "Member rate", color: "var(--chart-1)" },
} satisfies ChartConfig

export default function ExecutiveDashboardPage() {
  const exec = useExecutiveQuery()
  const series = useRevenueSeriesQuery()
  const bookings = useBookingsSampleQuery()

  const stackedMix = useMemo(() => {
    const pts = series.data?.slice(-14) ?? []
    return pts.map((p) => {
      const s = mockSportRevenueStack.find((x) => x.date === p.date)
      return {
        short: p.date.slice(5),
        date: p.date,
        tennis: s?.tennis ?? 0,
        pickleball: s?.pickleball ?? 0,
        revenue: p.revenue,
        bookings: p.bookings,
      }
    })
  }, [series.data])

  const tierPie = useMemo(() => {
    const rows = bookings.data ?? []
    const m = rows.filter((b) => b.pricingTier === "member").length
    const p = rows.filter((b) => b.pricingTier === "public").length
    return [
      { name: "member", value: m || 1 },
      { name: "public", value: p || 1 },
    ]
  }, [bookings.data])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Executive command center"
        subtitle="High-density snapshot: revenue mix, facility radar, portfolio pulse, and live booking sample — all mock."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {exec.isPending ? (
          Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))
        ) : exec.data ? (
          <>
            <KpiCard
              index={0}
              title="Rolling revenue"
              value={usd(exec.data.totalRevenue)}
              changePct={exec.data.revenueChangePct}
              icon={Wallet}
            />
            <KpiCard
              index={1}
              title="Court bookings"
              value={exec.data.totalBookings.toLocaleString()}
              changePct={exec.data.bookingsChangePct}
              icon={CalendarCheck}
            />
            <KpiCard
              index={2}
              title="Active members"
              value={exec.data.activeMembers.toLocaleString()}
              changePct={exec.data.membersChangePct}
              icon={Activity}
            />
            <KpiCard
              index={3}
              title="Court utilization"
              value={`${exec.data.courtUtilizationPct.toFixed(1)}%`}
              changePct={exec.data.utilizationChangePct}
              icon={Percent}
            />
            <KpiCard
              index={4}
              title="Avg booking value"
              value={usd(exec.data.avgBookingValue)}
              icon={Receipt}
            />
            <KpiCard
              index={5}
              title="Member share"
              value={`${exec.data.memberShareOfBookingsPct.toFixed(1)}%`}
              description={`Cancel rate ${exec.data.cancellationRatePct.toFixed(1)}%`}
              icon={UserRound}
            />
          </>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ReportCard
          title="Revenue mix & throughput"
          description="Stacked sport split + total revenue line (composed)"
          className="lg:col-span-2"
          contentClassName="pl-0"
        >
          {series.isPending ? (
            <Skeleton className="mx-4 h-[300px] rounded-lg" />
          ) : (
            <ChartContainer config={mixConfig} className="h-[300px] w-full">
              <ComposedChart data={stackedMix} margin={{ left: 8, right: 12 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="short" tickLine={false} axisLine={false} />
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
                  hide
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="tennis"
                  stackId="a"
                  fill="var(--color-tennis)"
                  stroke="var(--color-tennis)"
                  fillOpacity={0.35}
                />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="pickleball"
                  stackId="a"
                  fill="var(--color-pickleball)"
                  stroke="var(--color-pickleball)"
                  fillOpacity={0.35}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--color-revenue)"
                  strokeWidth={2}
                  dot={false}
                />
              </ComposedChart>
            </ChartContainer>
          )}
        </ReportCard>

        <div className="flex flex-col gap-6">
          <ReportCard
            title="Portfolio pulse"
            description="Semi-radial health index (mock composite)"
            contentClassName="flex flex-col items-center pt-0"
          >
            <ChartContainer
              config={{
                score: { label: "Health", color: "var(--chart-1)" },
              }}
              className="aspect-square h-[200px] w-full max-w-[220px]"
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
                <RadialBar
                  dataKey="value"
                  cornerRadius={6}
                  background={{ fill: "var(--muted)" }}
                />
              </RadialBarChart>
            </ChartContainer>
            <p className="text-muted-foreground -mt-2 text-center text-xs">
              Combines utilization, SLA, and payment success (illustrative).
            </p>
          </ReportCard>

          <ReportCard
            title="Pricing tier mix"
            description="Sample slice — public vs member courts"
            contentClassName="flex justify-center pb-2"
          >
            {bookings.isPending ? (
              <Skeleton className="size-40 rounded-full" />
            ) : (
              <ChartContainer
                config={tierPieConfig}
                className="mx-auto aspect-square h-[200px] max-w-[220px]"
              >
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                  <Pie
                    data={tierPie}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={48}
                    strokeWidth={2}
                  >
                    {tierPie.map((_, i) => (
                      <Cell
                        key={i}
                        fill={
                          i === 0
                            ? "var(--color-member)"
                            : "var(--color-public)"
                        }
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
            )}
          </ReportCard>
        </div>
      </div>

      <ReportCard
        title="Facility scorecard radar"
        description="Normalized KPIs by flagship location — great for exec reviews"
        contentClassName="pl-0"
      >
        <ChartContainer config={radarConfig} className="mx-auto h-[320px] w-full max-w-3xl">
          <RadarChart data={mockFacilityRadar}>
            <ChartTooltip content={<ChartTooltipContent />} />
            <PolarGrid />
            <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11 }} />
            <Radar
              name="Riverside"
              dataKey="riverside"
              stroke="var(--color-riverside)"
              fill="var(--color-riverside)"
              fillOpacity={0.12}
            />
            <Radar
              name="Downtown"
              dataKey="downtown"
              stroke="var(--color-downtown)"
              fill="var(--color-downtown)"
              fillOpacity={0.12}
            />
            <Radar
              name="Lakeside"
              dataKey="lakeside"
              stroke="var(--color-lakeside)"
              fill="var(--color-lakeside)"
              fillOpacity={0.12}
            />
            <Radar
              name="Harbor"
              dataKey="harbor"
              stroke="var(--color-harbor)"
              fill="var(--color-harbor)"
              fillOpacity={0.12}
            />
            <Legend />
          </RadarChart>
        </ChartContainer>
      </ReportCard>

      <div className="grid gap-6 lg:grid-cols-2">
        <ReportNoteForm />
        <ReportCard
          title="Coach attach revenue"
          description="Lessons & clinics (coach_sessions aggregate)"
        >
          {exec.isPending ? (
            <Skeleton className="h-20 rounded-lg" />
          ) : exec.data ? (
            <div className="flex items-end gap-2">
              <Gauge className="text-muted-foreground mb-1 size-8" />
              <div>
                <p className="text-3xl font-semibold tabular-nums">
                  {usd(exec.data.coachSessionRevenue)}
                </p>
                <p className="text-muted-foreground text-sm">
                  Attach rate vs court revenue — track coach capacity next.
                </p>
              </div>
            </div>
          ) : null}
        </ReportCard>
      </div>

      <ReportCard
        title="Court bookings sample"
        description="Filtered rows — `court_bookings` snapshots (sport, courtType, tier, type, payment, status)"
      >
        {bookings.isPending ? (
          <Skeleton className="h-48 w-full rounded-lg" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Court</TableHead>
                <TableHead>Sport / envelope</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(bookings.data ?? []).map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-mono text-xs">
                    {b.bookingDate}
                  </TableCell>
                  <TableCell>
                    {mockLocations.find((l) => l.id === b.locationId)?.name}
                  </TableCell>
                  <TableCell>
                    {mockCourts.find((c) => c.id === b.courtId)?.name}
                  </TableCell>
                  <TableCell>
                    {b.sport} · {b.courtType}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{b.pricingTier}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-muted-foreground text-xs">
                      {b.bookingType}
                    </span>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    ${b.totalPrice.toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        b.bookingStatus === "cancelled"
                          ? "destructive"
                          : b.bookingStatus === "pending"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {b.bookingStatus} · {b.paymentStatus}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </ReportCard>
    </div>
  )
}
