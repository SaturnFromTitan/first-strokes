import { redirect } from "next/navigation";

import { LoginScreen } from "~/components/login-screen";
import { isAuthDisabled } from "~/lib/dev-mode";
import { getAuthSession } from "~/server/auth-session";

export default async function HomePage() {
  if (!isAuthDisabled()) {
    const session = await getAuthSession();
    if (session?.user) {
      redirect("/home");
    }
  }

  return <LoginScreen />;
}
