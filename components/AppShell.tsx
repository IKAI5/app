"use client";

import type { ReactNode } from "react";
import { ClipboardCheck } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

type AppShellProps = {
  children: ReactNode;
  title?: string;
  description?: string;
};

export function AppShell({ children, title = "했나?", description }: AppShellProps) {
  return (
    <div className="min-h-screen bg-app-background text-app-text">
      <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 pb-28 pt-5 sm:px-6">
        <header className="mb-5 flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-app-text text-white">
            <ClipboardCheck size={22} aria-hidden />
          </div>
          <div>
            <h1 className="text-3xl font-bold leading-tight tracking-normal">{title}</h1>
            {description ? (
              <p className="mt-1 text-sm leading-5 text-app-muted">{description}</p>
            ) : null}
          </div>
        </header>
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
