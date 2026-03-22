import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function ReportCard({
  title,
  description,
  children,
  className,
  contentClassName,
}: {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
  contentClassName?: string
}) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden border-border/70 shadow-md transition-shadow hover:shadow-lg",
        "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-[1] before:h-1 before:bg-gradient-to-r before:from-[var(--chart-1)] before:via-[var(--chart-3)] before:to-[var(--chart-2)]",
        className
      )}
    >
      <CardHeader>
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
        {description ? (
          <CardDescription>{description}</CardDescription>
        ) : null}
      </CardHeader>
      <CardContent className={cn(contentClassName)}>{children}</CardContent>
    </Card>
  )
}
