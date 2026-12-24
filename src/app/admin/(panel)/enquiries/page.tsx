import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { STATUSES } from "@/models/enquiry";
import { requireAdmin } from "@/models/server/auth";
import { listEnquiries } from "@/models/server/enquiries";
import { presentEnquiry } from "@/presenters/enquiry";
import { AdminHead } from "@/views/admin-head";
export default async function Page({ searchParams }: PageProps<"/admin/enquiries">) {
  await requireAdmin();
  const q = await searchParams, status = STATUSES.find((s) => s === q.status) ?? "", search = typeof q.q === "string" ? q.q.trim().slice(0, 100) : "";
  const [all, found] = await Promise.all([listEnquiries(), listEnquiries(status, search)]), rows = found.map(presentEnquiry);
  return (
    <><AdminHead title="Enquiries" query={q}><a href="/admin/export" className="textlink">Download as CSV</a></AdminHead>
      <nav aria-label="Filter by status" className="mb-6 flex flex-wrap gap-1.5">{["", ...STATUSES].map((s) => <Link key={s} href={s ? `/admin/enquiries?status=${encodeURIComponent(s)}` : "/admin/enquiries"} aria-current={s === status ? "true" : undefined} className="rounded-full px-4 py-2 hover:bg-muted aria-[current]:bg-secondary">{s || "All"} {s ? all.filter((r) => r.status === s).length : all.length}</Link>)}</nav>
      <form className="mb-8 flex max-w-xl items-end gap-3">{status && <input type="hidden" name="status" value={status} />}<label className="grid flex-1 gap-2">Search name, phone, email or reference<Input type="search" name="q" defaultValue={search} /></label><Button type="submit" variant="outline" className="h-12">Search</Button></form>
      {rows.length ? <Table className="text-base"><TableHeader><TableRow>{["Received", "Name", "Request", "Project", "Meeting", "Status"].map((h) => <TableHead key={h}>{h}</TableHead>)}</TableRow></TableHeader><TableBody>{rows.map((r) => <TableRow key={r.id}><TableCell>{r.received}</TableCell><TableCell><Link href={`/admin/enquiries/${r.id}`} className="textlink">{r.name}</Link></TableCell><TableCell>{r.request}</TableCell><TableCell>{r.project}</TableCell><TableCell>{r.meeting}</TableCell><TableCell><Badge variant={r.status === "New" ? "default" : "secondary"} className="h-auto text-sm">{r.status}</Badge></TableCell></TableRow>)}</TableBody></Table>
        : <p className="text-lg">{status || search ? "Nothing matches. Clear the search or choose another status." : "No enquiries yet. New ones from the contact form appear here."}</p>}</>
  );
}
