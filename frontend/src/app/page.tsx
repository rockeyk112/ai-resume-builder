import { Navbar } from "@/components/landing/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* Navigation */}
      <Navbar />

      {/* Hero section */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

        {/* Hero content */}
        <div className="max-w-xl">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-muted">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Your next opportunity starts here
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Your experience.
            <br />
            Your story.
            <br />
            <span className="text-primary">Your next opportunity.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-muted sm:text-lg">
            Create a professional resume, tailor it to the job you want,
            and present your experience with confidence.
            Your career information stays yours. We help you make it count.
          </p>

          {/* Hero actions */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Create your resume
              <span className="ml-2" aria-hidden="true">→</span>
            </a>

            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-lg border border-border px-6 py-3.5 font-semibold transition-colors hover:bg-surface"
            >
              Explore features
            </a>
          </div>

          <p className="mt-6 text-sm text-muted">
            Built for students, freshers and experienced professionals.
          </p>
        </div>

        {/* Resume preview illustration */}
        <div className="relative mx-auto w-full max-w-lg">

          {/* Background decoration */}
          <div className="absolute -inset-5 -z-10 rounded-3xl bg-primary-subtle blur-2xl" />

          {/* Resume document */}
          <div className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-2xl sm:p-9">

            {/* Resume heading */}
            <div className="border-b border-border pb-5">
              <div className="h-6 w-40 rounded bg-foreground/80" />
              <div className="mt-3 h-3 w-52 rounded bg-muted/30" />

              <div className="mt-5 flex flex-wrap gap-3">
                <span className="h-2 w-24 rounded bg-primary/60" />
                <span className="h-2 w-24 rounded bg-muted/30" />
                <span className="h-2 w-20 rounded bg-muted/30" />
              </div>
            </div>

            {/* Professional summary */}
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary">
                Professional Summary
              </h3>

              <div className="mt-4 space-y-2">
                <div className="h-2 w-full rounded bg-muted/20" />
                <div className="h-2 w-[94%] rounded bg-muted/20" />
                <div className="h-2 w-[78%] rounded bg-muted/20" />
              </div>
            </div>

            {/* Experience */}
            <div className="mt-7">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary">
                Work Experience
              </h3>

              <div className="mt-4 flex justify-between">
                <div className="h-3 w-36 rounded bg-foreground/50" />
                <div className="h-2 w-20 rounded bg-muted/30" />
              </div>

              <div className="mt-3 space-y-2">
                <div className="h-2 w-full rounded bg-muted/20" />
                <div className="h-2 w-[90%] rounded bg-muted/20" />
                <div className="h-2 w-[82%] rounded bg-muted/20" />
              </div>
            </div>

            {/* Education */}
            <div className="mt-7">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary">
                Education
              </h3>

              <div className="mt-4 flex justify-between">
                <div className="h-3 w-32 rounded bg-foreground/50" />
                <div className="h-2 w-16 rounded bg-muted/30" />
              </div>

              <div className="mt-3 h-2 w-3/4 rounded bg-muted/20" />
            </div>

            {/* Skills */}
            <div className="mt-7">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary">
                Skills
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {["Communication", "Leadership", "Research", "Planning"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-primary-subtle px-3 py-1.5 text-xs font-medium text-primary"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>

          </div>

          {/* Preview label */}
          <div className="absolute -bottom-5 -left-4 rounded-xl border border-border bg-surface-elevated px-4 py-3 shadow-lg sm:-left-8">
            <p className="text-xs font-semibold text-primary">
              RESUME PREVIEW
            </p>
            <p className="mt-1 text-sm font-medium">
              Clean. Structured. Professional.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
