import {
  ClipboardList,
  LayoutDashboard,
  ReceiptText,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";
import { Reveal } from "./Reveal";
import { container, eyebrow, sectionLead, sectionTitle } from "./ui";

const stats = [
  { label: "Total Orders", value: "128", note: "This month" },
  { label: "Pending", value: "24", note: "To be processed" },
  { label: "Ready for Pickup", value: "18", note: "Waiting for customers" },
  { label: "Revenue", value: "₹32,450", note: "This month" },
];

const orders = [
  { id: "#WM1024", name: "Priya Sharma", service: "Wash & Fold", amount: "₹450", status: "Ready" },
  {
    id: "#WM1023",
    name: "Rahul Mehta",
    service: "Dry Clean",
    amount: "₹820",
    status: "Processing",
  },
  { id: "#WM1022", name: "Anita Desai", service: "Wash & Iron", amount: "₹360", status: "Pending" },
  {
    id: "#WM1021",
    name: "Vikram Rao",
    service: "Dry Clean",
    amount: "₹1,150",
    status: "Completed",
  },
];

const statusStyle: Record<string, string> = {
  Ready: "bg-secondary text-secondary-foreground",
  Processing: "bg-navy/10 text-navy",
  Pending: "bg-muted text-muted-foreground",
  Completed: "bg-primary text-primary-foreground",
};

const menu = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: ClipboardList, label: "Orders", active: false },
  { icon: ReceiptText, label: "Billing", active: false },
  { icon: Users, label: "Customers", active: false },
  { icon: TrendingUp, label: "Reports", active: false },
  { icon: Settings, label: "Settings", active: false },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const LINE = "M0 96 C30 90 40 70 66 72 S110 100 133 84 S180 40 200 46 S245 74 266 60 S315 18 333 24 S380 44 400 30";

function RevenueChart() {
  return (
    <div className="text-primary">
      <svg viewBox="0 0 400 130" className="block h-auto w-full" aria-hidden="true">
        <defs>
          <linearGradient id="wm-chart" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 62, 94].map((y) => (
          <line key={y} x1={0} x2={400} y1={y} y2={y} className="stroke-border" strokeDasharray="3 5" />
        ))}
        <path d={`${LINE} L400 130 L0 130 Z`} fill="url(#wm-chart)" />
        <path d={LINE} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
        <circle cx={333} cy={24} r={4.5} className="fill-card" stroke="currentColor" strokeWidth={2.5} />
      </svg>
      <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
        {days.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
    </div>
  );
}

function DashboardMock() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
      <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-3">
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="ml-3 truncate rounded-md bg-card px-3 py-1 text-[11px] text-muted-foreground">
          app.washmate.in/dashboard
        </span>
      </div>

      <div className="grid md:grid-cols-[190px_minmax(0,1fr)]">
        <aside className="hidden border-r border-border p-4 md:block">
          <div className="flex items-center gap-2 px-2 text-navy">
            <LogoMark className="size-7 rounded-lg" />
            <span className="font-display text-sm font-extrabold">WashMate</span>
          </div>
          <ul className="mt-6 space-y-1">
            {menu.map((item) => (
              <li
                key={item.label}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium",
                  item.active
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground",
                )}
              >
                <item.icon className="size-4" strokeWidth={1.75} />
                {item.label}
              </li>
            ))}
          </ul>
        </aside>

        <div className="min-w-0 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-display text-lg font-bold text-navy">Good morning, Meera</p>
              <p className="truncate text-xs text-muted-foreground">
                Here is how Fresh Fold Laundry is doing today.
              </p>
            </div>
            <span className="hidden shrink-0 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground sm:inline-block">
              + New Order
            </span>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border p-3.5 sm:p-4">
                <dt className="text-xs font-medium text-muted-foreground">{stat.label}</dt>
                <dd className="mt-1.5 font-display text-xl font-extrabold text-navy sm:text-2xl">
                  {stat.value}
                </dd>
                <p className="mt-1 text-[11px] text-muted-foreground">{stat.note}</p>
              </div>
            ))}
          </dl>

          <div className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className="rounded-xl border border-border p-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-semibold text-navy">Revenue this week</p>
                <p className="text-xs font-semibold text-primary">₹8,240</p>
              </div>
              <div className="mt-4">
                <RevenueChart />
              </div>
            </div>

            <div className="rounded-xl border border-border p-4">
              <p className="text-sm font-semibold text-navy">Recent orders</p>
              <ul className="mt-2 divide-y divide-border">
                {orders.map((order) => (
                  <li
                    key={order.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-navy">
                        {order.name}
                        <span className="ml-2 font-normal text-muted-foreground">{order.id}</span>
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {order.service} · {order.amount}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                        statusStyle[order.status],
                      )}
                    >
                      {order.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardPreview() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className={container}>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className={eyebrow}>Product preview</p>
          <h2 className={cn(sectionTitle, "mt-4")}>
            Your entire business. One organized dashboard.
          </h2>
          <p className={sectionLead}>
            WashMate is being built for laundry owners who want their day in one clear view: what
            came in, what is ready and what was earned.
          </p>
        </Reveal>
        <Reveal className="mt-14">
          <DashboardMock />
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Product preview with sample data.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
