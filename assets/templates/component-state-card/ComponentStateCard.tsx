import type { ReactNode } from "react";

type ComponentStateCardProps = {
  title: string;
  description?: string;
  state?: "default" | "loading" | "empty" | "error";
  action?: ReactNode;
  children?: ReactNode;
};

export function ComponentStateCard({
  title,
  description,
  state = "default",
  action,
  children,
}: ComponentStateCardProps) {
  const stateCopy = {
    loading: "Loading...",
    empty: "Nothing here yet.",
    error: "Something could not load.",
  };

  return (
    <section className="border border-[var(--afd-border)] bg-white/55 p-4 text-[var(--afd-text-primary)] transition-colors hover:bg-white/70">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-base font-semibold leading-6">{title}</h2>
          {description ? (
            <p className="mt-1 text-sm leading-5 text-[var(--afd-text-secondary)]">
              {description}
            </p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>

      {state === "default" ? (
        children ? <div className="mt-4">{children}</div> : null
      ) : (
        <p className="mt-4 text-sm text-[var(--afd-text-secondary)]">
          {stateCopy[state]}
        </p>
      )}
    </section>
  );
}

