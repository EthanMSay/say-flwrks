
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const colibriImages = Array.from(
  { length: 16 },
  (_, index) => `/images/colibri/colibri-${index + 1}.png`
);

export default function ColibriPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#432824]">
      <Header />

      {/* PAGE INTRODUCTION */}
      <section className="mx-auto max-w-[1400px] px-6 pb-12 pt-20 md:px-12 md:pb-16 md:pt-24">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[#812F3C]">
          Selected Floral Work
        </p>

        <h1
          className={`${cormorant.className} text-[clamp(3.5rem,7vw,6rem)] font-medium leading-[0.9] tracking-[-0.05em] text-[#812F3C]`}
        >
          Colibri
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-7 text-[#6E5B55] md:text-base">
          A collection of floral arrangements and creative work
          developed during my time at Colibri. Exploring color,
          composition, and the art of bringing flowers together.
        </p>
      </section>
   
        {/* PHOTO GALLERY */}
        <section className="mx-auto max-w-[1100px] px-6 pb-24 md:px-12">
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-12 md:grid-cols-2 md:gap-x-10 md:gap-y-14">
            {colibriImages.map((src, index) => (
            <div key={src} className="w-full overflow-hidden">
                <Image
                src={src}
                alt={`Colibri floral arrangement ${index + 1}`}
                width={900}
                height={1200}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-auto w-full object-contain transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
            </div>
            ))}
        </div>
        </section>
        <Footer />
    </main>
  );
}
