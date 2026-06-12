"use client";

import { FormEvent, useState } from "react";
import { Check, Pencil, Plus, Star, Trash2, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { EmptyState, ErrorState, LoadingState } from "@/components/Status";
import { Section } from "@/components/Section";
import { useHaetnaData } from "@/hooks/useHaetnaData";
import type { ActionItem } from "@/types";

export default function ActionsPage() {
  const { actions, loading, saving, error, addAction, editAction, removeAction } = useHaetnaData({
    actions: true,
    records: false
  });
  const [title, setTitle] = useState("");
  const [favorite, setFavorite] = useState(true);
  const [editingId, setEditingId] = useState("");
  const [editingTitle, setEditingTitle] = useState("");

  async function submitAction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await addAction({ title, favorite });
    setTitle("");
    setFavorite(true);
  }

  function startEdit(action: ActionItem) {
    setEditingId(action.id);
    setEditingTitle(action.title);
  }

  async function saveEdit(action: ActionItem) {
    await editAction(action.id, {
      title: editingTitle,
      favorite: action.favorite
    });
    setEditingId("");
    setEditingTitle("");
  }

  return (
    <AppShell title="행동 관리" description="자주 확인하는 행동을 등록하고 즐겨찾기로 고정하세요.">
      <div className="space-y-6">
        <ErrorState message={error} />

        <section className="rounded-lg border border-app-border bg-white p-4 shadow-soft">
          <form onSubmit={submitAction} className="space-y-3">
            <label htmlFor="action-title" className="text-sm font-bold">
              행동 추가
            </label>
            <div className="flex gap-2">
              <input
                id="action-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="예: 약 먹기"
                className="min-w-0 flex-1 rounded-lg border border-app-border px-3 py-3 outline-none focus:border-app-text"
              />
              <button
                type="submit"
                disabled={saving || !title.trim()}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-app-text text-white"
                aria-label="행동 추가"
                title="추가"
              >
                <Plus size={20} aria-hidden />
              </button>
            </div>
            <label className="flex items-center gap-2 text-sm font-medium text-app-muted">
              <input
                type="checkbox"
                checked={favorite}
                onChange={(event) => setFavorite(event.target.checked)}
                className="h-4 w-4 accent-app-text"
              />
              즐겨찾기로 등록
            </label>
          </form>
        </section>

        <Section title="등록한 행동">
          {loading ? (
            <LoadingState />
          ) : actions.length ? (
            <div className="space-y-2">
              {actions.map((action) => {
                const isEditing = editingId === action.id;

                return (
                  <article
                    key={action.id}
                    className="rounded-lg border border-app-border bg-white p-4 shadow-soft"
                  >
                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <input
                          value={editingTitle}
                          onChange={(event) => setEditingTitle(event.target.value)}
                          className="min-w-0 flex-1 rounded-lg border border-app-border px-3 py-2 outline-none focus:border-app-text"
                        />
                      ) : (
                        <h3 className="min-w-0 flex-1 truncate text-base font-bold">{action.title}</h3>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          editAction(action.id, {
                            title: action.title,
                            favorite: !action.favorite
                          })
                        }
                        disabled={saving}
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                          action.favorite
                            ? "border-app-text bg-app-text text-white"
                            : "border-app-border text-app-muted"
                        }`}
                        aria-label="즐겨찾기 전환"
                        title="즐겨찾기"
                      >
                        <Star size={18} aria-hidden />
                      </button>
                    </div>

                    <div className="mt-3 flex justify-end gap-2">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setEditingId("")}
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-app-border text-app-muted"
                            aria-label="수정 취소"
                            title="취소"
                          >
                            <X size={18} aria-hidden />
                          </button>
                          <button
                            type="button"
                            onClick={() => saveEdit(action)}
                            disabled={saving || !editingTitle.trim()}
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-app-text text-white"
                            aria-label="수정 저장"
                            title="저장"
                          >
                            <Check size={18} aria-hidden />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => startEdit(action)}
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-app-border text-app-muted"
                            aria-label="행동 수정"
                            title="수정"
                          >
                            <Pencil size={18} aria-hidden />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeAction(action.id)}
                            disabled={saving}
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-app-border text-app-muted"
                            aria-label="행동 삭제"
                            title="삭제"
                          >
                            <Trash2 size={18} aria-hidden />
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <EmptyState message="아직 등록한 행동이 없어요." />
          )}
        </Section>
      </div>
    </AppShell>
  );
}
