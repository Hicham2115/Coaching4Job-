import Link from "next/link";
import { ArrowRight } from "lucide-react";

const facts = [
  { value: "2024", label: "Création du cabinet" },
  { value: "18 ans", label: "d’expérience dans le recrutement" },
  { value: "Présentiel", label: "ou à distance" },
];

export default function AboutIntro() {
  return (
    <section
      id="a-propos"
      className="scroll-mt-20 bg-white pt-16 text-brand-ink sm:pt-20 lg:pt-24 xl:scroll-mt-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16">
        <div className=" border-brand-ink/65 pt-12 sm:pt-14">
          <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-muted">
            <span aria-hidden="true" className="h-[2px] w-12 bg-brand-ink/55" />
            À propos
          </p>

          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
            <div>
              <h2 className="max-w-[760px] text-balance text-[clamp(2rem,3.5vw,3.15rem)] font-bold leading-[1.12] tracking-[-0.045em]">
                Le cabinet qui vous aide à trouver rapidement le bon emploi
                <span className="text-brand-yellow">.</span>
              </h2>
              <p className="mt-5 max-w-[620px] text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">
                Coaching 4 Job accompagne les candidats du CV jusqu’à la fin de
                la période d’essai. Nous transmettons les codes des recruteurs
                et une méthode claire pour transformer votre potentiel en offre
                d’emploi concrète.
              </p>
            </div>

            <div>
              <dl className="grid grid-cols-3 border-t border-brand-ink">
                {facts.map((fact) => (
                  <div
                    key={fact.value}
                    className="border-r border-brand-ink/20 py-4 pr-3 last:border-r-0 [&:not(:first-child)]:pl-3"
                  >
                    <dt className="text-lg font-extrabold tracking-[-0.03em] sm:text-2xl">
                      {fact.value}
                    </dt>
                    <dd className="mt-1 text-xs leading-5 text-brand-muted sm:text-sm">
                      {fact.label}
                    </dd>
                  </div>
                ))}
              </dl>
              <Link
                href="/propos"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-md border-2 border-brand-ink px-6 text-base font-bold transition-colors hover:bg-brand-ink hover:text-white sm:w-fit sm:justify-center"
              >
                En savoir plus sur le cabinet
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
