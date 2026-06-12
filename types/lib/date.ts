const dateTimeFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit"
});

const fullDateTimeFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit"
});

const timeFormatter = new Intl.DateTimeFormat("ko-KR", {
  hour: "2-digit",
  minute: "2-digit"
});

export function toDateInputValue(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatShortDateTime(timestamp: number) {
  return dateTimeFormatter.format(new Date(timestamp * 1000));
}

export function formatFullDateTime(timestamp: number) {
  return fullDateTimeFormatter.format(new Date(timestamp * 1000));
}

export function formatTime(timestamp: number) {
  return timeFormatter.format(new Date(timestamp * 1000));
}

export function isSameDate(timestamp: number, dateValue: string) {
  return toDateInputValue(new Date(timestamp * 1000)) === dateValue;
}

export function isToday(timestamp: number) {
  return isSameDate(timestamp, toDateInputValue());
}
