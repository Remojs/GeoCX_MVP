"use client"

import { Plus, Search, MapPin, Calendar, MoreHorizontal } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { projects } from "@/lib/mock-data"

const statusConfig = {
  active: { label: "Active", className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" },
  paused: { label: "Paused", className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20" },
  completed: { label: "Completed", className: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20" },
}

export default function ProjectsPage() {
  return (
    <>
      <DashboardHeader title="Projects" breadcrumbs={[{ label: "Management", href: "/dashboard" }, { label: "Projects" }]} />
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">Construction Projects</h2>
              <p className="text-sm text-muted-foreground mt-0.5">{projects.length} total projects, {projects.filter(p => p.status === "active").length} active</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search projects..." className="pl-9 w-64 bg-secondary border-0" />
              </div>
              <Button className="bg-[#f5921b] hover:bg-[#e0830f] text-white gap-1.5">
                <Plus className="size-4" />
                New Project
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => {
              const status = statusConfig[project.status]
              return (
                <Card key={project.id} className="border-border bg-card shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-base font-semibold text-foreground">{project.name}</CardTitle>
                        </div>
                        <div className="flex items-center gap-1.5 mt-1.5 text-xs text-muted-foreground">
                          <MapPin className="size-3" />
                          {project.location}
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="size-8">
                            <MoreHorizontal className="size-4" />
                            <span className="sr-only">Options</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Edit Project</DropdownMenuItem>
                          <DropdownMenuItem>Manage Team</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className={`text-xs font-medium ${status.className}`}>
                        {status.label}
                      </Badge>
                      <span className="text-sm font-bold text-foreground">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2 bg-secondary" />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div>
                        <p className="text-[10px] uppercase text-muted-foreground tracking-wider font-semibold">Team</p>
                        <p className="text-sm text-foreground font-medium mt-0.5">{project.team}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-muted-foreground tracking-wider font-semibold">Timeline</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Calendar className="size-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            {new Date(project.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                            {" - "}
                            {new Date(project.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}
