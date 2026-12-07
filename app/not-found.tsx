import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/comp-577";
import SiteFooter from "@/layout/site-footer";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "Cette page n’existe pas ou a été déplacée.",
};

const usefulLinks = [
  { href: "/propos", label: "À propos", text: "Le cabinet, ses chiffres clés et son accompagnement." },
  { href: "/qui-sommes-nous", label: "Qui sommes-nous ?", text: "Notre mission, notre fondateur et notre philosophie." },
  { href: "/#methode", label: "Notre méthode", text: "Cibler, agir, piloter : une recherche menée comme un projet." },
  { href: "/#webinaire", label: "Webinaire gratuit", text: "Les erreurs à éviter pour approcher le marché du travail." },
];

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white text-brand-ink">
        <section className="mx-auto max-w-[1360px] px-5 pb-14 pt-14 sm:px-10 sm:pb-20 sm:pt-20 lg:px-16 lg:pt-24">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-muted sm:text-xs">
            <span aria-hidden="true" className="h-[2px] w-8 shrink-0 bg-brand-yellow sm:w-12" />
            Erreur 404
          </p>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <div>
              <h1 className="text-balance text-[clamp(2.2rem,5.2vw,4.8rem)] font-extrabold leading-[1.04] tracking-[-0.05em]">
                Cette page n’existe pas<span className="text-brand-yellow">.</span>
              </h1>
              <p className="mt-6 max-w-[560px] text-base leading-7 text-[#2b2b2b] sm:text-lg sm:leading-8">
                Le lien est peut-être incorrect ou la page a été déplacée. Pas d’inquiétude : votre
                recherche d’emploi, elle, peut continuer.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  href="/"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-brand-yellow px-6 text-base font-bold text-brand-ink transition-transform hover:-translate-y-0.5 sm:w-auto"
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  Retourner à l’accueil
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md border-2 border-brand-ink px-6 text-base font-bold transition-colors hover:bg-brand-ink hover:text-white sm:w-auto"
                >
                  Nous contacter
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>

            <p
              aria-hidden="true"
              className="select-none text-[clamp(7rem,20vw,16rem)] font-extrabold leading-none tracking-[-0.08em] text-brand-ink/10 lg:text-right"
            >
              404
            </p>
          </div>
        </section>

        <section className="border-t border-brand-ink bg-brand-soft">
          <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-10 sm:py-16 lg:px-16">
            <h2 className="text-xl font-bold tracking-[-0.03em] sm:text-2xl">
              Vous cherchiez peut-être…
            </h2>
            <ul className="mt-6 grid border-t border-brand-ink/30 md:grid-cols-2 md:gap-x-12">
              {usefulLinks.map((link) => (
                <li key={link.href} className="border-b border-brand-ink/20">
                  <Link href={link.href} className="group flex items-center gap-4 py-5">
                    <span className="flex-1">
                      <span className="block text-lg font-bold tracking-[-0.02em]">{link.label}</span>
                      <span className="mt-1 block text-sm leading-6 text-brand-muted">{link.text}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
