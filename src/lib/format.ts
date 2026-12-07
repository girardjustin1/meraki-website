export const formatPrice = (value: number | null | undefined) =>
  typeof value === 'number' ? `$${Number.isInteger(value) ? value : value.toFixed(2)}` : 'Ask';

export const formatMinutes = (minutes: number | null | undefined) => {
  if (!minutes) return 'Time varies';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
};

/** A time range, the way Meevo shows one: "45 min to 1 hr". */
export const formatMinutesRange = (low: number, high: number) => `${formatMinutes(low)} to ${formatMinutes(high)}`;

/** ISO 8601 duration for structured data, e.g. 50 → "PT50M". */
export const isoDuration = (minutes: number) => `PT${minutes}M`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
