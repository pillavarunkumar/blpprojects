"use client";
import { Button } from "@/components/ui/button";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <main className="wrap py-24"><h1 className="title-2">This page did not load</h1><p className="mt-4 mb-7">Something went wrong on our side. Try again in a minute.</p><Button size="lg" onClick={reset}>Try again</Button></main>;
}
