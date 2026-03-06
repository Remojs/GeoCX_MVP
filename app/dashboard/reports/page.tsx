"use client"

import { Download, FileText, Calendar, TrendingUp, Users, Clock } from "lucide-react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Line,
  LineChart,
} from "recharts"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { projectProgressData } from "@/lib/mock-data"

const attendanceData = [
  { week: "W1", attendance: 95, target: 90 },
  { week: "W2", attendance: 88, target: 90 },
  { week: "W3", attendance: 92, target: 90 },
  { week: "W4", attendance: 96, target: 90 },
  { week: "W5", attendance: 90, target: 90 },
  { week: "W6", attendance: 94, target: 90 },
  { week: "W7", attendance: 91, target: 90 },
  { week: "W8", attendance: 97, target: 90 },
]

const crewDistribution = [
  { name: "Alpha Crew", value: 3 },
  { name: "Bravo Crew", value: 3 },
  { name: "Charlie Crew", value: 2 },
  { name: "Delta Crew", value: 2 },
]

const COLORS = ["#1b3a5c", "#f5921b", "#28a745", "#17a2b8"]

const recentReports = [
  { name: "Weekly Hours Summary", type: "Timesheet", date: "Mar 3, 2026", size: "245 KB" },
  { name: "Project Progress Report", type: "Project", date: "Mar 1, 2026", size: "1.2 MB" },
  { name: "Attendance Report - Feb", type: "Attendance", date: "Feb 28, 2026", size: "180 KB" },
  { name: "Overtime Analysis Q1", type: "Financial", date: "Feb 25, 2026", size: "320 KB" },
  { name: "Safety Compliance Report", type: "Safety", date: "Feb 20, 2026", size: "890 KB" },
]

export default function ReportsPage() {
  return (
    <>
      <DashboardHeader title="Reports" breadcrumbs={[{ label: "Reports" }]} />
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Quick stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {[
              { title: "Reports Generated", value: "24", subtitle: "This month", icon: FileText, color: "text-[#1b3a5c] dark:text-[#4a9eff]" },
              { title: "Avg Attendance", value: "93%", subtitle: "Last 8 weeks", icon: Users, color: "text-emerald-600 dark:text-emerald-400" },
              { title: "Total Overtime", value: "142h", subtitle: "This month", icon: Clock, color: "text-[#f5921b]" },
              { title: "Projects On Track", value: "3/4", subtitle: "Active projects", icon: TrendingUp, color: "text-sky-600 dark:text-sky-400" },
            ].map((stat) => (
              <Card key={stat.title} className="border-border bg-card shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">{stat.title}</p>
                      <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{stat.subtitle}</p>
                    </div>
                    <stat.icon className={`size-5 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Report generation */}
          <Card className="border-border bg-card shadow-sm">
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="text-base font-semibold text-foreground">Generate Report</CardTitle>
                  <CardDescription className="text-muted-foreground">Select report type and date range to generate</CardDescription>
                </div>
                <div className="flex items-center gap-3">
                  <Select defaultValue="timesheet">
                    <SelectTrigger className="w-44 bg-secondary border-0">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="timesheet">Timesheet Report</SelectItem>
                      <SelectItem value="attendance">Attendance Report</SelectItem>
                      <SelectItem value="project">Project Report</SelectItem>
                      <SelectItem value="overtime">Overtime Analysis</SelectItem>
                      <SelectItem value="safety">Safety Report</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select defaultValue="week">
                    <SelectTrigger className="w-36 bg-secondary border-0">
                      <Calendar className="size-3 mr-1.5" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="bg-[#f5921b] hover:bg-[#e0830f] text-white gap-1.5">
                    <Download className="size-4" />
                    Generate
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Charts */}
          <Tabs defaultValue="attendance" className="w-full">
            <TabsList className="bg-secondary">
              <TabsTrigger value="attendance" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Attendance</TabsTrigger>
              <TabsTrigger value="projects" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Projects</TabsTrigger>
              <TabsTrigger value="distribution" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Crew Distribution</TabsTrigger>
            </TabsList>

            <TabsContent value="attendance" className="mt-4">
              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Attendance Trend</CardTitle>
                  <CardDescription className="text-muted-foreground">Weekly attendance rate vs target (90%)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[320px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={attendanceData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                        <XAxis dataKey="week" fontSize={12} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" />
                        <YAxis fontSize={12} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" domain={[80, 100]} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--color-card)",
                            border: "1px solid var(--color-border)",
                            borderRadius: "8px",
                            fontSize: "12px",
                            color: "var(--color-foreground)",
                          }}
                        />
                        <Line type="monotone" dataKey="attendance" stroke="#f5921b" strokeWidth={2.5} dot={{ fill: "#f5921b", r: 4 }} name="Attendance %" />
                        <Line type="monotone" dataKey="target" stroke="#1b3a5c" strokeWidth={1.5} strokeDasharray="5 5" dot={false} name="Target %" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="projects" className="mt-4">
              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Project Progress</CardTitle>
                  <CardDescription className="text-muted-foreground">Completion percentage by project</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[320px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={projectProgressData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
                        <XAxis type="number" fontSize={12} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" domain={[0, 100]} />
                        <YAxis dataKey="name" type="category" fontSize={12} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" width={120} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--color-card)",
                            border: "1px solid var(--color-border)",
                            borderRadius: "8px",
                            fontSize: "12px",
                            color: "var(--color-foreground)",
                          }}
                        />
                        <Bar dataKey="progress" fill="#f5921b" radius={[0, 4, 4, 0]} name="Progress %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="distribution" className="mt-4">
              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Crew Distribution</CardTitle>
                  <CardDescription className="text-muted-foreground">Members per crew assignment</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={crewDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={120}
                          paddingAngle={4}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                          labelLine={{ stroke: "var(--color-muted-foreground)" }}
                          fontSize={12}
                        >
                          {crewDistribution.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--color-card)",
                            border: "1px solid var(--color-border)",
                            borderRadius: "8px",
                            fontSize: "12px",
                            color: "var(--color-foreground)",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Recent reports */}
          <Card className="border-border bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold text-foreground">Recent Reports</CardTitle>
              <CardDescription className="text-muted-foreground">Previously generated reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentReports.map((report, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                    <div className="rounded-lg bg-[#1b3a5c]/10 dark:bg-[#1b3a5c]/30 p-2.5">
                      <FileText className="size-4 text-[#1b3a5c] dark:text-[#4a9eff]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{report.name}</p>
                      <p className="text-xs text-muted-foreground">{report.type} &middot; {report.date}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{report.size}</span>
                    <Button variant="ghost" size="icon" className="size-8">
                      <Download className="size-4" />
                      <span className="sr-only">Download {report.name}</span>
                    </Button>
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
