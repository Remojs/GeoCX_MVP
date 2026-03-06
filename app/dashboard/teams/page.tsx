"use client"

import { useState } from "react"
import { Plus, Search, MoreHorizontal, Users, Mail, Shield } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { teams, teamMembers } from "@/lib/mock-data"

const roleConfig = {
  admin: { label: "Admin", className: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20" },
  manager: { label: "Manager", className: "bg-[#1b3a5c]/10 text-[#1b3a5c] dark:text-[#4a9eff] border-[#1b3a5c]/20" },
  supervisor: { label: "Supervisor", className: "bg-[#f5921b]/10 text-[#f5921b] border-[#f5921b]/20" },
  worker: { label: "Worker", className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" },
}

const statusConfig = {
  online: { label: "Online", dot: "bg-emerald-500" },
  offline: { label: "Offline", dot: "bg-red-400" },
  "on-break": { label: "Break", dot: "bg-amber-400" },
}

export default function TeamsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null)

  const filteredMembers = teamMembers.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTeam = selectedTeam ? m.team === selectedTeam : true
    return matchesSearch && matchesTeam
  })

  return (
    <>
      <DashboardHeader title="Teams" breadcrumbs={[{ label: "Teams" }]} />
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Team summary cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {teams.map((team) => (
              <Card
                key={team.id}
                className={`border-border bg-card shadow-sm cursor-pointer transition-all hover:shadow-md ${
                  selectedTeam === team.name ? "ring-2 ring-[#f5921b]" : ""
                }`}
                onClick={() => setSelectedTeam(selectedTeam === team.name ? null : team.name)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-bold text-foreground">{team.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{team.project}</p>
                    </div>
                    <div className="rounded-lg bg-[#1b3a5c]/10 dark:bg-[#1b3a5c]/30 p-2">
                      <Users className="size-4 text-[#1b3a5c] dark:text-[#4a9eff]" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-2xl font-bold text-foreground">{team.members}</span>
                    <span className="text-sm text-muted-foreground">members</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Lead: {team.lead}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Team members table */}
          <Card className="border-border bg-card shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-base font-semibold text-foreground">
                  Team Members {selectedTeam && `- ${selectedTeam}`}
                </CardTitle>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search members..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 w-64 bg-secondary border-0"
                    />
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-[#f5921b] hover:bg-[#e0830f] text-white gap-1.5">
                        <Plus className="size-4" />
                        Add Member
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="text-foreground">Add Team Member</DialogTitle>
                        <DialogDescription className="text-muted-foreground">
                          Add a new member to your construction crew.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-foreground">First Name</Label>
                            <Input placeholder="John" className="bg-secondary border-border" />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-foreground">Last Name</Label>
                            <Input placeholder="Doe" className="bg-secondary border-border" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-foreground">Email</Label>
                          <Input placeholder="john.doe@geocx.com" className="bg-secondary border-border" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-foreground">Team</Label>
                          <Select>
                            <SelectTrigger className="bg-secondary border-border">
                              <SelectValue placeholder="Select team" />
                            </SelectTrigger>
                            <SelectContent>
                              {teams.map((t) => (
                                <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-foreground">Role</Label>
                          <Select>
                            <SelectTrigger className="bg-secondary border-border">
                              <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="supervisor">Supervisor</SelectItem>
                              <SelectItem value="worker">Worker</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button className="bg-[#f5921b] hover:bg-[#e0830f] text-white">Add Member</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="rounded-lg border border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-secondary/50">
                        <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Member</th>
                        <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Team</th>
                        <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Role</th>
                        <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
                        <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Last Check-in</th>
                        <th className="text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredMembers.map((member) => {
                        const role = roleConfig[member.role]
                        const status = statusConfig[member.status]
                        return (
                          <tr key={member.id} className="hover:bg-secondary/30 transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <Avatar className="size-8 bg-[#1b3a5c] dark:bg-[#244a72]">
                                  <AvatarFallback className="text-xs font-bold text-white bg-[#1b3a5c] dark:bg-[#244a72]">
                                    {member.avatar}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="text-sm font-medium text-foreground">{member.name}</p>
                                  <p className="text-xs text-muted-foreground">{member.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm text-foreground">{member.team}</span>
                            </td>
                            <td className="px-4 py-3">
                              <Badge variant="outline" className={`text-[10px] font-medium ${role.className}`}>
                                <Shield className="size-3 mr-1" />
                                {role.label}
                              </Badge>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <span className={`size-2 rounded-full ${status.dot}`} />
                                <span className="text-sm text-muted-foreground">{status.label}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm text-muted-foreground">{member.lastCheckIn || "---"}</span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="size-8">
                                    <MoreHorizontal className="size-4" />
                                    <span className="sr-only">Actions</span>
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem><Mail className="size-4 mr-2" />Send Message</DropdownMenuItem>
                                  <DropdownMenuItem>Edit Member</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
