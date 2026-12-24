"use client";
import { startTransition, useActionState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { login, storeProject, storeReview } from "@/app/admin/actions";
import { DISCIPLINES, SECTORS, type Project } from "@/models/project";
import { RATINGS, ratingOf, type Review } from "@/models/review";
import { Choice } from "./controls";
import { shrinkPhoto } from "./shrink";

export const Field = ({ label, ...p }: { label: string } & React.ComponentProps<"input">) => <label className="grid content-start gap-2 font-medium">{label}<Input className="font-normal" {...p} /></label>;
export const Tick = ({ label, name, on }: { label: string; name: string; on: boolean }) => <label className="flex cursor-pointer items-center gap-3"><Checkbox name={name} defaultChecked={on} className="size-5" />{label}</label>;
const Problem = ({ text }: { text?: string }) => <p role="alert" className="text-destructive empty:hidden">{text}</p>;

export function AdminNav() {
  const path = usePathname();
  return <nav aria-label="Admin" className="flex flex-wrap gap-1 lg:grid">{[["enquiries", "Enquiries"], ["projects", "Projects"], ["reviews", "Reviews"], ["studio", "Studio details"]].map(([k, l]) => <Link key={k} href={`/admin/${k}`} aria-current={path.startsWith(`/admin/${k}`) ? "page" : undefined} className="rounded-xl px-4 py-2.5 transition-colors hover:bg-secondary aria-[current]:bg-secondary aria-[current]:font-medium">{l}</Link>)}</nav>;
}
export function LoginForm() {
  const [state, action, busy] = useActionState(login, {});
  return <form action={action} className="mt-6 grid gap-5"><Field label="Password" name="password" type="password" autoComplete="current-password" required autoFocus /><Problem text={state.error} /><Button type="submit" disabled={busy}>Sign in</Button></form>;
}
export function DeleteButton({ what, detail, action }: { what: string; detail: string; action: () => Promise<void> }) {
  return (
    <AlertDialog><AlertDialogTrigger render={<Button variant="destructive" />}>Delete {what}</AlertDialogTrigger>
      <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete this {what}?</AlertDialogTitle><AlertDialogDescription className="text-base">{detail}</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Keep it</AlertDialogCancel><form action={action}><Button type="submit" variant="destructive" className="w-full">Delete {what}</Button></form></AlertDialogFooter></AlertDialogContent></AlertDialog>
  );
}
export function ProjectForm({ p }: { p: Omit<Project, "id" | "slug"> & { id: number | null } }) {
  const [state, action, busy] = useActionState(storeProject.bind(null, p.id), {});
  return (
    // onSubmit keeps what was typed when the server finds a problem.
    <form onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); startTransition(() => action(d)); }} className="grid max-w-3xl gap-6">
      <div className="grid gap-6 sm:grid-cols-2"><Field label="Name" name="name" defaultValue={p.name} required maxLength={100} /><Field label="City" name="city" defaultValue={p.city} maxLength={80} /><Choice label="Space" name="sector" options={SECTORS} defaultValue={p.sector} /><Choice label="Work" name="discipline" options={DISCIPLINES} defaultValue={p.discipline} /></div>
      <label className="grid gap-2 font-medium">Summary<Textarea name="summary" defaultValue={p.summary} required maxLength={1000} className="min-h-28 py-3 font-normal" /></label>
      <div className="grid gap-6 sm:grid-cols-2"><Field label="Finishes" name="finishes" defaultValue={p.finishes} maxLength={200} /><Field label="Order in list" name="sort" type="number" min={0} defaultValue={p.sort} /></div>
      {p.photo && <Image src={p.photo} alt="Current photo" width={320} height={220} className="aspect-[3/2] w-80 rounded-xl object-cover" />}
      <label className="grid gap-2 font-medium">{p.photo ? "Replace the photo" : "Photo"}<Input type="file" name="photo" accept="image/jpeg,image/png,image/webp" onChange={(e) => void shrinkPhoto(e.target, 3840)} className="h-auto py-3 font-normal" /><span className="font-normal text-muted-foreground">JPG, PNG or WebP. Large photos are made smaller for you.</span></label>
      <Tick label="Show on the website" name="published" on={!!p.published} /><Tick label="Label as a sample project" name="sample" on={!!p.sample} />
      <Problem text={state.error} /><Button type="submit" disabled={busy} className="justify-self-start">{busy ? "Saving project" : "Save project"}</Button>
    </form>
  );
}
export function ReviewForm({ r }: { r: Review | null }) {
  const [state, action, busy] = useActionState(storeReview.bind(null, r?.id ?? null), {});
  return (
    <form onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); startTransition(() => action(d)); }} className="grid max-w-3xl gap-6">
      <label className="grid gap-2 font-medium">What the client said<Textarea name="text" defaultValue={r?.text} required maxLength={600} className="min-h-32 py-3 font-normal" /></label>
      <div className="grid gap-6 sm:grid-cols-2"><Field label="Client name" name="name" defaultValue={r?.name} required maxLength={80} /><Field label="Place or project (optional)" name="place" defaultValue={r?.place} maxLength={80} /></div>
      <div className="sm:max-w-xs"><Choice label="Rating the client gave" name="rating" options={RATINGS} defaultValue={ratingOf(r?.stars ?? 0)} /></div>
      <Tick label="These are the client’s own words, and they agreed to show them" name="agreed" on={!!r} />
      <Problem text={state.error} /><Button type="submit" disabled={busy} className="justify-self-start">{busy ? "Saving review" : "Save review"}</Button>
    </form>
  );
}
