"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { ArrowRight, MapPin, Menu, Phone, X } from "lucide-react";

type NavLink = { href: string; label: string };

export default function MobileMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Ouvrir le menu"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 max-sm:ml-auto rounded-md bg-brand-yellow pl-4 pr-3 text-sm font-bold text-brand-ink transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink xl:hidden"
        >
          <span aria-hidden="true">Menu</span>
          <Menu aria-hidden="true" className="size-5" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-brand-ink/60 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-[88%] max-w-[400px] flex-col border-l-2 border-brand-ink bg-white text-brand-ink duration-300 data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right"
        >
          <Dialog.Title className="sr-only">Menu principal</Dialog.Title>

          <div className="flex h-16 shrink-0 items-center justify-between border-b-2 border-brand-ink/45 px-5">
            <Image
              src="/images/coaching4job-wordmark.png"
              alt="Coaching 4 Job"
              width={2560}
              height={532}
              sizes="160px"
              className="h-[30px] w-auto"
            />
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Fermer le menu"
                className="inline-flex size-11 items-center justify-center rounded-md bg-brand-soft text-brand-ink transition-colors hover:bg-brand-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </Dialog.Close>
          </div>

          <nav
            aria-label="Navigation mobile"
            className="flex-1 overflow-y-auto px-5 py-6"
          >
            <p className="mb-2 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-muted">
              Navigation
              <span aria-hidden="true" className="h-px flex-1 bg-brand-ink" />
            </p>
            <ul>
              {links.map((link, index) => (
                <li key={link.label} className="border-b border-brand-ink/15">
                  <Link
                    href={link.href}
                    onClick={close}
                    className="group flex items-center gap-4 py-4 text-xl font-bold sm:text-2xl tracking-[-0.04em] transition-colors hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center bg-brand-yellow text-xs font-bold">
                      {index + 1}
                    </span>
                    <span className="flex-1 whitespace-nowrap">{link.label}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="shrink-0 border-t-2 border-brand-ink bg-brand-soft px-5 py-5">
            <Link
              href="/#contact"
              onClick={close}
              className="flex min-h-12 items-center justify-between rounded-md bg-brand-yellow px-6 text-sm font-bold text-brand-ink"
            >
              Conférence en ligne
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <div className="mt-4 space-y-2 text-sm text-brand-muted">
              <a
                href="tel:+212661138432"
                className="flex items-center gap-2 font-semibold text-brand-ink"
              >
                <Phone aria-hidden="true" className="size-4" />
                +212 661 138 432
              </a>
              <p className="flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4" />
                Casablanca, Maroc
              </p>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
