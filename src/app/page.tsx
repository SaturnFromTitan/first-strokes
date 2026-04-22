import { redirect } from "next/navigation";

import { LandingPage } from "~/components/landing/landing-page";
import { isAuthDisabled } from "~/lib/dev-mode";
import { getAuthSession } from "~/server/auth-session";

export default async function HomePage() {
  if (!isAuthDisabled()) {
    const session = await getAuthSession();
    if (session?.user) {
      redirect("/home");
    }
  }

  return <LandingPage />;
}
