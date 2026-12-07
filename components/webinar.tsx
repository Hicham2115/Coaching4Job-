import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Laptop,
  MousePointerClick,
  Target,
  TrendingUp,
  X,
} from "lucide-react";

const topics = [
  "Stratégie de recherche",
  "Curriculum vitae",
  "Lettre de motivation",
  "Entretiens",
  "Période d’essai",
];

const mistakes = [
  "Envoyer le même CV partout",
  "Attendre uniquement les offres",
  "Ne pas utiliser son réseau",
  "Ne pas cibler les entreprises",
  "Ne pas suivre ses candidatures",
  "Oublier de relancer",
];

const steps = [
  {
    icon: Target,
    title: "Cibler",
    text: "Votre objectif, votre marché, vos entreprises.",
  },
  {
    icon: MousePointerClick,
    title: "Agir",
    text: "Prospecter, candidater, développer votre réseau et relancer.",
  },
  {
    icon: TrendingUp,
    title: "Piloter",
    text: "Suivre vos candidatures, mesurer vos résultats et améliorer votre stratégie.",
  },
];

const details = [
  { icon: Calendar, label: "Date", value: "À choisir à l’inscription" },
  { icon: Clock, label: "Heure", value: "À préciser" },
  { icon: Laptop, label: "Format", value: "En ligne · 60–75 min" },
];

export default function Webinar() {
  return (
    <section
      id="webinaire"
      className="scroll-mt-20 bg-brand-ink py-16 text-white sm:py-20 lg:py-24 xl:scroll-mt-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16">
        {/* En-tête + fiche de l'événement */}
        <div className="border-t-2 border-white/40 pt-12 sm:pt-14">
          <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
            <span aria-hidden="true" className="h-[2px] w-12 bg-brand-yellow" />
            Webinaire gratuit
          </p>

          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-16">
            <div>
              <h2 className="max-w-[760px] text-balance text-[clamp(2rem,3.8vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.045em]">
                Comment approcher le marché du travail ?{" "}
                <span className="text-brand-yellow">
                  Les 10 erreurs à éviter.
                </span>
              </h2>
              <p className="mt-6 max-w-[560px] text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                Vous envoyez des candidatures mais obtenez peu de réponses ? <br /> Le
                problème n’est pas forcément votre motivation : votre recherche
                d’emploi a peut-être besoin d’une méthode.
              </p>
            </div>

            <div className="border border-white/25 p-6 sm:p-8">
              <dl className="divide-y divide-white/15">
                {details.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 py-4 first:pt-0"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-5 shrink-0 text-brand-yellow"
                    />
                    <dt className="w-16 shrink-0 text-sm font-semibold text-white/60">
                      {label}
                    </dt>
                    <dd className="text-base font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href="#contact"
                className="mt-6 inline-flex min-h-14 w-full items-center justify-between gap-6 whitespace-nowrap rounded-md bg-brand-yellow pl-7 pr-6 text-base font-bold text-brand-ink transition-transform hover:-translate-y-0.5"
              >
                S’inscrire gratuitement
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Contenu du webinaire */}
        <div className="mt-14 grid gap-12 border-t border-white/25 pt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          <div>
            <h3 className="text-xl font-bold tracking-[-0.03em] sm:text-2xl">
              Et si vous ne cherchiez pas au bon endroit ?
            </h3>
            <ul className="mt-6 border-t border-white/25">
              {mistakes.map((mistake) => (
                <li
                  key={mistake}
                  className="flex items-start gap-3 border-b border-white/15 py-3 text-[15px] leading-6 text-white/90"
                >
                  <X
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-white/50"
                    strokeWidth={3}
                  />
                  {mistake}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold tracking-[-0.03em] sm:text-2xl">
              Au programme
            </h3>
            <ol className="mt-6 border-t border-white/25">
              {topics.map((topic, index) => (
                <li
                  key={topic}
                  className="flex items-center gap-4 border-b border-white/15 py-3 text-[15px] font-semibold"
                >
                  <span className="w-6 shrink-0 text-sm text-brand-yellow">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {topic}
                  <Check
                    aria-hidden="true"
                    className="ml-auto size-4 shrink-0 text-white/50"
                  />
                </li>
              ))}
            </ol>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold tracking-[-0.03em] sm:text-2xl">
              Gérez votre recherche comme un projet
            </h3>
            <ol className="mt-6 border-t border-white/25">
              {steps.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex gap-4 border-b border-white/15 py-4"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-ink">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <p className="text-base font-bold">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-white/70">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Animateur */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/25 pt-10 sm:flex-row sm:items-center sm:gap-8">
          <div className="relative size-24 shrink-0 overflow-hidden border-2 border-brand-yellow sm:size-28">
            <Image
              src="/images/driss-benchekroun.jpg"
              alt="Driss Benchekroun, animateur du webinaire"
              fill
              sizes="112px"
              className="object-cover object-[50%_25%]"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
              Animé par
            </p>
            <p className="mt-1 text-xl font-bold tracking-[-0.03em] sm:text-2xl">
              M. Driss Benchekroun
            </p>
            <p className="mt-2 max-w-[760px] text-[15px] leading-7 text-white/75">
              Ingénieur en informatique de l’INSA de Lyon, 40 ans d’expérience
              dont 18 ans en recrutement, serial entrepreneur depuis 30 ans. Il
              dirige le cabinet Coaching 4 Job, spécialisé dans l’accompagnement
              des candidats en recherche d’emploi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
