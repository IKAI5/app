"use client";

import { Trash2 } from "lucide-react";
import { formatFullDateTime } from "@/lib/date";
import type { RecordItem } from "@/types";

type RecordListProps = {
  records: RecordItem[];
  onDelete?: (id: string) => void;
};

export function RecordList({ records, onDelete }: RecordListProps) {
  return (
    <div className="space-y-2">
      {records.map((record) => (
        <article
          key={record.id}
          className="flex min-h-16 items-center justify-between gap-3 rounded-lg border border-app-border bg-white px-4 py-3 shadow-soft"
        >
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold">{record.action}</h3>
            <p className="mt-1 text-sm text-app-muted">{formatFullDateTime(record.createdAt)}</p>
          </div>
          {onDelete ? (
            <button
              type="button"
              onClick={() => onDelete(record.id)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-app-border text-app-muted transition hover:text-app-text"
              aria-label={`${record.action} 기록 삭제`}
              title="삭제"
            >
              <Trash2 size={18} aria-hidden />
            </button>
          ) : null}
        </article>
      ))}
    </div>
  );
}
