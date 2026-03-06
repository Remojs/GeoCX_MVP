"use client"

import { Users, Clock, HardHat, MapPin, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    title: "Active Workers",
    value: "8",
    total: "/10",
    change: "+2 from yesterday",
    trend: "up" as const,
    icon: Users,
    iconBg: "bg-[#1b3a5c]/10 dark:bg-[#1b3a5c]/30",
    iconColor: "text-[#1b3a5c] dark:text-[#4a9eff]",
  },
  {
    title: "Hours Today",
    value: "68.3",
    total: "hrs",
    change: "+5.2 vs avg",
    trend: "up" as const,
    icon: Clock,
    iconBg: "bg-[#f5921b]/10 dark:bg-[#f5921b]/20",
    iconColor: "text-[#f5921b]",
  },
  {
    title: "Active Projects",
    value: "3",
    total: "/5",
    change: "1 paused",
    trend: "down" as const,
    icon: HardHat,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Sites Active",
    value: "4",
    total: "locations",
    change: "All regions covered",
    trend: "up" as const,
    icon: MapPin,
    iconBg: "bg-sky-500/10 dark:bg-sky-500/20",
    iconColor: "text-sky-600 dark:text-sky-400",
  },
]

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-border bg-card shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground font-medium">{stat.title}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground tracking-tight">{stat.value}</span>
                  <span className="text-sm text-muted-foreground">{stat.total}</span>
                </div>
                <div className="flex items-center gap-1">
                  {stat.trend === "up" ? (
                    <TrendingUp className="size-3 text-emerald-500" />
                  ) : (
                    <TrendingDown className="size-3 text-amber-500" />
                  )}
                  <span className="text-xs text-muted-foreground">{stat.change}</span>
                </div>
              </div>
              <div className={`rounded-xl p-3 ${stat.iconBg}`}>
                <stat.icon className={`size-5 ${stat.iconColor}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
