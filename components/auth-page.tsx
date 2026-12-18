import Link from "next/link";
import { BackLink } from "./back-link";
import { MddLogo } from "./mdd-logo";

export function AuthPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <header className="hidden border-b md:block">
        <div className="mx-auto flex h-20 max-w-6xl items-center px-7">
          <Link href="/" aria-label="MDD, accueil" className="rounded-md"><MddLogo className="w-24" /></Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-4 sm:px-7 md:py-7">
        <BackLink href="/" label="Retour à l’accueil" />
        <div className="mx-auto max-w-sm space-y-6 pb-8">
          <div className="text-center md:hidden"><MddLogo className="w-36" /></div>
          <h1 className="text-center text-2xl font-semibold">{title}</h1>
          {children}
        </div>
      </main>
    </>
  );
}
