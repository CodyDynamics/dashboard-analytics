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
import { mockCoachSkillRadar } from "@/data/mock-dashboard"
import { useCoachAnalyticsQuery } from "@/hooks/use-dashboard-queries"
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
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts"

const barConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  sessions: { label: "Sessions", color: "var(--chart-3)" },
} satisfies ChartConfig

const radarConfig = {
  jordan: { label: "Jordan", color: "var(--chart-1)" },
  sam: { label: "Sam", color: "var(--chart-2)" },
  taylor: { label: "Taylor", color: "var(--chart-3)" },
} satisfies ChartConfig

export default function CoachesDashboardPage() {
  const q = useCoachAnalyticsQuery()
  const coaches = q.data?.coaches ?? []
  const sessions = q.data?.sessions ?? []

  const chartData = coaches.map((c) => ({
    name: c.coachName.split(" ")[0] ?? c.coachName,
    revenue: c.revenue,
    sessions: c.sessions,
  }))

  const scatter = coaches.map((c) => ({
    x: c.sessions,
    y: c.revenue,
    name: c.coachName,
    z: c.avgRating,
  }))

  const sessionRevenue = sessions.reduce((s, x) => s + x.revenue, 0)

  return (
    <div className="space-y-8">
      <PageHeader
        title="Coaching performance lab"
        subtitle="Skill radar (mock 360 data), productivity scatter, revenue stacks, and session economics."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <ReportCard
          title="Skill signature radar"
          description="Synthetic coaching dimensions — swap for HRIS / review data"
          contentClassName="pl-0"
        >
          <ChartContainer config={radarConfig} className="h-[300px] w-full">
            <RadarChart data={mockCoachSkillRadar}>
              <ChartTooltip content={<ChartTooltipContent />} />
              <PolarGrid />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10 }} />
              <Radar
                name="Jordan"
                dataKey="jordan"
                stroke="var(--color-jordan)"
                fill="var(--color-jordan)"
                fillOpacity={0.12}
              />
              <Radar
                name="Sam"
                dataKey="sam"
                stroke="var(--color-sam)"
                fill="var(--color-sam)"
                fillOpacity={0.12}
              />
              <Radar
                name="Taylor"
                dataKey="taylor"
                stroke="var(--color-taylor)"
                fill="var(--color-taylor)"
                fillOpacity={0.12}
              />
              <Legend />
            </RadarChart>
          </ChartContainer>
        </ReportCard>

        <ReportCard
          title="Sessions vs revenue"
          description="Bubble axis encodes rating (z) — exploratory"
          contentClassName="pl-0"
        >
          {q.isPending ? (
            <Skeleton className="mx-4 h-[300px] rounded-lg" />
          ) : (
            <ChartContainer config={barConfig} className="h-[300px] w-full">
              <ScatterChart margin={{ left: 8, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" name="sessions" />
                <YAxis type="number" dataKey="y" name="revenue" />
                <ZAxis range={[120, 120]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Scatter data={scatter} fill="var(--chart-2)" />
              </ScatterChart>
            </ChartContainer>
          )}
        </ReportCard>
      </div>

      <ReportCard
        title="Throughput & yield"
        description="Grouped columns — workload vs monetization"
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
              <Legend />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar
                dataKey="revenue"
                fill="var(--color-revenue)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="sessions"
                fill="var(--color-sessions)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        )}
      </ReportCard>

      <ReportCard
        title="$ per session trend"
        description="Mock weekly efficiency curve per coach roster"
        contentClassName="pl-0"
      >
        <ChartContainer config={barConfig} className="h-[200px] w-full max-w-2xl">
          <LineChart
            data={coaches.map((c, i) => ({
              label: c.coachName.slice(0, 8),
              eff: Math.round((c.revenue / Math.max(c.sessions, 1)) * 10) / 10,
              i,
            }))}
            margin={{ left: 8, right: 8 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="eff"
              stroke="var(--chart-4)"
              strokeWidth={2}
              dot
            />
          </LineChart>
        </ChartContainer>
      </ReportCard>

      <ReportCard
        title="Coach roster"
        description="Attach ratings (illustrative)"
      >
        {q.isPending ? (
          <Skeleton className="h-40 rounded-lg" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Coach</TableHead>
                <TableHead className="text-right">Sessions</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
                <TableHead className="text-right">Avg rating</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {coaches.map((c) => (
                <TableRow key={c.coachId}>
                  <TableCell className="font-medium">{c.coachName}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {c.sessions}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {usd(c.revenue)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {c.avgRating.toFixed(1)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </ReportCard>

      <ReportCard
        title="Filtered session revenue"
        description="Sum of coach_sessions in current slice"
      >
        {q.isPending ? (
          <Skeleton className="h-16 rounded-lg" />
        ) : (
          <p className="text-2xl font-semibold tabular-nums">
            {usd(sessionRevenue)}
            <span className="text-muted-foreground ml-2 text-sm font-normal">
              across {sessions.length} sessions
            </span>
          </p>
        )}
      </ReportCard>
    </div>
  )
}
