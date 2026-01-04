import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { auth } from "@/lib/auth/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth();

  if (session?.user?.role === "ADMIN") redirect("/dashboard");
  if (session?.user?.role === "USER") redirect("/me");

  return (
    <div className="min-h-screen p-8 flex gap-4 flex-col items-center justify-center ">
      <h1 className="text-5xl font-bold">PPAS Web</h1>
      <Link href={ROUTES.auth.login.path}>
        <Button>Login</Button>
      </Link>
    </div>
  );
}
