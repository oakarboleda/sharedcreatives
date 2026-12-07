export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className="shrink-0"
      >
        <rect width="36" height="36" className="fill-cta" />
        <path
          d="M11 25V11h6.1c3.1 0 5 1.6 5 4.1 0 1.7-.9 3-2.5 3.6L23.5 25h-3.7l-3.4-5.7H14.2V25H11Zm3.2-8.6h2.6c1.4 0 2.2-.7 2.2-1.7s-.8-1.7-2.2-1.7h-2.6v3.4Z"
          className="fill-neutral-950"
        />
        <path d="M22 25V19.2L25.8 11H29l-4.2 8.3V25H22Z" className="fill-neutral-950" />
      </svg>
      <span className="font-heading text-sm tracking-tight text-white sm:text-base">
        Shared Creatives
      </span>
    </span>
  )
}
