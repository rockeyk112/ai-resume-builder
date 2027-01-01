
export function Navbar() {
  return (
    <header className="border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">

        {/* Brand */}
        <a href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-foreground">
            A
          </span>

          <span className="text-lg font-bold tracking-tight">
            AI Resume Builder
          </span>
        </a>

        {/* Navigation links */}
        <div className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
          <a href="#features" className="transition-colors hover:text-primary">
            Features
          </a>

          <a href="#how-it-works" className="transition-colors hover:text-primary">
            How it works
          </a>

          <a href="#templates" className="transition-colors hover:text-primary">
            Templates
          </a>
        </div>

        {/* Navigation actions */}
        <div className="flex items-center gap-3">
          <a
            href="#how-it-works"
            className="hidden text-sm font-medium hover:text-primary sm:block"
          >
            Sign in
          </a>

          <a
            href="#how-it-works"
            className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Get started
          </a>
        </div>

      </nav>
    </header>
  );
}
