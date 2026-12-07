import Image from "next/image";
import LoginForm from "@/components/login-form";

export const metadata = {
  title: "Connexion | Espace Pro Coaching 4 Job",
  robots: { index: false, follow: false },
};

export default function EspaceProPage() {
  return (
    <main className="grid min-h-svh bg-white text-brand-ink lg:grid-cols-2">
      <section className="relative flex min-h-[200px] items-center overflow-hidden bg-brand-ink px-6 py-10 sm:px-12 lg:min-h-svh lg:px-[8%] lg:py-16">
        <Image
          src="/images/approach-logo.svg"
          alt=""
          aria-hidden="true"
          width={500}
          height={500}
          className="pointer-events-none absolute -bottom-36 -left-28 hidden w-[480px] opacity-10 lg:block"
        />
        <div className="relative w-full max-w-[520px]">
          <Image
            src="/images/coaching4job-wordmark-light.png"
            alt="Coaching 4 Job"
            width={2560}
            height={532}
            priority
            sizes="(min-width: 640px) 300px, 230px"
            className="h-auto w-[230px] sm:w-[300px]"
          />
          <p className="mt-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60 sm:text-xs lg:mt-10">
            <span aria-hidden="true" className="h-[2px] w-10 shrink-0 bg-brand-yellow" />
            Espace Pro
          </p>
          <p className="mt-4 text-balance text-[clamp(1.75rem,3.2vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-white">
            Votre espace de suivi des inscriptions
            <span className="text-brand-yellow">.</span>
          </p>
          <p className="mt-4 max-w-[440px] text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            Retrouvez en un coup d’œil les personnes inscrites à la conférence et suivez chaque
            échange jusqu’au premier rendez-vous.
          </p>
          <ul className="mt-8 hidden border-t border-white/20 text-sm text-white/80 lg:block">
            {[
              "Toutes les inscriptions au même endroit",
              "Téléphone, e-mail et WhatsApp à portée de clic",
              "Un statut et des notes pour chaque contact",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 border-b border-white/10 py-3">
                <span aria-hidden="true" className="size-1.5 shrink-0 bg-brand-yellow" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="flex items-center px-6 py-12 sm:px-12 lg:px-[10%] lg:py-16">
        <div className="mx-auto w-full max-w-[480px]">
          <h1 className="whitespace-nowrap text-[clamp(1rem,6vw,2rem)] font-bold leading-tight tracking-[-0.045em] lg:text-[clamp(1.5rem,2.2vw,2rem)]">
            Connexion à votre espace
          </h1>
          <p className="mt-2 text-base leading-6 text-brand-muted">
            Accédez au tableau de bord pour suivre vos inscriptions et gérer vos contacts pour la conférence.
          </p>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
