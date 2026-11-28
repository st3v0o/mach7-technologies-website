import type { ReactNode } from "react";

// The light colour set from constants/theme.ts in the Geospector app (1.2,
// camera-first design). Selection is black, red is only for recording, green
// only for GPS lock, violet only for detections.
export const APP = {
  background: "#F6F6F4",
  elevated: "#FFFFFF",
  fill: "#E6E6E3",
  fillStrong: "#D9D9D5",
  border: "rgba(0,0,0,0.10)",
  separator: "rgba(0,0,0,0.08)",
  text: "#111114",
  textSecondary: "#5F5F66",
  textTertiary: "#8A8A90",
  primary: "#111114",
  onPrimary: "#FFFFFF",
  segmentText: "#4A4A50",
  rec: "#FF3B30",
  successFill: "#34C759",
  success: "#1F7A35",
  link: "#0060DF",
  chevron: "#A0A0A6",
  overlayPill: "rgba(255,255,255,0.92)",
  onCameraDim: "rgba(255,255,255,0.62)",
  detection: "#8E4EF0",
  /** Control tray on the camera screen: 190pt plus the home-indicator inset. */
  trayHeight: 224,
} as const;

/** iPhone points on a 402pt-wide screen, scaled to whatever width the mockup renders at. */
export const pt = (n: number) => `calc(${n} * 100cqw / 402)`;

const SYSTEM_FONT = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, sans-serif";

/** A 402×874pt iPhone screen. Children lay out in points via pt(). */
export function AppScreen({ children, background = APP.background }: { children: ReactNode; background?: string }) {
  return (
    <div className="w-full h-full" style={{ containerType: "inline-size" }}>
      <div
        className="relative w-full h-full overflow-hidden select-none"
        style={{ background, fontFamily: SYSTEM_FONT, color: APP.text }}
      >
        {children}
        {/* Dynamic Island */}
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black"
          style={{ top: pt(11), width: pt(126), height: pt(37), zIndex: 30 }}
        />
      </div>
    </div>
  );
}

/** `onCamera` is the white bar drawn over the live image; otherwise dark on a light page. */
export function StatusBar({ time = "9:41", onCamera = false }: { time?: string; onCamera?: boolean }) {
  const fg = onCamera ? "#fff" : APP.text;
  const bg = onCamera ? "#000" : "#fff";
  return (
    <div
      className="absolute inset-x-0 flex items-center justify-between"
      style={{ top: pt(18), padding: `0 ${pt(38)} 0 ${pt(48)}`, height: pt(24), zIndex: 20, color: fg }}
    >
      <span style={{ fontSize: pt(17), fontWeight: 600, textShadow: onCamera ? "0 1px 3px rgba(0,0,0,0.5)" : undefined }}>{time}</span>
      <span className="flex items-center" style={{ gap: pt(6) }}>
        <span className="flex items-end" style={{ gap: pt(1.5), height: pt(12) }}>
          {[4, 6.5, 9, 12].map((h) => (
            <span key={h} style={{ width: pt(3), height: pt(h), borderRadius: pt(1), background: fg }} />
          ))}
        </span>
        <span style={{ fontSize: pt(15), fontWeight: 600 }}>5G</span>
        <span
          className="flex items-center justify-center"
          style={{ width: pt(27), height: pt(13), borderRadius: pt(4), background: fg, color: bg, fontSize: pt(10), fontWeight: 700 }}
        >
          82
        </span>
      </span>
    </div>
  );
}

export function HomeIndicator() {
  return (
    <span
      className="absolute left-1/2 -translate-x-1/2 rounded-full"
      style={{ bottom: pt(8), width: pt(134), height: pt(5), background: APP.text, zIndex: 20 }}
    />
  );
}

/** The back row every pushed screen has: "‹ Camera" on the left, actions on the right. */
export function TopBar({ back, children }: { back: string; children?: ReactNode }) {
  return (
    <div
      className="absolute inset-x-0 flex items-center justify-between"
      style={{ top: pt(62), height: pt(44), padding: `0 ${pt(16)} 0 ${pt(8)}` }}
    >
      <span className="flex items-center" style={{ gap: pt(2), fontSize: pt(17), color: APP.text }}>
        <svg viewBox="0 0 24 24" fill="none" stroke={APP.text} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ width: pt(24), height: pt(24) }}>
          <path d="M15 5l-7 7 7 7" />
        </svg>
        {back}
      </span>
      <span className="flex items-center" style={{ gap: pt(18), fontSize: pt(17), color: APP.text }}>{children}</span>
    </div>
  );
}
