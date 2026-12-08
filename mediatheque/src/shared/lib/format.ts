const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const relativeFormatter = new Intl.RelativeTimeFormat("fr-FR", {
  numeric: "auto",
});

function utcDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

function dayNumber(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
}

export function formatDate(value: string): string {
  return dateFormatter.format(utcDate(value));
}

export function daysUntil(value: string, today = new Date()): number {
  return Math.round((utcDate(value).getTime() - Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  )) / 86_400_000);
}

export function formatDueIn(value: string, today = new Date()): string {
  const days = daysUntil(value, today);
  return relativeFormatter.format(days, "day");
}

export function addDays(date: Date, count: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + count);
  return result;
}

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function calendarDaysBetween(start: Date, end: Date): number {
  return dayNumber(end) - dayNumber(start);
}
