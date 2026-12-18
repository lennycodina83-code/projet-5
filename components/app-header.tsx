"use client";

import { CircleUserRound, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { logout } from "@/features/auth/auth.controller";
import { cn } from "@/lib/utils";
import { MddLogo } from "./mdd-logo";

function Navigation({ mobile = false }: { mobile?: boolean }) {
  const path = usePathname();
  const articlesActive = path === "/" || path.startsWith("/articles/");
  const links = [
    { href: "/", label: "Articles", active: articlesActive },
    { href: "/topics", label: "Thèmes", active: path === "/topics" },
    { href: "/profile", label: "Profil", active: path === "/profile" },
  ];

  return (
    <nav
      aria-label="Navigation principale"
      className={mobile ? "flex flex-col items-end gap-3 text-right" : "flex items-center gap-6"}
    >
      <form action={logout}>
        <button type="submit" className="min-h-11 rounded-md px-2 text-sm font-semibold text-destructive hover:bg-accent">
          Se déconnecter
        </button>
      </form>
      {links.map(({ href, label, active }) => {
        const link = (
          <Link
            href={href}
            aria-label={href === "/profile" ? label : undefined}
            aria-current={active ? (path === href ? "page" : "location") : undefined}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-md px-2 hover:bg-accent",
              active && "font-semibold text-primary",
            )}
          >
            {href === "/profile" ? <CircleUserRound aria-hidden="true" size={30} /> : label}
            {mobile && href === "/profile" && label}
          </Link>
        );
        return mobile ? <Dialog.Close key={href} asChild>{link}</Dialog.Close> : <span key={href}>{link}</span>;
      })}
    </nav>
  );
}

export function AppHeader() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-7 md:min-h-20">
        <Link href="/" aria-label="MDD, fil d’actualité" className="inline-flex items-center rounded-md py-2">
          <MddLogo className="md:w-24" />
        </Link>
        <div className="hidden md:block"><Navigation /></div>
        <Dialog.Root>
          <Dialog.Trigger asChild>
            <button type="button" aria-label="Ouvrir le menu" className="inline-flex size-11 items-center justify-center rounded-md hover:bg-accent md:hidden">
              <Menu aria-hidden="true" size={26} />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-10 bg-black/35" />
            <Dialog.Content
              aria-describedby={undefined}
              className="fixed inset-y-0 right-0 z-20 w-64 max-w-[85vw] overflow-y-auto border-l bg-background p-5 shadow-lg"
            >
              <Dialog.Title className="sr-only">Menu de navigation</Dialog.Title>
              <Dialog.Close asChild>
                <button type="button" aria-label="Fermer le menu" className="mb-5 ml-auto flex size-11 items-center justify-center rounded-md hover:bg-accent">
                  <X aria-hidden="true" />
                </button>
              </Dialog.Close>
              <Navigation mobile />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
