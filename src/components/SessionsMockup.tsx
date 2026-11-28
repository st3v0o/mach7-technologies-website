import { CloudCheck, Map as MapIcon } from "lucide-react";
import { APP, pt, AppScreen, StatusBar, HomeIndicator, TopBar } from "@/components/appScreen";

// Recreates the Sessions screen in Geospector 1.2 (app/(tabs)/log.tsx): what
// you captured, newest first, each with a sketch of its route.

interface Session {
  title: string;
  meta: string;
  /** Route sketch as an SVG path in a 44×44 box. */
  route: string;
  job?: boolean;
}

const DAYS: { label: string; sessions: Session[] }[] = [
  {
    label: "Today",
    sessions: [
      { title: "Elm St stop signs", meta: "48 photos · 0.6 mi", route: "M6 34 L16 30 L22 20 L32 16 L38 8" },
      { title: "Route 9 corridor", meta: "1,204 frames · 11.8 mi", route: "M5 22 C14 10 22 34 30 22 S38 12 40 14" },
      { title: "Hydrant inspection", meta: "17 photos · 0.3 mi", route: "M8 10 L8 30 L24 30 L24 14 L36 14", job: true },
    ],
  },
  {
    label: "Yesterday",
    sessions: [
      { title: "ADA Sidewalk Survey", meta: "62 photos · 1.1 mi", route: "M6 36 L14 24 L26 26 L38 10" },
      { title: "Trail Surface Audit", meta: "118 photos · 2.4 mi", route: "M6 12 C18 14 10 30 22 30 S34 22 38 34" },
      { title: "Parks Asset Audit", meta: "9 photos", route: "M10 30 L20 18 L34 22" },
    ],
  },
];

export function SessionsMockup() {
  return (
    <AppScreen>
      <StatusBar />
      <TopBar back="Camera">
        <MapIcon stroke={APP.text} strokeWidth={1.8} style={{ width: pt(22), height: pt(22) }} />
        <span>Select</span>
      </TopBar>
      <div className="absolute inset-x-0 flex flex-col" style={{ top: pt(112), padding: `0 ${pt(20)}`, gap: pt(14) }}>
        <div style={{ fontSize: pt(30), fontWeight: 700, letterSpacing: pt(-0.4) }}>Sessions</div>
        {DAYS.map((day) => (
          <div key={day.label} className="flex flex-col" style={{ gap: pt(8) }}>
            <span style={{ fontSize: pt(13), fontWeight: 600, letterSpacing: pt(0.4), textTransform: "uppercase", color: APP.textSecondary, paddingLeft: pt(4) }}>
              {day.label}
            </span>
            <div className="flex flex-col overflow-hidden" style={{ borderRadius: pt(14), background: APP.separator, gap: pt(0.6) }}>
              {day.sessions.map((s) => (
                <div key={s.title} className="flex items-center" style={{ padding: `${pt(10)} ${pt(14)} ${pt(10)} ${pt(10)}`, gap: pt(12), background: APP.elevated }}>
                  <svg viewBox="0 0 44 44" className="shrink-0" style={{ width: pt(52), height: pt(52), borderRadius: pt(10), background: APP.fill }}>
                    <path d={s.route} fill="none" stroke={APP.link} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex-1 flex flex-col min-w-0" style={{ gap: pt(2) }}>
                    <span className="flex items-center" style={{ gap: pt(6) }}>
                      <span className="truncate" style={{ fontSize: pt(16), fontWeight: 600 }}>{s.title}</span>
                      {s.job && (
                        <span style={{ fontSize: pt(10), fontWeight: 800, letterSpacing: pt(0.6), padding: `${pt(2)} ${pt(5)}`, borderRadius: pt(5), color: "#9A4A00", background: "rgba(255,149,0,0.16)" }}>
                          JOB
                        </span>
                      )}
                    </span>
                    <span className="truncate" style={{ fontSize: pt(13), color: APP.textSecondary }}>
                      {s.meta}
                    </span>
                  </div>
                  <CloudCheck stroke={APP.textSecondary} strokeWidth={1.6} className="shrink-0" style={{ width: pt(22), height: pt(22) }} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <HomeIndicator />
    </AppScreen>
  );
}
