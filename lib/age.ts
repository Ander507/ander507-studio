// Anders' age, worked out from the birthday so the site never needs a manual edit.
// Pages that show it are rebuilt daily (revalidate in app/(site)/layout.tsx), so it ticks over on the day.

const BIRTHDAY = { year: 2007, month: 11, day: 23 };
const TIME_ZONE = "Europe/Copenhagen";

export function age(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)?.value);
  const year = part("year");
  const month = part("month");
  const day = part("day");
  const beforeBirthday = month < BIRTHDAY.month || (month === BIRTHDAY.month && day < BIRTHDAY.day);
  return year - BIRTHDAY.year - (beforeBirthday ? 1 : 0);
}

/** One line for meta descriptions. */
export function siteDescription(): string {
  const n = age();
  const article = n === 8 || n === 11 || n === 18 || (n >= 80 && n < 90) ? "an" : "a";
  return `Windows utilities, web apps and Minecraft mods by Anders (Ander507), ${article} ${n}-year-old HTX student.`;
}
