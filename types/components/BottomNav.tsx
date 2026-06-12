"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ListChecks, Settings2 } from "lucide-react";

const items = [
  { href: "/", label: "홈", icon: Home },
  { href: "/records", label: "기록", icon: ListChecks },
  { href: "/actions", label: "행동 관리", icon: Settings2 }
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-app-border bg-white/95 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-2xl grid-cols-3 px-2">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 rounded-lg text-xs font-semibold ${
                active ? "text-app-text" : "text-app-muted"
              }`}
            >
              <Icon size={21} aria-hidden />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
