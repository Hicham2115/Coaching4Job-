import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <main
      id="accueil"
      className="relative isolate flex min-h-[calc(100svh-94px)] w-full items-center overflow-hidden bg-brand-ink"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="-z-30 object-cover"
        fill
        priority
        sizes="100vw"
        src="/images/hero-poster.jpg"
      />
      <video
        aria-hidden="true"
        autoPlay
        className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
        loop
        muted
        playsInline
        poster="/images/hero-poster.jpg"
        preload="auto"
      >
        <source src="/women-hero.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-ink/90 via-brand-ink/50 to-transparent max-lg:bg-none max-lg:bg-brand-ink/60"
      />

      <section className="mx-auto w-full max-w-[1510px] px-5 py-14 sm:px-6 lg:px-[3.2%] lg:py-20">
        <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.14em] sm:text-[11px] sm:gap-4 text-white/80 lg:mb-8">
          <span aria-hidden="true" className="h-[2px] w-8 shrink-0 bg-brand-yellow sm:w-12 lg:w-16" />
          Coaching carrière · 18 ans d’expertise en recrutement à votre service
        </p>
        <h1 className="max-w-[760px] text-balance text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.04em] sm:text-5xl lg:text-[clamp(3rem,5vw,5.2rem)] lg:leading-[1.04] lg:tracking-[-0.05em] text-white">
          Le bon emploi, le plus vite possible<span className="text-brand-yellow">.</span>
        </h1>
        <p className="mt-5 max-w-[620px] text-[15px] leading-[1.65] text-white/90 sm:text-[17px] lg:mt-8 lg:text-[19px] lg:leading-8">
          Une méthode claire et un accompagnement humain pour cibler les bonnes entreprises,
          convaincre les recruteurs et décrocher un poste qui vous correspond.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:mt-10">
          <Link
            href="#contact"
            className="inline-flex min-h-11 w-full items-center justify-between gap-3 whitespace-nowrap rounded-md bg-brand-yellow pl-7 pr-6 text-base font-bold text-brand-ink transition-transform hover:-translate-y-0.5 sm:min-h-12 sm:w-fit sm:justify-center lg:min-h-13 lg:pl-9 lg:pr-7 lg:text-[17px]"
          >
            Conférence
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link
            href="#contact"
            className="inline-flex min-h-11 w-full items-center justify-between gap-3 whitespace-nowrap rounded-md border-2 border-white pl-7 pr-6 text-base font-bold text-white transition-colors hover:bg-white hover:text-brand-ink sm:min-h-12 sm:w-fit sm:justify-center lg:min-h-13 lg:pl-9 lg:pr-7 lg:text-[17px]"
          >
            Contactez-nous
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
