"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { RecordList } from "@/components/RecordList";
import { EmptyState, ErrorState, LoadingState } from "@/components/Status";
import { Section } from "@/components/Section";
import { isSameDate, toDateInputValue } from "@/lib/date";
import { useHaetnaData } from "@/hooks/useHaetnaData";

export default function RecordsPage() {
  const { actions, records, loading, saving, error, removeRecord } = useHaetnaData();
  const [selectedAction, setSelectedAction] = useState("all");
  const [selectedDate, setSelectedDate] = useState("");

  const actionOptions = useMemo(() => {
    const names = new Set<string>();
    actions.forEach((action) => names.add(action.title));
    records.forEach((record) => names.add(record.action));
    return Array.from(names).sort((a, b) => a.localeCompare(b, "ko-KR"));
  }, [actions, records]);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const actionMatch = selectedAction === "all" || record.action === selectedAction;
      const dateMatch = !selectedDate || isSameDate(record.createdAt, selectedDate);
      return actionMatch && dateMatch;
    });
  }, [records, selectedAction, selectedDate]);

  return (
    <AppShell title="기록" description="전체 기록, 행동별 기록, 날짜별 기록을 확인하세요.">
      <div className="space-y-6">
        <ErrorState message={error} />

        <section className="grid gap-3 rounded-lg border border-app-border bg-white p-4 shadow-soft sm:grid-cols-2">
          <label className="space-y-2 text-sm font-bold">
            행동
            <select
              value={selectedAction}
              onChange={(event) => setSelectedAction(event.target.value)}
              className="w-full rounded-lg border border-app-border bg-white px-3 py-3 font-medium outline-none focus:border-app-text"
            >
              <option value="all">전체</option>
              {actionOptions.map((action) => (
                <option key={action} value={action}>
                  {action}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm font-bold">
            날짜
            <input
              type="date"
              value={selectedDate}
              max={toDateInputValue()}
              onChange={(event) => setSelectedDate(event.target.value)}
              className="w-full rounded-lg border border-app-border px-3 py-3 font-medium outline-none focus:border-app-text"
            />
          </label>

          {(selectedAction !== "all" || selectedDate) && (
            <button
              type="button"
              onClick={() => {
                setSelectedAction("all");
                setSelectedDate("");
              }}
              className="rounded-lg border border-app-border px-4 py-3 text-sm font-bold sm:col-span-2"
            >
              필터 초기화
            </button>
          )}
        </section>

        <Section title="전체 기록">
          {loading ? (
            <LoadingState />
          ) : filteredRecords.length ? (
            <RecordList records={filteredRecords} onDelete={saving ? undefined : removeRecord} />
          ) : (
            <EmptyState message="조건에 맞는 기록이 없어요." />
          )}
        </Section>
      </div>
    </AppShell>
  );
}
