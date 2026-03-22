import type { LucideIcon } from "lucide-react"
import {
  Building2,
  CircleDollarSign,
  Filter,
  Flame,
  LayoutDashboard,
  MapPin,
  PieChart,
  Table2,
  Trophy,
  Users,
} from "lucide-react"

export type DashboardNavItem = {
  href: string
  label: string
  description: string
  icon: LucideIcon
}

export const DASHBOARD_NAV: DashboardNavItem[] = [
  {
    href: "/dashboard/executive",
    label: "Executive overview",
    description: "KPIs, mix charts, scorecard",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/revenue",
    label: "Revenue intelligence",
    description: "Stacked mix, margins, velocity",
    icon: CircleDollarSign,
  },
  {
    href: "/dashboard/locations",
    label: "Location portfolio",
    description: "Treemap, radar, matrix",
    icon: MapPin,
  },
  {
    href: "/dashboard/courts",
    label: "Court operations",
    description: "Scatter, bars, utilization",
    icon: Building2,
  },
  {
    href: "/dashboard/membership",
    label: "Membership economics",
    description: "Radial, stacked cashflow, pie",
    icon: Users,
  },
  {
    href: "/dashboard/funnel",
    label: "Booking funnel",
    description: "Bars, conversion curve, drop-off",
    icon: Filter,
  },
  {
    href: "/dashboard/coaches",
    label: "Coaching performance",
    description: "Radar skills, scatter, revenue",
    icon: Trophy,
  },
  {
    href: "/dashboard/customers",
    label: "Customer intelligence",
    description: "RFM radar, tiers, LTV proxies",
    icon: PieChart,
  },
  {
    href: "/dashboard/operations",
    label: "Demand & capacity",
    description: "Heatmap, stacked hours, pulse",
    icon: Flame,
  },
  {
    href: "/dashboard/finance",
    label: "Membership ledger",
    description: "Waterfall-style, pie, ledger",
    icon: Table2,
  },
]

export const DASHBOARD_HOME = "/dashboard/executive" as const
