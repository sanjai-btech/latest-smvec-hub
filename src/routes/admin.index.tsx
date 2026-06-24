import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { PROJECTS, STATS, projectsPerDept } from "@/data/projects";
import { ArrowUpRight, Award, FolderPlus, PlusCircle, Sparkles, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const recent = [...PROJECTS].slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="rounded-full">Overview</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">Welcome back, Coordinator</h1>
          <p className="text-sm text-muted-foreground">Here's what's happening in your department's project vault today.</p>
        </div>
        <Link to="/admin/new">
          <Button className="rounded-full bg-gradient-brand text-primary-foreground shadow-elegant">
            <PlusCircle className="mr-1 size-4" /> Add Project
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { k: STATS.totalProjects + "+", v: "Total Projects", trend: "+12%", icon: FolderPlus },
          { k: "7", v: "Departments", trend: "stable", icon: Sparkles },
          { k: STATS.awards.toString(), v: "Awards & Patents", trend: "+4", icon: Award },
          { k: "1.4k", v: "Monthly Views", trend: "+18%", icon: TrendingUp },
        ].map((s) => (
          <Card key={s.v} className="border-border/60">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                  <s.icon className="size-4" />
                </div>
                <Badge variant="secondary" className="rounded-full text-[10px]">{s.trend}</Badge>
              </div>
              <div className="mt-4 font-display text-3xl font-bold">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Projects by Department</h2>
              <Link to="/admin/analytics" className="inline-flex items-center text-sm text-primary hover:underline">
                Full analytics <ArrowUpRight className="ml-1 size-3" />
              </Link>
            </div>
            <div className="mt-4">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={projectsPerDept}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="department" stroke="currentColor" opacity={0.6} fontSize={11} interval={0} angle={-15} textAnchor="end" height={70} />
                  <YAxis stroke="currentColor" opacity={0.6} fontSize={12} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]} fill="url(#brandGrad2)" />
                  <defs>
                    <linearGradient id="brandGrad2" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#e0a82e" />
                      <stop offset="100%" stopColor="#1e2a78" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardContent className="p-6">
            <h2 className="font-display text-lg font-semibold">Trending Technologies</h2>
            <ul className="mt-4 space-y-3">
              {[
                { t: "PyTorch", v: 84 },
                { t: "React", v: 72 },
                { t: "ESP32", v: 61 },
                { t: "TensorFlow", v: 55 },
                { t: "AWS", v: 47 },
              ].map((r) => (
                <li key={r.t}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{r.t}</span>
                    <span className="text-muted-foreground">{r.v}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-gradient-brand" style={{ width: `${r.v}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/60">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Recent Uploads</h2>
            <Link to="/admin/projects" className="text-sm text-primary hover:underline">Manage all →</Link>
          </div>
          <div className="mt-4 overflow-hidden rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-left">Project</th>
                  <th className="px-4 py-3 text-left">Department</th>
                  <th className="px-4 py-3 text-left">Year</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-right">Views</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((p) => (
                  <tr key={p.id} className="border-t border-border/60 hover:bg-accent/40">
                    <td className="px-4 py-3">
                      <div className="font-medium">{p.title}</div>
                      <div className="text-xs text-muted-foreground">Guide: {p.guide}</div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{p.department}</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.year}</td>
                    <td className="px-4 py-3">
                      <Badge className="rounded-full bg-accent-gold/20 text-accent-gold-foreground border-0">{p.status}</Badge>
                    </td>
                    <td className="px-4 py-3 text-right text-muted-foreground">{p.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
