import { ChevronDown, Images, Navigation, Pause, SlidersHorizontal, Square } from "lucide-react";
import { APP, pt, AppScreen, StatusBar, HomeIndicator } from "@/components/appScreen";

const BASE = import.meta.env.BASE_URL;

// Recreates the Geospector 1.2 camera screen (app/(tabs)/index.tsx in the app
// repo) over a field photo: the live image on top with its pills, and the
// control tray under it. Sizes are in iPhone points on a 402pt-wide screen.

type CaptureMode = "video" | "photo" | "manual";

export interface DetectionBox {
  /** Fractions of the camera image, from its top-left. */
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  confidence: number;
}

interface FieldCaptureMockupProps {
  photoFile: string;
  alt: string;
  /** CSS object-position for the photo, when the default centre crop hides the subject. */
  photoPosition?: string;
  jobName?: string;
  mode: CaptureMode;
  /** GPS pill, as the app prints it: "GPS ±12 ft". */
  gps?: string;
  /** Line under the mode switch: "A photo every 25 ft as you move". */
  hint: string;
  /** While recording, the tray shows these instead of the mode switch. */
  recording?: { time: string; count: number; distance: string; speed: string };
  /** Manual mode: the "Record track" button, or its running clock. */
  track?: string | true;
  zoom?: 0 | 1 | 2;
  /** Photos still uploading, shown on the Sessions thumbnail. */
  uploading?: number;
  /** Live detection: the chip's text and the boxes drawn on the image. */
  detection?: { chip: string; boxes?: DetectionBox[] };
}

const MODES: { id: CaptureMode; label: string }[] = [
  { id: "video", label: "Video" },
  { id: "photo", label: "Auto Photo" },
  { id: "manual", label: "Manual" },
];
const ZOOM_STEPS = ["0.5×", "1×", "2×"];
const PILL = {
  height: pt(36), padding: `0 ${pt(14)}`, borderRadius: pt(18), gap: pt(8),
  background: APP.overlayPill, color: APP.text, fontSize: pt(14), fontWeight: 600,
} as const;

export function FieldCaptureMockup({
  photoFile, alt, photoPosition = "center", jobName, mode, gps = "GPS ±12 ft", hint, recording, track, zoom = 1, uploading, detection,
}: FieldCaptureMockupProps) {
  const src = `${BASE}screenshots/${photoFile}`;
  const hit = detection?.boxes?.[0];

  return (
    <AppScreen>
      {/* ── Live image ── */}
      <div
        className="absolute inset-x-0 top-0 overflow-hidden bg-black"
        style={{ bottom: pt(APP.trayHeight), borderBottomLeftRadius: pt(28), borderBottomRightRadius: pt(28) }}
      >
        <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: photoPosition }} />
        <div
          className="absolute inset-x-0 top-0 pointer-events-none"
          style={{ height: pt(140), background: "linear-gradient(to bottom, rgba(0,0,0,0.32), transparent)" }}
        />

        {detection?.boxes?.map((b) => (
          <div
            key={b.label}
            className="absolute"
            style={{
              left: `${b.x * 100}%`, top: `${b.y * 100}%`, width: `${b.w * 100}%`, height: `${b.h * 100}%`,
              border: `${pt(2)} solid ${APP.detection}`, borderRadius: pt(3),
            }}
          >
            <span
              className="absolute whitespace-nowrap"
              style={{
                left: pt(-2), top: pt(-2), padding: `${pt(1)} ${pt(4)}`, borderRadius: pt(3),
                background: APP.detection, color: "#fff", fontSize: pt(11), fontWeight: 700,
              }}
            >
              {b.label} {Math.round(b.confidence * 100)}%
            </span>
          </div>
        ))}

        {/* GPS, then the job or the recording clock */}
        <div className="absolute flex items-center justify-between" style={{ top: pt(68), left: pt(16), right: pt(16), gap: pt(10) }}>
          <span className="flex items-center shrink-0" style={PILL}>
            <span className="rounded-full" style={{ width: pt(8), height: pt(8), background: APP.successFill }} />
            {gps}
          </span>
          {recording ? (
            <span className="flex items-center shrink-0" style={{ ...PILL, fontSize: pt(16), fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
              <span className="rounded-full" style={{ width: pt(10), height: pt(10), background: APP.rec }} />
              {recording.time}
            </span>
          ) : (
            <span className="flex items-center min-w-0" style={{ ...PILL, gap: pt(5), paddingRight: pt(11), maxWidth: pt(210) }}>
              <span className="truncate">{jobName ?? "No job"}</span>
              <ChevronDown stroke={APP.text} strokeWidth={2.4} className="shrink-0" style={{ width: pt(15), height: pt(15) }} />
            </span>
          )}
        </div>

        {detection && (
          <div className="absolute flex" style={{ top: pt(114), left: pt(16) }}>
            <span className="flex items-center" style={{ ...PILL, gap: pt(7), paddingLeft: pt(12) }}>
              <span className="rounded-full" style={{ width: pt(8), height: pt(8), background: APP.detection }} />
              {detection.chip}
            </span>
          </div>
        )}

        {hit && (
          <div
            className="absolute flex items-center"
            style={{
              left: pt(16), right: pt(16), bottom: pt(64), gap: pt(12), padding: pt(8), paddingRight: pt(14),
              borderRadius: pt(14), background: APP.elevated,
            }}
          >
            <span className="relative overflow-hidden shrink-0" style={{ width: pt(33), height: pt(44), borderRadius: pt(8), background: APP.fill }}>
              <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover" />
            </span>
            <span className="flex flex-col min-w-0" style={{ gap: pt(2) }}>
              <span className="truncate" style={{ fontSize: pt(16), fontWeight: 700 }}>{hit.label}</span>
              <span style={{ fontSize: pt(13), color: APP.textSecondary }}>{Math.round(hit.confidence * 100)}%</span>
            </span>
          </div>
        )}

        {/* Zoom steps */}
        <div className="absolute inset-x-0 flex justify-center" style={{ bottom: pt(14), gap: pt(8) }}>
          {ZOOM_STEPS.map((label, i) => (
            <span
              key={label}
              className="flex items-center justify-center"
              style={{
                minWidth: pt(38), height: pt(38), padding: `0 ${pt(4)}`, borderRadius: pt(19),
                background: i === zoom ? "#fff" : APP.onCameraDim,
                color: APP.text, fontSize: pt(13), fontWeight: i === zoom ? 700 : 600,
              }}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Recording: a red frame round the whole image */}
        {recording && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ border: `${pt(4)} solid ${APP.rec}`, borderRadius: `${pt(50)} ${pt(50)} ${pt(28)} ${pt(28)}` }}
          />
        )}
      </div>

      <StatusBar onCamera />

      {/* ── Control tray ── */}
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col"
        style={{ height: pt(APP.trayHeight), padding: `${pt(14)} ${pt(24)} 0`, gap: pt(8), background: APP.background }}
      >
        {recording ? (
          <div className="flex items-center" style={{ height: pt(78) }}>
            <Stat value={recording.count.toLocaleString("en-US")} label={mode === "video" ? "Frames" : "Photos"} />
            <Stat value={recording.distance} label="Distance" />
            <Stat value={recording.speed} label="Speed" />
          </div>
        ) : (
          <div className="flex flex-col" style={{ height: pt(78), gap: pt(8) }}>
            <div className="flex" style={{ padding: pt(3), gap: pt(2), borderRadius: pt(12), background: APP.fill }}>
              {MODES.map((m) => {
                const on = m.id === mode;
                return (
                  <span
                    key={m.id}
                    className="flex-1 flex items-center justify-center"
                    style={{
                      height: pt(36), borderRadius: pt(9), fontSize: pt(14), fontWeight: on ? 700 : 600,
                      background: on ? "#fff" : "transparent", color: on ? APP.text : APP.segmentText,
                      boxShadow: on ? "0 1px 3px rgba(0,0,0,0.12)" : undefined,
                    }}
                  >
                    {m.label}
                  </span>
                );
              })}
            </div>
            <div className="flex items-center justify-center" style={{ height: pt(28), gap: pt(10) }}>
              <span className="truncate" style={{ fontSize: pt(13), color: APP.textSecondary }}>{hint}</span>
              {mode === "manual" && track && <TrackButton track={track} />}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between" style={{ height: pt(84) }}>
          {recording ? (
            <SideButton><Pause fill={APP.text} stroke="none" style={{ width: pt(22), height: pt(22) }} /></SideButton>
          ) : (
            <span className="relative" style={{ width: pt(52), height: pt(52) }}>
              <span
                className="absolute inset-0 flex items-center justify-center overflow-hidden"
                style={{ borderRadius: pt(14), background: APP.fill, border: `${pt(0.5)} solid ${APP.border}` }}
              >
                {uploading != null ? (
                  <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <Images stroke={APP.textSecondary} strokeWidth={1.6} style={{ width: pt(22), height: pt(22) }} />
                )}
              </span>
              {uploading ? (
                <span
                  className="absolute flex items-center justify-center"
                  style={{
                    top: pt(-6), right: pt(-6), minWidth: pt(22), height: pt(22), padding: `0 ${pt(5)}`, borderRadius: pt(11),
                    background: APP.primary, color: "#fff", border: `${pt(2)} solid ${APP.background}`, fontSize: pt(11), fontWeight: 700,
                  }}
                >
                  {uploading}
                </span>
              ) : null}
            </span>
          )}

          <span
            className="flex items-center justify-center rounded-full"
            style={{ width: pt(80), height: pt(80), border: `${pt(4)} solid ${APP.primary}` }}
          >
            {recording ? (
              <span style={{ width: pt(30), height: pt(30), borderRadius: pt(8), background: APP.rec }} />
            ) : (
              <span className="rounded-full" style={{ width: pt(62), height: pt(62), background: mode === "manual" ? APP.primary : APP.rec }} />
            )}
          </span>

          {recording ? (
            <span style={{ width: pt(52), height: pt(52) }} />
          ) : (
            <SideButton><SlidersHorizontal stroke={APP.text} strokeWidth={1.8} style={{ width: pt(23), height: pt(23) }} /></SideButton>
          )}
        </div>
      </div>

      <HomeIndicator />
    </AppScreen>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex-1 flex flex-col items-center">
      <span style={{ fontSize: pt(24), fontWeight: 700, fontVariantNumeric: "tabular-nums", lineHeight: 1.15 }}>{value}</span>
      <span style={{ fontSize: pt(11), fontWeight: 600, letterSpacing: pt(0.8), textTransform: "uppercase", color: APP.textSecondary, marginTop: pt(4) }}>
        {label}
      </span>
    </div>
  );
}

function SideButton({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center justify-center rounded-full" style={{ width: pt(52), height: pt(52), background: APP.fill }}>
      {children}
    </span>
  );
}

function TrackButton({ track }: { track: string | true }) {
  const on = typeof track === "string";
  const fg = on ? "#fff" : APP.text;
  const Icon = on ? Square : Navigation;
  return (
    <span
      className="flex items-center shrink-0"
      style={{
        gap: pt(5), height: pt(28), padding: `0 ${pt(10)}`, borderRadius: pt(14),
        background: on ? APP.primary : APP.fill, color: fg, fontSize: pt(12), fontWeight: 600,
      }}
    >
      <Icon fill={fg} stroke={fg} style={{ width: pt(11), height: pt(11) }} />
      {on ? `Stop track · ${track}` : "Record track"}
    </span>
  );
}
