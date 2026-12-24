"use client";
import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import type { Mode } from "@/models/requirements";
import { area as yards } from "@/presenters/requirements";
import { ButtonLink } from "./bits";
import { Segmented } from "./controls";
import { ModePhoto } from "./mode-photo";

/** Two quick choices that carry over to the full form. */
export function QuickStart() {
  const [mode, setMode] = useState<Mode>("construction");
  const [area, setArea] = useState(150);
  return (
    <div className="grid overflow-hidden rounded-2xl bg-card lg:grid-cols-2">
      <ModePhoto mode={mode} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[16/9] lg:aspect-auto lg:min-h-[26rem]" />
      <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
        <h2 className="title-2 mb-7">What are you planning?</h2>
        <Segmented legend="Type of work" hideLegend name="quick-mode" options={["Construction", "Interiors"]} value={mode === "construction" ? "Construction" : "Interiors"} onChange={(x) => setMode(x.toLowerCase() as Mode)} />
        <div className="mt-8 mb-4 flex justify-between"><span id="quick-area">Area</span><span>{yards(area)}</span></div>
        <Slider aria-labelledby="quick-area" value={[area]} min={50} max={1000} step={10} onValueChange={(x) => setArea(Array.isArray(x) ? x[0] : (x as number))} />
        <ButtonLink href={`/contact?mode=${mode}&area=${area}`} className="mt-9 w-full sm:w-auto sm:self-start">Share your requirements</ButtonLink>
      </div>
    </div>
  );
}
