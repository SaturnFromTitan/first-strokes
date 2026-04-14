import "~/styles/globals.css";

import { type Metadata } from "next";
import { Fredoka } from "next/font/google";

import { BackgroundBlobs } from "~/components/background-blobs";
import { Providers } from "~/components/providers";
import { getAuthSession } from "~/server/auth-session";

export const metadata: Metadata = {
  title: "First Strokes - Learn Your Letters!",
  description: "A fun letter-learning game for kindergarten children",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getAuthSession();

  return (
    <html lang="en">
      <body className={`${fredoka.variable} font-sans antialiased`}>
        <BackgroundBlobs />
        <Providers session={session}>{children}</Providers>
      </body>
    </html>
  );
}
