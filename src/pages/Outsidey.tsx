import { useEffect, useState } from "react";
import { ArrowRight, X, Bell, CalendarDays, Fish, Layers, ListOrdered, Map, MapPin, Mountain, ShieldCheck, Sparkles, Target, Tent, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OUTSIDEY_APP_STORE_URL, OUTSIDEY_FROM_AD, OUTSIDEY_SITE_URL } from "@/lib/links";

const SHOTS = [
  { src: "/outsidey/1-map.jpg", label: "The map: every place rated for today" },
  { src: "/outsidey/2-detail.jpg", label: "Why a place got its rating, with links to the sources" },
  { src: "/outsidey/3-stocking.jpg", label: "The stocking map: waters colored by how recently they were stocked" },
  { src: "/outsidey/4-trout.jpg", label: "Trout near you, ranked for today or the weekend" },
  { src: "/outsidey/5-weekend.jpg", label: "Saturday and Sunday forecasts" },
  { src: "/outsidey/6-pin.jpg", label: "Press and hold the map to drop a pin and check nearby" },
  { src: "/outsidey/7-nottoday.jpg", label: "A place rated “Not today,” and why" },
];

// New in the latest version (1.4). Plus marks what needs the optional subscription.
const NEW = [
  { icon: Target, title: "Hunt tab", text: "Public hunting lands now have their own tab, checked every morning like the rest of the app.", plus: false },
  { icon: Layers, title: "Stocking map", text: "Shows every stocked water on the map, colored by how recently it was stocked, with the number of days since.", plus: true },
  { icon: MapPin, title: "Check near any place", text: "Press and hold the map to drop a pin, type an address or GPS coordinates, or tap “Check nearby” on a place.", plus: false },
  { icon: Fish, title: "Catfish ponds", text: "“Trout near you” can now rank community ponds stocked with catfish, in states that stock them.", plus: true },
];

// The states live in the app today (the site's daily build adds them one at a time).
const STATES = ["Virginia", "Maryland", "Delaware", "Connecticut", "Washington DC", "West Virginia", "North Carolina", "Tennessee", "Kentucky", "Alabama", "Georgia", "Illinois", "Florida", "Arizona", "Colorado", "California", "Alaska", "Maine", "Rhode Island", "New Hampshire", "Vermont", "New Jersey", "Massachusetts", "New York", "South Carolina", "Pennsylvania", "Indiana", "Ohio", "Mississippi", "Michigan", "Louisiana", "Wisconsin", "Missouri", "Oklahoma", "Iowa", "Kansas", "Nebraska", "South Dakota", "Wyoming", "Montana", "Utah", "Minnesota", "Idaho", "Nevada", "North Dakota", "New Mexico", "Texas", "Washington", "Oregon", "Arkansas", "Hawaii"];

function OutsideyPhone() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % SHOTS.length), 3500);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="w-full flex flex-col items-center gap-5 select-none">
      <div
        className="relative w-full rounded-[3rem] bg-[#1c1c20] p-[10px]"
        style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.65), 0 0 0 1px #2c2c32, inset 0 0 0 1px #3a3a42, 0 0 80px rgba(45,212,191,0.10)" }}
      >
        <div className="relative overflow-hidden rounded-[2.4rem] bg-black" style={{ aspectRatio: "1320 / 2868" }}>
          {SHOTS.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={i === current ? s.label : ""}
              aria-hidden={i !== current}
              loading={i === 0 ? "eager" : "lazy"}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ opacity: i === current ? 1 : 0, transition: "opacity 1s ease-in-out" }}
            />
          ))}
        </div>
      </div>
      <p className="text-sm text-muted-foreground text-center min-h-[2.5rem] max-w-[260px]">{SHOTS[current].label}</p>
    </div>
  );
}

// What the optional subscription adds, for the Plus section near the top of the page.
const PLUS = [
  { icon: Fish, title: "Stocking dates and alerts", text: "Shows when each stream and lake was last stocked, and sends a notification when a water you saved is stocked again." },
  { icon: ListOrdered, title: "Trout near you", text: "Ranks the stocked waters near you, or near any address or pin, for today or the weekend, by how recently they were stocked, river flow and water temperature." },
  { icon: Layers, title: "Stocking map", text: "Shows every stocked water on the map, colored by how recently it was stocked, with the number of days since." },
  { icon: Fish, title: "Catfish ponds", text: "Ranks community ponds stocked with catfish, in states that stock them." },
];

const FEATURES: { icon: typeof Fish; title: string; text: string; plus?: boolean }[] = [
  { icon: ShieldCheck, title: "A rating for every place", text: "Each trail, campground, fishing spot and boat ramp is rated “Good to go,” “Go with care” or “Not today.” Tap a place to see the reasons, each with a link to its source." },
  { icon: Mountain, title: "Closures", text: "Park, forest and refuge closures, hunting seasons on public land, burn bans and road closures, from the agencies that post them. Public hunting lands have their own tab." },
  { icon: Waves, title: "Rivers, lakes and tides", text: "River levels and flows, lake levels compared with normal, tides at coastal ramps, and beach and algae advisories. It also flags the days after heavy rain when swimming isn't advised." },
  { icon: Fish, title: "Trout waters", text: "Every stocked stream and lake with today's flow, weather and closures, and its regulations in plain words: catch and release, delayed harvest, special limits." },
  { icon: Fish, title: "Stocking dates and alerts", text: "With Outsidey Plus, see the date each stream and lake was last stocked, and get a notification when a water you saved is stocked again.", plus: true },
  { icon: CalendarDays, title: "The weekend ahead", text: "Switch to Saturday or Sunday to see that day's forecast, closures and hunting days, and when storms are likely to start. Outsidey also shows sunset, so you know how much daylight you have." },
  { icon: ListOrdered, title: "Trout near you", text: "With Outsidey Plus, see the stocked waters near you, or near any address or pin, ranked for today or the weekend by how recently they were stocked, river flow and water temperature.", plus: true },
];

// Sends an event to Google Analytics (the tag is in index.html). Does nothing if the tag was blocked.
function track(event: string, params: Record<string, string> = {}) {
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", event, { app: "outsidey", ...params });
}

// Where on the page an App Store link sits, for the app_store_click event.
function placement(a: Element) {
  if (a.closest("[role=dialog]")) return "welcome_card";
  if (a.closest("nav, header")) return "navbar";
  if (a.closest("footer")) return "footer";
  return a.closest("section")?.id || "hero";
}

// A welcome card for people who arrive from an ad (?ct=<campaign>). It sits at the bottom of the screen, leaves the
// page readable behind it and closes for good in that tab. The trial itself can only be started inside the app.
function AdWelcome() {
  const [open, setOpen] = useState(() => OUTSIDEY_FROM_AD && sessionStorage.getItem("outsidey-welcome") !== "closed");
  if (!open) return null;
  const close = () => {
    sessionStorage.setItem("outsidey-welcome", "closed");
    setOpen(false);
  };
  const dismiss = () => {
    track("ad_welcome_close");
    close();
  };
  return (
    <div role="dialog" aria-label="Try Outsidey Plus free for 7 days" className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-5 pointer-events-none">
      <div className="pointer-events-auto relative mx-auto max-w-lg rounded-xl border border-amber-400/40 bg-card p-5 pr-12 shadow-2xl shadow-black/60">
        <button type="button" onClick={dismiss} aria-label="Close" className="absolute right-3 top-3 rounded-md p-1.5 text-muted-foreground hover:text-foreground">
          <X className="h-5 w-5" />
        </button>
        <div className="font-display text-xl font-bold">
          Try Outsidey Plus <span className="text-amber-300">free for 7 days</span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          Plus shows when trout waters near you were stocked, alerts you when a saved water is stocked again, and ranks them for today or the weekend. Start the trial in the app, on the Fish tab. After 7 days it's $19.99 a year in the US.
        </p>
        <Button asChild size="lg" className="mt-4 w-full font-display font-semibold group">
          <a href={OUTSIDEY_APP_STORE_URL} target="_blank" rel="noopener noreferrer" onClick={close}>
            Download on the App Store
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>
        <p className="mt-2 text-center text-xs text-muted-foreground">The app is free. Plus is optional.</p>
      </div>
    </div>
  );
}

export default function Outsidey() {
  // Count taps on any App Store link while this page is open, including the ones in the navbar and footer.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href*="apps.apple.com"]');
      if (a) track("app_store_click", { link_placement: placement(a) });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return (
    <div className="flex flex-col">
      <AdWelcome />
      {/* HERO */}
      <section className="relative pt-16 pb-20 md:pt-32 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_60%_-20%,_hsl(172_66%_50%_/_0.12),_transparent)] -z-10" />
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="flex flex-col gap-7 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-gps/10 border border-gps/25 px-4 py-1.5 text-sm font-semibold tracking-wide text-gps rounded-full w-fit">
              <span className="w-2 h-2 rounded-full bg-gps animate-pulse" />
              Free on the App Store
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
              Where can I go<br />
              <span className="text-primary">today?</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Before you drive an hour to a trailhead, find out whether it's closed, flooded or in the middle of deer season. Every morning Outsidey checks park notices, weather, river gauges and trout stocking reports for you.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 pt-2">
              <Button asChild size="lg" className="font-display font-semibold group h-13 px-8 text-base">
                <a href={OUTSIDEY_APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                  Download on the App Store
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              {/* On a phone the Plus trial sits right under the Download button, so it shows without scrolling. */}
              <a href="#plus" className="block sm:order-last sm:w-full rounded-lg border border-amber-400/40 bg-amber-400/5 p-4 hover:bg-amber-400/10 transition-colors">
                <div className="font-display text-lg font-bold">
                  Outsidey Plus: <span className="text-amber-300">free for 7 days</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  Plus shows when trout waters near you were stocked, alerts you when a saved water is stocked again, and ranks them for today or the weekend. After the trial it's $19.99 a year in the US. See what Plus adds
                  <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
                </p>
              </a>
              <Button asChild variant="outline" size="lg" className="font-display font-semibold h-13 px-8 text-base">
                <a href={OUTSIDEY_SITE_URL} target="_blank" rel="noopener noreferrer">
                  <Map className="mr-2 h-4 w-4" />
                  Open the web map
                </a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">No account, no ads, no tracking. Your location stays on your phone.</p>
            <a href="#new" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline w-fit">
              <Sparkles className="w-4 h-4" />
              New in version 1.4: a Hunt tab, a stocking map and a pin you can drop anywhere
            </a>
          </div>
          <div className="mx-auto w-full lg:pt-6" style={{ maxWidth: "340px" }}>
            <OutsideyPhone />
          </div>
        </div>
      </section>

      {/* OUTSIDEY PLUS */}
      <section id="plus" className="py-20 border-t border-amber-400/30 bg-amber-400/5 scroll-mt-16">
        <div className="container mx-auto px-4 grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">
              Outsidey Plus: <span className="text-amber-300">7 days free</span>
            </h2>
            <p className="text-muted-foreground text-xl leading-relaxed">
              Outsidey Plus is an optional subscription for trout anglers. After the 7-day trial it's $19.99 a year in the US. Everything else in the app stays free.
            </p>
            <ul className="mt-8 flex flex-col gap-5">
              {PLUS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <Icon className="w-7 h-7 text-amber-300 shrink-0 mt-1" />
                  <div>
                    <div className="font-display font-semibold text-xl">{title}</div>
                    <p className="text-muted-foreground leading-relaxed text-lg">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <h3 className="font-display font-semibold text-xl mt-10 mb-3">How to start the trial</h3>
            <ol className="list-decimal pl-6 text-lg text-muted-foreground leading-relaxed">
              <li>Download Outsidey. The app is free.</li>
              <li>On the Fish tab, tap the Plus row above the list.</li>
              <li>Start the 7-day trial. You pay nothing if you cancel in your App Store settings at least a day before it ends.</li>
            </ol>
            <Button asChild size="lg" className="mt-8 font-display font-semibold group h-13 px-8 text-base">
              <a href={OUTSIDEY_APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                Download on the App Store
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full max-w-md mx-auto lg:w-[340px] xl:w-[420px]">
            {[SHOTS[3], SHOTS[2]].map((s) => (
              <img key={s.src} src={s.src} alt={s.label} loading="lazy" className="w-full rounded-[1.6rem] border border-border/60 shadow-2xl" />
            ))}
          </div>
        </div>
      </section>

      {/* NEW IN THIS VERSION */}
      <section id="new" className="py-28 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">New in version 1.4</h2>
            <p className="text-muted-foreground text-xl leading-relaxed">
              Version 1.4 adds a tab for public hunting lands, a map of recently stocked waters, and a way to check around any spot you pick.
            </p>
          </div>
          <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center">
            <div className="grid sm:grid-cols-2 gap-6">
              {NEW.map(({ icon: Icon, title, text, plus }) => (
                <div key={title} className="p-8 border border-border/60 bg-background/60 rounded-lg flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <Icon className="w-9 h-9 text-primary" />
                    {plus ? <span className="text-xs font-bold tracking-wider px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300">PLUS</span> : null}
                  </div>
                  <h3 className="font-display font-semibold text-2xl">{title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">{text}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 w-full max-w-md mx-auto lg:w-[340px] xl:w-[420px]">
              {[SHOTS[5], SHOTS[4]].map((s) => (
                <img key={s.src} src={s.src} alt={s.label} loading="lazy" className="w-full rounded-[1.6rem] border border-border/60 shadow-2xl" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">What Outsidey checks</h2>
            <p className="text-muted-foreground text-xl leading-relaxed">
              Trails, campgrounds, fishing spots, boat ramps and public hunting lands, checked every morning against the agencies that manage them.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, text, plus }) => (
              <div key={title} className="p-8 border border-border/60 bg-background/60 rounded-lg flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <Icon className="w-9 h-9 text-primary" />
                  {plus ? <span className="text-xs font-bold tracking-wider px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300">PLUS</span> : null}
                </div>
                <h3 className="font-display font-semibold text-2xl">{title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-28 bg-card border-y border-border">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-12">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">How it works</h2>
              <p className="text-muted-foreground text-xl leading-relaxed">
                Outsidey reads hundreds of public sources early each morning and rates every place from what it finds.
              </p>
            </div>
            <div className="flex flex-col gap-10">
              {[
                ["It reads the sources", "National Weather Service forecasts and alerts, USGS river gauges, Corps of Engineers lakes, National Park Service and Forest Service alerts, state parks, wildlife agencies, wildfires, air quality and county park notices."],
                ["It rates each place", "Each place gets one of three ratings: “Good to go,” “Go with care” or “Not today.” The reasons are listed under it, each with a link to where it came from."],
                ["It tells you what changed", "Save a place and you get one notification in the morning when something changes there: a trail closes, a river comes up, a campground reopens. With Outsidey Plus you also hear when a saved water is stocked. You can also put saved places on your Home Screen as a widget."],
              ].map(([title, text], i) => (
                <div key={title} className="flex gap-5">
                  <div className="w-11 h-11 shrink-0 rounded-full bg-primary/15 border border-primary/30 text-primary flex items-center justify-center font-display text-base font-bold">{i + 1}</div>
                  <div>
                    <h4 className="font-display font-semibold text-xl mb-2">{title}</h4>
                    <p className="text-muted-foreground text-lg leading-relaxed">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto w-full">
            {[SHOTS[1], SHOTS[6]].map((s) => (
              <img key={s.src} src={s.src} alt={s.label} loading="lazy" className="w-full rounded-[1.6rem] border border-border/60 shadow-2xl" />
            ))}
          </div>
        </div>
      </section>

      {/* STATES */}
      <section id="states" className="py-28">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">All 50 states, plus DC.</h2>
            <p className="text-muted-foreground text-xl leading-relaxed">
              Each state was checked against its own agencies before it was added.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {STATES.map((s) => (
              <span key={s} className="px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-base font-medium">{s}</span>
            ))}
          </div>
          <div className="mt-14 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              ["240,000+", "trails and parks"],
              ["14,000", "campgrounds"],
              ["55,000", "fishing spots and water accesses"],
            ].map(([n, label]) => (
              <div key={label} className="p-6 border border-border/60 bg-background/60 rounded-lg">
                <div className="font-display text-4xl font-bold text-primary">{n}</div>
                <div className="text-muted-foreground mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREENSHOTS */}
      <section id="screenshots" className="py-28 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-14">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">Screenshots</h2>
          </div>
          <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4">
            {SHOTS.map((s) => (
              <figure key={s.src} className="snap-start shrink-0 w-[220px] sm:w-[250px]">
                <img src={s.src} alt={s.label} loading="lazy" className="w-full rounded-[1.6rem] border border-border/60" />
                <figcaption className="text-sm text-muted-foreground mt-3">{s.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="get" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,_hsl(172_66%_50%_/_0.08),_transparent)] -z-10" />
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <Bell className="w-12 h-12 mx-auto text-primary mb-6" />
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">Get Outsidey</h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-10">
            Outsidey is free on iPhone. Outsidey Plus is an optional subscription for trout anglers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="font-display font-semibold group h-13 px-8 text-base">
              <a href={OUTSIDEY_APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                Download on the App Store
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-display font-semibold h-13 px-8 text-base">
              <a href={OUTSIDEY_SITE_URL} target="_blank" rel="noopener noreferrer">
                <Tent className="mr-2 h-4 w-4" />
                Try the web map
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
