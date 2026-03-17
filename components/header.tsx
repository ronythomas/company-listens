import Link from "next/link";
import { Logo } from "@/components/logo";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-5xl items-center px-4 sm:px-6 lg:px-8">
        <Link
          href="/feedback"
          className="flex items-center gap-2.5 text-foreground hover:opacity-80 transition-opacity"
        >
          <Logo />
          <span className="text-lg font-semibold tracking-tight">
            Company Listens
          </span>
        </Link>
      </div>
    </header>
  );
}
