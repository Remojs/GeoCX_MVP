"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Users, Maximize2 } from "lucide-react"

const siteLocations = [
  { id: 1, name: "Downtown LA High-Rise", team: "Alpha Crew", workers: 3, lat: 34.05, lng: -118.24, status: "active" as const },
  { id: 2, name: "NYC Tower Project", team: "Bravo Crew", workers: 3, lat: 40.71, lng: -74.0, status: "active" as const },
  { id: 3, name: "Chicago Bridge Repair", team: "Charlie Crew", workers: 2, lat: 41.88, lng: -87.63, status: "active" as const },
  { id: 4, name: "Houston Pipeline", team: "Delta Crew", workers: 2, lat: 29.76, lng: -95.37, status: "paused" as const },
]

function latLngToPosition(lat: number, lng: number) {
  const x = ((lng + 130) / 70) * 100
  const y = ((50 - lat) / 30) * 100
  return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) }
}

export function CrewMap() {
  const [selectedSite, setSelectedSite] = useState<number | null>(null)

  return (
    <Card className="border-border bg-card shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold text-foreground">Crew Locations</CardTitle>
            <CardDescription className="text-muted-foreground">Active job sites across the US</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-1.5 text-xs border-border" asChild>
            <a href="/dashboard/map">
              <Maximize2 className="size-3" />
              Full View
            </a>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="relative h-[280px] rounded-xl bg-secondary/50 border border-border overflow-hidden">
          {/* Map background with grid */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" className="text-border">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* US outline hint */}
          <div className="absolute inset-4 opacity-10">
            <svg viewBox="0 0 100 60" className="w-full h-full text-foreground">
              <path
                d="M5,15 Q15,10 25,12 Q35,8 45,10 Q55,8 65,10 Q75,8 85,12 Q90,15 92,20 Q95,25 93,30 Q90,35 85,38 Q80,42 75,40 Q70,45 65,43 Q60,48 55,45 Q50,50 45,48 Q40,52 35,50 Q30,48 25,45 Q20,48 15,45 Q10,42 8,38 Q5,35 5,30 Q3,25 5,20 Z"
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Location markers */}
          {siteLocations.map((site) => {
            const pos = latLngToPosition(site.lat, site.lng)
            const isSelected = selectedSite === site.id
            return (
              <button
                key={site.id}
                className="absolute z-10 group"
                style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)" }}
                onClick={() => setSelectedSite(isSelected ? null : site.id)}
                aria-label={`View ${site.name}`}
              >
                {/* Pulse animation */}
                <span
                  className={`absolute inset-0 rounded-full animate-ping ${
                    site.status === "active" ? "bg-[#f5921b]/30" : "bg-amber-400/30"
                  }`}
                  style={{ animationDuration: "2s" }}
                />
                {/* Marker */}
                <span
                  className={`relative flex items-center justify-center size-8 rounded-full border-2 shadow-lg transition-transform ${
                    isSelected ? "scale-125" : "group-hover:scale-110"
                  } ${
                    site.status === "active"
                      ? "bg-[#f5921b] border-[#f5921b]/50 text-white"
                      : "bg-amber-400 border-amber-400/50 text-white"
                  }`}
                >
                  <MapPin className="size-3.5" />
                </span>

                {/* Tooltip */}
                {isSelected && (
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-card border border-border rounded-lg shadow-xl p-3 min-w-48 text-left z-20">
                    <p className="font-semibold text-sm text-foreground">{site.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{site.team}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center gap-1">
                        <Users className="size-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{site.workers} workers</span>
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-[10px] h-4 px-1 ${
                          site.status === "active"
                            ? "border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
                            : "border-amber-500/30 text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {site.status}
                      </Badge>
                    </div>
                  </div>
                )}
              </button>
            )
          })}

          {/* Legend */}
          <div className="absolute bottom-3 left-3 flex items-center gap-3 bg-card/80 backdrop-blur-sm rounded-md px-3 py-1.5 border border-border">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#f5921b]" />
              <span className="text-[10px] text-muted-foreground">Active</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-amber-400" />
              <span className="text-[10px] text-muted-foreground">Paused</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
