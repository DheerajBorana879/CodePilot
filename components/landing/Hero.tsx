import { Button } from "@/components/ui/Button";

interface HeroAction {
  label: string;
  variant: "primary" | "outline";
  href?: string;
  title?: string;
}

const HERO_ACTIONS: HeroAction[] = [
  {
    label: "Get Started",
    variant: "primary",
    title: "Get Started is a temporary placeholder until onboarding is implemented",
  },
  {
    label: "Explore Features",
    variant: "outline",
    href: "/#features",
  },
];

const HERO_HIGHLIGHTS = [
  {
    label: "DSA Tracking",
    detail: "Topic-wise progress & streaks",
  },
  {
    label: "Personalized Practice",
    detail: "Targeted problem recommendations",
  },
  {
    label: "AI Mock Interviews",
    detail: "Real-time feedback & follow-ups",
  },
] as const;

/**
 * Reusable Hero section for the CodePilot landing page.
 * Implemented as a Server Component with responsive layout and light/dark theme support.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-32 dark:bg-zinc-950"
    >
      {/* Subtle decorative radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-4xl rounded-full bg-zinc-200/50 blur-3xl dark:bg-zinc-800/30"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1 text-xs font-medium tracking-wide text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100"
            />
            AI-Powered Placement Preparation
          </span>

          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-zinc-50"
          >
            Prepare Smarter. Get Placement Ready.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8 dark:text-zinc-400">
            Master technical interviews with structured DSA tracking,
            personalized practice tailored to your weak areas, and realistic AI
            mock interviews that help you build confidence before placement
            season.
          </p>

          {/* Get Started remains a placeholder until onboarding exists; Explore Features jumps to #features */}
          <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            {HERO_ACTIONS.map((action) => {
              if (action.href) {
                return (
                  <Button
                    key={action.label}
                    href={action.href}
                    variant={action.variant}
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {action.label}
                  </Button>
                );
              }

              const isPrimary = action.variant === "primary";

              return (
                <Button
                  key={action.label}
                  variant={action.variant}
                  size="lg"
                  aria-disabled="true"
                  title={action.title}
                  className="w-full cursor-not-allowed opacity-85 sm:w-auto"
                >
                  <span>{action.label}</span>
                  <span
                    className={
                      isPrimary
                        ? "rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium text-white dark:bg-zinc-900/15 dark:text-zinc-900"
                        : "rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                    }
                  >
                    Soon
                  </span>
                </Button>
              );
            })}
          </div>

          <dl className="mt-14 grid w-full grid-cols-1 gap-4 border-t border-zinc-200 pt-8 text-left sm:grid-cols-3 dark:border-zinc-800">
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3.5 dark:border-zinc-800/80 dark:bg-zinc-900/50"
              >
                <dt className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.label}
                </dt>
                <dd className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
