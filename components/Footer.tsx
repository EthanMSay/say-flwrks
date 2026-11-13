
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function Footer() {
  return (
    <footer className="bg-[#432824] px-6 py-12 text-[#F5F0E8] md:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-8">
        {/* BRAND */}
        <div>
          <p className={`${cormorant.className} text-5xl font-semibold`}>
            SAY FLWRKS
          </p>

          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#D9B8B5]">
            Portland, Oregon &amp; Beyond
          </p>
        </div>

        {/* CONTACT LINKS */}
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="mailto:sayflwrks@gmail.com"
            className="text-sm transition-colors hover:text-[#D9B8B5]"
          >
            sayflwrks@gmail.com ↗
          </a>

          <a
            href="https://www.instagram.com/YOUR_USERNAME/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors hover:text-[#D9B8B5]"
          >
            Instagram ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
