import { DashboardHeader } from "@/components/dashboard-header"
import { StatCards } from "@/components/dashboard/stat-cards"
import { WeeklyHoursChart } from "@/components/dashboard/weekly-hours-chart"
import { TeamActivity } from "@/components/dashboard/team-activity"
import { CrewMap } from "@/components/dashboard/crew-map"
import { ProjectOverview } from "@/components/dashboard/project-overview"

export default function DashboardPage() {
  return (
    <>
      <DashboardHeader title="Dashboard" />
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Welcome banner */}
          <div className="rounded-xl bg-gradient-to-r from-[#1b3a5c] to-[#244a72] p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Good morning, Carlos</h1>
                <p className="text-white/70 mt-1">
                  You have <span className="text-[#f5921b] font-semibold">3 pending approvals</span> and{" "}
                  <span className="text-[#f5921b] font-semibold">8 active workers</span> on site today.
                </p>
              </div>
              <div className="hidden md:block text-right">
                <p className="text-sm text-white/50">March 5, 2026</p>
                <p className="text-sm text-white/50">Wednesday</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <StatCards />

          {/* Charts and activity */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <WeeklyHoursChart />
            <TeamActivity />
          </div>

          {/* Map and projects */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CrewMap />
            <ProjectOverview />
          </div>
        </div>
      </div>
    </>
  )
}
