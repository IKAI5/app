import type { ReactNode } from "react";

type SectionProps = {
  title: string;
  children: ReactNode;
  action?: ReactNode;
};

export function Section({ title, children, action }: SectionProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
