import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "LogisticSite",
  description: "Cross-border logistics and sourcing services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-10">
          {children}
        </main>
      </body>
    </html>
  );
}