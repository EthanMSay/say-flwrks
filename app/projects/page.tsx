
import Image from "next/image";
import Header from "@/components/Header";
import { projects } from "@/data/projects";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#432824]">
      <Header />
      
      {/* PAGE INTRODUCTION */}
      <section className="mx-auto max-w-[1400px] px-6 pb-8 pt-20 md:px-12 md:pb-10 md:pt-24">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[#812F3C]">
          Selected Works
        </p>

        <h1
          className={`${cormorant.className} text-[clamp(3.5rem,7vw,6rem)] font-medium leading-[0.9] tracking-[-0.05em] text-[#812F3C]`}
        >
          Projects
        </h1>

        <p className="mt-4 max-w-lg text-sm leading-6 text-[#6E5B55] md:text-base">
          A collection of floral installations, botanical compositions,
          and creative explorations.
        </p>
      </section>


      {/* PROJECT COLLECTIONS */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24 md:px-12">
        <div className="space-y-20 md:space-y-24">
          {projects.map((project) => (
            <article key={project.id}>

              {/* Project heading */}
              <div className="mb-7 flex flex-col justify-between gap-4 border-t border-[#432824]/20 pt-5 md:flex-row md:items-end">
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#812F3C]">
                    {project.number} / {project.category}
                  </p>

                  <h2
                    className={`${cormorant.className} text-4xl font-medium leading-tight md:text-6xl`}
                  >
                    {project.title}
                  </h2>
                </div>

                <p className="max-w-xs text-sm leading-6 text-[#6E5B55]">
                  {project.description}
                </p>
              </div>

              {/* Two-image gallery */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
                {project.images.map((image, index) => (
                  <div
                    key={image}
                    className="relative flex h-[320px] items-center justify-center overflow-hidden bg-[#EAE0D7] sm:h-[380px] lg:h-[450px]"
                  >
                    <Image
                      src={image}
                      alt={`${project.title} — photograph ${index + 1}`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-contain transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#432824] px-6 py-12 text-[#F5F0E8] md:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-8">
          <div>
            <p className={`${cormorant.className} text-5xl font-semibold`}>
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
