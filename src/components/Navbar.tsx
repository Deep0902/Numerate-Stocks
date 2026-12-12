import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

// Top bar, same layout as Backfolio: logo on the left, Backfolio link + theme button on the right.
// Pinned on scroll. The logo is public/icons/icon.svg (the source of every app icon).
export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-semibold text-gray-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon.svg" alt="" width={28} height={28} className="h-7 w-7" />
          Numerate
        </Link>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <a
            href="https://back-folio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Backfolio stock simulator in a new tab"
            className="flex h-8 items-center whitespace-nowrap rounded-md border border-blue-100 bg-blue-50 px-3 text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            <span className="sm:hidden">Backfolio ↗</span>
            <span className="hidden sm:inline">Try Backfolio simulator ↗</span>
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
