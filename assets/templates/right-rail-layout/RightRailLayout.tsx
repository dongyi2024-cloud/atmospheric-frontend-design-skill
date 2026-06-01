import type { ReactNode } from "react";

type RightRailLayoutProps = {
  media: ReactNode;
  workspace: ReactNode;
  rail: ReactNode;
};

export function RightRailLayout({
  media,
  workspace,
  rail,
}: RightRailLayoutProps) {
  return (
    <main className="min-h-screen bg-[var(--afd-background)] text-[var(--afd-text-primary)]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[minmax(320px,42vw)_1fr_72px]">
        <section className="relative min-h-[42vh] overflow-hidden lg:min-h-screen">
          {media}
        </section>

        <section className="min-w-0 px-5 py-6 sm:px-8 lg:px-10">
          {workspace}
        </section>

        <aside className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black text-white lg:static lg:inset-auto lg:min-h-screen lg:border-l lg:border-t-0">
          {rail}
        </aside>
      </div>
    </main>
  );
}

