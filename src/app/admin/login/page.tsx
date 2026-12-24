import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { hasPassword, isAdmin } from "@/models/server/auth";
import { SAVES } from "@/models/server/db";
import { LoginForm } from "@/views/admin";
export default async function Page() {
  if (await isAdmin()) redirect("/admin/enquiries");
  return <main className="grid min-h-svh place-items-center bg-muted p-5"><div className="w-full max-w-md rounded-[2rem] bg-card p-8 md:p-10"><Link href="/"><Image src="/brand/logo.png" alt="BLP Luxury Projects, home" width={130} height={70} /></Link><h1 className="title-2 mt-8">Studio admin</h1>
    {!SAVES ? <p className="mt-4">The admin is not available on this website yet. It needs a database. Enquiries arrive on WhatsApp.</p> : await hasPassword() ? <LoginForm /> : process.env.VERCEL ? <p className="mt-4">No password has been set yet. In Vercel, open this project’s Settings, then Environment Variables. Add <code className="rounded bg-secondary px-1.5 py-0.5">ADMIN_PASSWORD</code> and redeploy.</p> : <p className="mt-4">No password has been set yet. On the computer running the website, run <code className="rounded bg-secondary px-1.5 py-0.5">npm run admin</code> in the project folder, then reload this page.</p>}</div></main>;
}
