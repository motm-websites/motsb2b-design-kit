export function Footer() {
  return (
    <footer className="px-6 pb-10 md:px-8">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 border-t border-[var(--border-soft)] pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-accent glow-accent" />
          <span className="text-sm font-semibold tracking-[-0.02em] text-text">MOTSB2B</span>
        </div>
        <p className="text-sm text-text-muted">
          &copy; {new Date().getFullYear()} MOTSB2B. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
