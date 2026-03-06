"use client"

import { useState } from "react"
import { Search, Download, Filter, Check, X, Clock } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { timesheetEntries } from "@/lib/mock-data"

const statusConfig = {
  approved: { label: "Approved", className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20", icon: Check },
  pending: { label: "Pending", className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20", icon: Clock },
  rejected: { label: "Rejected", className: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20", icon: X },
}

export default function TimesheetsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filtered = timesheetEntries.filter((e) => {
    const matchesSearch = e.memberName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || e.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalHours = filtered.reduce((s, e) => s + e.hoursWorked, 0)
  const totalOvertime = filtered.reduce((s, e) => s + e.overtime, 0)
  const pendingCount = timesheetEntries.filter((e) => e.status === "pending").length

  return (
    <>
      <DashboardHeader title="Timesheets" breadcrumbs={[{ label: "Timesheets" }]} />
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Summary cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground font-medium">Total Hours</p>
                <p className="text-3xl font-bold text-foreground mt-1">{totalHours.toFixed(1)}<span className="text-sm text-muted-foreground ml-1">hrs</span></p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground font-medium">Total Overtime</p>
                <p className="text-3xl font-bold text-[#f5921b] mt-1">{totalOvertime.toFixed(1)}<span className="text-sm text-muted-foreground ml-1">hrs</span></p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground font-medium">Pending Approval</p>
                <p className="text-3xl font-bold text-foreground mt-1">{pendingCount}<span className="text-sm text-muted-foreground ml-1">entries</span></p>
              </CardContent>
            </Card>
          </div>

          {/* Timesheet table */}
          <Card className="border-border bg-card shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-base font-semibold text-foreground">Timesheet Records</CardTitle>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search by name..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 w-56 bg-secondary border-0"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-36 bg-secondary border-0">
                      <Filter className="size-3 mr-1.5" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" className="gap-1.5 text-xs border-border">
                    <Download className="size-3" />
                    Export CSV
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Tabs defaultValue="today" className="w-full">
                <TabsList className="bg-secondary mb-4">
                  <TabsTrigger value="today" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Today</TabsTrigger>
                  <TabsTrigger value="week" className="data-[state=active]:bg-card data-[state=active]:text-foreground">This Week</TabsTrigger>
                  <TabsTrigger value="month" className="data-[state=active]:bg-card data-[state=active]:text-foreground">This Month</TabsTrigger>
                </TabsList>

                <TabsContent value="today" className="mt-0">
                  <TimesheetTable entries={filtered.filter(e => e.date === "2026-03-05")} />
                </TabsContent>
                <TabsContent value="week" className="mt-0">
                  <TimesheetTable entries={filtered} />
                </TabsContent>
                <TabsContent value="month" className="mt-0">
                  <TimesheetTable entries={filtered} />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}

function TimesheetTable({ entries }: { entries: typeof timesheetEntries }) {
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-secondary/50">
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Employee</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Date</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Check In</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Check Out</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Hours</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Overtime</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Project</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
              <th className="text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {entries.map((entry) => {
              const status = statusConfig[entry.status]
              const StatusIcon = status.icon
              return (
                <tr key={entry.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-foreground">{entry.memberName}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{entry.date}</td>
                  <td className="px-4 py-3 text-sm text-foreground font-mono">{entry.checkIn}</td>
                  <td className="px-4 py-3 text-sm text-foreground font-mono">{entry.checkOut}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-foreground">{entry.hoursWorked.toFixed(1)}</td>
                  <td className="px-4 py-3 text-sm">
                    {entry.overtime > 0 ? (
                      <span className="font-semibold text-[#f5921b]">+{entry.overtime.toFixed(1)}</span>
                    ) : (
                      <span className="text-muted-foreground">0.0</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground truncate max-w-32">{entry.project}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className={`text-[10px] font-medium gap-1 ${status.className}`}>
                      <StatusIcon className="size-3" />
                      {status.label}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {entry.status === "pending" && (
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="size-7 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-500/10">
                          <Check className="size-4" />
                          <span className="sr-only">Approve</span>
                        </Button>
                        <Button variant="ghost" size="icon" className="size-7 text-red-500 hover:text-red-600 hover:bg-red-500/10">
                          <X className="size-4" />
                          <span className="sr-only">Reject</span>
                        </Button>
                      </div>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {entries.length === 0 && (
        <div className="flex items-center justify-center py-12 text-muted-foreground text-sm">
          No timesheet entries found.
        </div>
      )}
    </div>
  )
}
