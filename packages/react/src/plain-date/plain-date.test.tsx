import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { render, screen } from '#test-utils';
import { PlainDate, PLAIN_DATE_FORMAT } from './plain-date';

const INCORPORATION = '1998-04-23T00:00:00.000Z';

// Assertions match on date parts rather than a whole formatted string wherever the expectation
// is written by hand: the component formats in the viewer's locale, so day/month order differs
// between the runner and a browser.
describe('PlainDate', () => {
  describe('when given a plain date', () => {
    it('should render the day, month and year', () => {
      // Arrange
      // Act
      render(<PlainDate date={INCORPORATION} />);

      // Assert
      const rendered = screen.getByTitle('1998-04-23');
      expect(rendered).toHaveTextContent(/Apr/);
      expect(rendered).toHaveTextContent(/\b23\b/);
      expect(rendered).toHaveTextContent(/1998/);
    });

    it('should not print a time of day invented by the viewer timezone offset', () => {
      // A UTC-midnight value reads as 01:00 local during BST. This component must never
      // surface that.
      // Arrange
      // Act
      render(<PlainDate date={INCORPORATION} />);

      // Assert
      expect(screen.getByTitle('1998-04-23')).not.toHaveTextContent(/\d{2}:\d{2}/);
    });

    it('should not append a relative label', () => {
      // Arrange
      // Act
      render(<PlainDate date={INCORPORATION} />);

      // Assert
      expect(screen.queryByText(/days ago|today|yesterday/i)).not.toBeInTheDocument();
    });

    it('should expose the ISO day as a title for hover', () => {
      // The title carries the day only. The stored T00:00:00.000Z is an artefact of the
      // column type, not a time anyone entered, so it has no business in the tooltip.
      // Arrange
      // Act
      render(<PlainDate date={INCORPORATION} />);

      // Assert
      expect(screen.getByTitle('1998-04-23')).toBeInTheDocument();
    });

    it('should accept a Date instance', () => {
      // Arrange
      const date = new Date(INCORPORATION);

      // Act
      render(<PlainDate date={date} />);

      // Assert
      expect(screen.getByTitle('1998-04-23')).toHaveTextContent(/1998/);
    });

    it('should accept a numeric timestamp', () => {
      // Arrange
      const timestamp = Date.parse(INCORPORATION);

      // Act
      render(<PlainDate date={timestamp} />);

      // Assert
      expect(screen.getByTitle('1998-04-23')).toHaveTextContent(/1998/);
    });

    it('should treat a zero timestamp as the epoch rather than a missing value', () => {
      // 0 is a legitimate day. A truthiness check on the prop would render it as empty.
      // Arrange
      // Act
      render(<PlainDate date={0} />);

      // Assert
      expect(screen.getByTitle('1970-01-01')).toHaveTextContent(/1970/);
    });

    it('should apply the className it is given', () => {
      // Arrange
      // Act
      render(<PlainDate date={INCORPORATION} className="text-xs" />);

      // Assert
      expect(screen.getByTitle('1998-04-23')).toHaveClass('text-xs');
    });
  });

  // The day-shift is the reason this component exists: a UTC-midnight value read in a
  // negative-offset timezone lands on the previous evening, so naive local formatting reports
  // the wrong day.
  //
  // Forcing the timezone here is load-bearing and verified to work: under Vitest + jsdom on
  // Node 22 (what CI runs) mutating `process.env.TZ` does reset the cached default zone. The
  // control assertion below fails loudly if that ever stops holding, so these tests cannot
  // pass for the wrong reason.
  describe('when the viewer timezone would shift the day', () => {
    const originalTimeZone = process.env.TZ;

    beforeAll(() => {
      process.env.TZ = 'America/New_York';
    });

    afterAll(() => {
      // Assigning undefined would set the string 'undefined' as the timezone. CI runs with TZ
      // unset, so this branch is the one that matters there.
      if (originalTimeZone === undefined) {
        delete process.env.TZ;
      } else {
        process.env.TZ = originalTimeZone;
      }
    });

    it('should be running under a negative-offset timezone', () => {
      // The control. Naive local formatting must report the previous day, otherwise the
      // forced timezone did not take effect and the assertions below prove nothing.
      // Arrange
      // Act
      const naive = new Date(INCORPORATION).toLocaleDateString('en-GB');

      // Assert
      expect(new Intl.DateTimeFormat().resolvedOptions().timeZone).toBe('America/New_York');
      expect(naive).toBe('22/04/1998');
    });

    it.each([
      ['a day that rolls back west of UTC', INCORPORATION, '1998-04-23'],
      ['a day that rolls back across a year boundary', '2001-01-01T00:00:00.000Z', '2001-01-01'],
    ])('should render the UTC calendar day for %s', (_label, iso, isoDay) => {
      // Arrange
      const expected = new Date(iso).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        timeZone: 'UTC',
      });

      // Act
      render(<PlainDate date={iso} />);

      // Assert
      expect(screen.getByTitle(isoDay)).toHaveTextContent(expected);
    });

    it('should pin the format to UTC rather than the ambient timezone', () => {
      // Belt to the behavioural braces above: this one still catches the regression if the
      // runner is ever pinned to UTC, where local and UTC formatting are indistinguishable.
      // Arrange
      // Act
      const resolved = new Intl.DateTimeFormat(undefined, PLAIN_DATE_FORMAT).resolvedOptions();

      // Assert
      expect(resolved.timeZone).toBe('UTC');
    });
  });

  describe('when the date is missing or unparseable', () => {
    it.each([
      ['undefined', undefined],
      ['null', null],
      ['an empty string', ''],
      ['a non-date string', 'not-a-date'],
    ])('should render an em dash for %s', (_label, value) => {
      // Arrange — the parameterised table supplies the unusable input.

      // Act
      render(<PlainDate date={value} />);

      // Assert — the em dash (U+2014) is asserted literally rather than through the
      // component's own constant, which would pass through any wrong change to it.
      expect(screen.getByText('—')).toBeInTheDocument();
    });

    it('should still apply the className when there is no date', () => {
      // Arrange
      // Act
      render(<PlainDate date={null} className="text-muted-foreground" />);

      // Assert
      expect(screen.getByText('—')).toHaveClass('text-muted-foreground');
    });

    it('should not set a title when there is no date', () => {
      // Arrange
      // Act
      const { container } = render(<PlainDate date={null} />);

      // Assert
      expect(container.querySelector('span')).not.toHaveAttribute('title');
    });
  });
});
