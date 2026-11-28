import type { ComponentProps, ReactElement } from "react";
import { FieldCaptureMockup } from "@/components/FieldCaptureMockup";
import { DetectionModelsMockup } from "@/components/DetectionModelsMockup";
import { SessionsMockup } from "@/components/SessionsMockup";

export type SceneAccent = "red" | "green" | "blue" | "amber" | "violet";

export interface Scene {
  label: string;
  sublabel: string;
  accent: SceneAccent;
  el: ReactElement;
}

type Capture = ComponentProps<typeof FieldCaptureMockup>;

const capture = (label: string, sublabel: string, accent: SceneAccent, props: Capture): Scene => ({
  label, sublabel, accent, el: <FieldCaptureMockup {...props} />,
});

/** A model of your own finding graffiti, used in the hero and the Detection section. */
export const GRAFFITI_DETECTION: Capture = {
  photoFile: "field-sign.jpg", alt: "A detection model finding graffiti on a sign box",
  photoPosition: "center top", jobName: "Zone 3 Assets", mode: "photo", gps: "GPS ±10 ft",
  hint: "A photo every 25 ft as you move",
  detection: { chip: "1 hit", boxes: [{ x: 0.32, y: 0.2, w: 0.45, h: 0.37, label: "graffiti", confidence: 0.94 }] },
};

export const SCENES: Scene[] = [
  capture("Road Survey", "Video · by distance · 35 mph", "red", {
    photoFile: "field-road.jpg", alt: "Highway surface condition survey",
    mode: "video", gps: "GPS ±16 ft", hint: "One frame every 50 ft",
    recording: { time: "08:22", count: 1204, distance: "4.9 mi", speed: "35 mph" },
  }),
  capture("Live Detection", "Your own model · graffiti", "violet", GRAFFITI_DETECTION),
  capture("Sidewalk Crack", "Manual · recorded track", "amber", {
    photoFile: "field-pavement.jpg", alt: "Cracked sidewalk ADA compliance survey",
    jobName: "ADA Sidewalk Survey", mode: "manual", gps: "GPS ±8 ft",
    hint: "14 photos this session", track: "12:40", uploading: 3,
  }),
  { label: "Detection Models", sublabel: "Examples, or connect your own", accent: "violet", el: <DetectionModelsMockup /> },
  capture("Parking Lot Survey", "Auto Photo · marking audit", "blue", {
    photoFile: "field-aerial.jpg", alt: "Top-down parking lot pavement marking audit",
    mode: "photo", gps: "GPS ±12 ft", hint: "A photo every 2 seconds",
    recording: { time: "01:22", count: 41, distance: "310 ft", speed: "2 mph" },
  }),
  capture("Street Tree", "Manual · canopy inventory", "green", {
    photoFile: "field-tree.jpg", alt: "Street tree canopy inventory",
    jobName: "Street Tree Inventory", mode: "manual", gps: "GPS ±10 ft",
    hint: "3 photos this session", track: true,
  }),
  { label: "Sessions", sublabel: "Every capture, with its route", accent: "blue", el: <SessionsMockup /> },
  capture("Park Bench", "Manual · asset audit", "amber", {
    photoFile: "field-bench.jpg", alt: "Weathered park bench asset audit",
    jobName: "Parks Asset Audit", mode: "manual", gps: "GPS ±14 ft",
    hint: "Tap the shutter for each photo",
  }),
  capture("Wildlife Obs.", "Manual · 2× zoom", "green", {
    photoFile: "field-birds.jpg", alt: "Kingfisher species sighting",
    jobName: "Riparian Habitat Survey", mode: "manual", gps: "GPS ±18 ft",
    hint: "7 photos this session", zoom: 2, track: "41:07",
  }),
  capture("Trail Condition", "Auto Photo · walking", "green", {
    photoFile: "field-trail.jpg", alt: "Paved multi-use trail surface audit",
    mode: "photo", gps: "GPS ±9 ft", hint: "A photo every 25 ft as you move",
    recording: { time: "09:48", count: 118, distance: "0.6 mi", speed: "3 mph" },
  }),
  capture("Stormwater Outfall", "Manual · drainage inspection", "blue", {
    photoFile: "field-drain.jpg", alt: "Stormwater outfall drainage inspection",
    jobName: "MS4 Outfall Inspection", mode: "manual", gps: "GPS ±12 ft",
    hint: "5 photos this session", uploading: 3,
  }),
  capture("Coastal Survey", "Auto Photo · shoreline", "blue", {
    photoFile: "field-coast.jpg", alt: "Shoreline erosion survey from above",
    mode: "photo", gps: "GPS ±11 ft", hint: "A photo every 50 ft as you move",
    recording: { time: "06:15", count: 88, distance: "0.8 mi", speed: "8 mph" },
  }),
];
