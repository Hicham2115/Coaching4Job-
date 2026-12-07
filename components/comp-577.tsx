import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import MobileMenu from "@/components/mobile-menu";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const navigationLinks = [
  { href: "/propos", label: "À propos" },
  { href: "/qui-sommes-nous", label: "Qui sommes-nous?" },
  { href: "/#methode", label: "Méthode" },
  { href: "/#accompagnements", label: "Accompagnements" },
  { href: "/#webinaire", label: "Webinaire" },
];

export default function Component() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-brand-ink/45 bg-white">
      <div className="relative mx-auto flex h-16 max-w-[1320px] items-center gap-4 px-5 sm:px-8 xl:h-[76px] xl:px-14">
        <Link
          href="/#accueil"
          aria-label="Coaching 4 Job, accueil"
          className="flex min-w-0 items-center gap-3 text-brand-ink xl:gap-4"
        >
          <Image
            src="/images/coaching4job-wordmark.png"
            alt="Coaching 4 Job"
            width={2560}
            height={532}
            sizes="240px"
            className="h-[28px] w-auto xl:h-[42px]"
            preload
          />
        </Link>
        <NavigationMenu
          aria-label="Navigation principale"
          className="absolute left-1/2 hidden -translate-x-1/2 xl:flex"
        >
          <NavigationMenuList className="gap-8">
            {navigationLinks.map((link) => (
              <NavigationMenuItem key={link.label}>
                <NavigationMenuLink
                  className="nav-link !p-0 !pb-1.5 text-sm font-semibold text-brand-ink hover:bg-transparent focus:bg-transparent"
                  href={link.href}
                >
                  {link.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <Link
          className="ml-auto hidden h-10 shrink-0 whitespace-nowrap items-center justify-center gap-3 rounded-md bg-brand-yellow px-4 sm:inline-flex text-xs font-bold text-brand-ink transition-transform hover:-translate-y-0.5 xl:h-[46px] xl:min-w-[200px] xl:gap-5 xl:px-6 xl:text-sm"
          href="/#contact"
        >
          <span className="hidden sm:inline">Conférence en ligne</span>
          <span className="sm:hidden">Conférence</span>
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
        <MobileMenu links={navigationLinks} />
      </div>
    </header>
  );
}
