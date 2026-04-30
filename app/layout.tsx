import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/providers/QueryProvider";
import { Navbar } from "@/components/Navbar";
import { auth } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Pokédex Lite — Browse all Pokémon",
  description:
    "A fast, beautiful Pokémon browser. Search, filter by type, favorite your picks, and dive deep into stats.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth().catch(() => null);

  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <QueryProvider>
          <Navbar session={session} />
          <main className="max-w-7xl mx-auto px-4 py-8">{children}</main>
        </QueryProvider>
      </body>
    </html>
  );
}
