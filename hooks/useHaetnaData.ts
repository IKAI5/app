"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createAction,
  createRecord,
  deleteAction,
  deleteRecord,
  fetchActions,
  fetchRecords,
  updateAction
} from "@/lib/firebaseApi";
import { sortRecords } from "@/lib/records";
import type { ActionInput, ActionItem, RecordItem } from "@/types";

type LoadOptions = {
  actions?: boolean;
  records?: boolean;
};

export function useHaetnaData(options: LoadOptions = { actions: true, records: true }) {
  const [actions, setActions] = useState<ActionItem[]>([]);
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [loadedActions, loadedRecords] = await Promise.all([
        options.actions ? fetchActions() : Promise.resolve([]),
        options.records ? fetchRecords() : Promise.resolve([])
      ]);

      setActions(loadedActions);
      setRecords(sortRecords(loadedRecords));
    } catch {
      setError("데이터를 불러오지 못했어요. Firebase 설정을 확인해 주세요.");
    } finally {
      setLoading(false);
    }
  }, [options.actions, options.records]);

  useEffect(() => {
    load();
  }, [load]);

  const addAction = useCallback(async (input: ActionInput) => {
    try {
      setSaving(true);
      setError("");
      const action = await createAction(input);
      setActions((current) => [...current, action]);
      return action;
    } catch (err) {
      const message = err instanceof Error ? err.message : "행동을 추가하지 못했어요.";
      setError(message);
      throw err;
    } finally {
      setSaving(false);
    }
  }, []);

  const editAction = useCallback(async (id: string, input: ActionInput) => {
    try {
      setSaving(true);
      setError("");
      const action = await updateAction(id, input);
      setActions((current) => current.map((item) => (item.id === id ? action : item)));
      return action;
    } catch (err) {
      const message = err instanceof Error ? err.message : "행동을 수정하지 못했어요.";
      setError(message);
      throw err;
    } finally {
      setSaving(false);
    }
  }, []);

  const removeAction = useCallback(async (id: string) => {
    try {
      setSaving(true);
      setError("");
      await deleteAction(id);
      setActions((current) => current.filter((action) => action.id !== id));
    } catch {
      setError("행동을 삭제하지 못했어요.");
    } finally {
      setSaving(false);
    }
  }, []);

  const addRecord = useCallback(async (actionTitle: string) => {
    try {
      setSaving(true);
      setError("");
      const record = await createRecord(actionTitle);
      setRecords((current) => sortRecords([record, ...current]));
      return record;
    } catch (err) {
      const message = err instanceof Error ? err.message : "기록을 저장하지 못했어요.";
      setError(message);
      throw err;
    } finally {
      setSaving(false);
    }
  }, []);

  const removeRecord = useCallback(async (id: string) => {
    try {
      setSaving(true);
      setError("");
      await deleteRecord(id);
      setRecords((current) => current.filter((record) => record.id !== id));
    } catch {
      setError("기록을 삭제하지 못했어요.");
    } finally {
      setSaving(false);
    }
  }, []);

  return useMemo(
    () => ({
      actions,
      records,
      loading,
      saving,
      error,
      reload: load,
      addAction,
      editAction,
      removeAction,
      addRecord,
      removeRecord
    }),
    [
      actions,
      records,
      loading,
      saving,
      error,
      load,
      addAction,
      editAction,
      removeAction,
      addRecord,
      removeRecord
    ]
  );
}
