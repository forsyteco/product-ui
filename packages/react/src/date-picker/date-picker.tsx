'use client';

import * as React from 'react';
import { clsx } from 'clsx';
import { Popover as BasePopover } from '@base-ui/react/popover';
import type { Matcher } from 'react-day-picker';
import { CalendarIcon } from '../icons/icons';
import { Button, type IconOnlyButtonSize } from '../button';
import { Calendar } from '../calendar';
import captionStyles from '../field-select/field-caption.module.css';
import { ClearIcon } from '../field-select/clear-icon';
import { Input } from '../input';
import type { TextInputProps } from '../input/input.types';
import { VisuallyHidden } from '../visually-hidden';
import { buildDisabledMatchers, getDisabledDateError } from './date-constraints';
import { normalizeSelectedDate } from './date-input';
import styles from './date-picker.module.css';
import { mergeIds } from './merge-ids';
import { useDatePickerInput } from './use-date-picker-input';

const CALENDAR_BUTTON_SIZE: Record<NonNullable<TextInputProps['size']>, IconOnlyButtonSize> = {
  sm: 'sm',
  default: 'md',
  lg: 'lg',
};

export type DatePickerProps = Readonly<{
  value?: Date | null;
  defaultValue?: Date;
  onValueChange?: (value?: Date) => void;
  placeholder?: string;
  /** dayjs format string used for typed input and display */
  inputFormat?: string;
  /** Optional formatter when inputFormat is not suitable for display */
  formatDate?: (date: Date) => string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  clearable?: boolean;
  /** Allow compact digit entry such as `15012024` on commit */
  allowCompactInput?: boolean;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Matcher | Matcher[];
  error?: TextInputProps['error'];
  errorMessage?: React.ReactNode;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  size?: TextInputProps['size'];
  className?: string;
  inputClassName?: string;
  name?: string;
  id?: string;
  'aria-describedby'?: string;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  calendarProps?: Omit<
    React.ComponentProps<typeof Calendar>,
    'mode' | 'selected' | 'onSelect' | 'defaultMonth'
  >;
}>;

function shouldIgnoreSubmit(element: Element | null, popoverRef: React.RefObject<HTMLDivElement | null>) {
  return Boolean(
    element &&
      (popoverRef.current?.contains(element) || element.closest('[data-calendar-submit-ignore="true"]'))
  );
}

function isOpenCalendarKey(event: React.KeyboardEvent<HTMLInputElement>) {
  return event.key === 'ArrowDown' || (event.altKey && event.key === 'ArrowDown');
}

function createSubmitCaptureHandler(popoverRef: React.RefObject<HTMLDivElement | null>) {
  return (event: React.SyntheticEvent<HTMLDivElement>) => {
    const nativeEvent = event.nativeEvent;
    if (!(nativeEvent instanceof SubmitEvent)) {
      return;
    }
    const submitter = nativeEvent.submitter;
    const activeElement = document.activeElement;

    if (
      shouldIgnoreSubmit(submitter, popoverRef) ||
      shouldIgnoreSubmit(activeElement, popoverRef)
    ) {
      event.preventDefault();
      event.stopPropagation();
    }
  };
}

function buildMergedCalendarProps({
  calendarProps,
  disabledMatchers,
  minDate,
  maxDate,
}: Readonly<{
  calendarProps: DatePickerProps['calendarProps'];
  disabledMatchers: Matcher[];
  minDate?: Date;
  maxDate?: Date;
}>) {
  return {
    ...calendarProps,
    disabled: disabledMatchers.length > 0 ? disabledMatchers : calendarProps?.disabled,
    startMonth: calendarProps?.startMonth ?? minDate,
    endMonth: calendarProps?.endMonth ?? maxDate,
  };
}

function createCalendarSelectHandler(
  validateDate: (date: Date) => string | null | undefined,
  setSelectedDate: (nextValue?: Date) => void,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
) {
  return (date?: Date) => {
    if (!date) {
      return;
    }

    const normalizedDate = normalizeSelectedDate(date);
    const constraintError = validateDate(normalizedDate);
    if (constraintError) {
      return;
    }

    setSelectedDate(normalizedDate);
    setOpen(false);
  };
}

function createInputKeyDownHandler(
  commitInputValue: (value: string) => void,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
) {
  return (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      commitInputValue(event.currentTarget.value);
      return;
    }

    if (isOpenCalendarKey(event)) {
      event.preventDefault();
      setOpen(true);
    }
  };
}

function createInputBlurHandler(
  readOnly: boolean,
  commitInputValue: (value: string) => void,
  onBlur?: React.FocusEventHandler<HTMLInputElement>
) {
  return (event: React.FocusEvent<HTMLInputElement>) => {
    if (!readOnly) {
      commitInputValue(event.target.value);
    }
    onBlur?.(event);
  };
}

function buildClearTrailingAction(
  canClear: boolean,
  clearValue: () => void
): TextInputProps['trailingAction'] {
  if (!canClear) {
    return undefined;
  }

  return {
    icon: ClearIcon,
    'aria-label': 'Clear date',
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      clearValue();
    },
  };
}

type DatePickerFieldMessagesProps = Readonly<{
  hint?: React.ReactNode;
  hintId: string;
  displayedError?: React.ReactNode;
  errorId: string;
}>;

function DatePickerFieldMessages({ hint, hintId, displayedError, errorId }: DatePickerFieldMessagesProps) {
  return (
    <>
      {hint ? (
        <p id={hintId} className={captionStyles.hint}>
          {hint}
        </p>
      ) : null}
      {displayedError ? (
        <p id={errorId} role="alert" className={captionStyles.error}>
          {displayedError}
        </p>
      ) : null}
    </>
  );
}

function DatePicker(props: Readonly<DatePickerProps>) {
  const {
    value: valueProp,
    defaultValue,
    onValueChange,
    placeholder,
    inputFormat = 'DD/MM/YYYY',
    formatDate,
    disabled,
    readOnly = false,
    required = false,
    clearable = false,
    allowCompactInput = false,
    minDate,
    maxDate,
    disabledDates,
    error,
    errorMessage,
    label,
    hint,
    size = 'default',
    className,
    inputClassName,
    name,
    id,
    'aria-describedby': ariaDescribedBy,
    onBlur,
    calendarProps,
  } = props;
  const containerRef = React.useRef<HTMLDivElement>(null);
  const popoverRef = React.useRef<HTMLDivElement>(null);
  const errorId = React.useId();
  const hintId = React.useId();
  const generatedInputId = React.useId();
  const inputId = id ?? generatedInputId;
  const calendarTriggerId = React.useId();
  const [open, setOpen] = React.useState(false);
  const [internalValue, setInternalValue] = React.useState<Date | undefined>(defaultValue);
  const isControlled = Object.hasOwn(props, 'value');
  const selected = isControlled ? (valueProp ?? undefined) : internalValue;

  const disabledMatchers = React.useMemo(
    () =>
      buildDisabledMatchers({
        minDate,
        maxDate,
        disabledDates,
        calendarDisabled: calendarProps?.disabled,
      }),
    [calendarProps?.disabled, disabledDates, maxDate, minDate]
  );

  const validateDate = React.useCallback(
    (date: Date) =>
      getDisabledDateError(
        date,
        {
          minDate,
          maxDate,
          disabledDates,
          calendarDisabled: calendarProps?.disabled,
        },
        inputFormat
      ),
    [calendarProps?.disabled, disabledDates, inputFormat, maxDate, minDate]
  );

  const setSelectedDate = React.useCallback(
    (nextValue?: Date) => {
      if (!isControlled) {
        setInternalValue(nextValue);
      }
      onValueChange?.(nextValue);
    },
    [isControlled, onValueChange]
  );

  const {
    inputValue,
    validationError,
    handleInputChange,
    handlePaste,
    commitInputValue,
    clearValue,
  } = useDatePickerInput({
    value: selected,
    inputFormat,
    formatValue: formatDate,
    onValueChange: setSelectedDate,
    required,
    allowCompactInput,
    validateDate,
  });

  const displayedError = errorMessage ?? validationError;
  const hasError = Boolean(error) || Boolean(displayedError);
  const canClear = clearable && !disabled && Boolean(selected ?? inputValue.trim());

  React.useEffect(() => {
    if (!isControlled) {
      setInternalValue(defaultValue);
    }
  }, [defaultValue, isControlled]);

  const handleSubmitCapture = React.useMemo(
    () => createSubmitCaptureHandler(popoverRef),
    [popoverRef]
  );

  const handleCalendarSelect = React.useMemo(
    () => createCalendarSelectHandler(validateDate, setSelectedDate, setOpen),
    [setOpen, setSelectedDate, validateDate]
  );

  const mergedCalendarProps = React.useMemo(
    () =>
      buildMergedCalendarProps({
        calendarProps,
        disabledMatchers,
        minDate,
        maxDate,
      }),
    [calendarProps, disabledMatchers, maxDate, minDate]
  );

  const handleInputKeyDown = React.useMemo(
    () => createInputKeyDownHandler(commitInputValue, setOpen),
    [commitInputValue, setOpen]
  );

  const handleInputBlur = React.useMemo(
    () => createInputBlurHandler(readOnly, commitInputValue, onBlur),
    [commitInputValue, onBlur, readOnly]
  );

  const trailingAction = React.useMemo(
    () => buildClearTrailingAction(canClear, clearValue),
    [canClear, clearValue]
  );

  return (
    <div
      ref={containerRef}
      className={clsx(styles.root, className)}
      onSubmitCapture={handleSubmitCapture}
    >
      {label ? (
        <label htmlFor={inputId} className={captionStyles.label}>
          {label}
        </label>
      ) : null}
      <BasePopover.Root open={open} onOpenChange={setOpen} triggerId={calendarTriggerId} modal="trap-focus">
        <div className={styles.control}>
          <Input
            id={inputId}
            name={name}
            value={inputValue}
            onChange={readOnly ? undefined : handleInputChange}
            onPaste={readOnly ? undefined : handlePaste}
            onBlur={handleInputBlur}
            onKeyDown={handleInputKeyDown}
            onClick={readOnly && !disabled ? () => setOpen(true) : undefined}
            placeholder={placeholder ?? inputFormat}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            error={hasError}
            aria-describedby={mergeIds(ariaDescribedBy, hint ? hintId : undefined, displayedError ? errorId : undefined)}
            aria-invalid={hasError || undefined}
            size={size}
            className={styles.input}
            inputClassName={inputClassName}
            autoComplete="off"
            inputMode="numeric"
            trailingAction={trailingAction}
          />

          <div className={styles['trigger-wrap']}>
            <BasePopover.Trigger
              id={calendarTriggerId}
              disabled={disabled}
              render={(triggerProps, state) => (
                <Button
                  {...triggerProps}
                  type="button"
                  icon={CalendarIcon}
                  variant="outline"
                  size={CALENDAR_BUTTON_SIZE[size ?? 'default']}
                  shape="square"
                  aria-label={state.open ? 'Close calendar' : 'Open calendar'}
                  className={clsx(styles.trigger, triggerProps.className)}
                />
              )}
            />
          </div>
        </div>

        <BasePopover.Portal>
          <BasePopover.Positioner side="bottom" align="end" sideOffset={8} className={styles.positioner}>
            <BasePopover.Popup
              ref={popoverRef}
              autoFocus={false}
              aria-label="Choose date"
              data-slot="popover-content"
              data-calendar-submit-ignore="true"
              className={styles.popover}
            >
              <VisuallyHidden>
                <BasePopover.Close>Close calendar</BasePopover.Close>
              </VisuallyHidden>
              <Calendar
                mode="single"
                selected={selected}
                onSelect={handleCalendarSelect}
                defaultMonth={selected ?? defaultValue ?? new Date()}
                autoFocus
                {...mergedCalendarProps}
                required={required}
              />
            </BasePopover.Popup>
          </BasePopover.Positioner>
        </BasePopover.Portal>
      </BasePopover.Root>

      <DatePickerFieldMessages
        hint={hint}
        hintId={hintId}
        displayedError={displayedError}
        errorId={errorId}
      />
    </div>
  );
}

export { DatePicker };
