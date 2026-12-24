export function AdminHead({ title, query, children }: { title: string; query: Record<string, string | string[] | undefined>; children?: React.ReactNode }) {
  const note = query.saved ? "Changes saved." : query.deleted ? "Deleted." : "";
  return <>{note && <p role="status" className="mb-6 rounded-xl bg-secondary px-5 py-3">{note}</p>}<div className="mb-8 flex flex-wrap items-center justify-between gap-4"><h1 className="title-2">{title}</h1>{children}</div></>;
}
