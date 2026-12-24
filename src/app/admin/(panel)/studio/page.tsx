import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/models/server/auth";
import { savedStudio } from "@/models/server/settings";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/views/admin";
import { AdminHead } from "@/views/admin-head";
import { saveStudio } from "../../actions";
export default async function Page({ searchParams }: PageProps<"/admin/studio">) {
  await requireAdmin();
  const s = await savedStudio();
  const f = (label: string, k: keyof typeof s, type = "text") => <Field key={k + String(s[k])} label={label} name={k} type={type} min={type === "number" ? 0 : undefined} defaultValue={String(s[k])} maxLength={200} />;
  return <><AdminHead title="Studio details" query={await searchParams} /><p className="mb-8">Anything left empty is hidden.</p><form action={saveStudio} className="grid max-w-3xl gap-6"><div className="grid gap-6 sm:grid-cols-2">{f("Phone", "phone", "tel")}{f("WhatsApp number for enquiries", "whatsapp", "tel")}{f("Instagram link", "instagram")}{f("Facebook link", "facebook")}{f("Email", "email", "email")}{f("Opening hours", "hours")}{f("Address", "address")}{f("Years in practice", "years", "number")}{f("Homes completed", "homes", "number")}{f("Workplaces completed", "workplaces", "number")}{f("Design director", "designLead")}{f("Construction lead", "buildLead")}</div><label className="grid gap-2 font-medium">Client review<Textarea key={s.review} name="review" defaultValue={s.review} maxLength={400} className="min-h-28 py-3 font-normal" /><span className="font-normal text-muted-foreground">Use a client’s own words, with their permission.</span></label>{f("Client name and place", "reviewBy")}<Button type="submit" className="justify-self-start">Save details</Button></form></>;
}
