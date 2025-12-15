import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },   // we'll create later
  { href: "/contact", label: "Contact" },   // we'll create later
];

export default function Navbar() {
  return (
    <header className="border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold tracking-tight">
          Logistic<span className="text-gray-500">Site</span>
        </Link>

        <nav className="flex items-center gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              {item.label}
            </Link>
          ))}

          <a
            href="https://wa.me/65XXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-black px-3 py-2 text-sm text-white hover:opacity-90"
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}