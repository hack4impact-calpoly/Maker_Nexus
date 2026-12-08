import Link from "next/link";

const links = [
  { href: "/schedule", label: "Schedule" },
  { href: "/export", label: "Export" },
];

export default function Navbar() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <nav aria-label="Primary navigation" className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-stone-900">
          Maker Nexus
        </Link>
        <div className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-stone-600 transition hover:bg-stone-100 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
