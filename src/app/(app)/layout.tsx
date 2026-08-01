import { AppSidebar } from "@/components/app-sidebar";
import { requireCurrentUser } from "@/lib/auth/current-user";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await requireCurrentUser();

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar email={user.email} />
      <main className="px-4 py-6 lg:ml-72 lg:px-8">{children}</main>
    </div>
  );
}
