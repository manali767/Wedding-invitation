import { createFileRoute } from "@tanstack/react-router";
import { submitRsvp } from "@/lib/submitRsvp";
import { useEffect, useMemo, useRef, useState } from "react";
import wreath from "@/assets/wreath.png";
import divider from "@/assets/divider.png";
import couplePhoto from "@/assets/WhatsApp Image 2026-07-30 at 9.54.43 PM.jpeg";
import holdingHandsPhoto from "@/assets/WhatsApp Image 2026-07-30 at 10.34.54 PM.jpeg";
import coupleVideo from "@/assets/WhatsApp Video 2026-07-30 at 10.51.20 PM.mp4";
import aiCouplePhoto from "@/assets/ChatGPT Image Jul 30, 2026, 11_19_08 PM.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Deep & Manali — A Wedding Invitation" },
      {
        name: "description",
        content:
          "Join us as we celebrate the wedding of Deep & Manali — Sangeet, Reception & Wedding in February 2027 in Idar, Gujarat.",
      },
      { property: "og:title", content: "Deep & Manali — A Wedding Invitation" },
      {
        property: "og:description",
        content: "Three celebrations of love, light, and ceremony in Idar, Gujarat. You are warmly invited.",
      },
    ],
  }),
  component: Invitation,
});

/* ─────────────  SVG ICON SET  ───────────── */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const Icon = {
  Wedding: () => (
    <svg viewBox="0 0 64 64" className="w-10 h-10" {...stroke}>
      <path d="M12 52h40" />
      <path d="M16 52V32c0-4 4-8 8-8h16c4 0 8 4 8 8v20" />
      <path d="M10 32h44" />
      <path d="M20 24c0-8 12-14 12-14s12 6 12 14" />
      <circle cx="32" cy="38" r="3" />
    </svg>
  ),
  Sangeet: () => (
    <svg viewBox="0 0 64 64" className="w-10 h-10" {...stroke}>
      <ellipse cx="32" cy="20" rx="14" ry="5" />
      <path d="M18 20v18c0 3 6 5 14 5s14-2 14-5V20" />
      <path d="M46 22c4 0 6 4 6 8s-3 6-3 10M14 26c-3 1-4 4-4 8s2 5 4 9" />
    </svg>
  ),
  Reception: () => (
    <svg viewBox="0 0 64 64" className="w-10 h-10" {...stroke}>
      <path d="M12 52h40" />
      <path d="M18 52V36c0-3 3-5 6-5h16c3 0 6 2 6 5v16" />
      <path d="M14 36h36" />
      <path d="M24 28c0-4 8-10 8-10s8 6 8 10" />
      <circle cx="32" cy="18" r="3" />
    </svg>
  ),
  Calendar: () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4" {...stroke}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  ),
  Pin: () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4" {...stroke}>
      <path d="M12 22s7-7.6 7-13a7 7 0 1 0-14 0c0 5.4 7 13 7 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
  Clock: () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4" {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  Diya: () => (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <ellipse cx="20" cy="27" rx="14" ry="6" fill="#8a4b1f" opacity="0.9" />
      <ellipse cx="20" cy="24" rx="10" ry="3.5" fill="#c9781f" />
      <path
        className="diya-flame"
        d="M20 18c-2 3-3 5-3 7 0 2 1.5 3.5 3.5 3.5S24 27 24 25c0-2-1-4-3-7z"
        fill="#ffb347"
      />
      <path
        className="diya-flame"
        style={{ animationDelay: "-0.4s" }}
        d="M20 20c-1 1.6-1.6 2.8-1.6 3.8 0 1.1.8 1.9 1.9 1.9s1.9-.8 1.9-1.9c0-1-.6-2.2-1.6-3.8z"
        fill="#ffe9b0"
      />
    </svg>
  ),
};

const MonogramCrest = ({ className = "w-full" }: { className?: string }) => (
  <svg
    viewBox="0 0 400 400"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Deep and Manali Monogram D & M"
  >
    <defs>
      <linearGradient id="goldLinear" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F9F1D8" />
        <stop offset="25%" stopColor="#D4AF37" />
        <stop offset="60%" stopColor="#997A15" />
        <stop offset="85%" stopColor="#E6C865" />
        <stop offset="100%" stopColor="#B38F22" />
      </linearGradient>
      <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Filigree Rings */}
    <circle cx="200" cy="200" r="175" stroke="url(#goldLinear)" strokeWidth="1.2" opacity="0.3" />
    <circle cx="200" cy="200" r="162" stroke="url(#goldLinear)" strokeWidth="0.8" opacity="0.5" strokeDasharray="4 4" />

    {/* Ornate Top & Bottom Flourishes */}
    <g stroke="url(#goldLinear)" strokeWidth="1.5" fill="none" opacity="0.8">
      <path d="M 120 75 C 160 55, 240 55, 280 75 C 250 95, 150 95, 120 75 Z" />
      <circle cx="200" cy="62" r="4" fill="url(#goldLinear)" />

      <path d="M 120 325 C 160 345, 240 345, 280 325 C 250 305, 150 305, 120 325 Z" />
      <circle cx="200" cy="338" r="4" fill="url(#goldLinear)" />
    </g>

    {/* Center Calligraphy Letters: D & M */}
    <g filter="url(#goldGlow)">
      <text
        x="142"
        y="238"
        fontFamily="'Cormorant Garamond', 'Playfair Display', Georgia, serif"
        fontSize="135"
        fontWeight="600"
        fontStyle="italic"
        fill="url(#goldLinear)"
        textAnchor="middle"
      >
        D
      </text>

      <text
        x="200"
        y="218"
        fontFamily="'Pinyon Script', 'Cormorant Garamond', cursive, serif"
        fontSize="70"
        fill="url(#goldLinear)"
        textAnchor="middle"
        opacity="0.9"
      >
        &amp;
      </text>

      <text
        x="258"
        y="238"
        fontFamily="'Cormorant Garamond', 'Playfair Display', Georgia, serif"
        fontSize="135"
        fontWeight="600"
        fontStyle="italic"
        fill="url(#goldLinear)"
        textAnchor="middle"
      >
        M
      </text>
    </g>
  </svg>
);

const Sparkle = () => (
  <svg viewBox="0 0 24 24" className="w-3 h-3 inline-block" aria-hidden>
    <path
      d="M12 2l1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6z"
      fill="currentColor"
    />
  </svg>
);

const MarigoldBloom = ({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden>
    {Array.from({ length: 8 }).map((_, i) => (
      <ellipse
        key={i}
        cx="12"
        cy="7"
        rx="2.6"
        ry="4.2"
        fill="currentColor"
        transform={`rotate(${i * 45} 12 12)`}
        opacity="0.9"
      />
    ))}
    <circle cx="12" cy="12" r="2.4" fill="currentColor" opacity="0.6" />
  </svg>
);

/* ─────────────  EVENT DATA  ───────────── */

type EventItem = {
  key: keyof typeof Icon;
  name: string;
  tagline: string;
  description: string;
  dateISO: string;
  endISO: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  city: string;
  customMapUrl?: string;
  mapQuery: string;
};

const shantiNagarDeraserMapUrl =
  "https://www.google.com/maps?mstk=AUtExfDMCy1o0Xr5Kw3l8cFQJrzzGxe-EvTOrYxo0325XceFZKCVecr4Si6hC8PDKtcRt7j7pAPIpCiqZsJxF-t4Dr3bl_xcHlGR_w1r2tvUTOrtBISJ99Gh_gFqPn-YMTElKPHoLzwk99Uw7gbW6TsbFtTl54aAaBw&hl=en&pvq=Cg0vZy8xMWg3ajRyaHN2SihzaGFudGluYXRoIGRlcmFzZSAsIHBhZG1hdmF0aSBuYWdhciBpZGFygAEBkAEB&fvr=1&vet=10CAAQoqAOahcKEwjAh8aOmMOYAxUAAAAAHQAAAAAQCQ..i&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x395da5eb06c73873:0x7d0a0acb4298cbf7";

const EVENTS: EventItem[] = [
  {
    key: "Sangeet",
    name: "Sangeet",
    tagline: "An evening of song, dance & music",
    description:
      "Dholki, dance floors, and cheerful performances from family and friends to kick off the celebrations.",
    dateISO: "20270220T200000",
    endISO: "20270220T233000",
    date: "20 February 2027",
    day: "Saturday",
    time: "8:00 PM onwards",
    venue: "Shanti nagar Deraser",
    address: "Shanti nagar Deraser",
    city: "Idar, Gujarat",
    customMapUrl: shantiNagarDeraserMapUrl,
    mapQuery: "Shanti nagar Deraser, Idar, Gujarat",
  },
  {
    key: "Reception",
    name: "Reception",
    tagline: "A night to celebrate together",
    description:
      "An elegant evening of toasts, dinner, laughter, and togetherness as two families unite.",
    dateISO: "20270221T173000",
    endISO: "20270221T230000",
    date: "21 February 2027",
    day: "Sunday",
    time: "5:30 PM onwards",
    venue: "Shanti nagar Deraser",
    address: "Shanti nagar Deraser",
    city: "Idar, Gujarat",
    customMapUrl: shantiNagarDeraserMapUrl,
    mapQuery: "Shanti nagar Deraser, Idar, Gujarat",
  },
  {
    key: "Wedding",
    name: "Wedding",
    tagline: "The sacred vow",
    description:
      "Seven steps around the sacred fire — the solemn moment as Deep & Manali become husband and wife.",
    dateISO: "20270222T123900",
    endISO: "20270222T160000",
    date: "22 February 2027",
    day: "Monday",
    time: "12:39 PM onwards",
    venue: "Hotel City RM",
    address: "Himatnagar - Idar State Highway Rd, opp. Shit Kendra, Idar, Gujarat 383430",
    city: "Idar, Gujarat",
    customMapUrl:
      "https://www.google.com/maps?rlz=1C1CHZN_enIN1113IN1113&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIKCAEQABiABBiiBDIHCAIQABjvBTIKCAMQABiABBiiBDIKCAQQABiABBiiBDIKCAUQABiABBiiBNIBCDI3MDVqMGo3qAIAsAIA&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=Kc_kTiXxo105MRjgNB30V0Rf&daddr=R2G2%2BP4F,+Himatnagar+-+Idar+State+Highway+Rd,+opp.+Shit+Kendra,+Idar,+Gujarat+383430",
    mapQuery: "Hotel City RM Idar Gujarat",
  },
];

const RoyalArch = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 800 400" className={`w-full text-gold/30 ${className}`} fill="none" stroke="currentColor" aria-hidden>
    <path
      d="M50 400 V180 C50 80, 200 30, 400 30 C600 30, 750 80, 750 180 V400"
      strokeWidth="1.5"
    />
    <path
      d="M70 400 V190 C70 95, 210 50, 400 50 C590 50, 730 95, 730 190 V400"
      strokeWidth="0.8"
      strokeDasharray="4 4"
    />
    <path
      d="M400 30 Q350 70, 300 120 Q400 160, 500 120 Q450 70, 400 30 Z"
      strokeWidth="1"
      fill="none"
    />
    <circle cx="400" cy="30" r="4" fill="currentColor" />
  </svg>
);

const CornerFlourish = ({ className = "" }: { className?: string }) => (

  <svg viewBox="0 0 100 100" className={`w-16 h-16 text-gold/40 ${className}`} aria-hidden>
    <path
      d="M10 10 C 30 10, 40 20, 40 40 C 40 20, 50 10, 70 10 M10 10 C 10 30, 20 40, 40 40 C 20 40, 10 50, 10 70"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <circle cx="10" cy="10" r="3" fill="currentColor" />
  </svg>
);

const MandalaWatermark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={`w-80 h-80 ${className}`} aria-hidden fill="none" stroke="currentColor">
    <circle cx="100" cy="100" r="90" strokeWidth="0.5" opacity="0.3" />
    <circle cx="100" cy="100" r="60" strokeWidth="0.5" opacity="0.4" />
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i} transform={`rotate(${i * 30} 100 100)`}>
        <path d="M100 10 C108 35 108 55 100 70 C92 55 92 35 100 10 Z" strokeWidth="0.6" opacity="0.4" />
        <circle cx="100" cy="20" r="2" fill="currentColor" opacity="0.5" />
      </g>
    ))}
  </svg>
);

const SlowSpinMandala = () => (
  <svg
    viewBox="0 0 200 200"
    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] md:w-[1300px] md:h-[1300px] text-gold/[0.05] animate-spin-slow pointer-events-none select-none"
    fill="none"
    stroke="currentColor"
  >
    <circle cx="100" cy="100" r="96" strokeWidth="0.4" />
    <circle cx="100" cy="100" r="70" strokeWidth="0.3" strokeDasharray="2 5" />
    {Array.from({ length: 16 }).map((_, i) => (
      <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
        <path d="M100 4 C112 30 112 55 100 82 C88 55 88 30 100 4 Z" strokeWidth="0.4" />
      </g>
    ))}
  </svg>
);

const MarigoldGarland = ({ className = "" }: { className?: string }) => (
  <div
    className={`flex items-center justify-center gap-3 md:gap-5 text-amber-500/50 ${className}`}
    aria-hidden
  >
    {Array.from({ length: 24 }).map((_, i) => (
      <MarigoldBloom
        key={i}
        className="w-3 h-3 md:w-4 md:h-4 shrink-0"
        style={{
          animation: `garland-sway ${3 + (i % 3)}s ease-in-out ${i * 0.15}s infinite`,
        } as React.CSSProperties}
      />
    ))}
  </div>
);

const RosePetal = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 30 30" className={className} fill="none" aria-hidden>
    <path
      d="M15 3 C22 3, 27 10, 25 18 C23 25, 15 28, 15 28 C15 28, 7 25, 5 18 C3 10, 8 3, 15 3 Z"
      fill="#c87a84"
      opacity="0.85"
    />
    <path
      d="M15 6 C19 6, 23 11, 21 17 C19 23, 15 25, 15 25"
      stroke="#f5e6be"
      strokeWidth="0.8"
      opacity="0.5"
    />
  </svg>
);

const FloatingFlowers = () => (
  <div className="absolute inset-x-0 bottom-0 h-full pointer-events-none select-none" aria-hidden>
    {Array.from({ length: 12 }).map((_, i) => {
      const left = `${(i * 17 + 6) % 92}%`;
      const duration = `${12 + (i % 5) * 3}s`;
      const delay = `${(i * 1.8) % 7}s`;
      const size = 18 + (i % 4) * 6;
      const isMarigold = i % 2 === 0;

      return (
        <div
          key={i}
          className="absolute bottom-0 animate-rise-fade"
          style={{
            left,
            width: `${size}px`,
            height: `${size}px`,
            animationDuration: duration,
            animationDelay: delay,
          }}
        >
          {isMarigold ? (
            <MarigoldBloom className="w-full h-full text-amber-500/70 petal-drift" />
          ) : (
            <RosePetal className="w-full h-full petal-drift" />
          )}
        </div>
      );
    })}
  </div>
);

function BackgroundDecoration() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      <div className="absolute inset-0 bg-royal-pattern opacity-50" />
      <SlowSpinMandala />

      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-amber-100/45 blur-3xl ambient-glow" />
      <div className="absolute top-[28%] -left-36 w-[600px] h-[600px] rounded-full bg-rose/10 blur-3xl ambient-glow" style={{ animationDelay: "-4s" }} />
      <div className="absolute top-[58%] -right-36 w-[650px] h-[650px] rounded-full bg-amber-200/25 blur-3xl ambient-glow" style={{ animationDelay: "-8s" }} />
      <div className="absolute top-[82%] left-1/4 w-[700px] h-[700px] rounded-full bg-rose/8 blur-3xl ambient-glow" style={{ animationDelay: "-12s" }} />

      <MarigoldGarland className="absolute top-4 left-0 right-0 px-6" />
      <FloatingFlowers />


      <CornerFlourish className="absolute top-3 left-3" />
      <CornerFlourish className="absolute top-3 right-3 rotate-90" />
      <CornerFlourish className="absolute bottom-3 left-3 -rotate-90" />
      <CornerFlourish className="absolute bottom-3 right-3 rotate-180" />

      <div className="hidden lg:block absolute left-8 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-gold/35 to-transparent" />
      <div className="hidden lg:block absolute right-8 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-gold/35 to-transparent" />

      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => {
          const left = `${(i * 19 + 5) % 94}%`;
          const top = `${(i * 13 + 10) % 90}%`;
          const duration = `${7 + (i % 5) * 2}s`;
          const delay = `${(i * 0.7) % 5}s`;

          return (
            <div
              key={i}
              className="absolute animate-float-sparkle"
              style={{
                left,
                top,
                animationDuration: duration,
                animationDelay: delay,
              }}
            >
              <div
                className="rounded-full bg-gold/60"
                style={{
                  width: `${2 + (i % 3)}px`,
                  height: `${2 + (i % 3)}px`,
                  boxShadow: "0 0 6px rgba(212, 175, 55, 0.6)",
                }}
              />
            </div>
          );
        })}
      </div>

      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={`sparkle-${i}`}
          className="absolute block text-gold/45 sparkle-shimmer"
          style={{
            left: `${(i * 31 + 7) % 93}%`,
            top: `${(i * 23 + 12) % 88}%`,
            animationDuration: `${3 + (i % 3)}s`,
            animationDelay: `${(i * 0.5) % 3}s`,
          }}
        >
          <Sparkle />
        </span>
      ))}
    </div>
  );
}

/* ─────────────  ENVELOPE INTRO  ───────────── */

function EnvelopeIntro({
  open,
  onOpen,
  musicOn,
  onToggleMusic,
}: {
  open: boolean;
  onOpen: () => void;
  musicOn: boolean;
  onToggleMusic: () => void;
}) {
  const [phase, setPhase] = useState<"idle" | "breaking" | "opening" | "rising" | "leaving">("idle");

  const handleClick = () => {
    if (phase !== "idle") return;
    setPhase("breaking");
    onOpen();
    setTimeout(() => setPhase("opening"), 600);
    setTimeout(() => setPhase("rising"), 1700);
    setTimeout(() => setPhase("leaving"), 3400);
  };

  const broken = phase !== "idle";
  const flapOpen = phase === "opening" || phase === "rising" || phase === "leaving";
  const letterUp = phase === "rising" || phase === "leaving";
  const leaving = phase === "leaving";

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-[1100ms] ease-out ${leaving ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
        }`}
      style={{
        background:
          "radial-gradient(circle at 50% 40%, #fffdf9 0%, #f7ebe0 45%, #ebd4c4 80%, #dac0af 100%)",
      }}
    >
      <div className="absolute w-[600px] h-[600px] rounded-full bg-rose/15 blur-3xl ambient-glow pointer-events-none" />
      <div className="absolute inset-0 bg-royal-pattern opacity-50 pointer-events-none" />
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleMusic();
        }}
        className="absolute top-6 right-6 z-[110] flex items-center gap-3 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-gold/30 hover:bg-white/80 transition-all shadow-soft"
        aria-label={musicOn ? "Mute music" : "Play music"}
      >
        <span className="text-[10px] uppercase tracking-[0.25em] font-medium text-cocoa/70">
          {musicOn ? "Sound On" : "Sound Off"}
        </span>
        <span
          className={`relative w-8 h-4 rounded-full transition-colors ${musicOn ? "bg-maroon/70" : "bg-cocoa/20"
            }`}
        >
          <span
            className={`absolute top-1 w-2 h-2 rounded-full bg-white shadow transition-all ${musicOn ? "right-1" : "left-1"
              }`}
          />
        </span>
      </button>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 22 }).map((_, i) => (
          <span
            key={i}
            className="absolute block rounded-full"
            style={{
              width: `${4 + (i % 4)}px`,
              height: `${4 + (i % 4)}px`,
              background:
                i % 3 === 0
                  ? "rgba(74,14,23,0.35)"
                  : "rgba(212,175,55,0.25)",
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              animation: `petal-drift ${9 + (i % 6)}s ease-in-out ${i * 0.25}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative flex flex-col items-center gap-10 px-6 text-center">
        <p className="ornament text-[10px] uppercase tracking-[0.5em] text-cocoa/70">
          The honor of your presence
        </p>

        <div
          className="relative"
          style={{
            perspective: "1400px",
            width: "min(86vw, 460px)",
            aspectRatio: "3 / 2",
          }}
        >
          <div
            className="absolute inset-0 rounded-sm shadow-2xl"
            style={{ background: "#f4f1ea" }}
          />

          <div
            className={`absolute inset-3 bg-white border border-stone-200 shadow-sm flex flex-col items-center justify-center px-6 transition-all ease-[cubic-bezier(0.34,1.56,0.64,1)]`}
            style={{
              transitionDuration: "1400ms",
              transform: letterUp
                ? "translateY(-58%) scale(1.04)"
                : "translateY(0) scale(1)",
              zIndex: letterUp ? 50 : 10,
            }}
          >
            <h3
              className="text-4xl text-maroon font-serif"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Deep &amp; Manali
            </h3>
            <div className="my-3 h-px w-16 bg-gold/50" />
            <p className="text-[10px] tracking-[0.35em] uppercase text-cocoa/60">
              22 · February · 2027 · #mandeep
            </p>
          </div>


          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-sm">
            <div
              className="absolute left-0 top-0 bottom-0 w-1/2 z-20"
              style={{
                background: "#efece4",
                clipPath: "polygon(0 0, 100% 50%, 0 100%)",
              }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-1/2 z-20"
              style={{
                background: "#efece4",
                clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
              }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-1/2 z-30"
              style={{
                background: "#e8e5dc",
                clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
              }}
            />
          </div>

          <div
            className="absolute top-0 left-0 w-full h-1/2 origin-top transition-transform ease-[cubic-bezier(0.4,0,0.2,1)] shadow-md"
            style={{
              background:
                "linear-gradient(180deg, #efece4 0%, #e6e2d6 100%)",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              transformStyle: "preserve-3d",
              transitionDuration: "1100ms",
              transform: flapOpen ? "rotateX(180deg)" : "rotateX(0deg)",
              zIndex: flapOpen ? 5 : 40,
            }}
          />

          <button
            type="button"
            onClick={handleClick}
            aria-label="Break seal to open invitation"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] w-20 h-20 hover:scale-105 transition-transform cursor-pointer"
            style={{ background: "transparent", border: 0, padding: 0 }}
          >
            <div className="relative w-full h-full">
              <div
                className="absolute inset-0 transition-all duration-700 ease-in"
                style={{
                  transform: broken
                    ? "translateX(-24px) translateY(8px) rotate(-12deg) scale(0.9)"
                    : "translateX(0)",
                  opacity: broken ? 0 : 1,
                  filter: "drop-shadow(0 4px 10px rgba(74,14,23,0.45))",
                }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <radialGradient id="waxL" cx="40%" cy="35%" r="70%">
                      <stop offset="0%" stopColor="#6b1420" />
                      <stop offset="100%" stopColor="#2a0509" />
                    </radialGradient>
                  </defs>
                  <path
                    fill="url(#waxL)"
                    d="M50,8 C28,8 8,28 8,50 C8,72 28,92 50,92 L50,8 Z"
                  />
                  <text
                    x="34"
                    y="64"
                    fill="#d4af37"
                    fontFamily="Cormorant Garamond, serif"
                    fontSize="42"
                    fontWeight="600"
                  >
                    D
                  </text>
                </svg>
              </div>

              <div
                className="absolute inset-0 transition-all duration-700 ease-in"
                style={{
                  transform: broken
                    ? "translateX(24px) translateY(8px) rotate(12deg) scale(0.9)"
                    : "translateX(0)",
                  opacity: broken ? 0 : 1,
                  filter: "drop-shadow(0 4px 10px rgba(74,14,23,0.45))",
                }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <radialGradient id="waxR" cx="60%" cy="35%" r="70%">
                      <stop offset="0%" stopColor="#6b1420" />
                      <stop offset="100%" stopColor="#2a0509" />
                    </radialGradient>
                  </defs>
                  <path
                    fill="url(#waxR)"
                    d="M50,8 C72,8 92,28 92,50 C92,72 72,92 50,92 L50,8 Z"
                  />
                  <text
                    x="50"
                    y="64"
                    fill="#d4af37"
                    fontFamily="Cormorant Garamond, serif"
                    fontSize="42"
                    fontWeight="600"
                  >
                    M
                  </text>
                </svg>
              </div>
            </div>
          </button>
        </div>

        <p
          className={`text-[10px] tracking-[0.5em] uppercase text-cocoa/50 transition-opacity duration-500 ${broken ? "opacity-0" : "opacity-100 animate-pulse"
            }`}
        >
          Click seal to open
        </p>
      </div>
    </div>
  );
}

/* ─────────────  STICKY TOP NAV  ───────────── */

function StickyNav({
  opened,
  musicOn,
  onToggleMusic,
}: {
  opened: boolean;
  musicOn: boolean;
  onToggleMusic: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!opened) return null;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-ivory/95 backdrop-blur-md shadow-md py-3 border-b border-gold/40"
        : "bg-ivory/80 backdrop-blur-sm py-4 border-b border-gold/25"
        }`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between">


        {/* Logo / Brand — visible on mobile, hidden on desktop where nav takes over */}
        <a
          href="#top"
          className="flex items-center gap-2 md:hidden"
          aria-label="Back to top"
        >
          <span
            className="font-display text-xl font-semibold tracking-tight"
            style={{
              background: "linear-gradient(135deg, #5c3d1e 0%, #c9a96e 55%, #5c3d1e 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            D &amp; M
          </span>
          <span className="text-gold text-xs">✦</span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-cocoa/70 font-medium">2027</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.25em] font-semibold text-cocoa/85">
          <a
            href="#top"
            className="hover:text-maroon transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            Home
          </a>
          <a
            href="#story"
            className="hover:text-maroon transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            Our Story
          </a>
          <a
            href="#events"
            className="hover:text-maroon transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            Celebrations
          </a>
          <a
            href="#blessings"
            className="hover:text-maroon transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            Blessings &amp; RSVP
          </a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Music Toggle */}
          <button
            onClick={onToggleMusic}
            aria-label={musicOn ? "Pause background music" : "Play background music"}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-gold/40 text-maroon text-xs shadow-soft hover:scale-105 transition cursor-pointer"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              {musicOn ? (
                <svg viewBox="0 0 24 24" className="w-4 h-4" {...stroke}>
                  <path d="M9 18V5l10-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="16" cy="16" r="3" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-cocoa/50" {...stroke}>
                  <path d="M3 3l18 18" />
                  <path d="M9 18V5l10-2v13" />
                </svg>
              )}
            </span>
            <span className="hidden sm:inline text-[10px] uppercase tracking-widest font-medium">
              {musicOn ? "Music On" : "Music Off"}
            </span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="md:hidden w-10 h-10 rounded-full bg-white/90 border border-gold/40 text-maroon flex items-center justify-center shadow-soft cursor-pointer"
          >
            {mobileMenuOpen ? (
              <span className="text-lg font-bold">✕</span>
            ) : (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-ivory/95 backdrop-blur-xl border-b border-gold/30 px-6 py-6 animate-float-in shadow-xl">
          <nav className="flex flex-col gap-4 text-center text-xs uppercase tracking-[0.25em] font-semibold text-cocoa">
            <a
              href="#top"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-border/40 hover:text-maroon"
            >
              Home
            </a>
            <a
              href="#story"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-border/40 hover:text-maroon"
            >
              Our Story
            </a>
            <a
              href="#events"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-border/40 hover:text-maroon"
            >
              The Celebrations
            </a>
            <a
              href="#blessings"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-border/40 hover:text-maroon"
            >
              Blessings &amp; RSVP
            </a>
            <div className="pt-2">
              <a
                href="#blessings"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-block w-full py-3 rounded-full bg-maroon text-white text-xs uppercase tracking-[0.2em] font-medium shadow"
              >
                RSVP Now ✨
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}


/* ─────────────  HOOKS  ───────────── */

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { d, h, m, s, done: diff === 0 };
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ref.current || shown) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShown(true),
      { threshold: 0.15 },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [shown]);
  return { ref, shown };
}

/* ─────────────  CALENDAR  ───────────── */

function gcal(e: EventItem) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${e.name} — Deep & Manali Wedding`,
    dates: `${e.dateISO}/${e.endISO}`,
    details: e.description,
    location: `${e.venue}, ${e.address}, ${e.city}`,
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

/* ─────────────  BLESSINGS BOARD & RSVP MODAL  ───────────── */

function BlessingsBoard() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<"attending" | "regrets">("attending");
  const [message, setMessage] = useState("");
  const [guestCount, setGuestCount] = useState("1");
  const [mobile, setMobile] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || status === "sent") return;
    const attending = attendance === "attending";
    setStatus("sending");
    try {
      const result = await submitRsvp({ data: {
        name, attending, guestCount: attending ? Number(guestCount) : 0, mobile: mobile.trim(), message,
      } });
      setStatus(result.sent ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="blessings" className="relative py-24 md:py-32 px-6 z-10">
      <div className="max-w-4xl mx-auto text-center">
        <span className="rule eyebrow">Guestbook &amp; RSVP</span>
        <h2 className="mt-6 font-display text-5xl md:text-6xl text-cocoa">
          Blessings &amp; Wishes
        </h2>
        <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
          Leave your warmest wishes for Deep &amp; Manali as they embark on this beautiful new chapter together.
        </p>

        {/* Inline RSVP Form */}
        <div className="mt-12 wedding-card-frame rounded-3xl p-8 md:p-10 text-left shadow-soft max-w-xl mx-auto">
          <h3 className="font-display text-3xl text-maroon text-center mb-1">
            Send Your Blessing
          </h3>
          <p className="text-xs text-center text-muted-foreground uppercase tracking-widest mb-7">
            Deep &amp; Manali's Wedding
          </p>

          {status === "sent" ? (
            <p role="status" className="text-center text-maroon">Thank you! Your RSVP has been sent to Deep &amp; Manali.</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <fieldset disabled={status === "sending"} className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-cocoa mb-2">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    pattern={".*\\S.*"}
                    required
                    placeholder="e.g. Rahul &amp; Sunita Verma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-border focus:outline-none focus:ring-2 focus:ring-maroon text-sm text-cocoa"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-cocoa mb-2">
                    Will You Attend?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttendance("attending")}
                      className={`py-3 px-4 rounded-xl border text-xs font-medium uppercase tracking-wider transition ${attendance === "attending"
                        ? "bg-maroon text-white border-maroon shadow"
                        : "bg-white border-border text-cocoa hover:bg-stone-50"
                        }`}
                    >
                      Joyfully Attend ✨
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance("regrets")}
                      className={`py-3 px-4 rounded-xl border text-xs font-medium uppercase tracking-wider transition ${attendance === "regrets"
                        ? "bg-maroon text-white border-maroon shadow"
                        : "bg-white border-border text-cocoa hover:bg-stone-50"
                        }`}
                    >
                      Send Regrets
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="rsvp-mobile" className="block text-xs uppercase tracking-wider font-medium text-cocoa mb-2">Your mobile number</label>
                  <input
                    id="rsvp-mobile"
                    type="tel"
                    autoComplete="tel"
                    pattern={"\\+?[0-9]{7,15}"}
                    title="Enter 7 to 15 digits, optionally starting with + and your country code."
                    placeholder="e.g. +919876543210"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-border focus:outline-none focus:ring-2 focus:ring-maroon text-sm text-cocoa"
                  />
                </div>

                {attendance === "attending" && (
                  <div>
                    <label htmlFor="rsvp-guests" className="block text-xs uppercase tracking-wider font-medium text-cocoa mb-2">
                      Number of guests (including you)
                    </label>
                    <input
                      id="rsvp-guests"
                      type="number"
                      min="1"
                      step="1"
                      required
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-border focus:outline-none focus:ring-2 focus:ring-maroon text-sm text-cocoa"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-cocoa mb-2">
                    Blessing / Message for the Couple
                  </label>
                  <textarea
                    maxLength={1500}
                    required
                    rows={4}
                    placeholder="Write your wishes for Deep &amp; Manali..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-border focus:outline-none focus:ring-2 focus:ring-maroon text-sm text-cocoa resize-none"
                  />
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-maroon text-white font-medium text-xs uppercase tracking-[0.25em] hover:opacity-90 transition shadow-lg"
                  >
                    {status === "sending" ? "Sending RSVP…" : "Send blessing & RSVP"}
                  </button>
                </div>
                {status === "error" && <p role="alert" className="text-center text-sm text-maroon">We couldn’t confirm your RSVP. Please try again.</p>}
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─────────────  MAIN COMPONENT  ───────────── */

function Invitation() {
  const weddingDate = useMemo(() => new Date("2027-02-22T12:39:00+05:30"), []);
  const { d, h, m, s } = useCountdown(weddingDate);
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpen = () => {
    setOpened(true);
    setTimeout(() => {
      const a = audioRef.current;
      if (a) {
        a.volume = 0.45;
        a.play().catch(() => setMusicOn(false));
      }
    }, 900);
  };

  const toggleMusic = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false));
    } else {
      a.pause();
      setMusicOn(false);
    }
  };

  return (
    <div className="relative min-h-screen text-foreground overflow-x-hidden bg-transparent">
      <BackgroundDecoration />

      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="auto"
      />


      <StickyNav opened={opened} musicOn={musicOn} onToggleMusic={toggleMusic} />

      <EnvelopeIntro
        open={opened}
        onOpen={handleOpen}
        musicOn={musicOn}
        onToggleMusic={toggleMusic}
      />

      {/* HERO SECTION */}
      <section
        id="top"
        className="relative min-h-screen flex items-center justify-center px-4 py-24 md:py-32 overflow-hidden"
      >
        {/* Glowing Royal Arch Background Frame */}
        <RoyalArch className="absolute top-8 left-1/2 -translate-x-1/2 opacity-75 pointer-events-none w-[92%] max-w-4xl" />

        {/* Ambient Radial Spotlight Behind Hero Card */}
        <div className="absolute w-[700px] h-[700px] rounded-full bg-amber-100/50 blur-3xl pointer-events-none ambient-glow" />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "var(--gradient-veil)" }}
        />

        {/* Grand Wedding Card Container */}
        <div className="relative z-10 w-full max-w-4xl text-center wedding-card-frame rounded-3xl p-8 md:p-16 my-6 float-in shadow-2xl">
          {/* Corner Flourish Insets */}
          <CornerFlourish className="absolute top-4 left-4 opacity-75" />
          <CornerFlourish className="absolute top-4 right-4 rotate-90 opacity-75" />
          <CornerFlourish className="absolute bottom-4 left-4 -rotate-90 opacity-75" />
          <CornerFlourish className="absolute bottom-4 right-4 rotate-180 opacity-75" />

          <p className="eyebrow mb-6 flex items-center justify-center gap-3 text-maroon font-semibold tracking-[0.4em]">

            <Sparkle /> Together with their families <Sparkle />
          </p>

          {/* Monogram Crest with Wreath Ring */}
          {/* <div className="relative mx-auto w-44 md:w-64 my-2">
            <img
              src={wreath}
              alt=""
              aria-hidden
              width={800}
              height={800}
              className="absolute inset-0 w-full h-full object-contain opacity-85 float-in"
              style={{ animation: "petal-drift 10s ease-in-out infinite" }}
            />
            <MonogramCrest className="relative w-full drop-shadow-lg" />
          </div> */}


          {/* Royal Names + Video Side by Side */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-10 my-6">

            {/* Royal Names Calligraphy — Enhanced */}
            <div className="relative flex-shrink-0 text-center md:text-left">

              {/* Top ornamental line */}
              <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                <span className="block h-px w-10 bg-gradient-to-r from-transparent to-gold/60" />
                <span className="text-gold text-lg">✦</span>
                <span className="block h-px w-10 bg-gradient-to-l from-transparent to-gold/60" />
              </div>

              <h1
                className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.95] tracking-tight"
                style={{
                  background: "linear-gradient(135deg, #5c3d1e 0%, #8b5e3c 30%, #c9a96e 55%, #8b5e3c 80%, #5c3d1e 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 2px 8px rgba(201,169,110,0.25))",
                }}
              >
                Deep
                <span
                  className="ornament block my-2 font-serif"
                  style={{
                    fontSize: "clamp(2rem, 5vw, 3.5rem)",
                    background: "linear-gradient(90deg, #b8942a, #e8c96a, #b8942a)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  &amp;
                </span>
                Manali
              </h1>

              {/* Bottom ornamental line */}
              <div className="flex items-center justify-center md:justify-start gap-3 mt-3">
                <span className="block h-px w-10 bg-gradient-to-r from-transparent to-gold/60" />
                <span className="text-gold text-lg">✦</span>
                <span className="block h-px w-10 bg-gradient-to-l from-transparent to-gold/60" />
              </div>

              {/* Official Wedding Hashtag */}
              <div className="mt-5">
                <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-maroon/5 border border-gold/50 text-maroon font-display text-sm md:text-base font-bold tracking-[0.35em] shadow-sm">
                  ✨ #mandeep ✨
                </span>
              </div>
            </div>

            {/* Couple Photo */}
            <div className="flex-shrink-0 w-56 md:w-72 lg:w-80 rounded-3xl overflow-hidden border-2 border-gold/50 shadow-2xl">
              <img
                src={aiCouplePhoto}
                alt="Deep & Manali"
                className="w-full object-cover block"
                style={{ maxHeight: "420px", objectPosition: "center top" }}
              />
            </div>

          </div>

          {/* Featured Couple Portrait */}
          <img
            src={divider}
            alt=""
            width={1280}
            height={512}
            loading="lazy"
            className="mx-auto w-64 md:w-88 mt-6 opacity-90"
          />

          <p className="mt-6 text-base md:text-xl text-cocoa/90 max-w-xl mx-auto italic font-display leading-relaxed">
            request the honour of your presence as we begin
            <br /> a new chapter of love, surrounded by family &amp; friends.
          </p>

          {/* Date & Location Pill Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-xl mx-auto">
            <div className="p-4 rounded-2xl bg-white/70 border border-gold/30 text-center shadow-sm">
              <p className="eyebrow mb-1 text-maroon">The Date</p>
              <p className="font-display text-2xl md:text-3xl text-cocoa font-semibold">
                20 — 22 February
              </p>
              <p className="text-xs text-muted-foreground tracking-widest mt-1">
                Two Thousand Twenty Seven
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/70 border border-gold/30 text-center shadow-sm">
              <p className="eyebrow mb-1 text-maroon">The Place</p>
              <p className="font-display text-2xl md:text-3xl text-cocoa font-semibold">
                Idar
              </p>
              <p className="text-xs text-muted-foreground tracking-widest mt-1">
                Gujarat, India
              </p>
            </div>
          </div>

          {/* Live Countdown Timer */}
          <div className="mt-10 flex flex-col items-center gap-3">
            <p className="eyebrow text-xs text-maroon tracking-[0.3em]">
              Counting Down To The Sacred Mandap
            </p>
            {/* 2×2 on mobile → 4-col row on md+ */}
            <div className="grid grid-cols-2 md:flex md:flex-row items-center gap-3 md:gap-4">
              {[
                { label: "Days", v: d },
                { label: "Hours", v: h },
                { label: "Minutes", v: m },
                { label: "Seconds", v: s },
              ].map((u, i) => (
                <div key={u.label} className="flex items-center gap-3 md:gap-4">
                  <div className="text-center w-[80px] md:w-[72px] px-3 py-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gold/40 shadow-md">
                    <p className="font-display text-3xl md:text-4xl text-maroon font-semibold tabular-nums leading-none">
                      {String(u.v).padStart(2, "0")}
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.25em] text-muted-foreground font-medium mt-1.5">
                      {u.label}
                    </p>
                  </div>
                  {i < 3 && (
                    <span className="hidden md:block text-gold/60 font-serif text-xl">·</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Dual Action Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#events"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-maroon text-white font-medium text-xs uppercase tracking-[0.25em] hover:opacity-95 shadow-md transition hover:scale-105"
            >
              The Celebrations ↓
            </a>
            <a
              href="#blessings"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white border border-gold text-maroon font-medium text-xs uppercase tracking-[0.25em] hover:bg-gold hover:text-white shadow-md transition hover:scale-105"
            >
              RSVP &amp; Send Blessing ✨
            </a>
          </div>
        </div>
      </section>


      {/* STORY */}
      <Section id="story">
        <div className="relative max-w-5xl mx-auto wedding-card-frame rounded-3xl p-6 md:p-12 overflow-hidden shadow-soft">
          <MandalaWatermark className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-maroon/10" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Photo Column */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-xs sm:max-w-sm rounded-[2rem] p-3 bg-gradient-to-b from-amber-100/90 via-white to-amber-200/50 border border-gold/50 shadow-xl">
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md">
                  <img
                    src={couplePhoto}
                    alt="Deep & Manali"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none" />
                </div>
                <div className="mt-3 text-center">
                  <span className="eyebrow text-[11px] text-maroon font-semibold tracking-[0.3em]">
                    Deep &amp; Manali
                  </span>
                </div>
              </div>
            </div>

            {/* Story Text Column */}
            <div className="lg:col-span-7 text-center">
              <span className="rule eyebrow">Our Story</span>
              <h3 className="mt-4 font-display text-4xl md:text-5xl text-cocoa font-semibold">
                Two Hearts, One Journey
              </h3>
              <p className="mt-6 font-display text-xl md:text-2xl leading-relaxed text-cocoa italic">
                A video call brought us together, distance taught us patience, and
                love kept us connected. Across miles and time zones, we found a
                home in each other.
              </p>
              <p className="mt-4 font-display text-lg md:text-xl leading-relaxed text-cocoa/90 italic">
                Today, the distance is behind us, and our forever begins. What
                started with a screen has become a lifetime of love. <span aria-hidden>❤️</span>
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <span className="eyebrow text-maroon text-sm font-semibold tracking-[0.3em]">— D. &amp; M.</span>
                <span className="text-gold">✦</span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">Idar, Gujarat</span>
              </div>
              <img
                src={divider}
                alt=""
                width={1280}
                height={512}
                loading="lazy"
                className="mx-auto w-48 mt-8 opacity-70"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* EVENTS */}
      <section
        id="events"
        className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-transparent via-amber-500/5 to-transparent"
      >
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <span className="rule eyebrow">Three Celebrations</span>
            <h2 className="mt-6 font-display text-5xl md:text-6xl text-cocoa">
              The Celebrations
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              Three evenings of love, music, and joy in Idar, Gujarat. Come celebrate with us — we have saved a seat for you.
            </p>
          </div>

          <ol className="relative">
            <span
              aria-hidden
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent -translate-x-1/2"
            />

            {EVENTS.map((event, i) => (
              <EventRow key={event.key} event={event} index={i} />
            ))}
          </ol>
        </div>
      </section>

      {/* BLESSINGS BOARD */}
      <BlessingsBoard />

      {/* FOOTER */}
      <footer className="relative py-16 px-6 text-center z-10">
        <div className="max-w-md mx-auto h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-12" />
        <MonogramCrest className="mx-auto w-24 opacity-85 petal-drift" />
        <p className="mt-2 eyebrow">22 February 2027 · Idar, Gujarat · #mandeep</p>


        <p className="mt-6 text-xs text-muted-foreground max-w-md mx-auto italic font-display">
          "And in her smile I see something more beautiful than the stars."
          <span className="block mt-1 not-italic tracking-widest">— Deep &amp; Manali</span>
        </p>
      </footer>
    </div>
  );
}

/* ─────────────  SUB COMPONENTS  ───────────── */

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  const { ref, shown } = useReveal<HTMLElement>();
  return (
    <section
      id={id}
      ref={ref}
      className={`relative z-10 py-24 md:py-32 px-6 transition-all duration-1000 ${shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      {children}
    </section>
  );
}

function EventRow({ event, index }: { event: EventItem; index: number }) {
  const { ref, shown } = useReveal<HTMLLIElement>();
  const left = index % 2 === 0;
  const IconCmp = Icon[event.key];

  const mapUrl =
    event.customMapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapQuery)}`;

  return (
    <li
      ref={ref}
      className={`relative mb-10 md:mb-24 transition-all duration-700 ${shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      {/* ── MOBILE: single unified card ── */}
      <div className="md:hidden wedding-card-frame rounded-2xl overflow-hidden shadow-soft">
        {/* Top: Event name + tagline */}
        <div className="px-6 pt-6 pb-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-maroon"><IconCmp /></span>
            <p className="eyebrow text-[10px]">Day {index + 1}</p>
          </div>
          <h3 className="font-display text-4xl text-cocoa leading-tight">{event.name}</h3>
          <p className="mt-1.5 font-display italic text-base text-maroon">{event.tagline}</p>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{event.description}</p>
        </div>

        {/* Gold divider */}
        <div className="flex items-center gap-3 px-6">
          <span className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          <span className="text-gold text-xs">✦</span>
          <span className="flex-1 h-px bg-gradient-to-l from-transparent via-gold/60 to-transparent" />
        </div>

        {/* Bottom: Venue + date details */}
        <div className="px-6 pt-5 pb-6">
          <dl className="space-y-4">
            <div>
              <dt className="eyebrow flex items-center gap-2 text-[10px]"><Icon.Calendar /> When</dt>
              <dd className="mt-1 font-display text-xl text-cocoa">{event.date}</dd>
              <dd className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                <Icon.Clock /> {event.day} · {event.time}
              </dd>
            </div>
            <div className="h-px bg-border/60" />
            <div>
              <dt className="eyebrow flex items-center gap-2 text-[10px]"><Icon.Pin /> Where</dt>
              <dd className="mt-1 font-display text-lg text-cocoa">{event.venue}</dd>
              <dd className="text-xs text-muted-foreground mt-0.5">{event.address}</dd>
              <dd className="text-xs text-muted-foreground/70 mt-0.5">{event.city}</dd>
            </div>
          </dl>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={gcal(event)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-maroon text-white text-[11px] uppercase tracking-[0.2em] hover:opacity-90 transition shadow-sm">
              <Icon.Calendar /> Add to calendar
            </a>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold text-maroon text-[11px] uppercase tracking-[0.2em] hover:bg-gold hover:text-white transition shadow-sm">
              <Icon.Pin /> View map
            </a>
          </div>
        </div>
      </div>

      {/* ── DESKTOP: alternating two-column layout ── */}
      <div className="hidden md:grid md:grid-cols-2 md:gap-16 items-center">
        <span aria-hidden
          className="absolute left-1/2 -translate-x-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-ivory border border-gold/50 text-maroon ring-8 ring-amber-50 shadow-soft">
          <Sparkle />
        </span>

        <div className={`${left ? "md:order-1 md:text-right md:pr-12" : "md:order-2 md:pl-12"}`}>
          <div className={`flex items-center gap-4 mb-3 ${left ? "md:justify-end" : ""}`}>
            <span className="text-maroon"><IconCmp /></span>
            <p className="eyebrow">Day {index + 1}</p>
          </div>
          <h3 className="font-display text-6xl text-cocoa">{event.name}</h3>
          <p className="mt-2 font-display italic text-lg text-maroon">{event.tagline}</p>
          <p className={`mt-5 text-muted-foreground leading-relaxed max-w-md ${left ? "md:ml-auto" : ""}`}>
            {event.description}
          </p>
        </div>

        <div className={`${left ? "md:order-2 md:pl-12" : "md:order-1 md:pr-12"}`}>
          <div className="relative wedding-card-frame rounded-2xl p-10 hover:-translate-y-1 transition-transform duration-300 shadow-soft"
            style={{ boxShadow: "var(--shadow-soft)" }}>
            <dl className="space-y-5">
              <div>
                <dt className="eyebrow flex items-center gap-2"><Icon.Calendar /> When</dt>
                <dd className="mt-1 font-display text-2xl text-cocoa">{event.date}</dd>
                <dd className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                  <Icon.Clock /> {event.day} · {event.time}
                </dd>
              </div>
              <div className="h-px bg-border" />
              <div>
                <dt className="eyebrow flex items-center gap-2"><Icon.Pin /> Where</dt>
                <dd className="mt-1 font-display text-xl text-cocoa">{event.venue}</dd>
                <dd className="text-sm text-muted-foreground mt-0.5">{event.address}</dd>
                <dd className="text-xs text-muted-foreground/80 mt-0.5">{event.city}</dd>
              </div>
            </dl>
            <div className="mt-7 pt-5 border-t border-border flex flex-wrap gap-2">
              <a href={gcal(event)} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-maroon text-white text-[11px] uppercase tracking-[0.2em] hover:opacity-90 transition shadow-sm">
                <Icon.Calendar /> Add to calendar
              </a>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold text-maroon text-[11px] uppercase tracking-[0.2em] hover:bg-gold hover:text-white transition shadow-sm">
                <Icon.Pin /> View map
              </a>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
