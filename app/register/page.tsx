import { AuthPage } from "@/components/auth-page";
import { RegisterForm } from "@/features/auth/register-form";

export default function RegisterPage() {
  return (
    <AuthPage title="Inscription">
      <RegisterForm />
    </AuthPage>
  );
}
