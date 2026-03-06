"use client"

import { Save, Building2, Bell, Shield, Palette } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { currentUser } from "@/lib/mock-data"

export default function SettingsPage() {
  return (
    <>
      <DashboardHeader title="Settings" breadcrumbs={[{ label: "Management", href: "/dashboard" }, { label: "Settings" }]} />
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-foreground">Settings</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Manage your account and platform preferences</p>
          </div>

          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="bg-secondary">
              <TabsTrigger value="profile" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Profile</TabsTrigger>
              <TabsTrigger value="company" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Company</TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Notifications</TabsTrigger>
              <TabsTrigger value="appearance" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Appearance</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="mt-6 space-y-6">
              <Card className="border-border bg-card shadow-sm">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Shield className="size-5 text-[#1b3a5c] dark:text-[#4a9eff]" />
                    <div>
                      <CardTitle className="text-base font-semibold text-foreground">Profile Information</CardTitle>
                      <CardDescription className="text-muted-foreground">Update your personal details</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-foreground">Full Name</Label>
                      <Input defaultValue={currentUser.name} className="bg-secondary border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">Email</Label>
                      <Input defaultValue={currentUser.email} className="bg-secondary border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">Role</Label>
                      <Select defaultValue="manager">
                        <SelectTrigger className="bg-secondary border-border">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Administrator</SelectItem>
                          <SelectItem value="manager">Project Manager</SelectItem>
                          <SelectItem value="supervisor">Supervisor</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">Phone</Label>
                      <Input defaultValue="+1 (555) 123-4567" className="bg-secondary border-border" />
                    </div>
                  </div>
                  <Separator className="bg-border" />
                  <div className="space-y-2">
                    <Label className="text-foreground">Change Password</Label>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Input type="password" placeholder="Current password" className="bg-secondary border-border" />
                      <Input type="password" placeholder="New password" className="bg-secondary border-border" />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button className="bg-[#f5921b] hover:bg-[#e0830f] text-white gap-1.5">
                      <Save className="size-4" />
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="company" className="mt-6 space-y-6">
              <Card className="border-border bg-card shadow-sm">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Building2 className="size-5 text-[#1b3a5c] dark:text-[#4a9eff]" />
                    <div>
                      <CardTitle className="text-base font-semibold text-foreground">Company Details</CardTitle>
                      <CardDescription className="text-muted-foreground">Manage your organization settings</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-foreground">Company Name</Label>
                      <Input defaultValue="Geo-CX Construction LLC" className="bg-secondary border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">Industry</Label>
                      <Select defaultValue="commercial">
                        <SelectTrigger className="bg-secondary border-border">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="residential">Residential Construction</SelectItem>
                          <SelectItem value="commercial">Commercial Construction</SelectItem>
                          <SelectItem value="industrial">Industrial Construction</SelectItem>
                          <SelectItem value="infrastructure">Infrastructure</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">Timezone</Label>
                      <Select defaultValue="est">
                        <SelectTrigger className="bg-secondary border-border">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="est">Eastern (EST)</SelectItem>
                          <SelectItem value="cst">Central (CST)</SelectItem>
                          <SelectItem value="mst">Mountain (MST)</SelectItem>
                          <SelectItem value="pst">Pacific (PST)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">Work Hours</Label>
                      <Input defaultValue="06:00 - 16:00" className="bg-secondary border-border" />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button className="bg-[#f5921b] hover:bg-[#e0830f] text-white gap-1.5">
                      <Save className="size-4" />
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="mt-6 space-y-6">
              <Card className="border-border bg-card shadow-sm">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Bell className="size-5 text-[#1b3a5c] dark:text-[#4a9eff]" />
                    <div>
                      <CardTitle className="text-base font-semibold text-foreground">Notification Preferences</CardTitle>
                      <CardDescription className="text-muted-foreground">Choose how you want to be notified</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {[
                    { title: "Check-in Alerts", description: "Get notified when crew members check in or out", defaultChecked: true },
                    { title: "Overtime Warnings", description: "Alert when workers exceed regular hours", defaultChecked: true },
                    { title: "Report Ready", description: "Notification when a report is generated", defaultChecked: true },
                    { title: "Project Updates", description: "Updates on project milestones and status changes", defaultChecked: false },
                    { title: "Safety Alerts", description: "Critical safety notifications from job sites", defaultChecked: true },
                    { title: "Weekly Digest", description: "Summary of team performance every Monday", defaultChecked: false },
                  ].map((item) => (
                    <div key={item.title} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                      </div>
                      <Switch defaultChecked={item.defaultChecked} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="appearance" className="mt-6 space-y-6">
              <Card className="border-border bg-card shadow-sm">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Palette className="size-5 text-[#1b3a5c] dark:text-[#4a9eff]" />
                    <div>
                      <CardTitle className="text-base font-semibold text-foreground">Appearance</CardTitle>
                      <CardDescription className="text-muted-foreground">Customize the look and feel of the platform</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-foreground">Theme</Label>
                    <p className="text-xs text-muted-foreground">Use the theme toggle in the header to switch between light and dark mode.</p>
                  </div>
                  <Separator className="bg-border" />
                  <div className="space-y-3">
                    <Label className="text-foreground">Language</Label>
                    <Select defaultValue="en">
                      <SelectTrigger className="w-48 bg-secondary border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Espa&ntilde;ol</SelectItem>
                        <SelectItem value="pt">Portugu&ecirc;s</SelectItem>
                        <SelectItem value="fr">Fran&ccedil;ais</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-foreground">Date Format</Label>
                    <Select defaultValue="mdy">
                      <SelectTrigger className="w-48 bg-secondary border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                        <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                        <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  )
}
