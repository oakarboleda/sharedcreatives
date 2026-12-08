export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="bg-cta size-6 shrink-0 rounded-full" aria-hidden="true" />
      <span className="font-heading text-lg leading-none font-semibold tracking-tight text-neutral-50 max-[1100px]:hidden max-[850px]:inline">
        Shared Creatives
      </span>
    </span>
  )
}
