import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/models/server/auth";
import { AdminNav } from "@/views/admin";
import { logout } from "../actions";
export default async function Layout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return <div className="min-h-svh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]"><aside className="flex flex-wrap items-center justify-between gap-4 bg-muted p-5 lg:flex-col lg:flex-nowrap lg:items-stretch lg:justify-start lg:gap-8 lg:p-7"><Link href="/"><Image src="/brand/logo.png" alt="BLP Luxury Projects, view website" width={120} height={64} /></Link><AdminNav /><form action={logout}><Button type="submit" variant="ghost" className="border-0 px-4 font-normal">Sign out</Button></form></aside><main className="p-5 md:p-10 lg:p-14">{children}</main></div>;
}
