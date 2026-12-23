import { BarChart3, ClipboardList, ReceiptText, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { container } from "./ui";

const values = [
  {
    icon: ClipboardList,
    title: "Organized Orders",
    text: "Every order in one place, from drop-off to pickup.",
  },
  {
    icon: ReceiptText,
    title: "Hassle-free Billing",
    text: "Clear, professional bills in a few taps.",
  },
  {
    icon: Users,
    title: "Employee Management",
    text: "Let your team work with the access they need.",
  },
  {
    icon: BarChart3,
    title: "Business Insights",
    text: "See how your shop is doing at a glance.",
  },
];

export function ValueStrip() {
  return (
    <section aria-label="Benefits" className="border-y border-border bg-card">
      <Reveal>
        <ul className={cn(container, "grid gap-x-8 gap-y-8 py-10 sm:grid-cols-2 lg:grid-cols-4")}>
          {values.map((value) => (
            <li key={value.title} className="flex items-start gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                <value.icon className="size-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-navy">{value.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
