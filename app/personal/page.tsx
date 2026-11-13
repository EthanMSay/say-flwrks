
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const personalImages = [
  "/images/personal/personal-1.png",
  "/images/personal/personal-2.png",
  "/images/personal/personal-3.png",
  "/images/personal/personal-4.png",
  "/images/personal/personal-5.png",
  "/images/personal/personal-6.png",
  "/images/personal/personal-7.png",
  "/images/personal/personal-8.png",
  "/images/personal/personal-9.png",
  "/images/personal/personal-10.png",
  "/images/personal/personal-11.png",
  "/images/personal/personal-12.png",
  "/images/personal/personal-13.png",
  "/images/personal/personal-14.png",
  "/images/personal/personal-15.png",
  "/images/personal/personal-16.png",
  "/images/personal/personal-17.png",
  "/images/personal/personal-18.png",
  "/images/personal/personal-19.png",
  "/images/personal/personal-20.png",
  "/images/personal/personal-21.png",
  "/images/personal/personal-22.png",
  "/images/personal/personal-23.png",
];

export default function PersonalPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#432824]">
      <Header />

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-[1400px] px-6 pb-12 pt-20 md:px-12 md:pb-16 md:pt-24">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[#812F3C]">
          An Ongoing Exploration
        </p>

        <h1
          className={`${cormorant.className} text-[clamp(3.5rem,7vw,6rem)] font-medium leading-[0.9] tracking-[-0.05em] text-[#812F3C]`}
        >
          Personal
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-7 text-[#6E5B55] md:text-base">
          A collection of personal experiments, floral studies, and
          creative moments. An evolving space for exploring color,
          texture, form, and feeling.
        </p>
      </section>

      
      {/* PHOTO GALLERY */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24 md:px-12">
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-12 md:grid-cols-2 md:gap-x-12 md:gap-y-16">
          {personalImages.map((src, index) => (
            <div key={src} className="w-full overflow-hidden">
              <Image
                src={src}
                alt={`Personal floral study ${index + 1}`}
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
