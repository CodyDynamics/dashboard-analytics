"use client"

import { buttonVariants } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { DASHBOARD_NAV } from "@/lib/dashboard/registry"
import { cn } from "@/lib/utils"
import { Menu, Sparkles } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { FilterToolbar } from "./filter-toolbar"

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-0.5">
      {DASHBOARD_NAV.map((item) => {
        const active = pathname === item.href
        const Icon = item.icon
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "hover:bg-sidebar-accent flex items-start gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm transition-colors",
              active
                ? "border-sidebar-primary/50 bg-sidebar-accent text-sidebar-accent-foreground font-medium shadow-sm"
                : "text-sidebar-foreground/80"
            )}
          >
            <Icon className="mt-0.5 size-4 shrink-0 opacity-80" />
            <span className="leading-snug">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background flex min-h-full flex-1">
      <aside className="bg-sidebar text-sidebar-foreground sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-gradient-to-b from-sidebar via-sidebar to-sidebar-primary/15 lg:flex">
        <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
          <div className="bg-sidebar-primary text-sidebar-primary-foreground flex size-8 items-center justify-center rounded-lg shadow-md shadow-sidebar-primary/25">
            <Sparkles className="size-4" />
          </div>
          <div>
            <p className="text-sm font-semibold">Court Analytics</p>
            <p className="text-muted-foreground text-xs">Multi-chart studio</p>
          </div>
        </div>
        <ScrollArea className="flex-1 px-2 py-4">
          <NavLinks />
        </ScrollArea>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="bg-background flex h-14 items-center gap-2 border-b px-4 lg:hidden">
          <Sheet>
            <SheetTrigger
              aria-label="Open navigation"
              className={cn(buttonVariants({ variant: "outline", size: "icon-sm" }))}
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0">
              <div className="flex h-14 items-center border-b px-4 text-sm font-semibold">
                Reports
              </div>
              <ScrollArea className="h-[calc(100vh-3.5rem)] p-2">
                <NavLinks />
              </ScrollArea>
            </SheetContent>
          </Sheet>
          <span className="text-sm font-medium">Dashboard</span>
        </header>

        <main className="flex-1 space-y-6 bg-gradient-to-br from-sky-50/60 via-background to-teal-50/50 p-4 md:p-6 lg:p-8 dark:from-slate-950 dark:via-background dark:to-teal-950/25">
          <FilterToolbar />
          {children}
        </main>
      </div>
    </div>
  )
}
