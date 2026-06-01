import type { ReactNode } from "react";

type AtmosphericPageShellProps = {
  title: string;
  subtitle?: string;
  primaryAction?: ReactNode;
  children: ReactNode;
};

export function AtmosphericPageShell({
  title,
  subtitle,
  primaryAction,
  children,
}: AtmosphericPageShellProps) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <header className="flex flex-col gap-4 border-b border-[var(--afd-border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold leading-tight tracking-normal text-[var(--afd-text-primary)] sm:text-4xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-3 text-sm leading-6 text-[var(--afd-text-secondary)]">
              {subtitle}
            </p>
          ) : null}
        </div>
        {primaryAction ? <div className="shrink-0">{primaryAction}</div> : null}
      </header>

      <div className="min-w-0">{children}</div>
    </div>
  );
}

