import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { btnPrimary, container, eyebrow, sectionLead, sectionTitle } from "./ui";

const perks = [
  "Be among the first laundry businesses to try WashMate.",
  "Tell us how your shop works, so we build what you need.",
  "Sign-in for owners opens together with early access.",
];

export function EarlyAccess() {
  const [name, setName] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = data.get("name");
    setName(typeof value === "string" && value.trim() ? value.trim() : "there");
  }

  return (
    <section id="early-access" className="py-16 sm:py-24">
      <div className={cn(container, "grid items-start gap-12 lg:grid-cols-2 lg:gap-16")}>
        <Reveal>
          <p className={eyebrow}>Early access</p>
          <h2 className={cn(sectionTitle, "mt-4")}>WashMate is opening soon.</h2>
          <p className={sectionLead}>
            Owner accounts are not open yet. Leave your details and tell us a little about your
            laundry business.
          </p>
          <ul className="mt-8 space-y-4">
            {perks.map((perk) => (
              <li key={perk} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <Check className="size-3.5" strokeWidth={2.5} />
                </span>
                <span className="text-[15px] leading-relaxed text-foreground">{perk}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
            {name ? (
              <div role="status" className="py-10 text-center">
                <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <Check className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-navy">
                  Thank you, {name}.
                </h3>
                <p className="mt-2 text-[15px] text-muted-foreground">
                  Your interest in WashMate early access is noted.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <h3 className="font-display text-xl font-bold text-navy">Request early access</h3>
                <div className="space-y-2">
                  <Label htmlFor="ea-name">Your name</Label>
                  <Input id="ea-name" name="name" required maxLength={80} className="h-11" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ea-business">Business name</Label>
                  <Input
                    id="ea-business"
                    name="business"
                    required
                    maxLength={120}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ea-email">Email</Label>
                  <Input
                    id="ea-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    className="h-11"
                  />
                </div>
                <button type="submit" className={cn(btnPrimary, "w-full")}>
                  Request early access
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
