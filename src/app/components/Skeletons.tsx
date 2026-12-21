import { cn } from './ui/utils';

/* ── Base primitives ───────────────────────────────────────────────────── */

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('skeleton-shimmer rounded-lg bg-[#1A120F]', className)}
    />
  );
}

function PageSkeleton({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading page"
      className="min-h-screen bg-[#0A0806]"
    >
      <span className="sr-only">Loading…</span>
      {children}
    </div>
  );
}

/* ── Cards ─────────────────────────────────────────────────────────────── */

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#C4A57B]/15 bg-gradient-to-b from-[#1E1410] to-[#0A0806]">
      <div className="skeleton-shimmer aspect-[4/3] w-full bg-[#1A120F]" />
      <div className="flex flex-1 flex-col p-6">
        <Skeleton className="mb-3 h-6 w-3/4" />
        <Skeleton className="mb-2 h-3.5 w-full" />
        <Skeleton className="mb-5 h-3.5 w-5/6" />
        <div className="mb-3 flex h-7 items-center gap-2">
          <Skeleton className="size-2 rounded-full" />
          <Skeleton className="h-3.5 w-24" />
        </div>
        <div className="mb-5 flex min-h-[28px] flex-wrap gap-2">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-14 rounded-full" />
        </div>
        <Skeleton className="mt-auto h-12 w-full rounded-xl" />
      </div>
    </div>
  );
}

export function DoorCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#C4A57B]/15 bg-gradient-to-b from-[#1E1410] to-[#0A0806]">
      <div className="skeleton-shimmer aspect-[3/4] w-full bg-[#1A120F]" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Skeleton className="h-5 w-1/2" />
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <Skeleton className="mt-auto h-12 w-full rounded-xl" />
      </div>
    </div>
  );
}

/* ── Shared hero pieces ────────────────────────────────────────────────── */

function BackLinkSkeleton() {
  return <Skeleton className="mb-10 h-4 w-32" />;
}

function ProductHeroSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={cn(
        'px-6 lg:px-12',
        compact
          ? 'bg-gradient-to-b from-[#1A120F] to-[#0A0806] py-20'
          : 'relative overflow-hidden bg-gradient-to-b from-[#1A120F] to-[#0A0806] py-28',
      )}
    >
      <div className="mx-auto max-w-7xl">
        <BackLinkSkeleton />
        <div className="flex items-start gap-6">
          <Skeleton className="size-16 shrink-0 rounded-2xl" />
          <div className="w-full max-w-2xl">
            <Skeleton className="mb-3 h-3.5 w-28" />
            <Skeleton className="mb-4 h-10 w-2/3 lg:h-12" />
            <Skeleton className="mb-2 h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaBlockSkeleton() {
  return (
    <section className="px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-3xl border border-[#C4A57B]/10 bg-gradient-to-br from-[#2D1F1A]/60 to-[#3E2723]/60 p-12">
        <div className="mx-auto flex max-w-md flex-col items-center gap-4">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="mt-2 h-14 w-52 rounded-full" />
        </div>
      </div>
    </section>
  );
}

/* ── Page skeletons ────────────────────────────────────────────────────── */

/** Flooring / product catalog pages (hero + filter bar + product grid + CTA). */
export function CatalogPageSkeleton() {
  return (
    <PageSkeleton>
      <ProductHeroSkeleton compact />

      {/* Filter bar */}
      <div className="border-b border-[#C4A57B]/10 bg-[#0A0806]/95 px-6 py-4 lg:px-12">
        <div className="mx-auto flex max-w-7xl items-center gap-3">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-9 w-16 rounded-full" />
          <Skeleton className="h-9 w-24 rounded-full" />
          <Skeleton className="h-9 w-28 rounded-full" />
          <Skeleton className="h-9 w-24 rounded-full" />
          <Skeleton className="ml-auto hidden h-4 w-20 sm:block" />
        </div>
      </div>

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </section>

      <CtaBlockSkeleton />
    </PageSkeleton>
  );
}

/** Door collection pages (hero + door grid + CTA). */
export function DoorPageSkeleton() {
  return (
    <PageSkeleton>
      <ProductHeroSkeleton compact />

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <DoorCardSkeleton key={i} />
          ))}
        </div>
      </section>

      <CtaBlockSkeleton />
    </PageSkeleton>
  );
}

/** Doors overview page (hero + 6 category cards). */
export function ListingPageSkeleton() {
  return (
    <PageSkeleton>
      <ProductHeroSkeleton compact />

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-3xl border border-[#C4A57B]/15 bg-gradient-to-br from-[#2D1F1A] to-[#1A120F] p-8"
            >
              <Skeleton className="mb-6 size-14 rounded-2xl" />
              <Skeleton className="mb-3 h-3 w-20" />
              <Skeleton className="mb-3 h-7 w-2/3" />
              <Skeleton className="mb-2 h-3.5 w-full" />
              <Skeleton className="mb-6 h-3.5 w-5/6" />
              <div className="mb-6 flex flex-wrap gap-2">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
              <Skeleton className="h-4 w-32" />
            </div>
          ))}
        </div>
      </section>
    </PageSkeleton>
  );
}

/** Generic product landing page (split hero + features + details + CTA). */
export function ProductPageSkeleton() {
  return (
    <PageSkeleton>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#1A120F] to-[#0A0806] px-6 py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <BackLinkSkeleton />
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-6 flex items-start gap-5">
                <Skeleton className="size-16 shrink-0 rounded-2xl" />
                <div className="w-full">
                  <Skeleton className="mb-3 h-3.5 w-28" />
                  <Skeleton className="h-12 w-4/5 lg:h-14" />
                </div>
              </div>
              <Skeleton className="mb-3 h-4 w-full" />
              <Skeleton className="mb-3 h-4 w-11/12" />
              <Skeleton className="mb-10 h-4 w-3/4" />
              <Skeleton className="h-14 w-48 rounded-full" />
            </div>
            <Skeleton className="h-[420px] w-full rounded-3xl" />
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <Skeleton className="mb-8 h-8 w-1/2" />
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="size-2 rounded-full" />
                  <Skeleton className="h-5 w-2/3" />
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-[#C4A57B]/10 bg-gradient-to-br from-[#2D1F1A]/60 to-[#1A120F]/60 p-10">
            <Skeleton className="mb-6 h-8 w-1/2" />
            <Skeleton className="mb-3 h-4 w-full" />
            <Skeleton className="mb-3 h-4 w-full" />
            <Skeleton className="mb-3 h-4 w-11/12" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </section>

      <CtaBlockSkeleton />
    </PageSkeleton>
  );
}

/** Gallery-based product pages (furniture, lumber & veneer, smart solutions). */
export function GalleryPageSkeleton() {
  return (
    <PageSkeleton>
      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <BackLinkSkeleton />
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="mb-6 flex items-start gap-5">
                <Skeleton className="size-14 shrink-0 rounded-2xl" />
                <div className="w-full">
                  <Skeleton className="mb-3 h-3.5 w-28" />
                  <Skeleton className="h-12 w-5/6 lg:h-14" />
                </div>
              </div>
              <Skeleton className="mb-3 h-4 w-full" />
              <Skeleton className="mb-3 h-4 w-11/12" />
              <Skeleton className="mb-8 h-4 w-3/4" />
              <Skeleton className="h-14 w-48 rounded-full" />
            </div>

            <div className="grid h-[440px] grid-cols-2 gap-3">
              <Skeleton className="row-span-2 rounded-2xl" />
              <Skeleton className="rounded-2xl" />
              <Skeleton className="rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-4 lg:px-12">
        <div className="mx-auto grid h-64 max-w-7xl grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="rounded-xl" />
          ))}
        </div>
      </section>

      <section className="bg-[#1A120F] px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <Skeleton className="mx-auto mb-12 h-8 w-64" />
          <div className="grid gap-8 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-[#C4A57B]/15 bg-[#2D1F1A] p-8">
                <Skeleton className="mb-5 size-12 rounded-xl" />
                <Skeleton className="mb-3 h-6 w-1/2" />
                <Skeleton className="mb-2 h-3.5 w-full" />
                <Skeleton className="h-3.5 w-5/6" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBlockSkeleton />
    </PageSkeleton>
  );
}

/** Contact page (header + info cards + form). */
export function ContactPageSkeleton() {
  return (
    <div className="pt-8">
      <PageSkeleton>
        <section className="bg-gradient-to-b from-[#0A0806] to-[#1A120F] px-6 py-32 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-20 flex max-w-3xl flex-col items-center gap-4 text-center">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-12 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>

            <div className="grid gap-12 lg:grid-cols-5">
              <div className="space-y-6 lg:col-span-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-5 rounded-2xl border border-[#C4A57B]/15 bg-[#1A120F] p-6"
                  >
                    <Skeleton className="size-14 shrink-0 rounded-xl" />
                    <div className="w-full">
                      <Skeleton className="mb-3 h-3.5 w-16" />
                      <Skeleton className="h-6 w-2/3" />
                    </div>
                  </div>
                ))}
                <Skeleton className="mx-auto size-[300px] rounded-full" />
              </div>

              <div className="rounded-3xl border border-[#C4A57B]/15 bg-[#1A120F] p-10 md:p-12 lg:col-span-3">
                <Skeleton className="mb-8 h-8 w-1/2" />
                <div className="mb-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <Skeleton className="mb-2 h-3.5 w-20" />
                    <Skeleton className="h-13 w-full rounded-xl" />
                  </div>
                  <div>
                    <Skeleton className="mb-2 h-3.5 w-20" />
                    <Skeleton className="h-13 w-full rounded-xl" />
                  </div>
                </div>
                <Skeleton className="mb-2 h-3.5 w-24" />
                <Skeleton className="mb-6 h-13 w-full rounded-xl" />
                <Skeleton className="mb-2 h-3.5 w-24" />
                <Skeleton className="mb-6 h-28 w-full rounded-xl" />
                <Skeleton className="h-14 w-full rounded-xl" />
              </div>
            </div>
          </div>
        </section>
      </PageSkeleton>
    </div>
  );
}
