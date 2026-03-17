import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Company Listens",
  description: "Share your feedback — we're always listening.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geist.className} min-h-screen bg-slate-50 antialiased`}>
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          {children}
        </main>
        <footer className="mt-auto border-t border-border py-6">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Company Listens
          </p>
        </footer>
      </body>
    </html>
  );
}
