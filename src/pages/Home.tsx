import { useState, FormEvent, useCallback } from "react";
import { ArrowRight, MapPin, Zap, Users, Database, Sparkles, Plug, ShieldCheck } from "lucide-react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { Button } from "@/components/ui/button";
import { PhoneMockup, PhoneFrame } from "@/components/PhoneMockup";
import { FieldCaptureMockup } from "@/components/FieldCaptureMockup";
import { DetectionModelsMockup } from "@/components/DetectionModelsMockup";
import { GRAFFITI_DETECTION } from "@/components/captureScenes";
import { ScreenGallery } from "@/components/ScreenGallery";
import { UseCaseTicker } from "@/components/UseCaseTicker";
import { FrameLogMockup } from "@/components/FrameLogMockup";
import { APP_STORE_URL } from "@/lib/links";

// In dev: proxy through Vite (vite.config.ts forwards /mach7/api → :8080/api).
// In production (Cloudflare Pages): set VITE_API_BASE_URL to the deployed API
// server origin, e.g. https://api.mach7technologies.com
const API_BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const API_ORIGIN: string = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ?? "";
const CONTACT_EMAIL = "info@mach7technologies.com";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { executeRecaptcha } = useGoogleReCaptcha();

  const handleContact = useCallback(async (e: FormEvent) => {
    e.preventDefault();

    setSubmitting(true);
    setError(null);

    try {
      // Without a GoogleReCaptchaProvider (no site key), the hook's default
      // executeRecaptcha throws — treat the token as optional instead.
      let token: string | undefined;
      try {
        token = executeRecaptcha ? await executeRecaptcha("contact_form") : undefined;
      } catch {
        token = undefined;
      }

      const origin = API_ORIGIN || window.location.origin;
      const apiUrl = `${origin}${API_BASE}/api/contact`.replace(/([^:])\/\/+/, "$1/");

      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, org, message, recaptchaToken: token }),
      });

      if (res.ok) {
        setSent(true);
      } else {
        const data = await res.json().catch(() => ({})) as { error?: string };
        setError(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }, [executeRecaptcha, name, email, org, message]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_60%_-20%,_hsl(3_100%_59%_/_0.10),_transparent)] -z-10" />
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="flex flex-col gap-7 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-gps/10 border border-gps/25 px-4 py-1.5 text-sm font-semibold tracking-wide text-gps rounded-full w-fit">
              <span className="w-2 h-2 rounded-full bg-gps animate-pulse" />
              Now on the App Store
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
              Every frame.<br/>
              <span className="text-gps">
                Every coordinate.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Frame-by-frame GPS tagging, speed-adaptive capture, and live detection with your own model — simple enough for everyone on your team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button asChild size="lg" className="font-display font-semibold group h-13 px-8 text-base">
                <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                  Download on the App Store
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-display font-semibold h-13 px-8 text-base">
                <a href="#features">What Sets It Apart</a>
              </Button>
            </div>
          </div>
          <div className="mx-auto w-full lg:pt-6" style={{ maxWidth: "340px" }}>
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* USE CASE TICKER */}
      <UseCaseTicker />

      {/* CORE DIFFERENTIATORS */}
      <section id="features" className="py-28 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">Precision at every level.</h2>
            <p className="text-muted-foreground text-xl leading-relaxed">
              GPS bound to every frame. Adaptive capture rates. Expert accountability. Built for what serious field documentation demands.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 border border-border/60 bg-background/60 rounded-lg flex flex-col gap-5">
              <MapPin className="w-9 h-9 text-primary" />
              <h3 className="font-display font-semibold text-2xl">Frame-Level GPS Binding</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Every frame carries its own GPS coordinate. Not a session stamp — the frame. A precise, queryable location for every second of footage.
              </p>
            </div>
            <div className="p-8 border border-border/60 bg-background/60 rounded-lg flex flex-col gap-5">
              <Zap className="w-9 h-9 text-primary" />
              <h3 className="font-display font-semibold text-2xl">Speed-Adaptive Capture</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Capture by distance — one frame every N feet — and the rate follows your speed. Even coverage whether you're walking a site or driving a route. Fixed rates when you need them.
              </p>
            </div>
            <div className="p-8 border border-border/60 bg-background/60 rounded-lg flex flex-col gap-5">
              <Users className="w-9 h-9 text-primary" />
              <h3 className="font-display font-semibold text-2xl">Expert Mode + Coverage Proof</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Your inspector captures what they're trained to see. The app logs their GPS route. Expert judgment with verifiable coverage accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE DETECTION */}
      <section id="detection" className="py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-10">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#8E4EF0]/12 border border-[#8E4EF0]/35 px-4 py-1.5 text-sm font-semibold tracking-wide text-[#B692F8] rounded-full w-fit mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#8E4EF0]" />
                  Coming in version 1.2
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">Live detection, with your model.</h2>
                <p className="text-muted-foreground text-xl leading-relaxed">
                  Run an object-detection model on your photos as you capture. Each hit shows on the camera, on the session map and in the photo viewer, with the GPS position of the photo it was found in.
                </p>
              </div>
              <div className="flex flex-col gap-9">
                <div className="flex gap-5">
                  <Plug className="w-8 h-8 shrink-0 text-[#A77BF5] mt-1" />
                  <div>
                    <h4 className="font-display font-semibold text-xl mb-2">Connect your own model</h4>
                    <p className="text-muted-foreground text-lg leading-relaxed">Already trained a model for what you inspect? Connect it from Roboflow, Ultralytics, Hugging Face or your own HTTPS endpoint, and Geospector runs it on every photo.</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <Sparkles className="w-8 h-8 shrink-0 text-[#A77BF5] mt-1" />
                  <div>
                    <h4 className="font-display font-semibold text-xl mb-2">Or start with an example</h4>
                    <p className="text-muted-foreground text-lg leading-relaxed">Stop signs, crosswalks, illegal dumping and fire hydrants are ready to add with one tap, with a monthly allowance of example detections.</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <ShieldCheck className="w-8 h-8 shrink-0 text-[#A77BF5] mt-1" />
                  <div>
                    <h4 className="font-display font-semibold text-xl mb-2">You decide what gets sent</h4>
                    <p className="text-muted-foreground text-lg leading-relaxed">Photos go to a model's service only after you agree to a notice naming it, and you can stop at any time.</p>
                  </div>
                </div>
              </div>
              <p className="text-base text-muted-foreground">
                Live Detection is included with every Geospector Pro subscription.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-5 sm:gap-8 w-full max-w-[560px] mx-auto">
              <PhoneFrame label="A hit on the camera">
                <FieldCaptureMockup {...GRAFFITI_DETECTION} />
              </PhoneFrame>
              <PhoneFrame label="Example models and your own">
                <DetectionModelsMockup />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="py-28 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 aspect-square w-full overflow-hidden rounded-xl border border-border/40">
              <FrameLogMockup />
            </div>
            <div className="order-1 lg:order-2 flex flex-col gap-12">
              <div>
                <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">Video. Photo. Manual.</h2>
                <p className="text-muted-foreground text-xl leading-relaxed">
                  Three capture modes — automated or fully manual — all GPS-tagged, all in one app.
                </p>
              </div>
              <div className="flex flex-col gap-10">
                <div className="flex gap-5">
                  <div className="w-11 h-11 shrink-0 rounded-full bg-primary/15 border border-primary/30 text-primary flex items-center justify-center font-display text-base font-bold">1</div>
                  <div>
                    <h4 className="font-display font-semibold text-xl mb-2">Video capture — fixed or dynamic FPS</h4>
                    <p className="text-muted-foreground text-lg leading-relaxed">Record continuous GPS-tagged video at a set frame rate, or capture by distance so your speed drives the frame rate and coverage stays evenly spaced along the route.</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-11 h-11 shrink-0 rounded-full bg-primary/15 border border-primary/30 text-primary flex items-center justify-center font-display text-base font-bold">2</div>
                  <div>
                    <h4 className="font-display font-semibold text-xl mb-2">Photo capture — fixed or dynamic interval</h4>
                    <p className="text-muted-foreground text-lg leading-relaxed">Snap GPS-tagged photos at a fixed time interval, or use dynamic spacing so the app adjusts the capture rate to your pace — spacing shots by distance, not by the clock.</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-11 h-11 shrink-0 rounded-full bg-primary/15 border border-primary/30 text-primary flex items-center justify-center font-display text-base font-bold">3</div>
                  <div>
                    <h4 className="font-display font-semibold text-xl mb-2">Manual photo — expert-directed</h4>
                    <p className="text-muted-foreground text-lg leading-relaxed">Tap to shoot on your schedule — a field inspector's shutter, not the clock's. Every frame still gets a GPS tag, and your GPX route records the walk-around for post-processing.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECS */}
      <section id="specs" className="py-28">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">Built different. By design.</h2>
            <p className="text-muted-foreground text-xl leading-relaxed">
              Four capabilities. One tool. Purpose-built for serious field documentation.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="border border-border/60 p-8 bg-card rounded-lg">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">1</span>
                <span className="text-sm font-semibold text-foreground/80 tracking-wide">Frame Telemetry</span>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">GPS on every frame and photo — not the session. Every pixel of footage has an exact, retrievable position on Earth.</p>
            </div>
            <div className="border border-border/60 p-8 bg-card rounded-lg">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">2</span>
                <span className="text-sm font-semibold text-foreground/80 tracking-wide">Adaptive FPS</span>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">Vehicle speed drives the frame rate in real-time. No missed coverage. No wasted storage. Fixed interval when you need it.</p>
            </div>
            <div className="border border-border/60 p-8 bg-card rounded-lg">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">3</span>
                <span className="text-sm font-semibold text-foreground/80 tracking-wide">Video + Photo Modes</span>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">Continuous GPS-tagged video or deliberate photo capture — each with fixed-rate or speed-adaptive FPS. Same GPS record throughout, full spatial accountability.</p>
            </div>
            <div className="border border-border/60 p-8 bg-card rounded-lg">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">4</span>
                <span className="text-sm font-semibold text-foreground/80 tracking-wide">GIS-Ready Exports</span>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">Local-first and fully offline. Export GeoJSON, GPX, and CSV for QGIS, ArcGIS, or Google Earth — or sync to Geospector Cloud.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SCREENSHOTS */}
      <ScreenGallery />

      {/* CONTACT */}
      <section id="contact" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,_hsl(3_100%_59%_/_0.06),_transparent)] -z-10" />
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-12">
            <Database className="w-12 h-12 mx-auto text-primary mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">Equip your team.</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Geospector is available now on the App Store. Rolling it out across a team, or need a workflow we don't cover yet? Tell us about it.
            </p>
          </div>

          {sent ? (
            <div className="border border-primary/30 bg-primary/8 p-8 text-center rounded-lg">
              <p className="font-display font-semibold text-xl mb-2">Message sent!</p>
              <p className="text-lg text-muted-foreground">
                We'll be in touch at {email || CONTACT_EMAIL}.
              </p>
            </div>
          ) : (
            <form onSubmit={handleContact} className="flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="text-sm font-semibold text-foreground/80">Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your name"
                    className="bg-card border border-border rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-org" className="text-sm font-semibold text-foreground/80">Organization</label>
                  <input
                    id="contact-org"
                    type="text"
                    value={org}
                    onChange={e => setOrg(e.target.value)}
                    placeholder="Company, agency, or group"
                    className="bg-card border border-border rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-sm font-semibold text-foreground/80">Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="bg-card border border-border rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-sm font-semibold text-foreground/80">Message *</label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Describe your use case, team size, and current documentation workflow..."
                  className="bg-card border border-border rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>
              {error && (
                <p className="text-sm text-red-500">{error}</p>
              )}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-1">
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="font-display font-semibold h-13 px-8 text-base w-full sm:w-auto"
                >
                  {submitting ? "Sending…" : "Send Message"}
                </Button>
                <p className="text-sm text-muted-foreground">
                  Protected by reCAPTCHA
                </p>
              </div>
            </form>
          )}

          <p className="mt-12 text-center text-base text-muted-foreground">
            Available now for iPhone.{" "}
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              Download on the App Store
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
