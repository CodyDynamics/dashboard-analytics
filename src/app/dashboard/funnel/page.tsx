"use client"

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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { mockFunnelConversionCurve } from "@/data/mock-dashboard"
import { useBookingFunnelQuery } from "@/hooks/use-dashboard-queries"
import { pct } from "@/lib/format"
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts"

const barConfig = {
  users: { label: "Users", color: "var(--chart-1)" },
} satisfies ChartConfig

const curveConfig = {
  conversionFromStart: {
    label: "Conversion %",
    color: "var(--chart-2)",
  },
  users: { label: "Users", color: "var(--chart-3)" },
} satisfies ChartConfig

export default function FunnelDashboardPage() {
  const q = useBookingFunnelQuery()
  const steps = q.data ?? []

  const dropRates = steps.slice(1).map((s, i) => ({
    label: steps[i].step.slice(0, 10),
    drop: s.dropOffPct ?? 0,
  }))

  return (
    <div className="space-y-8">
      <PageHeader
        title="Booking funnel studio"
        subtitle="Wizard telemetry: volume bars, survival curve, and step-level leakage — mirrors the stepped booking UX in the ERD."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <ReportCard
          title="Stage population"
          description="Horizontal bars — remaining users per step"
          className="lg:col-span-2"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[360px] rounded-lg" />
          ) : (
            <ChartContainer config={barConfig} className="h-[360px] w-full">
              <BarChart
                layout="vertical"
                data={steps}
                margin={{ left: 4, right: 16 }}
              >
                <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis
                  type="category"
                  dataKey="step"
                  width={200}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="users"
                  fill="var(--color-users)"
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ChartContainer>
          )}
        </ReportCard>

        <ReportCard
          title="Step-over-step drop"
          description="Column view of inter-step loss %"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[360px] rounded-lg" />
          ) : (
            <ChartContainer config={barConfig} className="h-[360px] w-full">
              <BarChart data={dropRates} margin={{ left: 4, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="drop"
                  fill="var(--chart-4)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          )}
        </ReportCard>
      </div>

      <ReportCard
        title="Survival curve + volume"
        description="Area: cumulative conversion • Line: raw users"
        contentClassName="pl-0"
      >
        {q.isPending ? (
          <Skeleton className="mx-4 h-[280px] rounded-lg" />
        ) : (
          <ChartContainer config={curveConfig} className="h-[280px] w-full">
            <ComposedChart
              data={mockFunnelConversionCurve}
              margin={{ left: 8, right: 12 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="short" tickLine={false} axisLine={false} />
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
              <Area
                yAxisId="l"
                type="monotone"
                dataKey="conversionFromStart"
                fill="var(--color-conversionFromStart)"
                stroke="var(--color-conversionFromStart)"
                fillOpacity={0.2}
              />
              <Line
                yAxisId="r"
                type="monotone"
                dataKey="users"
                stroke="var(--color-users)"
                strokeWidth={2}
                dot
              />
            </ComposedChart>
          </ChartContainer>
        )}
      </ReportCard>

      <ReportCard
        title="Velocity spark"
        description="Synthetic completion momentum (last 6 checkpoints)"
        contentClassName="pl-0"
      >
        <ChartContainer config={barConfig} className="h-[120px] w-full max-w-xl">
          <LineChart
            data={mockFunnelConversionCurve.map((c, i) => ({
              i,
              v: c.conversionFromStart,
            }))}
            margin={{ left: 4, right: 8 }}
          >
            <Line
              type="monotone"
              dataKey="v"
              stroke="var(--chart-1)"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
            <XAxis dataKey="i" hide />
            <YAxis hide />
          </LineChart>
        </ChartContainer>
      </ReportCard>

      <ReportCard title="Drop-off table" description="Vs previous step">
        {q.isPending ? (
          <Skeleton className="h-48 rounded-lg" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Step</TableHead>
                <TableHead className="text-right">Users</TableHead>
                <TableHead className="text-right">Drop-off</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {steps.map((s) => (
                <TableRow key={s.step}>
                  <TableCell className="font-medium">{s.step}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {s.users.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {s.dropOffPct == null ? "—" : pct(s.dropOffPct)}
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
