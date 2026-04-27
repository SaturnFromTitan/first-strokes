import { redirect } from "next/navigation";

import { MascotPreloader } from "~/components/mascot-preloader";
import { getAuthSession } from "~/server/auth-session";

export default async function AuthedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAuthSession();
  if (!session?.user) {
    redirect("/");
  }
  return (
    <>
      {children}
      <MascotPreloader />
    </>
  );
}
