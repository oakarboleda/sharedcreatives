export function Laptop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 flex h-svh min-h-[560px] items-end justify-center pb-[4svh] [perspective:2400px]"
    >
      <div
        className="relative w-[min(92vw,54rem)] origin-bottom will-change-transform"
        style={{
          transform:
            "translate3d(0, calc((1 - var(--lift, 0)) * 42svh), 0) scale(calc(0.72 + var(--lift, 0) * 0.28))",
        }}
      >
        <div className="relative [transform-style:preserve-3d]">
          <div
            className="relative origin-bottom rounded-[1.1rem] border border-neutral-700 bg-neutral-900 shadow-2xl [transform-style:preserve-3d] will-change-transform"
            style={{
              transform: "rotateX(calc(78deg - var(--open, 0) * 86deg))",
            }}
          >
            <div className="overflow-hidden rounded-[1.1rem] bg-neutral-950 p-[0.55rem]">
              <div className="relative aspect-16/10 overflow-hidden rounded-[0.7rem] bg-neutral-900">
                <div
                  className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgb(187_237_128/0.22),transparent_42%),radial-gradient(circle_at_80%_100%,rgb(253_96_39/0.18),transparent_40%)]"
                  style={{ opacity: "calc(0.35 + var(--open, 0) * 0.65)" }}
                />
                <div
                  className="absolute inset-0 flex flex-col p-4 text-white sm:p-6"
                  style={{ opacity: "calc(var(--open, 0) * 0.98)" }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-heading text-sm tracking-tight sm:text-base">Shared Creatives</p>
                    <p className="font-mono text-[0.65rem] tracking-[0.14em] text-neutral-400 uppercase">
                      Studio desk
                    </p>
                  </div>

                  <div className="mt-4 grid flex-1 grid-cols-[1fr_0.9fr] gap-3 sm:mt-5 sm:gap-4">
                    <div className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md sm:p-4">
                      <p className="font-mono text-[0.65rem] tracking-[0.14em] text-cta uppercase">Active build</p>
                      <p className="font-heading text-lg leading-tight sm:text-2xl">Platform rebuild</p>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                        Architecture, design system, and migration plan for a production-ready release.
                      </p>
                      <div className="mt-auto flex gap-2 pt-3">
                        <span className="rounded-full bg-cta/15 px-2.5 py-1 font-mono text-[0.6rem] tracking-wide text-cta uppercase">
                          In review
                        </span>
                        <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[0.6rem] tracking-wide text-neutral-300 uppercase">
                          12 wks
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md sm:p-4">
                        <p className="font-mono text-[0.65rem] tracking-[0.14em] text-neutral-400 uppercase">
                          Roster
                        </p>
                        <p className="mt-2 font-heading text-base sm:text-xl">4 seniors</p>
                        <p className="mt-1 text-xs text-neutral-400">Eng · Design · Architecture</p>
                      </div>
                      <div className="flex-1 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md sm:p-4">
                        <p className="font-mono text-[0.65rem] tracking-[0.14em] text-neutral-400 uppercase">
                          Next milestone
                        </p>
                        <p className="mt-2 font-heading text-base sm:text-xl">Hardening pass</p>
                        <p className="mt-1 text-xs text-neutral-400">Security baseline + handoff</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-white/25" />
          </div>

          <div className="relative mx-auto mt-[-1px] w-[104%] -translate-x-[2%] [transform:translateZ(-1px)]">
            <div className="h-3 rounded-b-[1.2rem] bg-linear-to-b from-neutral-700 to-neutral-900" />
            <div className="mx-auto h-2 w-[28%] rounded-b-full bg-neutral-800" />
          </div>
        </div>
      </div>
    </div>
  )
}
