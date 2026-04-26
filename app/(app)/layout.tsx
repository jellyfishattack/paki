import { AuthGuard } from "@/components/AuthGuard";
import { RootLayout } from "@/components/RootLayout";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <RootLayout>{children}</RootLayout>
    </AuthGuard>
  );
}
