import { AppHeader } from "@/components/app-header";
import { getCurrentUser } from "@/features/auth/auth.service";

export default async function MddLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  return (
    <>
      {user && <AppHeader />}
      {children}
    </>
  );
}
