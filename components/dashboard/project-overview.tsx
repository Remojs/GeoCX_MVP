"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { projects } from "@/lib/mock-data"

const statusConfig = {
  active: { label: "Active", className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" },
  paused: { label: "Paused", className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20" },
  completed: { label: "Completed", className: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20" },
}

export function ProjectOverview() {
  return (
    <Card className="border-border bg-card shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-foreground">Project Overview</CardTitle>
        <CardDescription className="text-muted-foreground">Active and recent construction projects</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          {projects.slice(0, 4).map((project) => {
            const status = statusConfig[project.status]
            return (
              <div key={project.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground truncate">{project.name}</p>
                      <Badge variant="outline" className={`text-[10px] h-5 px-1.5 font-medium shrink-0 ${status.className}`}>
                        {status.label}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {project.location} &middot; {project.team}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-foreground ml-3">{project.progress}%</span>
                </div>
                <Progress
                  value={project.progress}
                  className="h-1.5 bg-secondary"
                />
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
