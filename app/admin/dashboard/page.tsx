"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Calendar, Trophy, Users, TrendingUp, TrendingDown, Target, Zap, Settings } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { motion } from "framer-motion"

export default function AdminDashboard() {
  const { user, isAdmin, isAuthenticated } = useAuth()
  const router = useRouter()

  // Redirect if not admin
  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      router.push("/login")
    }
  }, [isAuthenticated, isAdmin, router])

  if (!isAuthenticated || !isAdmin) {
    return null
  }

  return (
    <div className="space-y-10 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Command Center</h1>
          <p className="text-muted-foreground font-medium">Welcome back, {user?.name || "Administrator"}. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-secondary/50 border border-border/50 rounded-2xl px-4 py-2 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider">System Online</span>
          </div>
          <button className="bg-primary text-primary-foreground rounded-2xl px-6 py-2 text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
            Export Report
          </button>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Live Matches", val: "2", sub: "Currently Active", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-500/10" },
          { label: "Revenue", val: "$12.4k", sub: "+14% from last week", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Active Users", val: "1,204", sub: "Live Now", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Tournaments", val: "3", sub: "Ongoing", icon: Trophy, color: "text-purple-500", bg: "bg-purple-500/10" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm group hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                    <span>Summary</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-muted-foreground">{stat.label}</h3>
                  <div className="text-3xl font-black tabular-nums">{stat.val}</div>
                  <p className="text-xs font-medium text-muted-foreground flex items-center gap-1 mt-2">
                    {stat.sub.includes("+") ? <TrendingUp className="h-3 w-3 text-emerald-500" /> : <TrendingDown className="h-3 w-3 text-red-500" />}
                    {stat.sub}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        {/* Main Activity Chart Area - Placeholder for actual chart component */}
        <Card className="md:col-span-4 border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden flex flex-col">
          <CardHeader className="p-8 pb-0">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-black italic tracking-tighter uppercase">Platform Activity</CardTitle>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">Real-time engagement metrics</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="rounded-lg">Daily</Badge>
                <Badge className="bg-primary text-primary-foreground rounded-lg">Weekly</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8 flex-1 flex items-center justify-center">
            <div className="w-full h-64 bg-secondary/20 rounded-3xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-4 group hover:bg-secondary/30 transition-all cursor-default relative overflow-hidden">
                <Activity className="h-12 w-12 text-primary/20 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Activity Visualization Area</span>
                
                {/* Visual decoration */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions / Recent Events */}
        <Card className="md:col-span-3 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader className="p-8">
            <CardTitle className="text-xl font-black italic tracking-tighter uppercase">Operations</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-0 space-y-6">
            {[
              { title: "Manage Matches", icon: Target, desc: "Update live scores & status", color: "bg-blue-500" },
              { title: "Tournament Setup", icon: Trophy, desc: "Create new leagues & series", color: "bg-purple-500" },
              { title: "Team Registry", icon: Users, desc: "Manage rosters & transfers", color: "bg-emerald-500" },
              { title: "System Config", icon: Settings, desc: "API status & platform settings", color: "bg-slate-500" },
            ].map((action, i) => (
              <button key={action.title} className="w-full group flex items-center gap-4 p-4 rounded-2xl bg-secondary/30 border border-transparent hover:border-primary/20 hover:bg-primary/5 transition-all">
                <div className={`p-3 rounded-xl ${action.color} text-white shadow-lg shadow-${action.color}/20 transition-transform group-hover:scale-110`}>
                  <action.icon className="h-5 w-5" />
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="text-sm font-bold tracking-tight">{action.title}</span>
                  <span className="text-xs text-muted-foreground">{action.desc}</span>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Active Tournament Snapshot */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3">
          <div className="p-8 lg:p-12 space-y-6">
            <Badge className="bg-primary/20 text-primary border-primary/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest">Ongoing Spotlight</Badge>
            <h2 className="text-3xl font-black tracking-tight leading-none italic uppercase">ICC World Cup 2025</h2>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed">
              The flagship tournament is currently in the knockout stages. Real-time analytics are being processed for 8 concurrent matches.
            </p>
            <div className="flex items-center gap-4 pt-4">
               <div>
                 <div className="text-2xl font-black tabular-nums">48</div>
                 <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Matches Played</div>
               </div>
               <div className="w-px h-8 bg-border" />
               <div>
                 <div className="text-2xl font-black tabular-nums">12</div>
                 <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Days Remaining</div>
               </div>
            </div>
          </div>
          <div className="lg:col-span-2 p-8 bg-primary/5 border-l border-border/50 flex items-center justify-center min-h-[300px]">
             {/* Dynamic Banner Placeholder */}
             <div className="relative w-full h-full max-w-lg aspect-video rounded-3xl bg-secondary/50 border border-border shadow-inner flex items-center justify-center overflow-hidden">
                <Trophy className="h-24 w-24 text-primary/10" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
                <Badge variant="outline" className="relative z-10 font-bold uppercase tracking-widest">Tournament Visualization</Badge>
             </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

