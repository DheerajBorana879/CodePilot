import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Dashboard | CodePilot",
  description:
    "CodePilot preparation workspace for placement readiness and upcoming study modules.",
};

const UPCOMING_WORKSPACE_AREAS = [
  {
    title: "DSA Progress Tracker",
    description:
      "Topic-wise problem tracking and practice milestones will live here once the module is added.",
  },
  {
    title: "AI Mock Interviews",
    description:
      "Interactive technical and behavioral interview practice sessions will be connected in an upcoming step.",
  },
  {
    title: "AI Resume Reviewer",
    description:
      "Role-targeted resume feedback and ATS keyword analysis will appear here in a later phase.",
  },
] as const;

/**
 * Minimal `/dashboard` placeholder page inside the `(platform)` route group.
 */
export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Workspace Overview
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            This is the initial foundation for the CodePilot workspace shell.
            Navigation sidebar, module pages, and interactive tools will be
            added step by step.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <Button href="/" variant="outline" size="md">
            Back to Home
          </Button>
        </div>
      </section>

      <section aria-labelledby="workspace-cards-heading">
        <h2
          id="workspace-cards-heading"
          className="text-base font-semibold text-zinc-900 dark:text-zinc-100"
        >
          Planned Workspace Modules
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {UPCOMING_WORKSPACE_AREAS.map((area) => (
            <Card key={area.title} className="flex flex-col justify-between">
              <CardHeader>
                <CardTitle>{area.title}</CardTitle>
                <CardDescription>{area.description}</CardDescription>
              </CardHeader>

              <CardContent className="border-t border-zinc-100 pt-3 dark:border-zinc-900">
                <span className="inline-flex rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                  Coming soon
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
