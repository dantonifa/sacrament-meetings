import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { auth } from "@/auth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description:
    "Plan, review, and print weekly sacrament meeting agendas, programs, hymns, and speaker schedules.",
  metadataBase: new URL("https://sacrament-meetings-six-tau.vercel.app"),
  openGraph: {
    title: "Sacrament Meeting Planner",
    description:
      "Plan, review, and print weekly sacrament meeting agendas, programs, hymns, and speaker schedules.",
    siteName: "Sacrament Meeting Planner",
    type: "website",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const session = await auth();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header isAuthenticated={Boolean(session?.user)} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
