"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react"

type KpiCardProps = {
  title: string
  description?: string
  value: string
  changePct?: number
  icon: LucideIcon
  index?: number
}

export function KpiCard({
  title,
  description,
  value,
  changePct,
  icon: Icon,
  index = 0,
}: KpiCardProps) {
  const up = changePct !== undefined && changePct > 0
  const down = changePct !== undefined && changePct < 0
  const flat = changePct !== undefined && changePct === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
          <div className="space-y-1">
            <CardDescription>{title}</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums">
              {value}
            </CardTitle>
          </div>
          <div className="rounded-lg bg-muted p-2 text-muted-foreground">
            <Icon className="size-4" />
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {description ? (
            <p className="text-muted-foreground text-xs">{description}</p>
          ) : null}
          {changePct !== undefined ? (
            <p
              className={cn(
                "mt-2 flex items-center gap-1 text-xs font-medium",
                up && "text-emerald-600 dark:text-emerald-400",
                down && "text-red-600 dark:text-red-400",
                flat && "text-muted-foreground"
              )}
            >
              {up ? (
                <ArrowUpRight className="size-3.5" />
              ) : down ? (
                <ArrowDownRight className="size-3.5" />
              ) : (
                <Minus className="size-3.5" />
              )}
              {flat
                ? "Flat vs prior period"
                : `${Math.abs(changePct).toFixed(1)}% vs prior period`}
            </p>
          ) : null}
        </CardContent>
      </Card>
    </motion.div>
  )
}
