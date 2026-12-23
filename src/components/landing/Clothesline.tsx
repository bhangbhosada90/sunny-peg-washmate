import { CheckCircle2, IndianRupee, PackagePlus, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* The rope is one quadratic curve; garments are placed on it by their x position. */
const ROPE = { x0: -10, x1: 730, y: 110, sag: 100 };
const ROPE_PATH = `M${ROPE.x0} ${ROPE.y} Q360 ${ROPE.y + ROPE.sag} ${ROPE.x1} ${ROPE.y}`;

function ropeAt(x: number) {
  const span = ROPE.x1 - ROPE.x0;
  const t = (x - ROPE.x0) / span;
  const y = ROPE.y + 2 * t * (1 - t) * ROPE.sag;
  const slope = (2 * ROPE.sag * (1 - 2 * t)) / span;
  return {
    y: Math.round(y * 10) / 10,
    angle: Math.round(((Math.atan(slope) * 180) / Math.PI) * 10) / 10,
  };
}

function Hang({ x, delay, children }: { x: number; delay: number; children: ReactNode }) {
  const { y, angle } = ropeAt(x);
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <g className="garment-sway" style={{ animationDelay: `${delay}s` }}>
        {children}
      </g>
    </g>
  );
}

function Peg({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={-4.5} y={-15} width={9} height={31} rx={3} fill="url(#wm-peg)" />
      <rect x={-4.5} y={-3} width={9} height={3.5} fill="#B4781A" opacity={0.6} />
      <rect x={-2.4} y={-13} width={1.5} height={8} rx={0.75} fill="#fff" opacity={0.5} />
      <line x1={0} y1={5} x2={0} y2={15} stroke="#B4781A" strokeWidth={0.8} opacity={0.55} />
    </g>
  );
}

function WhiteShirt() {
  return (
    <>
      <g filter="url(#wm-shadow)">
        <path
          d="M-17 -5 L-45 4 L-68 40 L-49 52 L-39 38 L-41 134 Q0 143 41 134 L39 38 L49 52 L68 40 L45 4 L17 -5 Q0 9 -17 -5 Z"
          fill="url(#wm-white)"
          stroke="#D5DEE8"
          strokeLinejoin="round"
        />
      </g>
      <path d="M-68 40 L-49 52 L-51 46 L-65 37 Z" fill="#E3EAF1" />
      <path d="M68 40 L49 52 L51 46 L65 37 Z" fill="#E3EAF1" />
      <g fill="none" stroke="#CFD9E3" strokeLinecap="round">
        <path d="M0 8 L0 138" />
        <path d="M-45 4 L-39 38" opacity={0.7} />
        <path d="M45 4 L39 38" opacity={0.7} />
        <path d="M-27 62 Q-21 98 -29 133" opacity={0.6} />
        <path d="M25 54 Q31 94 23 135" opacity={0.6} />
        <rect x={13} y={40} width={17} height={19} rx={2} opacity={0.8} />
      </g>
      <path d="M-17 -5 Q-9 5 0 7 L-9 19 L-23 4 Z" fill="#fff" stroke="#CBD5E1" strokeLinejoin="round" />
      <path d="M17 -5 Q9 5 0 7 L9 19 L23 4 Z" fill="#fff" stroke="#CBD5E1" strokeLinejoin="round" />
      {[30, 54, 78, 102, 126].map((cy) => (
        <circle key={cy} cx={0} cy={cy} r={1.9} fill="#C3CFDB" />
      ))}
      <Peg x={-33} />
      <Peg x={33} />
    </>
  );
}

function BlueShirt() {
  return (
    <>
      <g filter="url(#wm-shadow)">
        <path
          d="M-17 -5 L-46 4 L-72 104 L-55 109 L-40 44 L-42 140 Q0 149 42 140 L40 44 L55 109 L72 104 L46 4 L17 -5 Q0 9 -17 -5 Z"
          fill="url(#wm-blue)"
          stroke="#8FBCE0"
          strokeLinejoin="round"
        />
      </g>
      <path d="M-72 104 L-55 109 L-57 100 L-70 96 Z" fill="#9CC6E8" />
      <path d="M72 104 L55 109 L57 100 L70 96 Z" fill="#9CC6E8" />
      <g fill="none" stroke="#8FBCE0" strokeLinecap="round">
        <path d="M0 8 L0 144" />
        <path d="M-46 4 L-40 44" opacity={0.7} />
        <path d="M46 4 L40 44" opacity={0.7} />
        <path d="M-58 50 Q-56 76 -64 100" opacity={0.55} />
        <path d="M58 50 Q56 76 64 100" opacity={0.55} />
        <path d="M-26 70 Q-20 104 -28 140" opacity={0.55} />
        <path d="M27 60 Q33 100 25 141" opacity={0.55} />
        <path d="M-32 38 L-12 38 L-12 58 Q-22 63 -32 58 Z" opacity={0.75} />
      </g>
      <path d="M-17 -5 Q-9 5 0 7 L-9 20 L-24 4 Z" fill="#DCECFA" stroke="#8FBCE0" strokeLinejoin="round" />
      <path d="M17 -5 Q9 5 0 7 L9 20 L24 4 Z" fill="#DCECFA" stroke="#8FBCE0" strokeLinejoin="round" />
      {[32, 58, 84, 110, 134].map((cy) => (
        <circle key={cy} cx={0} cy={cy} r={1.9} fill="#F4F9FD" stroke="#8FBCE0" strokeWidth={0.6} />
      ))}
      <Peg x={-34} />
      <Peg x={34} />
    </>
  );
}

function Towel() {
  return (
    <>
      <rect x={-35} y={0} width={78} height={118} rx={4} fill="#D8C6A3" />
      <g filter="url(#wm-shadow)">
        <rect x={-40} y={-5} width={80} height={162} rx={5} fill="url(#wm-towel)" stroke="#D3C09B" />
      </g>
      <rect x={-40} y={-5} width={80} height={9} rx={4.5} fill="#fff" opacity={0.4} />
      <rect x={-40} y={116} width={80} height={7} fill="#9C8CE8" opacity={0.5} />
      <rect x={-40} y={128} width={80} height={3} fill="#9C8CE8" opacity={0.32} />
      <g fill="none" stroke="#CDB98F" strokeLinecap="round" opacity={0.6}>
        <path d="M-18 8 Q-13 60 -20 110" />
        <path d="M16 8 Q22 64 14 110" />
      </g>
      <g stroke="#D3C09B" strokeLinecap="round" strokeWidth={1.4}>
        {Array.from({ length: 15 }, (_, i) => -35 + i * 5).map((fx) => (
          <line key={fx} x1={fx} y1={157} x2={fx} y2={164} />
        ))}
      </g>
      <Peg x={-26} />
      <Peg x={26} />
    </>
  );
}

function Trousers() {
  return (
    <>
      <g filter="url(#wm-shadow)">
        <path
          d="M-37 8 L-42 172 L-9 174 L-1 54 L1 54 L9 174 L42 172 L37 8 Z"
          fill="url(#wm-denim)"
          strokeLinejoin="round"
        />
        <rect x={-37} y={-5} width={74} height={14} rx={2.5} fill="#234568" />
      </g>
      <g fill="#1C3A59">
        <rect x={-27} y={-6} width={4.5} height={16} rx={1} />
        <rect x={-2.25} y={-6} width={4.5} height={16} rx={1} />
        <rect x={22.5} y={-6} width={4.5} height={16} rx={1} />
      </g>
      <g fill="none" stroke="#1C3A59" strokeLinecap="round" opacity={0.65}>
        <path d="M0 9 Q5 32 0 54" />
        <path d="M-37 14 Q-23 17 -19 32" />
        <path d="M37 14 Q23 17 19 32" />
        <path d="M-22 12 L-26 172" />
        <path d="M22 12 L26 172" />
        <path d="M-42 164 L-9 166" />
        <path d="M42 164 L9 166" />
      </g>
      <path d="M-34 14 L-37 168" stroke="#5B86AE" strokeWidth={1.2} opacity={0.5} />
      <circle cx={8} cy={2} r={2.1} fill="#C8D5E2" />
      <Peg x={-28} />
      <Peg x={28} />
    </>
  );
}

function Dress() {
  return (
    <>
      <g filter="url(#wm-shadow)">
        <path
          d="M-15 -5 L-31 0 Q-27 22 -23 38 Q-22 50 -27 58 L-54 142 Q0 156 54 142 L27 58 Q22 50 23 38 Q27 22 31 0 L15 -5 Q0 12 -15 -5 Z"
          fill="url(#wm-blush)"
          stroke="#E9A9B7"
          strokeLinejoin="round"
        />
      </g>
      <path d="M-26 53 Q0 59 26 53 L27.5 60 Q0 67 -27.5 60 Z" fill="#EDA2B2" />
      <g fill="none" stroke="#E9A9B7" strokeLinecap="round" opacity={0.75}>
        <path d="M-14 64 L-28 146" />
        <path d="M-1 66 L-2 150" />
        <path d="M13 64 L27 146" />
        <path d="M-36 90 L-44 144" opacity={0.6} />
        <path d="M36 90 L44 144" opacity={0.6} />
        <path d="M-15 -5 Q0 12 15 -5" strokeWidth={2.2} stroke="#F9E1E6" opacity={1} />
      </g>
      <Peg x={-23} />
      <Peg x={23} />
    </>
  );
}

function Illustration() {
  return (
    <svg
      viewBox="0 0 720 480"
      className="block h-auto w-full"
      role="img"
      aria-label="Freshly washed clothes hanging on a clothesline: a white shirt, a beige towel, a blue shirt, a pair of trousers and a pink dress"
    >
      <defs>
        <filter id="wm-shadow" x="-30%" y="-20%" width="160%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#171717" floodOpacity="0.16" />
        </filter>
        <filter id="wm-cloud" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <linearGradient id="wm-white" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#E9EEF4" />
          <stop offset="0.28" stopColor="#FFFFFF" />
          <stop offset="0.72" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E2E9F0" />
        </linearGradient>
        <linearGradient id="wm-blue" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#A5CBEA" />
          <stop offset="0.35" stopColor="#CFE4F6" />
          <stop offset="0.7" stopColor="#C2DCF3" />
          <stop offset="1" stopColor="#A9CDEB" />
        </linearGradient>
        <linearGradient id="wm-towel" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#E2D2B2" />
          <stop offset="0.4" stopColor="#F3E8D2" />
          <stop offset="0.75" stopColor="#EADDC3" />
          <stop offset="1" stopColor="#DDCBA8" />
        </linearGradient>
        <linearGradient id="wm-denim" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2A5078" />
          <stop offset="0.3" stopColor="#386391" />
          <stop offset="0.5" stopColor="#29507A" />
          <stop offset="0.75" stopColor="#35608D" />
          <stop offset="1" stopColor="#264A70" />
        </linearGradient>
        <linearGradient id="wm-blush" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#F1BAC6" />
          <stop offset="0.38" stopColor="#FADDE3" />
          <stop offset="0.7" stopColor="#F6CDD6" />
          <stop offset="1" stopColor="#EFB4C1" />
        </linearGradient>
        <linearGradient id="wm-peg" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#F7CB5C" />
          <stop offset="0.55" stopColor="#EFB031" />
          <stop offset="1" stopColor="#D4921B" />
        </linearGradient>
      </defs>

      {/* soft clouds */}
      <g filter="url(#wm-cloud)">
        <ellipse cx={560} cy={52} rx={130} ry={26} fill="#fff" opacity={0.8} />
        <ellipse cx={110} cy={440} rx={150} ry={52} fill="#DDD5FA" opacity={0.85} />
        <ellipse cx={250} cy={470} rx={150} ry={40} fill="#E8E2FF" />
        <ellipse cx={590} cy={446} rx={170} ry={56} fill="#DDD5FA" opacity={0.85} />
        <ellipse cx={170} cy={410} rx={90} ry={30} fill="#fff" opacity={0.9} />
        <ellipse cx={610} cy={404} rx={100} ry={30} fill="#fff" opacity={0.9} />
      </g>

      {/* rope */}
      <path d={ROPE_PATH} fill="none" stroke="#A98F63" strokeWidth={3.4} strokeLinecap="round" />
      <path
        d={ROPE_PATH}
        fill="none"
        stroke="#D9C49C"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeDasharray="5 5"
      />

      <Hang x={92} delay={0}>
        <WhiteShirt />
      </Hang>
      <Hang x={218} delay={-2.2}>
        <Towel />
      </Hang>
      <Hang x={352} delay={-4.1}>
        <BlueShirt />
      </Hang>
      <Hang x={488} delay={-1.3}>
        <Trousers />
      </Hang>
      <Hang x={616} delay={-5.2}>
        <Dress />
      </Hang>
    </svg>
  );
}

const notifications: {
  icon: LucideIcon;
  title: string;
  detail: string;
  position: string;
  delay: string;
}[] = [
  {
    icon: PackagePlus,
    title: "Order received",
    detail: "New order #WM1024",
    position: "sm:left-[3%] sm:top-[3%]",
    delay: "0s",
  },
  {
    icon: IndianRupee,
    title: "Payment completed",
    detail: "₹450 received",
    position: "sm:right-[3%] sm:top-[3%]",
    delay: "-2s",
  },
  {
    icon: CheckCircle2,
    title: "Ready for pickup",
    detail: "Order completed",
    position: "sm:bottom-[6%] sm:left-[32%]",
    delay: "-4s",
  },
];

export function Clothesline({ className }: { className?: string }) {
  return (
    <div className={cn("on-light relative", className)}>
      <div className="overflow-hidden rounded-3xl border border-border bg-linear-to-b from-sky to-background">
        <Illustration />
      </div>
      <ul className="mt-4 grid gap-2.5 sm:mt-0">
        {notifications.map((item) => (
          <li
            key={item.title}
            className={cn(
              "animate-float flex items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-2.5 shadow-soft sm:absolute",
              item.position,
            )}
            style={{ animationDelay: item.delay }}
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <item.icon className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold leading-tight text-navy">
                {item.title}
              </span>
              <span className="block text-xs text-muted-foreground">{item.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
