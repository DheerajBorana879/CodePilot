import type { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  focusArea: string;
  icon: ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    id: "dsa-progress-tracker",
    title: "DSA Progress Tracker",
    description:
      "Will track solved problems across core data structures and algorithms with difficulty breakdowns and consistency streaks.",
    focusArea: "Structured milestones",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    id: "weak-topic-analysis",
    title: "Weak Topic Analysis",
    description:
      "Designed to surface low-accuracy topics, recurring mistake patterns, and time-spent gaps across your practice history.",
    focusArea: "Gap detection",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
        <path d="M11 8v3l2 2" />
      </svg>
    ),
  },
  {
    id: "personalized-practice-plans",
    title: "Personalized Practice Plans",
    description:
      "Will generate adaptive daily problem sets tailored to your target companies, skill level, and upcoming placement timeline.",
    focusArea: "Adaptive roadmap",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M4 6h16" />
        <path d="M4 12h10" />
        <path d="M4 18h14" />
      </svg>
    ),
  },
  {
    id: "ai-mock-interviews",
    title: "AI Mock Interviews",
    description:
      "Planned to simulate timed coding and technical interviews with contextual follow-up questions and structured feedback.",
    focusArea: "Interview simulation",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: "ai-resume-reviewer",
    title: "AI Resume Reviewer",
    description:
      "Will evaluate technical resumes for ATS alignment, project impact clarity, and role-specific keyword coverage.",
    focusArea: "ATS & impact review",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8" />
        <path d="M8 17h5" />
      </svg>
    ),
  },
  {
    id: "performance-analytics",
    title: "Performance Analytics",
    description:
      "Will consolidate readiness scores, topic mastery trends, and mock interview metrics into a single progress overview.",
    focusArea: "Readiness insights",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
];

/**
 * Planned platform capabilities section for the CodePilot landing page.
 * Implemented as a Server Component using the shared `Card` primitives.
 */
export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-16 border-t border-zinc-200 bg-zinc-50/60 py-20 sm:py-24 dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            Planned Platform Capabilities
          </span>

          <h2
            id="features-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50"
          >
            Everything you need for placement prep, in one roadmap
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            These core CodePilot modules are planned to work together as the
            platform rolls out, guiding you from daily DSA practice to mock
            interview readiness.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card
              key={feature.id}
              className="flex h-full flex-col justify-between transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
            >
              <CardHeader>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                    {feature.icon}
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    Planned
                  </span>
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>

              <CardContent className="border-t border-zinc-100 pt-3 dark:border-zinc-900">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Focus: {feature.focusArea}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
