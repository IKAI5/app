import type { ActionItem, RecordItem } from "@/types";

export function sortRecords(records: RecordItem[]) {
  return [...records].sort((a, b) => b.createdAt - a.createdAt);
}

export function getLastRecordForAction(records: RecordItem[], actionTitle: string) {
  return sortRecords(records).find((record) => record.action === actionTitle);
}

export function getFavoriteActions(actions: ActionItem[]) {
  return actions.filter((action) => action.favorite);
}
