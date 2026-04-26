"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PawPrint, Heart, Store, User } from "lucide-react";

const navItems = [
  { path: "/", icon: Home, label: "홈" },
  { path: "/pets", icon: PawPrint, label: "내 파키" },
  { path: "/care", icon: Heart, label: "케어" },
  { path: "/market", icon: Store, label: "마켓" },
  { path: "/profile", icon: User, label: "MY" },
];

export function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="h-screen flex flex-col bg-[#F5F7F3]">
      <main className="flex-1 overflow-auto pb-20">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E7E3] px-2 py-2 safe-area-inset-bottom">
        <div className="flex justify-around items-center max-w-md mx-auto">
          {navItems.map((item) => {
            const isActive =
              pathname === item.path ||
              (item.path !== "/" && pathname.startsWith(item.path));
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                href={item.path}
                className="flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors"
              >
                <Icon
                  className={`w-6 h-6 ${isActive ? "text-[#4A7C59]" : "text-[#9CA3AF]"}`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span
                  className={`text-xs ${isActive ? "text-[#4A7C59] font-medium" : "text-[#9CA3AF]"}`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
