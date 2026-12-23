export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

const btnBase =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition duration-200 active:scale-[0.98] focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40";

export const btnPrimary = `${btnBase} bg-primary text-primary-foreground shadow-soft hover:bg-primary/90`;

export const btnSecondary = `${btnBase} border border-border bg-card text-foreground hover:border-foreground/40`;

export const eyebrow =
  "inline-flex rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground";

export const sectionTitle =
  "font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl";

export const sectionLead = "mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg";
