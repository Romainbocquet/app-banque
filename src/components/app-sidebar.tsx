"use client";

import {
  CircleUserRound,
  HandCoins,
  LayoutDashboard,
  LogOut,
  PiggyBank,
  ReceiptText,
  WalletCards,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { signOut } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Profil", href: "/profile", icon: CircleUserRound },
  { name: "Revenus", href: "/revenus", icon: HandCoins },
  { name: "Charges", href: "/charges", icon: ReceiptText },
  { name: "Groupes", href: "/groupes", icon: WalletCards },
  { name: "Depenses", href: "/expenses", icon: PiggyBank },
];

type AppSidebarProps = {
  email: string;
};

export function AppSidebar({ email }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex border-b border-border bg-card lg:fixed lg:inset-y-0 lg:w-72 lg:flex-col lg:border-b-0 lg:border-r">
      <div className="flex w-full items-center justify-between gap-4 px-4 py-3 lg:flex-col lg:items-stretch lg:p-5">
        <div>
          <p className="text-xs font-medium uppercase text-muted-foreground">
            Mon Budget
          </p>
          <p className="mt-1 truncate text-sm font-semibold">{email}</p>
        </div>

        <nav className="hidden flex-1 space-y-1 lg:block">
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
                  isActive && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                )}
                href={item.href}
                key={item.href}
              >
                <item.icon className="size-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <form action={signOut}>
          <Button className="h-9 bg-muted px-3 text-foreground hover:bg-border" type="submit">
            <LogOut className="size-4" />
            <span className="hidden lg:inline">Deconnexion</span>
          </Button>
        </form>
      </div>

      <nav className="flex gap-1 overflow-x-auto border-t border-border px-3 py-2 lg:hidden">
        {navigation.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-w-max items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground",
                isActive && "bg-primary text-primary-foreground",
              )}
              href={item.href}
              key={item.href}
            >
              <item.icon className="size-4" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
