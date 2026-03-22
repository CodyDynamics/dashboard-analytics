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
import { mockCustomerRfmRadar } from "@/data/mock-dashboard"
import { useCustomerAnalyticsQuery } from "@/hooks/use-dashboard-queries"
import { usd } from "@/lib/format"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts"

const tierConfig = {
  users: { label: "Users", color: "var(--chart-2)" },
} satisfies ChartConfig

const spendConfig = {
  avgSpend: { label: "Avg spend", color: "var(--chart-1)" },
} satisfies ChartConfig

const rfmConfig = {
  vip: { label: "VIP", color: "var(--chart-1)" },
  regular: { label: "Regular", color: "var(--chart-2)" },
  casual: { label: "Casual", color: "var(--chart-3)" },
} satisfies ChartConfig

const PIE_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"]

export default function CustomersDashboardPage() {
  const q = useCustomerAnalyticsQuery()
  const tiers = q.data?.tiers ?? []
  const top = q.data?.top ?? []

  const tierBars = tiers.map((t) => ({
    name: t.tier.replace(/ \(.*\)/, ""),
    users: t.users,
  }))

  const spendLine = tiers.map((t) => ({
    name: t.tier.split(" ")[0],
    avgSpend: t.avgSpend,
  }))

  const scatterTop = top.map((u) => ({
    x: u.bookings,
    y: u.totalSpend,
    name: u.displayName,
  }))

  const tierPie = tiers.map((t) => ({
    name: t.tier.split(" ")[0],
    value: t.users,
  }))

  return (
    <div className="space-y-8">
      <PageHeader
        title="Customer intelligence"
        subtitle="RFM radar, tier economics, spend glide paths, and whale scatter — maps to `users` + booking history."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <ReportCard
          title="RFM persona radar"
          description="Mock composite scores by tier archetype"
          contentClassName="pl-0"
        >
          <ChartContainer config={rfmConfig} className="h-[300px] w-full">
            <RadarChart data={mockCustomerRfmRadar}>
              <ChartTooltip content={<ChartTooltipContent />} />
              <PolarGrid />
              <PolarAngleAxis dataKey="dim" tick={{ fontSize: 10 }} />
              <Radar
                name="VIP"
                dataKey="vip"
                stroke="var(--color-vip)"
                fill="var(--color-vip)"
                fillOpacity={0.15}
              />
              <Radar
                name="Regular"
                dataKey="regular"
                stroke="var(--color-regular)"
                fill="var(--color-regular)"
                fillOpacity={0.12}
              />
              <Radar
                name="Casual"
                dataKey="casual"
                stroke="var(--color-casual)"
                fill="var(--color-casual)"
                fillOpacity={0.1}
              />
              <Legend />
            </RadarChart>
          </ChartContainer>
        </ReportCard>

        <ReportCard
          title="Tier population pie"
          description="Share of base by segment"
          contentClassName="flex justify-center"
        >
          <ChartContainer config={tierConfig} className="h-[280px] w-full">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Pie
                data={tierPie}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                paddingAngle={2}
              >
                {tierPie.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        </ReportCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ReportCard
          title="Tier scale"
          description="How many accounts sit in each band"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[240px] rounded-lg" />
          ) : (
            <ChartContainer config={tierConfig} className="h-[240px] w-full">
              <BarChart data={tierBars} margin={{ left: 8, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} width={40} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="users"
                  fill="var(--color-users)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          )}
        </ReportCard>

        <ReportCard
          title="Average spend glide"
          description="Line chart across tier centers"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[240px] rounded-lg" />
          ) : (
            <ChartContainer config={spendConfig} className="h-[240px] w-full">
              <LineChart data={spendLine} margin={{ left: 8, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="avgSpend"
                  stroke="var(--color-avgSpend)"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ChartContainer>
          )}
        </ReportCard>
      </div>

      <ReportCard
        title="Top bookers — spend vs frequency"
        description="Scatter plot for whale hunting"
        contentClassName="pl-0"
      >
        {q.isPending ? (
          <Skeleton className="mx-4 h-[260px] rounded-lg" />
        ) : (
          <ChartContainer config={spendConfig} className="h-[260px] w-full">
            <ScatterChart margin={{ left: 8, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" dataKey="x" name="bookings" />
              <YAxis type="number" dataKey="y" name="spend" />
              <ZAxis range={[100, 100]} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Scatter data={scatterTop} fill="var(--chart-4)" />
            </ScatterChart>
          </ChartContainer>
        )}
      </ReportCard>

      <ReportCard
        title="Top customers"
        description="Private-location members vs public walk-ins"
      >
        {q.isPending ? (
          <Skeleton className="h-48 rounded-lg" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead className="text-right">Bookings</TableHead>
                <TableHead className="text-right">Spend</TableHead>
                <TableHead className="text-right">Member locations</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {top.map((u) => (
                <TableRow key={u.userId}>
                  <TableCell className="font-medium">{u.displayName}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {u.bookings}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {usd(u.totalSpend)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={u.memberLocations > 0 ? "default" : "secondary"}>
                      {u.memberLocations}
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
