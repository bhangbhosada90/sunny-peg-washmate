import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { container, eyebrow, sectionTitle } from "./ui";

const steps = [
  {
    number: "01",
    title: "Set Up Your Business",
    text: "Create your business profile and configure your laundry services.",
  },
  {
    number: "02",
    title: "Manage Every Order",
    text: "Create orders, generate bills and manage your daily workflow.",
  },
  {
    number: "03",
    title: "Stay in Control",
    text: "Monitor revenue, customers and pickup-ready orders.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-card py-20 sm:py-28">
      <div className={container}>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className={eyebrow}>How it works</p>
          <h2 className={cn(sectionTitle, "mt-4")}>Simple operations. Smarter business.</h2>
        </Reveal>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {/* connector: vertical on mobile, horizontal on desktop */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 border-l border-dashed border-primary/40 md:bottom-auto md:left-[16.66%] md:right-[16.66%] md:top-6 md:border-l-0 md:border-t"
          />
          {steps.map((step, index) => (
            <li key={step.number}>
              <Reveal
                delay={index * 120}
                className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-5 md:block md:text-center"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full border border-primary/30 bg-secondary font-display text-sm font-extrabold text-secondary-foreground md:mx-auto">
                  {step.number}
                </span>
                <div className="min-w-0 md:mt-6">
                  <h3 className="font-display text-xl font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground md:mx-auto md:max-w-xs">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
