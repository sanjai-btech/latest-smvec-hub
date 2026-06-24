import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/data/projects";
import { useState } from "react";
import { Edit3, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/projects")({
  component: ManageProjects,
});

function ManageProjects() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState(PROJECTS);

  const filtered = items.filter((p) =>
    `${p.title} ${p.department} ${p.guide}`.toLowerCase().includes(q.toLowerCase()),
  );

  const remove = (id: string) => {
    setItems((x) => x.filter((p) => p.id !== id));
    toast.success("Project removed from vault");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="rounded-full">Records</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">Manage Projects</h1>
          <p className="text-sm text-muted-foreground">Edit, archive or delete project records in the department vault.</p>
        </div>
      </div>

      <Card className="border-border/60">
        <CardContent className="p-6">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects…" className="rounded-full pl-10" />
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-left">Department</th>
                  <th className="px-4 py-3 text-left">Year</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-t border-border/60 hover:bg-accent/40">
                    <td className="px-4 py-3">
                      <div className="font-medium">{p.title}</div>
                      <div className="text-xs text-muted-foreground">{p.domain}</div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{p.department}</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.year}</td>
                    <td className="px-4 py-3">
                      <Badge className="rounded-full bg-accent-gold/20 text-accent-gold-foreground border-0">{p.status}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" onClick={() => toast.info("Edit dialog (demo)")}>
                          <Edit3 className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => remove(p.id)}>
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">No projects found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
