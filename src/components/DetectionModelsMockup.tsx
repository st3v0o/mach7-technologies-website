import type { ReactNode } from "react";
import { Check, Plus } from "lucide-react";
import { APP, pt, AppScreen, StatusBar, HomeIndicator, TopBar } from "@/components/appScreen";

// Recreates Settings > Detection models in Geospector 1.2
// (app/detection-models.tsx): the ready-made example models, then the models
// the subscriber connected themselves.

const EXAMPLES = [
  { name: "Stop signs", desc: "Finds stop signs along the road.", added: true },
  { name: "Crosswalks", desc: "Finds painted crosswalks.", added: false },
  { name: "Illegal dumping", desc: "Finds dumped waste, bulky items and abandoned carts.", added: false },
  { name: "Fire hydrants", desc: "Finds fire hydrants.", added: false },
];

const OWN = [
  { name: "Graffiti", host: "serverless.roboflow.com", inUse: true },
  { name: "Pavement cracks", host: "predict.ultralytics.com", inUse: false },
];

export function DetectionModelsMockup() {
  return (
    <AppScreen>
      <StatusBar />
      <TopBar back="Settings" />
      <div className="absolute inset-x-0 flex flex-col" style={{ top: pt(112), padding: `0 ${pt(20)}`, gap: pt(18) }}>
        <div style={{ fontSize: pt(30), fontWeight: 700, letterSpacing: pt(-0.4) }}>Detection models</div>

        <Section title="Example models" note="Ready-made models you can try without connecting your own. 212 of 1,500 example detections used this month.">
          {EXAMPLES.map((m) => (
            <Row key={m.name} title={m.name} sub={m.desc}>
              {m.added ? (
                <span style={{ fontSize: pt(14), fontWeight: 600, color: APP.textSecondary }}>Added</span>
              ) : (
                <span
                  className="flex items-center justify-center"
                  style={{ height: pt(32), padding: `0 ${pt(16)}`, borderRadius: pt(16), background: APP.primary, color: "#fff", fontSize: pt(14), fontWeight: 700 }}
                >
                  Add
                </span>
              )}
            </Row>
          ))}
        </Section>

        <Section title="Your models">
          {OWN.map((m) => (
            <Row key={m.name} title={m.name} sub={m.inUse ? `${m.host} · In use for detection` : m.host}>
              {m.inUse && <Check stroke={APP.detection} strokeWidth={2.6} style={{ width: pt(20), height: pt(20) }} />}
            </Row>
          ))}
        </Section>

        <span
          className="flex items-center justify-center"
          style={{ height: pt(54), gap: pt(8), borderRadius: pt(14), background: APP.fill, fontSize: pt(17), fontWeight: 600 }}
        >
          <Plus stroke={APP.text} strokeWidth={2.2} style={{ width: pt(19), height: pt(19) }} />
          Connect a model
        </span>
      </div>
      <HomeIndicator />
    </AppScreen>
  );
}

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col" style={{ gap: pt(8) }}>
      <span style={{ fontSize: pt(13), fontWeight: 600, letterSpacing: pt(0.4), textTransform: "uppercase", color: APP.textSecondary, paddingLeft: pt(4) }}>
        {title}
      </span>
      <div className="flex flex-col overflow-hidden" style={{ borderRadius: pt(14), background: APP.separator, gap: pt(0.6) }}>
        {children}
      </div>
      {note && <span style={{ fontSize: pt(12.5), lineHeight: 1.4, color: APP.textSecondary, padding: `0 ${pt(4)}` }}>{note}</span>}
    </div>
  );
}

function Row({ title, sub, children }: { title: string; sub: string; children?: ReactNode }) {
  return (
    <div className="flex items-center" style={{ minHeight: pt(58), padding: `${pt(8)} ${pt(14)}`, gap: pt(10), background: APP.elevated }}>
      <div className="flex-1 flex flex-col min-w-0">
        <span className="truncate" style={{ fontSize: pt(16), fontWeight: 600 }}>{title}</span>
        <span className="truncate" style={{ fontSize: pt(13), color: APP.textSecondary, marginTop: pt(1) }}>{sub}</span>
      </div>
      {children}
    </div>
  );
}
