import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Next Portfolio – Your Name",
  description: "Portfolio showcasing projects, skills, and contact info.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-neutral-50 text-neutral-900 antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
