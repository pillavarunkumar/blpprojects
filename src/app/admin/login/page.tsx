import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { hasPassword, isAdmin } from "@/models/server/auth";
import { LoginForm } from "@/views/admin";
export default async function Page() {
  if (await isAdmin()) redirect("/admin/enquiries");
  return <main className="grid min-h-svh place-items-center bg-muted p-5"><div className="w-full max-w-md rounded-[2rem] bg-card p-8 md:p-10"><Link href="/"><Image src="/brand/logo.png" alt="BLP Luxury Projects, home" width={130} height={70} /></Link><h1 className="title-2 mt-8">Studio admin</h1>
    {hasPassword() ? <LoginForm /> : <p className="mt-4">No password has been set yet. On the computer running the website, run <code className="rounded bg-secondary px-1.5 py-0.5">npm run admin</code> in the project folder, then reload this page.</p>}</div></main>;
}
