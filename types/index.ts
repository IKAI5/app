export type ActionItem = {
  id: string;
  title: string;
  favorite: boolean;
};

export type RecordItem = {
  id: string;
  action: string;
  createdAt: number;
};

export type ActionInput = {
  title: string;
  favorite: boolean;
};

export type FirebaseAction = {
  title?: string;
  favorite?: boolean;
};

export type FirebaseRecord = {
  action?: string;
  createdAt?: number;
};
