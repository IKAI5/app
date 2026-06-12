export function LoadingState({ label = "불러오는 중이에요." }: { label?: string }) {
  return (
    <div className="rounded-lg border border-app-border bg-white p-4 text-sm text-app-muted">
      {label}
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  if (!message) return null;

  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
      {message}
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-dashed border-app-border bg-white p-5 text-center text-sm text-app-muted">
      {message}
    </div>
  );
}
