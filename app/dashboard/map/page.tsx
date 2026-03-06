"use client"

import { useState } from "react"
import { MapPin, Users, Navigation, Layers, Search } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { teamMembers, teams } from "@/lib/mock-data"

const siteLocations = [
  { id: 1, name: "Downtown LA High-Rise", team: "Alpha Crew", workers: 3, lat: 34.05, lng: -118.24, status: "active" as const, address: "350 S Grand Ave, Los Angeles, CA" },
  { id: 2, name: "NYC Tower Project", team: "Bravo Crew", workers: 3, lat: 40.71, lng: -74.0, status: "active" as const, address: "One World Trade Center, New York, NY" },
  { id: 3, name: "Chicago Bridge Repair", team: "Charlie Crew", workers: 2, lat: 41.88, lng: -87.63, status: "active" as const, address: "Michigan Ave Bridge, Chicago, IL" },
  { id: 4, name: "Houston Pipeline", team: "Delta Crew", workers: 2, lat: 29.76, lng: -95.37, status: "paused" as const, address: "4800 Fournace Pl, Houston, TX" },
]

function latLngToPosition(lat: number, lng: number) {
  const x = ((lng + 130) / 70) * 100
  const y = ((50 - lat) / 30) * 100
  return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) }
}

export default function MapPage() {
  const [selectedSite, setSelectedSite] = useState<number | null>(1)
  const [teamFilter, setTeamFilter] = useState<string>("all")

  const filteredLocations = teamFilter === "all"
    ? siteLocations
    : siteLocations.filter((l) => l.team === teamFilter)

  const selectedLocation = siteLocations.find((l) => l.id === selectedSite)
  const selectedMembers = selectedLocation
    ? teamMembers.filter((m) => m.team === selectedLocation.team)
    : []

  return (
    <>
      <DashboardHeader title="Map View" breadcrumbs={[{ label: "Map View" }]} />
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Controls */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search locations..." className="pl-9 w-64 bg-secondary border-0" />
              </div>
              <Select value={teamFilter} onValueChange={setTeamFilter}>
                <SelectTrigger className="w-40 bg-secondary border-0">
                  <Layers className="size-3 mr-1.5" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Crews</SelectItem>
                  {teams.map((t) => (
                    <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Navigation className="size-4 text-[#f5921b]" />
              <span>{filteredLocations.length} active sites displayed</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Map */}
            <Card className="border-border bg-card shadow-sm lg:col-span-2">
              <CardContent className="p-0">
                <div className="relative h-[500px] rounded-lg bg-secondary/50 overflow-hidden">
                  {/* Grid background */}
                  <div className="absolute inset-0 opacity-15">
                    <svg width="100%" height="100%" className="text-border">
                      <defs>
                        <pattern id="map-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#map-grid)" />
                    </svg>
                  </div>

                  {/* US outline */}
                  <div className="absolute inset-6 opacity-8">
                    <svg viewBox="0 0 100 60" className="w-full h-full text-foreground">
                      <path
                        d="M5,15 Q15,10 25,12 Q35,8 45,10 Q55,8 65,10 Q75,8 85,12 Q90,15 92,20 Q95,25 93,30 Q90,35 85,38 Q80,42 75,40 Q70,45 65,43 Q60,48 55,45 Q50,50 45,48 Q40,52 35,50 Q30,48 25,45 Q20,48 15,45 Q10,42 8,38 Q5,35 5,30 Q3,25 5,20 Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>

                  {/* Location markers */}
                  {filteredLocations.map((site) => {
                    const pos = latLngToPosition(site.lat, site.lng)
                    const isSelected = selectedSite === site.id
                    return (
                      <button
                        key={site.id}
                        className="absolute z-10 group"
                        style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)" }}
                        onClick={() => setSelectedSite(site.id)}
                        aria-label={`Select ${site.name}`}
                      >
                        <span
                          className={`absolute inset-0 rounded-full animate-ping ${
                            site.status === "active" ? "bg-[#f5921b]/30" : "bg-amber-400/30"
                          }`}
                          style={{ animationDuration: "2s" }}
                        />
                        <span
                          className={`relative flex items-center justify-center size-10 rounded-full border-2 shadow-lg transition-all ${
                            isSelected ? "scale-125 ring-4 ring-[#f5921b]/20" : "group-hover:scale-110"
                          } ${
                            site.status === "active"
                              ? "bg-[#f5921b] border-[#f5921b]/50 text-white"
                              : "bg-amber-400 border-amber-400/50 text-white"
                          }`}
                        >
                          <MapPin className="size-4" />
                        </span>
                        {/* Label */}
                        <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium text-foreground bg-card/90 backdrop-blur-sm border border-border rounded px-1.5 py-0.5">
                          {site.name.split(" ").slice(0, 2).join(" ")}
                        </span>
                      </button>
                    )
                  })}

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-4 bg-card/90 backdrop-blur-sm rounded-lg px-4 py-2 border border-border">
                    <div className="flex items-center gap-1.5">
                      <span className="size-3 rounded-full bg-[#f5921b]" />
                      <span className="text-xs text-muted-foreground">Active Site</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="size-3 rounded-full bg-amber-400" />
                      <span className="text-xs text-muted-foreground">Paused</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Site details panel */}
            <div className="space-y-4">
              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Site Details</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedLocation ? (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold text-foreground">{selectedLocation.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{selectedLocation.address}</p>
                        <Badge
                          variant="outline"
                          className={`mt-2 text-xs ${
                            selectedLocation.status === "active"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                          }`}
                        >
                          {selectedLocation.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="size-4 text-muted-foreground" />
                        <span className="text-foreground font-medium">{selectedLocation.team}</span>
                        <span className="text-muted-foreground">&middot; {selectedLocation.workers} workers</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">Select a site on the map to view details.</p>
                  )}
                </CardContent>
              </Card>

              {/* Team members at site */}
              {selectedLocation && (
                <Card className="border-border bg-card shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-semibold text-foreground">
                      {selectedLocation.team} Members
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[240px]">
                      <div className="space-y-2">
                        {selectedMembers.map((member) => (
                          <div
                            key={member.id}
                            className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors"
                          >
                            <div className="relative">
                              <Avatar className="size-8 bg-[#1b3a5c] dark:bg-[#244a72]">
                                <AvatarFallback className="text-xs font-bold text-white bg-[#1b3a5c] dark:bg-[#244a72]">{member.avatar}</AvatarFallback>
                              </Avatar>
                              <span className={`absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-card ${
                                member.status === "online" ? "bg-emerald-500" : member.status === "on-break" ? "bg-amber-400" : "bg-red-400"
                              }`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground truncate">{member.name}</p>
                              <p className="text-xs text-muted-foreground capitalize">{member.role}</p>
                            </div>
                            {member.lastCheckIn && (
                              <span className="text-[10px] text-muted-foreground font-mono">{member.lastCheckIn}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
