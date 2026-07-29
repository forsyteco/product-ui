'use client';

/**
 * Rendered when there is no date to show. Kept local rather than shared: `StatusCell` uses a
 * plain hyphen for the same idea, and reconciling the two is a separate decision.
 */
const EMPTY_VALUE = '—';

/**
 * Exported so the colocated test can assert the `timeZone` is pinned. An ambient-timezone
 * regression is otherwise invisible whenever the test runner itself is on UTC — which CI is.
 */
export const PLAIN_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
  timeZone: 'UTC',
};

export interface PlainDateProps {
  /** The day to render. Absent or unparseable values fall back to an em dash. */
  date?: string | number | Date | null;
  /** Applied to the wrapping `span`. The component adds no styling of its own. */
  className?: string;
}

/**
 * The calendar day of an instant, in UTC. `toISOString()` is already UTC, so slicing keeps
 * the tooltip on the same day the component renders.
 */
function toIsoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Renders a plain date — a day with no time of day and no timezone, such as a date of
 * incorporation or a date of birth. Named after `Temporal.PlainDate`, which is the same
 * concept; `Calendar` and `DatePicker` in this package are date *inputs*.
 *
 * The date is read in UTC on purpose. These values are days a user typed, commonly persisted
 * into a timestamp column as UTC midnight, so reading them in the viewer's timezone invents a
 * time of day out of the offset (01:00 during BST) and rolls the day backwards for anyone west
 * of UTC. Day/month *order* still follows the viewer's locale, so `en-GB` reads `23 Apr 1998`
 * and `en-US` reads `Apr 23, 1998`.
 *
 * For real instants (`createdAt`, `updatedAt`) use `RelativeTime` instead: shifting those into
 * local time is correct, and a relative label is useful at that range — whereas "10,323 days
 * ago" on a 1998 incorporation is not.
 *
 * `'use client'` is declared because the date is formatted in the *viewer's* locale, which a
 * server render would resolve to the server's locale and then ship to every user. Note the
 * library build strips module-level directives from `dist`, so the directive documents intent
 * and holds for Storybook and source consumers — a React Server Components consumer still has
 * to place this inside its own client boundary.
 */
export function PlainDate({ date, className }: Readonly<PlainDateProps>) {
  // Not a truthiness check: a numeric 0 is the epoch, a legitimate day. An empty string is
  // not, and falls through to the NaN guard below as an Invalid Date.
  const parsed = date === null || date === undefined ? null : new Date(date);

  if (!parsed || Number.isNaN(parsed.getTime())) {
    return <span className={className}>{EMPTY_VALUE}</span>;
  }

  return (
    <span className={className} title={toIsoDay(parsed)}>
      {parsed.toLocaleDateString(undefined, PLAIN_DATE_FORMAT)}
    </span>
  );
}
