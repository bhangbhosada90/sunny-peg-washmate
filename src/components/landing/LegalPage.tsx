import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { container } from "./ui";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="on-dark flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className={cn(container, "max-w-3xl flex-1 py-16 sm:py-24")}>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to home
        </Link>
        <h1 className="mt-8 font-display text-4xl font-extrabold tracking-tight text-navy">
          {title}
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
