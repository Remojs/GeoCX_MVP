"use client"

import { useState } from "react"
import { LogIn, LogOut, MapPin, Clock, CheckCircle2, XCircle, History } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { teamMembers, projects } from "@/lib/mock-data"

export default function CheckInPage() {
  const [isCheckedIn, setIsCheckedIn] = useState(false)
  const [selectedProject, setSelectedProject] = useState("p1")
  const [checkInTime, setCheckInTime] = useState<string | null>(null)

  const handleCheckIn = () => {
    setIsCheckedIn(true)
    setCheckInTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }))
  }

  const handleCheckOut = () => {
    setIsCheckedIn(false)
    setCheckInTime(null)
  }

  const checkedInMembers = teamMembers.filter((m) => m.checkedIn)
  const notCheckedIn = teamMembers.filter((m) => !m.checkedIn)

  return (
    <>
      <DashboardHeader title="Check In / Out" breadcrumbs={[{ label: "Check In / Out" }]} />
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Check in/out action card */}
            <Card className="border-border bg-card shadow-sm lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-foreground">My Status</CardTitle>
                <CardDescription className="text-muted-foreground">Check in or out of your current project</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className={`size-24 rounded-full flex items-center justify-center ${
                    isCheckedIn
                      ? "bg-emerald-500/10 border-2 border-emerald-500/30"
                      : "bg-secondary border-2 border-border"
                  }`}>
                    {isCheckedIn ? (
                      <CheckCircle2 className="size-10 text-emerald-500" />
                    ) : (
                      <XCircle className="size-10 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">
                      {isCheckedIn ? "You are checked in" : "Not checked in"}
                    </p>
                    {checkInTime && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Since {checkInTime}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Project</label>
                    <Select value={selectedProject} onValueChange={setSelectedProject}>
                      <SelectTrigger className="bg-secondary border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {projects.filter(p => p.status === "active").map((p) => (
                          <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="size-4" />
                    <span>Location will be recorded automatically</span>
                  </div>
                </div>

                {!isCheckedIn ? (
                  <Button
                    className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base gap-2"
                    onClick={handleCheckIn}
                  >
                    <LogIn className="size-5" />
                    Check In
                  </Button>
                ) : (
                  <Button
                    className="w-full h-12 bg-red-500 hover:bg-red-600 text-white font-semibold text-base gap-2"
                    onClick={handleCheckOut}
                  >
                    <LogOut className="size-5" />
                    Check Out
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Today's check-ins */}
            <Card className="border-border bg-card shadow-sm lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-semibold text-foreground">Today&apos;s Activity</CardTitle>
                    <CardDescription className="text-muted-foreground">Crew check-in status for March 5, 2026</CardDescription>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-emerald-500" />
                      <span className="text-muted-foreground">{checkedInMembers.length} Checked In</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-red-400" />
                      <span className="text-muted-foreground">{notCheckedIn.length} Not Checked In</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Checked in */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Checked In</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {checkedInMembers.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border"
                      >
                        <Avatar className="size-9 bg-[#1b3a5c] dark:bg-[#244a72]">
                          <AvatarFallback className="text-xs font-bold text-white bg-[#1b3a5c] dark:bg-[#244a72]">{member.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{member.name}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="size-3" />
                            {member.lastCheckIn}
                            <span className="text-muted-foreground/50">|</span>
                            {member.location?.label}
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 text-[10px]">
                          Active
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="bg-border" />

                {/* Not checked in */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Not Checked In</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {notCheckedIn.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border opacity-60"
                      >
                        <Avatar className="size-9 bg-muted">
                          <AvatarFallback className="text-xs font-bold text-muted-foreground bg-muted">{member.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.team}</p>
                        </div>
                        <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/20 text-[10px]">
                          Absent
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent history */}
          <Card className="border-border bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
                <History className="size-4" />
                Recent Check-in History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: "Emily Johnson", action: "Checked in", time: "07:02 AM", project: "Downtown LA High-Rise" },
                  { name: "Michael Smith", action: "Checked in", time: "06:55 AM", project: "Downtown LA High-Rise" },
                  { name: "Daniel Bowen", action: "Checked in", time: "06:45 AM", project: "NYC Tower Project" },
                  { name: "James Chen", action: "Checked in", time: "06:30 AM", project: "Chicago Bridge Repair" },
                  { name: "Laura Gonzalez", action: "Checked in", time: "07:15 AM", project: "Houston Pipeline Extension" },
                  { name: "Oliver Yan", action: "Checked in", time: "07:10 AM", project: "NYC Tower Project" },
                ].map((entry, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-md hover:bg-secondary/50 transition-colors">
                    <div className="size-2 rounded-full bg-emerald-500" />
                    <span className="text-sm font-medium text-foreground">{entry.name}</span>
                    <span className="text-sm text-muted-foreground">{entry.action}</span>
                    <span className="text-xs text-muted-foreground ml-auto font-mono">{entry.time}</span>
                    <span className="text-xs text-muted-foreground hidden sm:inline">{entry.project}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
