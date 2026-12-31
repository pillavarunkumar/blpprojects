"use client";
import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import type { Mode } from "@/models/requirements";
import { area as yards } from "@/presenters/requirements";
import { ContactLink } from "./contact-link";
import { Segmented } from "./controls";

/** Two quick choices that carry over to the full form. */
export function QuickStart() {
  const [mode, setMode] = useState<Mode>("construction");
  const [area, setArea] = useState(150);
  return (
    <div className="rounded-2xl bg-card p-6 shadow-xl shadow-foreground/10 md:p-9">
      <h3 className="title-3 mb-5 text-xl">What are you planning?</h3>
      <Segmented legend="Type of work" hideLegend strong name="quick-mode" options={["Construction", "Interiors"]} value={mode === "construction" ? "Construction" : "Interiors"} onChange={(x) => setMode(x.toLowerCase() as Mode)} />
      <div className="mt-8 mb-4 flex justify-between"><span id="quick-area">Area</span><span className="font-medium">{yards(area)}</span></div>
      <Slider aria-labelledby="quick-area" value={[area]} min={50} max={1000} step={10} onValueChange={(x) => setArea(Array.isArray(x) ? x[0] : (x as number))} />
      <ContactLink button="default" choice={{ mode, area }} className="mt-9 w-full">Share your requirements</ContactLink>
    </div>
  );
}
