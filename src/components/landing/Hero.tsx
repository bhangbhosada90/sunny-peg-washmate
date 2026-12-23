import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Clothesline } from "./Clothesline";
import { btnPrimary, btnSecondary, container, eyebrow } from "./ui";

export function Hero() {
  return (
    <section id="home" className="overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16">
      <div
        className={cn(
          container,
          "grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14",
        )}
      >
        <div>
          <p className={eyebrow}>Smarter laundry management</p>
          <h1 className="mt-5 font-display text-[2.5rem] font-extrabold leading-[1.08] tracking-tight text-navy text-balance sm:text-5xl lg:text-[3.5rem]">
            Your Laundry Business, <span className="bg-linear-to-t from-primary from-40% to-transparent to-40% box-decoration-clone px-1">Under One Roof.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            From the first customer order to the final pickup, manage your entire laundry business
            effortlessly with WashMate.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/" hash="early-access" className={btnPrimary}>
              Get Started
              <ArrowRight className="size-4" />
            </Link>
            <Link to="/" hash="features" className={btnSecondary}>
              Explore Features
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Less paperwork. Better organization. Happier customers.
          </p>
        </div>

        <Clothesline />
      </div>
    </section>
  );
}
