import "~/styles/globals.css";

import { type Metadata } from "next";
import { Fredoka, Geist_Mono } from "next/font/google";

import { BackgroundBlobs } from "~/components/background-blobs";
import { Providers } from "~/components/providers";

export const metadata: Metadata = {
  title: "First Strokes - Learn Your Letters!",
  description: "A fun letter-learning game for kindergarten children",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${fredoka.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <BackgroundBlobs />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
