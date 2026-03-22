"use client"

import { PageHeader } from "@/components/dashboard/page-header"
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
import { mockMembershipCashflowMonth } from "@/data/mock-dashboard"
import { useMembershipOverviewQuery } from "@/hooks/use-dashboard-queries"
import { CreditCard, UserMinus, UserPlus } from "lucide-react"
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
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts"

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
]

const cashConfig = {
  initiation: { label: "Initiation", color: "var(--chart-1)" },
  monthly: { label: "Recurring", color: "var(--chart-2)" },
  adjustments: { label: "Adjustments", color: "var(--chart-4)" },
} satisfies ChartConfig

const radarMConfig = {
  members: { label: "Members", color: "var(--chart-1)" },
} satisfies ChartConfig

export default function MembershipDashboardPage() {
  const q = useMembershipOverviewQuery()
  const overview = q.data

  const pieData =
    overview?.byStatus
      .filter((x) => x.count > 0)
      .map((x) => ({
        status: x.status,
        count: x.count,
      })) ?? []

  const chartConfig = pieData.reduce(
    (acc, cur, i) => {
      acc[cur.status] = {
        label: cur.status,
        color: COLORS[i % COLORS.length],
      }
      return acc
    },
    {} as Record<string, { label: string; color: string }>
  ) satisfies ChartConfig

  const mrrUsd = overview ? overview.mrrCents / 100 : 0
  const initUsd = overview ? overview.initiationRevenueCents / 100 : 0

  const lifecycleRadar = overview
    ? [
        {
          subject: "Active",
          members:
            overview.byStatus.find((s) => s.status === "active")?.count ?? 0,
        },
        {
          subject: "Pending pay",
          members:
            overview.byStatus.find((s) => s.status === "pending_payment")
              ?.count ?? 0,
        },
        {
          subject: "Grace",
          members:
            overview.byStatus.find((s) => s.status === "grace")?.count ?? 0,
        },
        {
          subject: "Lapsed",
          members:
            overview.byStatus.find((s) => s.status === "lapsed")?.count ?? 0,
        },
      ]
    : []

  const radialRetention = [
    { name: "track", value: 100, fill: "var(--muted)" },
    {
      name: "retention",
      value: overview ? 82 : 0,
      fill: "var(--chart-1)",
    },
  ]

  return (
    <div className="space-y-8">
      <PageHeader
        title="Membership economics"
        subtitle="MRR, lifecycle radar, cash-style stacks, and retention dial — grounded in `user_location_memberships` + `membership_transactions`."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {q.isPending ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))
        ) : overview ? (
          <>
            <KpiCard
              title="MRR (mock)"
              value={new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(mrrUsd)}
              description="Sum of active monthly dues"
              icon={CreditCard}
            />
            <KpiCard
              title="Initiation (period)"
              value={new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(initUsd)}
              description="One-time join fees recognized"
              icon={CreditCard}
            />
            <KpiCard
              title="New members (30d)"
              value={overview.newMembersLast30d.toString()}
              icon={UserPlus}
            />
            <KpiCard
              title="Churn / lapse (30d)"
              value={overview.churnedLast30d.toString()}
              icon={UserMinus}
            />
          </>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ReportCard
          title="Status composition"
          description="Donut distribution across membership states"
          className="lg:col-span-2"
          contentClassName="flex justify-center"
        >
          {q.isPending ? (
            <Skeleton className="h-[280px] w-full max-w-sm rounded-full" />
          ) : (
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square h-[280px] max-w-sm"
            >
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={pieData}
                  dataKey="count"
                  nameKey="status"
                  innerRadius={60}
                  strokeWidth={2}
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          )}
        </ReportCard>

        <ReportCard
          title="Retention dial"
          description="Illustrative composite score"
          contentClassName="flex flex-col items-center"
        >
          <ChartContainer
            config={{ retention: { label: "Score", color: "var(--chart-1)" } }}
            className="aspect-square h-[220px] w-full"
          >
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="50%"
              outerRadius="100%"
              data={radialRetention}
              startAngle={180}
              endAngle={0}
            >
              <RadialBar dataKey="value" cornerRadius={8} />
            </RadialBarChart>
          </ChartContainer>
          <p className="text-muted-foreground text-center text-xs">
            Combines payment success + engagement pings (mock).
          </p>
        </ReportCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ReportCard
          title="Cashflow stack (mock months)"
          description="Initiation + recurring + signed adjustments"
          contentClassName="pl-0"
        >
          <ChartContainer config={cashConfig} className="h-[280px] w-full">
            <BarChart data={mockMembershipCashflowMonth} margin={{ left: 8, right: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `$${v / 1000}k`}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar
                dataKey="initiation"
                stackId="a"
                fill="var(--color-initiation)"
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="monthly"
                stackId="a"
                fill="var(--color-monthly)"
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="adjustments"
                stackId="a"
                fill="var(--color-adjustments)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        </ReportCard>

        <ReportCard
          title="Lifecycle tension radar"
          description="Synthetic axes: active vs pipeline vs risk"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[280px] rounded-lg" />
          ) : (
            <ChartContainer config={radarMConfig} className="h-[280px] w-full">
              <RadarChart data={lifecycleRadar}>
                <ChartTooltip content={<ChartTooltipContent />} />
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                <Radar
                  name="Members"
                  dataKey="members"
                  stroke="var(--color-members)"
                  fill="var(--color-members)"
                  fillOpacity={0.25}
                />
              </RadarChart>
            </ChartContainer>
          )}
        </ReportCard>
      </div>

      <ReportCard
        title="Status legend"
        description="Quick mapping for admin tooling"
      >
        {q.isPending ? (
          <Skeleton className="h-20 rounded-lg" />
        ) : (
          <div className="flex flex-wrap gap-2">
            {overview?.byStatus.map((s) => (
              <Badge
                key={s.status}
                variant={s.count ? "default" : "outline"}
                className="text-xs"
              >
                {s.status}: {s.count}
              </Badge>
            ))}
          </div>
        )}
      </ReportCard>

      <ReportCard
        title="MRR glide (synthetic)"
        description="Line + area confidence band on mockMembershipOverview baseline"
        contentClassName="pl-0"
      >
        <ChartContainer
          config={{ mrr: { label: "MRR", color: "var(--chart-2)" } }}
          className="h-[200px] w-full"
        >
          <ComposedChart
            data={[
              { w: "W1", mrr: mrrUsd * 0.92 },
              { w: "W2", mrr: mrrUsd * 0.95 },
              { w: "W3", mrr: mrrUsd * 0.97 },
              { w: "W4", mrr: mrrUsd },
            ]}
            margin={{ left: 8, right: 8 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="w" tickLine={false} axisLine={false} />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${v}`}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="mrr"
              fill="var(--color-mrr)"
              stroke="var(--color-mrr)"
              fillOpacity={0.15}
            />
            <Line
              type="monotone"
              dataKey="mrr"
              stroke="var(--color-mrr)"
              strokeWidth={2}
              dot
            />
          </ComposedChart>
        </ChartContainer>
      </ReportCard>
    </div>
  )
}
