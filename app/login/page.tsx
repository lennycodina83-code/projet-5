import Link from "next/link";
import { AuthPage } from "@/components/auth-page";
import { LoginForm } from "@/features/auth/login-form";

export default function LoginPage() {
  return (
    <AuthPage title="Se connecter">
      <LoginForm />
      <p className="text-center">
        <Link href="/register" className="text-sm text-primary underline">S’inscrire</Link>
      </p>
    </AuthPage>
  );
}
