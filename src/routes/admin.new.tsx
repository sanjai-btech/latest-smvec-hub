import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { ACADEMIC_YEARS, DEPARTMENTS, DOMAINS, TECHNOLOGIES } from "@/data/projects";
import { useState } from "react";
import { toast } from "sonner";
import { ImagePlus, Save } from "lucide-react";

export const Route = createFileRoute("/admin/new")({
  component: AddProject,
});

function AddProject() {
  const nav = useNavigate();
  const [techs, setTechs] = useState<string[]>([]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Project added to the vault (demo)");
    setTimeout(() => nav({ to: "/admin/projects" }), 600);
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="outline" className="rounded-full">New record</Badge>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">Add Project</h1>
        <p className="text-sm text-muted-foreground">Publish a new final-year project to the department vault.</p>
      </div>

      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 lg:col-span-2">
          <CardContent className="space-y-5 p-6">
            <Field label="Project Title">
              <Input required placeholder="e.g. AI-Driven Crop Yield Forecasting" />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Department">
                <SelectBox options={DEPARTMENTS} placeholder="Select department" />
              </Field>
              <Field label="Academic Year">
                <SelectBox options={ACADEMIC_YEARS} placeholder="Select year" />
              </Field>
              <Field label="Domain">
                <SelectBox options={DOMAINS} placeholder="Select domain" />
              </Field>
              <Field label="Status">
                <SelectBox options={["Completed", "Ongoing", "Awarded"]} placeholder="Status" />
              </Field>
              <Field label="Guide Name">
                <Input required placeholder="Dr. ..." />
              </Field>
              <Field label="Team Size">
                <Input type="number" min={1} max={10} defaultValue={4} />
              </Field>
            </div>

            <Field label="Abstract">
              <Textarea rows={5} required placeholder="Write a clear, structured abstract…" />
            </Field>
            <Field label="Objectives (one per line)">
              <Textarea rows={4} placeholder={"Aggregate multi-modal data\nTrain ensemble model\n…"} />
            </Field>
            <Field label="Future Scope">
              <Textarea rows={3} placeholder="What can this project become next?" />
            </Field>

            <Field label="Technologies">
              <div className="flex flex-wrap gap-2">
                {TECHNOLOGIES.map((t) => {
                  const active = techs.includes(t);
                  return (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTechs((x) => active ? x.filter((y) => y !== t) : [...x, t])}
                      className={
                        "rounded-full border px-3 py-1 text-xs transition-colors " +
                        (active
                          ? "bg-gradient-brand text-primary-foreground border-transparent shadow-elegant"
                          : "border-border bg-background hover:bg-accent")
                      }
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </Field>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-border/60">
            <CardContent className="space-y-4 p-6">
              <h3 className="font-display text-base font-semibold">Screenshots</h3>
              <div className="grid grid-cols-2 gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <button type="button" key={i} className="group flex aspect-[4/3] flex-col items-center justify-center rounded-xl border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                    <ImagePlus className="size-5" />
                    <span className="mt-1 text-[10px] uppercase tracking-wider">Upload</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB. Visible to students.</p>
            </CardContent>
          </Card>

          <Card className="border-accent-gold/30 bg-accent-gold/5">
            <CardContent className="p-6">
              <h3 className="font-display text-base font-semibold">Confidential Artifacts</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Source code, reports and datasets uploaded here remain restricted to staff only and are
                never exposed to students.
              </p>
              <Button type="button" variant="outline" className="mt-4 w-full rounded-full">Attach private files</Button>
            </CardContent>
          </Card>

          <Button type="submit" size="lg" className="w-full rounded-full bg-gradient-brand text-primary-foreground shadow-elegant">
            <Save className="mr-1 size-4" /> Publish to Vault
          </Button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function SelectBox({ options, placeholder }: { options: string[]; placeholder: string }) {
  return (
    <Select>
      <SelectTrigger><SelectValue placeholder={placeholder} /></SelectTrigger>
      <SelectContent>
        {options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
