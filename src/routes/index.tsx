import { createFileRoute } from "@tanstack/react-router";
import { CallToAction } from "@/components/landing/CallToAction";
import { DashboardPreview } from "@/components/landing/DashboardPreview";
import { EarlyAccess } from "@/components/landing/EarlyAccess";
import { Features } from "@/components/landing/Features";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Navbar } from "@/components/landing/Navbar";
import { ValueStrip } from "@/components/landing/ValueStrip";

const title = "WashMate — Your Laundry Business, Simplified";
const description =
  "Manage laundry orders, billing, customers and staff from one simple dashboard. WashMate keeps your laundry business organized from first order to final pickup.";

// No og:image here, so hosting can supply the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="on-dark min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <div className="on-light mx-2 overflow-hidden rounded-[28px] bg-background sm:mx-3 sm:rounded-[40px]">
          <ValueStrip />
          <Features />
          <HowItWorks />
          <DashboardPreview />
          <CallToAction />
          <EarlyAccess />
        </div>
      </main>
      <Footer />
    </div>
  );
}
