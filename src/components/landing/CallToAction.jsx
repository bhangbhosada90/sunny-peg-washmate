import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { btnPrimary, container } from "./ui";

export function CallToAction() {
  return (
    <section aria-labelledby="cta-heading" className="pb-10 sm:pb-14">
      <div className={container}>
        <Reveal className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground sm:px-12 sm:py-20">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 h-24 w-full text-primary-foreground"
          >
            <path
              d="M-20 10 Q500 130 1020 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="2 8"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
          <h2
            id="cta-heading"
            className="relative mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl"
          >
            Ready to simplify your laundry business?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            Bring your orders, customers and daily operations together with WashMate.
          </p>
          <Link
            to="/"
            hash="early-access"
            className={cn(
              btnPrimary,
              "relative mt-9 bg-dash-charcoal text-dash-card hover:bg-dash-deep",
            )}
          >
            Get Started
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
