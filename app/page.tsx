
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#432824]">
      <Header />

      {/* HERO SECTION */}
      <section className="mx-auto grid min-h-[85vh] max-w-[1700px] grid-cols-1 lg:grid-cols-2">

        {/* LEFT: FLORAL IMAGE */}
        <div className="relative min-h-[440px] overflow-hidden bg-[#D9B8B5] sm:min-h-[560px] lg:min-h-[85vh]">
          <Image
            src="/images/SAY.png"
            alt="Pink floral arrangement by Lauren Say"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[45%_center]"
          />

          {/* Small image label */}
          <div className="absolute bottom-6 left-6 bg-[#F5F0E8]/90 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#432824] backdrop-blur-sm">
            Floral Design — Lauren Say
          </div>
        </div>

        {/* RIGHT: TYPOGRAPHY */}
        <div className="flex flex-col justify-between px-7 py-14 sm:px-12 lg:px-16 lg:py-20">

          {/* Top label */}
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#812F3C]" />
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#812F3C]">
              Floral Art & Design
            </p>
          </div>

          {/* Main heading */}
          <div className="py-16 lg:py-10">
            <h1
              className={`${cormorant.className} text-[clamp(5rem,10vw,11rem)] font-semibold leading-[0.72] tracking-[-0.065em] text-[#812F3C]`}
            >
              SAY
              <br />
              FLWRKS
            </h1>

            <div className="mt-12 max-w-md">
              <p
                className={`${cormorant.className} text-3xl font-medium leading-tight sm:text-4xl`}
              >
                An exploration of flowers,
                form, and feeling.
              </p>

              <p className="mt-6 max-w-sm text-sm leading-7 text-[#6E5B55] sm:text-base">
                Floral compositions, installations,
                and creative expressions by Lauren Say.
                Based in Portland, Oregon.
              </p>
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="flex flex-wrap items-end justify-between gap-8 border-t border-[#432824]/20 pt-7">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8B7770]">
                The Artist
              </p>
              <p
                className={`${cormorant.className} mt-2 text-3xl font-semibold`}
              >
                Lauren Say
              </p>
            </div>

            <Link
              href="/projects"
              className="group flex items-center gap-3 text-sm font-medium uppercase tracking-[0.12em] text-[#812F3C]"
            >
              Explore Works
              <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#EAE0D7] px-7 py-24 sm:px-12 lg:px-20 lg:py-36">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-4xl">
            <p className="mb-8 text-xs font-medium uppercase tracking-[0.28em] text-[#812F3C]">
              About the Practice
            </p>

            <h2
              className={`${cormorant.className} text-5xl font-medium leading-[1.05] tracking-tight text-[#432824] sm:text-6xl lg:text-8xl`}
            >
              Flowers as an
              <br />
              artistic language.
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-base leading-8 text-[#6E5B55]">
              A collection of floral works exploring
              texture, movement, color, and the
              beauty of natural forms.
            </p>

            <Link
              href="/personal"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#812F3C] pb-2 text-sm font-medium uppercase tracking-[0.12em] text-[#812F3C] transition-opacity hover:opacity-60"
            >
              Discover More
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#432824] px-7 py-12 text-[#F5F0E8] sm:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className={`${cormorant.className} text-5xl font-semibold tracking-tight`}
            >
              SAY FLWRKS
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#D9B8B5]">
              Portland, Oregon & Beyond
            </p>
          </div>

          <a
            href="mailto:sayflwrks@gmail.com"
            className="text-sm transition-colors hover:text-[#D9B8B5]"
          >
            sayflwrks@gmail.com ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
