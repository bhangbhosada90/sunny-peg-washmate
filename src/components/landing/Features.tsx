import {
  ClipboardList,
  ListChecks,
  ReceiptText,
  ShieldCheck,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { container, eyebrow, sectionLead, sectionTitle } from "./ui";

const features: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ClipboardList,
    title: "Order Management",
    text: "Manage orders from creation to pickup.",
  },
  { icon: ReceiptText, title: "Smart Billing", text: "Generate professional bills instantly." },
  {
    icon: TrendingUp,
    title: "Revenue Tracking",
    text: "Understand your business performance.",
  },
  {
    icon: Users,
    title: "Customer Management",
    text: "Maintain customer information and order history.",
  },
  {
    icon: ShieldCheck,
    title: "Employee Management",
    text: "Give your team controlled access.",
  },
  {
    icon: ListChecks,
    title: "Order Status Tracking",
    text: "Track pending, processing, ready and completed orders.",
  },
];

export function FeatureCard({ icon: Icon, title, text }: (typeof features)[number]) {
  return (
    <article className="group h-full rounded-2xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft">
      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <h3 className="mt-6 font-display text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{text}</p>
    </article>
  );
}

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className={container}>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className={eyebrow}>Features</p>
          <h2 className={cn(sectionTitle, "mt-4")}>Everything your laundry business needs.</h2>
          <p className={sectionLead}>
            One simple platform to keep your daily laundry operations organized.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={(index % 3) * 80}>
              <FeatureCard {...feature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
