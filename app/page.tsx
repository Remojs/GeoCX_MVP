"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, HardHat, MapPin, Clock, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

export default function AuthPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      router.push("/dashboard")
    }, 800)
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      router.push("/dashboard")
    }, 800)
  }

  return (
    <div className="min-h-svh flex bg-[#1b3a5c]">
      {/* Left side - branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1b3a5c] via-[#244a72] to-[#1b3a5c]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f5921b]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#f5921b]/5 rounded-full blur-3xl" />

        <div className="relative z-10">
          <Image
            src="/images/logo.png"
            alt="Geo-CX Logo"
            width={160}
            height={160}
            className="mb-2"
          />
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-white leading-tight text-balance">
              Manage your construction crews with confidence
            </h1>
            <p className="text-white/60 mt-4 text-lg leading-relaxed max-w-md">
              Real-time tracking, timesheets, and team management for modern construction companies.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: MapPin, label: "GPS Tracking", desc: "Real-time crew locations" },
              { icon: Clock, label: "Timesheets", desc: "Automated time tracking" },
              { icon: Users, label: "Team Management", desc: "Organize crews efficiently" },
              { icon: HardHat, label: "Project Tracking", desc: "Monitor progress live" },
            ].map((feature) => (
              <div
                key={feature.label}
                className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10"
              >
                <div className="rounded-md bg-[#f5921b]/20 p-2">
                  <feature.icon className="size-4 text-[#f5921b]" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{feature.label}</p>
                  <p className="text-white/50 text-xs">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-white/40 text-sm">
            Trusted by 500+ construction companies worldwide
          </p>
        </div>
      </div>

      {/* Right side - auth form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background rounded-l-none lg:rounded-l-3xl">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <Image
              src="/images/logo-simple.png"
              alt="Geo-CX"
              width={40}
              height={40}
            />
            <span className="text-2xl font-bold text-foreground">Geo-CX</span>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-secondary">
              <TabsTrigger value="login" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Sign In</TabsTrigger>
              <TabsTrigger value="register" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Register</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <Card className="border-border shadow-lg">
                <CardHeader className="space-y-1">
                  <CardTitle className="text-2xl font-bold text-foreground">Welcome back</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Enter your credentials to access your account
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="carlos.rivera@geocx.com"
                        defaultValue="carlos.rivera@geocx.com"
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="password" className="text-foreground">Password</Label>
                        <Button variant="link" className="px-0 h-auto text-xs text-accent hover:text-accent/80">
                          Forgot password?
                        </Button>
                      </div>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          defaultValue="password123"
                          className="bg-secondary border-border pr-10"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                          <span className="sr-only">Toggle password</span>
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="remember" />
                      <Label htmlFor="remember" className="text-sm text-muted-foreground font-normal">
                        Remember me for 30 days
                      </Label>
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-[#f5921b] hover:bg-[#e0830f] text-white font-semibold h-11"
                      disabled={isLoading}
                    >
                      {isLoading ? "Signing in..." : "Sign In"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="register">
              <Card className="border-border shadow-lg">
                <CardHeader className="space-y-1">
                  <CardTitle className="text-2xl font-bold text-foreground">Create account</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Get started with your construction management platform
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-foreground">First name</Label>
                        <Input id="firstName" placeholder="Carlos" className="bg-secondary border-border" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-foreground">Last name</Label>
                        <Input id="lastName" placeholder="Rivera" className="bg-secondary border-border" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="regEmail" className="text-foreground">Email</Label>
                      <Input id="regEmail" type="email" placeholder="you@company.com" className="bg-secondary border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-foreground">Company</Label>
                      <Input id="company" placeholder="Your company name" className="bg-secondary border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="role" className="text-foreground">Role</Label>
                      <Select defaultValue="manager">
                        <SelectTrigger className="bg-secondary border-border">
                          <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Administrator</SelectItem>
                          <SelectItem value="manager">Project Manager</SelectItem>
                          <SelectItem value="supervisor">Supervisor</SelectItem>
                          <SelectItem value="worker">Field Worker</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="regPassword" className="text-foreground">Password</Label>
                      <Input id="regPassword" type="password" placeholder="Create a strong password" className="bg-secondary border-border" />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-[#f5921b] hover:bg-[#e0830f] text-white font-semibold h-11"
                      disabled={isLoading}
                    >
                      {isLoading ? "Creating account..." : "Create Account"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
