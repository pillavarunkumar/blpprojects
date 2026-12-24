import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { STATUSES } from "@/models/enquiry";
import { requireAdmin } from "@/models/server/auth";
import { enquiryById } from "@/models/server/enquiries";
import { presentEnquiry } from "@/presenters/enquiry";
import { DeleteButton } from "@/views/admin";
import { AdminHead } from "@/views/admin-head";
import { Choice } from "@/views/controls";
import { removeEnquiry, saveEnquiry } from "../../../actions";
export default async function Page({ params, searchParams }: PageProps<"/admin/enquiries/[id]">) {
  await requireAdmin();
  const found = await enquiryById(Number((await params).id));
  if (!found) notFound();
  const r = presentEnquiry(found);
  const rows: [string, React.ReactNode][] = [["Reference", r.ref], ["Received", r.received], ["Phone", <a key="p" className="textlink" href={r.tel}>{r.phone}</a>], ...(r.email ? [["Email", <a key="e" className="textlink" href={r.mailto}>{r.email}</a>] as [string, React.ReactNode]] : []), ["Request", r.request], ...r.facts];
  if (r.filename) rows.push(["Attachment", <a key="f" className="textlink" href={`/admin/files/${r.id}`}>{r.filename}</a>]);
  return (
    <><Link href="/admin/enquiries" className="textlink mb-5 inline-block">All enquiries</Link><AdminHead title={r.name} query={await searchParams} />
      <div className="grid gap-12 xl:grid-cols-[7fr_5fr]"><dl className="divide-y border-y">{rows.map(([k, v]) => <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[11rem_1fr]"><dt className="text-muted-foreground">{k}</dt><dd className="break-words whitespace-pre-line">{v}</dd></div>)}</dl>
        <div><form action={saveEnquiry.bind(null, r.id)} className="grid gap-6"><Choice key={r.status} label="Status" name="status" options={STATUSES} defaultValue={r.status} /><label className="grid gap-2 font-medium">Private notes<Textarea name="notes" defaultValue={r.notes} maxLength={5000} className="min-h-40 py-3 font-normal" /></label><Button type="submit" className="justify-self-start">Save changes</Button></form>
          <div className="mt-10"><DeleteButton what="enquiry" detail="This removes the enquiry and its attachment for good." action={removeEnquiry.bind(null, r.id)} /></div></div></div></>
  );
}
