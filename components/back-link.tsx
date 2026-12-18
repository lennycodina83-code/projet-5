import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-accent"
    >
      <ArrowLeft aria-hidden="true" size={25} />
    </Link>
  );
}
