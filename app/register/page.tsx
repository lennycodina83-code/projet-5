import Link from "next/link";
import { RegisterForm } from "@/features/auth/register-form";

export default function RegisterPage() {
  return (
    <main className="mx-auto max-w-sm space-y-6 px-5 py-10">
      <Link href="/" className="text-sm text-primary hover:underline">
        Retour à l’accueil
      </Link>
      <h1 className="text-3xl font-semibold">Inscription</h1>
      <RegisterForm />
    </main>
  );
}
