export function StudioFooter() {
  return (
    <footer className="mt-16 border-t border-[color:var(--color-ll-border)]/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-8 text-xs uppercase tracking-[0.22em] text-[color:var(--color-ll-muted)] sm:flex-row sm:px-8">
        <span>
          Studio3LaunchPad · Campus Ambassador · Celebrate the Journey
        </span>

        <span>© {new Date().getFullYear()} Studio3LaunchPad</span>
      </div>
    </footer>
  );
}
