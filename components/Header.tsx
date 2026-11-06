
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const navigation = [
  { name: "Projects", href: "/projects" },
  { name: "Personal", href: "/personal" },
  { name: "Colibri", href: "/colibri" },
];

export default function Header() {
  return (
    <header className="relative z-50 w-full bg-[#F5F0E8]">
      <nav className="mx-auto flex max-w-[1700px] flex-col items-center justify-between gap-5 px-6 py-5 sm:flex-row sm:px-12 lg:px-16">
        
        {/* Logo */}
        <Link
          href="/"
          className={`${cormorant.className} text-3xl font-bold tracking-tight text-[#812F3C] transition-opacity hover:opacity-60`}
        >
          SAY FLWRKS
        </Link>

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium tracking-[0.06em] text-[#812F3C] transition-opacity hover:opacity-60 sm:text-base"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
