import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-primary text-primary-foreground",
        className,
      )}
    >
      <svg viewBox="0 0 32 32" className="size-full" aria-hidden="true">
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 13.5v-2a3 3 0 1 0-3-3" />
          <path d="M16 13.5 6.4 20.3a1.3 1.3 0 0 0 .8 2.4h17.6a1.3 1.3 0 0 0 .8-2.4L16 13.5Z" />
        </g>
      </svg>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-xl font-extrabold tracking-tight">
        Wash<span className="text-primary">Mate</span>
      </span>
    </span>
  );
}
