import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, House } from "lucide-react";
import Navbar from "@/components/comp-577";
import ContactForm from "@/components/contact-form";
import SiteFooter from "@/layout/site-footer";

export const metadata: Metadata = {
  title: "À propos de Coaching 4 Job",
  description:
    "Coaching 4 Job est un cabinet d’accompagnement fondé en 2024 à Casablanca qui aide les candidats à trouver rapidement le bon emploi, du CV jusqu’à la fin de la période d’essai.",
  alternates: { canonical: "/propos" },
};

const facts = [
  { value: "2024", label: "Création du cabinet" },
  { value: "Casablanca", label: "Technopark, Maroc" },
  { value: "18 ans", label: "d’expérience dans le recrutement" },
  { value: "Présentiel", label: "ou à distance, selon vos besoins" },
];

const method = [
  {
    title: "Cibler",
    text: "Définir votre projet et identifier les entreprises qui recrutent vraiment votre profil, au lieu d’envoyer des candidatures au hasard.",
  },
  {
    title: "Agir",
    text: "Construire un CV, une lettre et un message qui se démarquent, puis contacter les bonnes personnes avec le bon discours.",
  },
  {
    title: "Piloter",
    text: "Mener votre recherche comme un véritable projet : un plan d’action, un suivi régulier et des ajustements à chaque étape.",
  },
];

const journey = [
  "Projet professionnel",
  "CV et candidatures",
  "Préparation aux entretiens",
  "Négociation de l’offre",
  "Fin de la période d’essai",
];

function Eyebrow({
  children,
  light = false,
}: {
  children: string;
  light?: boolean;
}) {
  return (
    <p
      className={`mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] sm:text-xs ${
        light ? "text-white/70" : "text-brand-muted"
      }`}
    >
      <span
        aria-hidden="true"
        className="h-[2px] w-8 shrink-0 bg-brand-yellow sm:w-12"
      />
      {children}
    </p>
  );
}

function HomeLink({
  href = "/",
  light = false,
}: {
  href?: string;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label="Retourner à l’accueil"
      className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-md border-2 px-4 text-sm font-bold transition-colors ${
        light
          ? "border-white text-white hover:bg-white hover:text-brand-ink"
          : "border-brand-ink text-brand-ink hover:bg-brand-ink hover:text-white"
      }`}
    >
      <House aria-hidden="true" className="size-4" />
      <span className="sm:hidden">Accueil</span>
      <span className="hidden sm:inline">Retourner à l’accueil</span>
    </Link>
  );
}

function SectionHeader({
  children,
  href,
  light = false,
}: {
  children: string;
  href?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <div className="[&>p]:mb-0">
        <Eyebrow light={light}>{children}</Eyebrow>
      </div>
      <HomeLink href={href} light={light} />
    </div>
  );
}

export default function ProposPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white text-brand-ink">
        {/* Intro */}
        <section className="mx-auto max-w-[1360px] px-5 pb-6 pt-14 sm:px-10 sm:pt-20 lg:px-16 lg:pt-24">
          <SectionHeader>À propos</SectionHeader>
          <h1 className="max-w-[1180px] text-balance text-[clamp(2.2rem,5.2vw,4.8rem)] font-extrabold leading-[1.04] tracking-[-0.05em]">
            Le cabinet qui vous aide à trouver rapidement le bon emploi
            <span className="text-brand-yellow">.</span>
          </h1>
          <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <p className="text-base leading-7 text-[#2b2b2b] sm:text-lg sm:leading-8">
              Coaching 4 Job est un cabinet d’accompagnement dédié aux
              candidats. Fondé en 2024 à Casablanca par Driss Benchekroun,
              ingénieur de l’INSA de Lyon fort de 18 ans d’expérience dans le
              recrutement, le cabinet sait de l’intérieur ce que les entreprises
              attendent d’un candidat.
            </p>
            <p className="text-base leading-7 text-[#2b2b2b] sm:text-lg sm:leading-8">
              C’est cette expérience du terrain que nous transmettons
              aujourd’hui : les codes des recruteurs, les erreurs à éviter et
              une méthode claire pour transformer votre potentiel en offre
              d’emploi concrète.
            </p>
          </div>
        </section>

        {/* Chiffres clés */}
        <section className="mx-auto max-w-[1360px] px-5 py-10 sm:px-10 lg:px-16">
          <dl className="grid grid-cols-2 border-t border-brand-ink lg:grid-cols-4">
            {facts.map((fact) => (
              <div
                key={fact.value}
                className="border-b border-brand-ink/20 py-6 pr-4 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
              >
                <dt className="text-[clamp(1.5rem,2.6vw,2.4rem)] font-extrabold tracking-[-0.04em]">
                  {fact.value}
                </dt>
                <dd className="mt-1 text-sm text-brand-muted sm:text-base">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Méthode */}
        <section className="bg-brand-ink text-white">
          <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
            <SectionHeader href="/#methode" light>
              Notre méthode
            </SectionHeader>
            <h2 className="max-w-[900px] text-balance text-[clamp(1.8rem,3.8vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.045em]">
              Une méthode en trois temps pour ne plus chercher au hasard
              <span className="text-brand-yellow">.</span>
            </h2>
            <ol className="mt-12 grid gap-10 border-t border-white/25 pt-10 md:grid-cols-3 md:gap-8">
              {method.map((step, index) => (
                <li key={step.title}>
                  <span className="flex size-10 items-center justify-center bg-brand-yellow text-base font-bold text-brand-ink">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-white/75">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Accompagnement */}
        <section className="mx-auto max-w-[1360px] px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <SectionHeader href="/#accompagnements">
            Notre accompagnement
          </SectionHeader>
          <h2 className="max-w-[900px] text-balance text-[clamp(1.8rem,3.8vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.045em]">
            À vos côtés du CV jusqu’à la fin de la période d’essai
            <span className="text-brand-yellow">.</span>
          </h2>
          <p className="mt-6 max-w-[820px] text-base leading-7 text-[#2b2b2b] sm:text-lg sm:leading-8">
            Chaque candidat est accompagné en présentiel ou à distance, à chaque
            étape de sa recherche. Nous ne nous arrêtons pas à la signature :
            nous restons présents pendant votre prise de poste.
          </p>
          <ol className="mt-10 border-t border-brand-ink">
            {journey.map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-5 border-b border-brand-ink/20 py-5 text-lg font-bold tracking-[-0.02em] sm:text-xl"
              >
                <span className="w-8 shrink-0 text-sm font-semibold text-brand-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-[820px] border-l-4 border-brand-yellow pl-4 text-lg font-bold leading-snug tracking-[-0.02em] sm:text-xl">
            Un objectif clair : décrocher un poste qui vous correspond, le plus
            vite possible.
          </p>
        </section>

        {/* Appel à l'action */}
        {/* <section className="border-t border-brand-ink bg-brand-soft">
          <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-5 py-12 sm:flex-row sm:flex-wrap sm:items-center sm:px-10 lg:px-16">
            <Link
              href="#contact"
              className="inline-flex min-h-14 w-full items-center justify-between gap-7 rounded-md bg-brand-yellow pl-7 pr-6 text-base font-bold text-brand-ink transition-transform hover:-translate-y-0.5 sm:w-auto sm:justify-center"
            >
              Échangeons sur votre projet
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="/qui-sommes-nous"
              className="inline-flex min-h-14 w-full items-center justify-between gap-7 rounded-md border-2 border-brand-ink pl-7 pr-6 text-base font-bold transition-colors hover:bg-brand-ink hover:text-white sm:w-auto sm:justify-center"
            >
              Découvrir notre fondateur
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <div className="sm:ml-auto">
              <HomeLink />
            </div>
          </div>
        </section> */}

        {/* Formulaire du webinaire */}
        <div className="border-t border-brand-ink">
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
