import {
  child,
  get,
  push,
  ref,
  remove,
  set,
  update
} from "firebase/database";
import { getFirebaseDatabase } from "@/lib/firebase";
import type {
  ActionInput,
  ActionItem,
  FirebaseAction,
  FirebaseRecord,
  RecordItem
} from "@/types";

const ROOT = "haetna";

function cleanTitle(title: string) {
  return title.trim().replace(/\s+/g, " ");
}

function mapActions(value: unknown): ActionItem[] {
  if (!value || typeof value !== "object") return [];

  return Object.entries(value as Record<string, FirebaseAction>)
    .map(([id, action]) => ({
      id,
      title: String(action.title ?? ""),
      favorite: Boolean(action.favorite)
    }))
    .filter((action) => action.title);
}

function mapRecords(value: unknown): RecordItem[] {
  if (!value || typeof value !== "object") return [];

  return Object.entries(value as Record<string, FirebaseRecord>)
    .map(([id, record]) => ({
      id,
      action: String(record.action ?? ""),
      createdAt: Number(record.createdAt ?? 0)
    }))
    .filter((record) => record.action && record.createdAt);
}

export async function fetchActions() {
  const database = getFirebaseDatabase();
  const snapshot = await get(child(ref(database), `${ROOT}/actions`));
  return mapActions(snapshot.val());
}

export async function fetchRecords() {
  const database = getFirebaseDatabase();
  const snapshot = await get(child(ref(database), `${ROOT}/records`));
  return mapRecords(snapshot.val());
}

export async function createAction(input: ActionInput) {
  const database = getFirebaseDatabase();
  const title = cleanTitle(input.title);
  if (!title) throw new Error("행동명을 입력해 주세요.");

  const actionRef = push(ref(database, `${ROOT}/actions`));
  const action: Omit<ActionItem, "id"> = {
    title,
    favorite: input.favorite
  };

  await set(actionRef, action);
  return { id: actionRef.key ?? crypto.randomUUID(), ...action };
}

export async function updateAction(id: string, input: ActionInput) {
  const database = getFirebaseDatabase();
  const title = cleanTitle(input.title);
  if (!title) throw new Error("행동명을 입력해 주세요.");

  const patch = { title, favorite: input.favorite };
  await update(ref(database, `${ROOT}/actions/${id}`), patch);
  return { id, ...patch };
}

export async function deleteAction(id: string) {
  const database = getFirebaseDatabase();
  await remove(ref(database, `${ROOT}/actions/${id}`));
}

export async function createRecord(actionTitle: string) {
  const database = getFirebaseDatabase();
  const action = cleanTitle(actionTitle);
  if (!action) throw new Error("기록할 행동을 입력해 주세요.");

  const recordRef = push(ref(database, `${ROOT}/records`));
  const record: Omit<RecordItem, "id"> = {
    action,
    createdAt: Math.floor(Date.now() / 1000)
  };

  await set(recordRef, record);
  return { id: recordRef.key ?? crypto.randomUUID(), ...record };
}

export async function deleteRecord(id: string) {
  const database = getFirebaseDatabase();
  await remove(ref(database, `${ROOT}/records/${id}`));
}
