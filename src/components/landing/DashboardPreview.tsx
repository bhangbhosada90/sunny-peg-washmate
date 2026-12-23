import {
  Bell,
  ClipboardList,
  LayoutDashboard,
  ReceiptText,
  Search,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";
import { Reveal } from "./Reveal";
import { container, eyebrow, sectionLead, sectionTitle } from "./ui";

const stats = [
  { label: "Total Orders", value: "128", note: "This month", trend: "+12%" },
  { label: "Pending", value: "24", note: "To be processed", trend: null },
  { label: "Ready for Pickup", value: "18", note: "Waiting for customers", trend: null },
  { label: "Revenue", value: "₹32,450", note: "This month", trend: "+8%" },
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
  Ready: "bg-lime text-dash-ink",
  Processing: "bg-lavender-soft text-dash-ink",
  Pending: "bg-dash-surface text-dash-muted",
  Completed: "bg-dash-charcoal text-dash-card",
};

const menu = [
  { icon: LayoutDashboard, label: "Dashboard", active: true, badge: "3" },
  { icon: ClipboardList, label: "Orders", active: false, badge: "5" },
  { icon: ReceiptText, label: "Billing", active: false, badge: null },
  { icon: Users, label: "Customers", active: false, badge: null },
  { icon: TrendingUp, label: "Reports", active: false, badge: null },
  { icon: Settings, label: "Settings", active: false, badge: null },
];

// Two bars per day, as a percentage of the chart height.
const week = [
  { day: "Mon", a: 52, b: 34 },
  { day: "Tue", a: 64, b: 40 },
  { day: "Wed", a: 44, b: 56 },
  { day: "Thu", a: 70, b: 48 },
  { day: "Fri", a: 58, b: 62 },
  { day: "Sat", a: 96, b: 72 },
  { day: "Sun", a: 40, b: 30 },
];
const TODAY = "Sat";

function RevenuePanel() {
  return (
    <div className="rounded-2xl bg-dash-charcoal p-4 text-dash-card sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">Revenue this week</p>
        <span className="rounded-full bg-dash-card/10 px-3 py-1 text-[11px] font-semibold">
          Weekly
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
        <div className="flex items-center gap-2.5">
          <span className="h-8 w-1.5 rounded-full bg-lime" />
          <div>
            <p className="text-xl font-bold leading-none">₹5,120</p>
            <p className="mt-1 text-[11px] text-dash-card/60">Wash &amp; Fold</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="h-8 w-1.5 rounded-full bg-lavender" />
          <div>
            <p className="text-xl font-bold leading-none">₹3,120</p>
            <p className="mt-1 text-[11px] text-dash-card/60">Dry Clean</p>
          </div>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-7 gap-2 sm:gap-3" aria-hidden="true">
        {week.map((d) => {
          const on = d.day === TODAY;
          return (
            <div key={d.day} className="min-w-0">
              <div className="flex h-28 items-end justify-center gap-1">
                <span
                  className={cn("w-full max-w-4 rounded-full", on ? "bg-lime" : "bg-dash-card/12")}
                  style={{ height: `${d.a}%` }}
                />
                <span
                  className={cn(
                    "w-full max-w-4 rounded-full",
                    on ? "bg-lavender" : "bg-dash-card/8",
                  )}
                  style={{ height: `${d.b}%` }}
                />
              </div>
              <p
                className={cn(
                  "mt-2 text-center text-[11px]",
                  on ? "font-semibold text-dash-card" : "text-dash-card/55",
                )}
              >
                {d.day}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DashboardMock() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-border bg-dash-deep p-2 font-display text-dash-ink shadow-lift sm:p-2.5">
      <div className="grid md:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="hidden flex-col px-3 py-5 md:flex">
          <div className="flex items-center gap-2 px-2 text-dash-card">
            <LogoMark className="size-7 rounded-lg bg-lime text-dash-ink" />
            <span className="text-base font-extrabold">WashMate</span>
          </div>
          <ul className="mt-7 space-y-1">
            {menu.map((item) => (
              <li
                key={item.label}
                className={cn(
                  "flex items-center gap-2.5 rounded-full px-3.5 py-2.5 text-[13px] font-semibold",
                  item.active ? "bg-dash-card text-dash-ink" : "text-dash-card/85",
                )}
              >
                <item.icon className="size-4 shrink-0" strokeWidth={1.75} />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-[10px] font-bold text-dash-ink">
                    {item.badge}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center gap-2.5 px-2 pt-8 text-dash-card">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lavender text-xs font-bold text-dash-ink">
              M
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold">Meera Nair</p>
              <p className="truncate text-[11px] text-dash-card/60">Owner</p>
            </div>
          </div>
        </aside>

        <div className="min-w-0 rounded-[22px] bg-dash-bg p-4 sm:p-6">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <LogoMark className="size-9 rounded-full bg-dash-charcoal text-lime md:hidden" />
              <span className="hidden size-9 shrink-0 items-center justify-center rounded-full bg-lavender text-sm font-bold md:flex">
                M
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">Fresh Fold Laundry</p>
                <p className="truncate text-[11px] text-dash-muted">Good morning, Meera</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden h-10 w-44 items-center gap-2 rounded-full bg-dash-card px-4 text-xs text-dash-muted lg:flex">
                <Search className="size-4" strokeWidth={1.75} />
                Search…
              </span>
              <span className="relative flex size-10 items-center justify-center rounded-full bg-dash-card">
                <Bell className="size-4" strokeWidth={1.75} />
                <span className="absolute right-2 top-2 size-2 rounded-full bg-lime ring-2 ring-dash-card" />
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
            <div className="min-w-0">
              <p className="text-3xl font-bold tracking-tight sm:text-4xl">Overview</p>
              <p className="mt-1 truncate text-xs text-dash-muted">
                Here is how your laundry is doing today.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-lime px-4 py-2.5 text-xs font-bold text-dash-ink">
              + New Order
            </span>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="min-w-0 rounded-2xl bg-dash-card p-3.5 sm:p-4">
                <dt className="truncate text-xs font-semibold text-dash-muted">{stat.label}</dt>
                <dd className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-2xl font-bold tracking-tight sm:text-[28px]">
                    {stat.value}
                  </span>
                  {stat.trend && (
                    <span className="rounded-full bg-lime px-2 py-0.5 text-[10px] font-bold">
                      {stat.trend}
                    </span>
                  )}
                </dd>
                <p className="mt-1 truncate text-[11px] text-dash-muted">{stat.note}</p>
              </div>
            ))}
          </dl>

          <div className="mt-3 grid items-start gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <RevenuePanel />

            <div className="rounded-2xl bg-dash-card p-4 sm:p-5">
              <p className="text-sm font-semibold">Recent orders</p>
              <ul className="mt-2 divide-y divide-dash-border">
                {orders.map((order) => (
                  <li
                    key={order.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold">
                        {order.name}
                        <span className="ml-2 font-medium text-dash-muted">{order.id}</span>
                      </p>
                      <p className="truncate text-xs text-dash-muted">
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

      <ul className="grid grid-cols-4 gap-1 px-1 pb-1 pt-2 md:hidden">
        {menu.slice(0, 4).map((item) => (
          <li
            key={item.label}
            className={cn(
              "flex min-w-0 flex-col items-center gap-1 rounded-2xl py-2 text-[10px] font-semibold",
              item.active ? "bg-dash-card text-dash-ink" : "text-dash-card/75",
            )}
          >
            <item.icon className="size-4" strokeWidth={1.75} />
            <span className="max-w-full truncate">{item.label}</span>
          </li>
        ))}
      </ul>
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
