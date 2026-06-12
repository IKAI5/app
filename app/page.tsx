"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Send } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { EmptyState, ErrorState, LoadingState } from "@/components/Status";
import { RecordList } from "@/components/RecordList";
import { Section } from "@/components/Section";
import { formatShortDateTime, formatTime, isToday } from "@/lib/date";
import { getFavoriteActions, getLastRecordForAction } from "@/lib/records";
import { useHaetnaData } from "@/hooks/useHaetnaData";

export default function HomePage() {
  const { actions, records, loading, saving, error, addRecord, removeRecord } = useHaetnaData();
  const [directAction, setDirectAction] = useState("");

  const favoriteActions = useMemo(() => getFavoriteActions(actions), [actions]);
  const todayRecords = useMemo(() => records.filter((record) => isToday(record.createdAt)), [records]);
  const recentRecords = records.slice(0, 8);

  async function submitDirectAction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await addRecord(directAction);
    setDirectAction("");
  }

  return (
    <AppShell description="했는지 헷갈리는 행동을 빠르게 남기고 확인하세요.">
      <div className="space-y-6">
        <ErrorState message={error} />

        {loading ? (
          <LoadingState />
        ) : (
          <>
            <Section
              title="즐겨찾기"
              action={
                <Link href="/actions" className="text-sm font-semibold text-app-muted">
                  관리
                </Link>
              }
            >
              {favoriteActions.length ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {favoriteActions.map((action) => {
                    const lastRecord = getLastRecordForAction(records, action.title);

                    return (
                      <button
                        key={action.id}
                        type="button"
                        onClick={() => addRecord(action.title)}
                        disabled={saving}
                        className="rounded-lg border border-app-border bg-white p-4 text-left shadow-soft transition hover:border-app-text"
                      >
                        <span className="block text-lg font-bold">{action.title}</span>
                        <span className="mt-2 block text-sm text-app-muted">
                          {lastRecord
                            ? `마지막 기록: ${formatShortDateTime(lastRecord.createdAt)}`
                            : "아직 기록 없음"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <EmptyState message="즐겨찾기 행동을 등록하면 여기에서 바로 기록할 수 있어요." />
              )}
            </Section>

            <section className="rounded-lg border border-app-border bg-white p-4 shadow-soft">
              <form onSubmit={submitDirectAction} className="flex gap-2">
                <label htmlFor="direct-action" className="sr-only">
                  새로운 행동 입력
                </label>
                <input
                  id="direct-action"
                  value={directAction}
                  onChange={(event) => setDirectAction(event.target.value)}
                  placeholder="예: 가스 밸브 확인"
                  className="min-w-0 flex-1 rounded-lg border border-app-border px-3 py-3 text-base outline-none focus:border-app-text"
                />
                <button
                  type="submit"
                  disabled={saving || !directAction.trim()}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-app-text text-white"
                  aria-label="기록 저장"
                  title="기록"
                >
                  <Send size={19} aria-hidden />
                </button>
              </form>
            </section>

            <Section title="오늘 완료">
              {todayRecords.length ? (
                <div className="space-y-2">
                  {todayRecords.map((record) => (
                    <div
                      key={record.id}
                      className="flex items-center justify-between rounded-lg border border-app-border bg-white px-4 py-3"
                    >
                      <span className="font-semibold">{record.action}</span>
                      <span className="text-sm text-app-muted">{formatTime(record.createdAt)}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState message="오늘 기록한 행동이 아직 없어요." />
              )}
            </Section>

            <Section
              title="최근 기록"
              action={
                <Link href="/records" className="text-sm font-semibold text-app-muted">
                  전체 보기
                </Link>
              }
            >
              {recentRecords.length ? (
                <RecordList records={recentRecords} onDelete={removeRecord} />
              ) : (
                <EmptyState message="첫 기록을 남겨보세요." />
              )}
            </Section>

            {!actions.length ? (
              <Link
                href="/actions"
                className="flex items-center justify-center gap-2 rounded-lg border border-app-border bg-white px-4 py-3 text-sm font-bold"
              >
                <Plus size={18} aria-hidden />
                자주 쓰는 행동 등록하기
              </Link>
            ) : null}
          </>
        )}
      </div>
    </AppShell>
  );
}
