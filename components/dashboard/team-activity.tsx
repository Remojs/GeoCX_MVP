"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { teamMembers } from "@/lib/mock-data"

const statusConfig = {
  online: { label: "Online", className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" },
  offline: { label: "Offline", className: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20" },
  "on-break": { label: "Break", className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20" },
}

export function TeamActivity() {
  return (
    <Card className="border-border bg-card shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-foreground">Team Activity</CardTitle>
        <CardDescription className="text-muted-foreground">Current crew status and check-ins</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <ScrollArea className="h-[280px]">
          <div className="space-y-1">
            {teamMembers.map((member) => {
              const status = statusConfig[member.status]
              return (
                <div
                  key={member.id}
                  className="flex items-center gap-3 rounded-lg p-2.5 hover:bg-secondary/50 transition-colors"
                >
                  <Avatar className="size-9 bg-[#1b3a5c] dark:bg-[#244a72]">
                    <AvatarFallback className="text-xs font-bold text-white bg-[#1b3a5c] dark:bg-[#244a72]">
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{member.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{member.team}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge variant="outline" className={`text-[10px] px-1.5 py-0 h-5 font-medium ${status.className}`}>
                      {status.label}
                    </Badge>
                    {member.lastCheckIn && (
                      <span className="text-[10px] text-muted-foreground">{member.lastCheckIn}</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
