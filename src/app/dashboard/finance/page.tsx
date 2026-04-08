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
  membershipTransactionLocationId,
  mockFinanceByType,
  mockLocations,
} from "@/data/mock-dashboard"
import { useFinanceLedgerQuery } from "@/hooks/use-dashboard-queries"
import { usd2 } from "@/lib/format"
import { useMemo } from "react"
import {
  Area,
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"

function typeVariant(t: string): "destructive" | "secondary" | "outline" {
  if (t === "refund") return "destructive"
  if (t === "promo" || t === "adjustment") return "secondary"
  return "outline"
}

const pieConfig = {
  amount: { label: "Amount", color: "var(--chart-1)" },
} satisfies ChartConfig

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
]

export default function FinanceDashboardPage() {
  const q = useFinanceLedgerQuery()
  const rows = useMemo(() => q.data ?? [], [q.data])

  const net = rows.reduce((s, r) => s + r.amountCents, 0) / 100

  const waterfall = useMemo(() => {
    const sorted = [...rows].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    )
    return sorted.reduce<
      {
        id: string
        label: string
        delta: number
        start: number
        end: number
        type: string
      }[]
    >((list, r, i) => {
      const delta = r.amountCents / 100
      const start = list.length === 0 ? 0 : list[list.length - 1].end
      const end = start + delta
      list.push({
        id: r.id,
        label: `${i + 1}`,
        delta,
        start,
        end,
        type: r.type,
      })
      return list
    }, [])
  }, [rows])

  const cumulative = useMemo(() => {
    const sorted = [...rows].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    )
    return sorted.reduce<{ i: number; acc: number }[]>((arr, r, idx) => {
      const prev = arr.length === 0 ? 0 : arr[arr.length - 1].acc
      arr.push({ i: idx + 1, acc: prev + r.amountCents / 100 })
      return arr
    }, [])
  }, [rows])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Membership ledger"
        subtitle="Typed cash movements — `membership_transactions`; location is resolved via `user_location_memberships` (ERD)."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <ReportCard
          title="Net in slice"
          description="Signed sum — credits & debits"
        >
          {q.isPending ? (
            <Skeleton className="h-12 w-48 rounded-lg" />
          ) : (
            <p
              className={`text-3xl font-semibold tabular-nums ${net < 0 ? "text-destructive" : ""}`}
            >
              {usd2(net)}
            </p>
          )}
        </ReportCard>

        <ReportCard
          title="Mix by transaction type"
          description="Pie on mock rollups (not filtered)"
          className="lg:col-span-2"
          contentClassName="flex justify-center"
        >
          <ChartContainer config={pieConfig} className="h-[200px] w-full max-w-sm">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Pie
                data={mockFinanceByType.filter((x) => x.amount !== 0)}
                dataKey="amount"
                nameKey="type"
                innerRadius={45}
                paddingAngle={2}
              >
                {mockFinanceByType
                  .filter((x) => x.amount !== 0)
                  .map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        </ReportCard>
      </div>

      <ReportCard
        title="Signed flow waterfall (mock sequence)"
        description="Each bar shows transaction delta; reference line = running idea"
        contentClassName="pl-0"
      >
        {q.isPending ? (
          <Skeleton className="mx-4 h-[220px] rounded-lg" />
        ) : (
          <ChartContainer
            config={{ delta: { label: "Δ $", color: "var(--chart-2)" } }}
            className="h-[220px] w-full"
          >
            <ComposedChart data={waterfall} margin={{ left: 8, right: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="label" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar
                dataKey="delta"
                radius={[3, 3, 0, 0]}
                fill="var(--chart-2)"
              />
              <Line
                type="monotone"
                dataKey="end"
                stroke="var(--chart-1)"
                strokeWidth={2}
                dot={false}
              />
            </ComposedChart>
          </ChartContainer>
        )}
      </ReportCard>

      <ReportCard
        title="Cumulative recognized cash"
        description="Area + line on ordered ledger"
        contentClassName="pl-0"
      >
        {q.isPending ? (
          <Skeleton className="mx-4 h-[200px] rounded-lg" />
        ) : (
          <ChartContainer
            config={{ acc: { label: "Running total", color: "var(--chart-3)" } }}
            className="h-[200px] w-full"
          >
            <ComposedChart data={cumulative} margin={{ left: 8, right: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="i" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="acc"
                fill="var(--color-acc)"
                stroke="var(--color-acc)"
                fillOpacity={0.15}
              />
              <Line
                type="monotone"
                dataKey="acc"
                stroke="var(--color-acc)"
                strokeWidth={2}
                dot
              />
            </ComposedChart>
          </ChartContainer>
        )}
      </ReportCard>

      <ReportCard
        title="Fact table"
        description="Sorted by createdAt (newest first in table below)"
      >
        {q.isPending ? (
          <Skeleton className="h-64 rounded-lg" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Period</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...rows]
                .sort(
                  (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
                )
                .map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-xs whitespace-nowrap">
                      {new Date(r.createdAt).toLocaleString("en-US")}
                    </TableCell>
                    <TableCell>
                      {mockLocations.find(
                        (l) => l.id === membershipTransactionLocationId(r)
                      )?.name ?? "—"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={typeVariant(r.type)}>{r.type}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {r.periodLabel ?? "—"}
                    </TableCell>
                    <TableCell
                      className={`text-right font-mono text-sm tabular-nums ${r.amountCents < 0 ? "text-destructive" : ""}`}
                    >
                      {usd2(r.amountCents / 100)}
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
