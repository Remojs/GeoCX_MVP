export const currentUser = {
  name: "Carlos Rivera",
  email: "carlos.rivera@geocx.com",
  role: "Project Manager" as const,
  avatar: "CR",
}

export type TeamMember = {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "supervisor" | "worker"
  status: "online" | "offline" | "on-break"
  avatar: string
  team: string
  checkedIn: boolean
  lastCheckIn?: string
  location?: { lat: number; lng: number; label: string }
}

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Emily Johnson",
    email: "emily.j@geocx.com",
    role: "supervisor",
    status: "online",
    avatar: "EJ",
    team: "Alpha Crew",
    checkedIn: true,
    lastCheckIn: "07:02 AM",
    location: { lat: 34.05, lng: -118.24, label: "Downtown LA Site" },
  },
  {
    id: "2",
    name: "Michael Smith",
    email: "michael.s@geocx.com",
    role: "worker",
    status: "online",
    avatar: "MS",
    team: "Alpha Crew",
    checkedIn: true,
    lastCheckIn: "06:55 AM",
    location: { lat: 34.05, lng: -118.24, label: "Downtown LA Site" },
  },
  {
    id: "3",
    name: "Ashley Williams",
    email: "ashley.w@geocx.com",
    role: "worker",
    status: "offline",
    avatar: "AW",
    team: "Alpha Crew",
    checkedIn: false,
    location: { lat: 34.05, lng: -118.24, label: "Downtown LA Site" },
  },
  {
    id: "4",
    name: "Daniel Bowen",
    email: "daniel.b@geocx.com",
    role: "supervisor",
    status: "online",
    avatar: "DB",
    team: "Bravo Crew",
    checkedIn: true,
    lastCheckIn: "06:45 AM",
    location: { lat: 40.71, lng: -74.0, label: "NYC Tower Project" },
  },
  {
    id: "5",
    name: "Oliver Yan",
    email: "oliver.y@geocx.com",
    role: "worker",
    status: "online",
    avatar: "OY",
    team: "Bravo Crew",
    checkedIn: true,
    lastCheckIn: "07:10 AM",
    location: { lat: 40.71, lng: -74.0, label: "NYC Tower Project" },
  },
  {
    id: "6",
    name: "Sofia Martinez",
    email: "sofia.m@geocx.com",
    role: "worker",
    status: "on-break",
    avatar: "SM",
    team: "Bravo Crew",
    checkedIn: true,
    lastCheckIn: "07:00 AM",
    location: { lat: 40.71, lng: -74.0, label: "NYC Tower Project" },
  },
  {
    id: "7",
    name: "James Chen",
    email: "james.c@geocx.com",
    role: "manager",
    status: "online",
    avatar: "JC",
    team: "Charlie Crew",
    checkedIn: true,
    lastCheckIn: "06:30 AM",
    location: { lat: 41.88, lng: -87.63, label: "Chicago Bridge Repair" },
  },
  {
    id: "8",
    name: "Rachel Kim",
    email: "rachel.k@geocx.com",
    role: "worker",
    status: "online",
    avatar: "RK",
    team: "Charlie Crew",
    checkedIn: true,
    lastCheckIn: "06:50 AM",
    location: { lat: 41.88, lng: -87.63, label: "Chicago Bridge Repair" },
  },
  {
    id: "9",
    name: "Marcus Thompson",
    email: "marcus.t@geocx.com",
    role: "worker",
    status: "offline",
    avatar: "MT",
    team: "Delta Crew",
    checkedIn: false,
    location: { lat: 29.76, lng: -95.37, label: "Houston Pipeline" },
  },
  {
    id: "10",
    name: "Laura Gonzalez",
    email: "laura.g@geocx.com",
    role: "supervisor",
    status: "online",
    avatar: "LG",
    team: "Delta Crew",
    checkedIn: true,
    lastCheckIn: "07:15 AM",
    location: { lat: 29.76, lng: -95.37, label: "Houston Pipeline" },
  },
]

export type Project = {
  id: string
  name: string
  location: string
  status: "active" | "paused" | "completed"
  progress: number
  team: string
  startDate: string
  endDate: string
}

export const projects: Project[] = [
  {
    id: "p1",
    name: "Downtown LA High-Rise",
    location: "Los Angeles, CA",
    status: "active",
    progress: 67,
    team: "Alpha Crew",
    startDate: "2025-09-15",
    endDate: "2026-06-30",
  },
  {
    id: "p2",
    name: "NYC Tower Project",
    location: "New York, NY",
    status: "active",
    progress: 42,
    team: "Bravo Crew",
    startDate: "2025-11-01",
    endDate: "2026-10-15",
  },
  {
    id: "p3",
    name: "Chicago Bridge Repair",
    location: "Chicago, IL",
    status: "active",
    progress: 85,
    team: "Charlie Crew",
    startDate: "2025-06-20",
    endDate: "2026-04-10",
  },
  {
    id: "p4",
    name: "Houston Pipeline Extension",
    location: "Houston, TX",
    status: "paused",
    progress: 23,
    team: "Delta Crew",
    startDate: "2026-01-05",
    endDate: "2026-12-01",
  },
  {
    id: "p5",
    name: "Miami Condo Complex",
    location: "Miami, FL",
    status: "completed",
    progress: 100,
    team: "Alpha Crew",
    startDate: "2024-11-01",
    endDate: "2025-08-30",
  },
]

export type TimesheetEntry = {
  id: string
  memberId: string
  memberName: string
  date: string
  checkIn: string
  checkOut: string
  hoursWorked: number
  overtime: number
  project: string
  status: "approved" | "pending" | "rejected"
}

export const timesheetEntries: TimesheetEntry[] = [
  { id: "t1", memberId: "1", memberName: "Emily Johnson", date: "2026-03-05", checkIn: "07:02", checkOut: "16:05", hoursWorked: 8.05, overtime: 0, project: "Downtown LA High-Rise", status: "approved" },
  { id: "t2", memberId: "2", memberName: "Michael Smith", date: "2026-03-05", checkIn: "06:55", checkOut: "17:30", hoursWorked: 9.58, overtime: 1.58, project: "Downtown LA High-Rise", status: "pending" },
  { id: "t3", memberId: "4", memberName: "Daniel Bowen", date: "2026-03-05", checkIn: "06:45", checkOut: "15:45", hoursWorked: 8.0, overtime: 0, project: "NYC Tower Project", status: "approved" },
  { id: "t4", memberId: "5", memberName: "Oliver Yan", date: "2026-03-05", checkIn: "07:10", checkOut: "16:10", hoursWorked: 8.0, overtime: 0, project: "NYC Tower Project", status: "approved" },
  { id: "t5", memberId: "6", memberName: "Sofia Martinez", date: "2026-03-05", checkIn: "07:00", checkOut: "16:30", hoursWorked: 8.5, overtime: 0.5, project: "NYC Tower Project", status: "pending" },
  { id: "t6", memberId: "7", memberName: "James Chen", date: "2026-03-05", checkIn: "06:30", checkOut: "16:00", hoursWorked: 8.5, overtime: 0.5, project: "Chicago Bridge Repair", status: "approved" },
  { id: "t7", memberId: "8", memberName: "Rachel Kim", date: "2026-03-05", checkIn: "06:50", checkOut: "15:50", hoursWorked: 8.0, overtime: 0, project: "Chicago Bridge Repair", status: "approved" },
  { id: "t8", memberId: "10", memberName: "Laura Gonzalez", date: "2026-03-05", checkIn: "07:15", checkOut: "17:45", hoursWorked: 9.5, overtime: 1.5, project: "Houston Pipeline Extension", status: "pending" },
  { id: "t9", memberId: "1", memberName: "Emily Johnson", date: "2026-03-04", checkIn: "07:00", checkOut: "16:00", hoursWorked: 8.0, overtime: 0, project: "Downtown LA High-Rise", status: "approved" },
  { id: "t10", memberId: "2", memberName: "Michael Smith", date: "2026-03-04", checkIn: "06:50", checkOut: "18:00", hoursWorked: 10.17, overtime: 2.17, project: "Downtown LA High-Rise", status: "approved" },
  { id: "t11", memberId: "4", memberName: "Daniel Bowen", date: "2026-03-04", checkIn: "06:40", checkOut: "15:40", hoursWorked: 8.0, overtime: 0, project: "NYC Tower Project", status: "approved" },
  { id: "t12", memberId: "7", memberName: "James Chen", date: "2026-03-04", checkIn: "06:25", checkOut: "15:55", hoursWorked: 8.5, overtime: 0.5, project: "Chicago Bridge Repair", status: "approved" },
]

export const weeklyHoursData = [
  { day: "Mon", hours: 78, overtime: 6 },
  { day: "Tue", hours: 82, overtime: 8 },
  { day: "Wed", hours: 80, overtime: 5 },
  { day: "Thu", hours: 85, overtime: 10 },
  { day: "Fri", hours: 76, overtime: 4 },
  { day: "Sat", hours: 24, overtime: 0 },
  { day: "Sun", hours: 0, overtime: 0 },
]

export const projectProgressData = [
  { name: "LA High-Rise", progress: 67 },
  { name: "NYC Tower", progress: 42 },
  { name: "Chicago Bridge", progress: 85 },
  { name: "Houston Pipeline", progress: 23 },
]

export const teams = [
  { id: "team1", name: "Alpha Crew", project: "Downtown LA High-Rise", members: 3, lead: "Emily Johnson" },
  { id: "team2", name: "Bravo Crew", project: "NYC Tower Project", members: 3, lead: "Daniel Bowen" },
  { id: "team3", name: "Charlie Crew", project: "Chicago Bridge Repair", members: 2, lead: "James Chen" },
  { id: "team4", name: "Delta Crew", project: "Houston Pipeline Extension", members: 2, lead: "Laura Gonzalez" },
]
