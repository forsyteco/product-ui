import * as React from 'react';
import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
import { clsx } from 'clsx';
import { getInputInnerClassName, inputVariants, type InputSize } from '../input/input-shell';
import inputStyles from '../input/input.module.css';
import menuStyles from '../field-select/field-select-menu.module.css';
import captionStyles from '../field-select/field-caption.module.css';
import shellStyles from '../field-select/field-control-shell.module.css';
import { LeadingVisual, TrailingVisual, TrailingAction, resolveFieldControlSlot } from '../field-select/field-control-visuals';
import { ChevronIcon } from '../field-select/chevron-icon';
import { ClearIcon } from '../field-select/clear-icon';
import { resolveFieldAutofillProps } from '../utils/field-autofill-props';
import type { ComboboxOption } from './types';
import styles from './combobox.module.css';

type Ctx = {
  inputId: string;
  placeholder: string;
  disabled: boolean;
  error: boolean;
  clearable: boolean;
  size: InputSize;
  selectedValue: ComboboxOption | null;
  inputValue: string;
  selectValue: (value: ComboboxOption | null) => void;
  renderOption?: (
    option: ComboboxOption,
    state: { active: boolean; selected: boolean; disabled: boolean }
  ) => React.ReactNode;
};

const ComboboxCtx = React.createContext<Ctx | null>(null);

export function useComboboxContext() {
  const ctx = React.useContext(ComboboxCtx);
  if (!ctx) throw new globalThis.Error('Combobox context must be used within <Combobox.Root>.');
  return ctx;
}

function useComboboxCtx() {
  return useComboboxContext();
}

function defaultFilterFn(option: ComboboxOption, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return option.label.toLowerCase().includes(q);
}

export type ComboboxRootProps = {
  options: ComboboxOption[];

  value?: ComboboxOption | null;
  defaultValue?: ComboboxOption | null;
  onChange?: (value: ComboboxOption | null) => void;

  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;

  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  /** @deprecated Use `error` instead */
  invalid?: boolean;
  clearable?: boolean;
  size?: InputSize;

  /** Override filtering (fuzzy etc.) */
  filterFn?: (option: ComboboxOption, query: string) => boolean;

  /** Customize option rendering */
  renderOption?: Ctx['renderOption'];

  className?: string;
  children: React.ReactNode;
};

function Root(props: Readonly<ComboboxRootProps>) {
  const {
    options,
    value: valueProp,
    defaultValue = null,
    onChange,
    query: queryProp,
    defaultQuery = '',
    onQueryChange,
    placeholder = 'Select an option…',
    disabled = false,
    error,
    clearable = true,
    size = 'default',
    filterFn,
    renderOption,
    className,
    children,
  } = props;
  const inputId = React.useId();
  const isValueControlled = valueProp !== undefined;
  const isQueryControlled = queryProp !== undefined;
  const effectiveFilterFn = filterFn ?? defaultFilterFn;

  const [internalInputValue, setInternalInputValue] = React.useState(() => {
    if (defaultQuery) return defaultQuery;
    if (defaultValue?.label) return defaultValue.label;
    return '';
  });
  const [internalValue, setInternalValue] = React.useState<ComboboxOption | null>(defaultValue ?? null);

  React.useEffect(() => {
    if (isQueryControlled || !isValueControlled) return;
    setInternalInputValue(valueProp?.label ?? '');
  }, [isQueryControlled, isValueControlled, valueProp]);

  const inputValue = isQueryControlled ? queryProp : internalInputValue;
  const selectedValue = isValueControlled ? (valueProp ?? null) : internalValue;

  const hasError =
    error ??
    (Object.hasOwn(props, 'invalid') ? Boolean((props as { invalid?: boolean }).invalid) : false);

  const selectValue = React.useCallback(
    (nextValue: ComboboxOption | null) => {
      if (!isValueControlled) {
        setInternalValue(nextValue);
      }
      onChange?.(nextValue);
      if (!isQueryControlled) {
        setInternalInputValue(nextValue?.label ?? '');
      }
    },
    [isQueryControlled, isValueControlled, onChange]
  );

  const ctx: Ctx = React.useMemo(
    () => ({
      inputId,
      placeholder,
      disabled,
      error: hasError,
      clearable,
      size,
      selectedValue,
      inputValue,
      selectValue,
      renderOption,
    }),
    [inputId, placeholder, disabled, hasError, clearable, size, selectedValue, inputValue, selectValue, renderOption]
  );

  return (
    <ComboboxCtx.Provider value={ctx}>
      <BaseCombobox.Root<ComboboxOption>
        value={isValueControlled ? (valueProp ?? null) : internalValue}
        defaultValue={undefined}
        onValueChange={(next) => {
          selectValue(next ?? null);
        }}
        inputValue={inputValue}
        onInputValueChange={(next) => {
          if (!isQueryControlled) {
            setInternalInputValue(next);
          }
          onQueryChange?.(next);
        }}
        disabled={disabled}
        items={options}
        filter={(item, query) => effectiveFilterFn(item, query)}
        isItemEqualToValue={(a, b) => a.id === b.id}
        itemToStringLabel={(option) => option.label}
      >
        <div className={clsx(styles.root, className)}>{children}</div>
      </BaseCombobox.Root>
    </ComboboxCtx.Provider>
  );
}

function Label({
  className,
  htmlFor,
  ...props
}: Readonly<React.LabelHTMLAttributes<HTMLLabelElement>>) {
  const { inputId } = useComboboxCtx();
  return (
    <label htmlFor={htmlFor ?? inputId} {...props} className={clsx(captionStyles.label, className)} />
  );
}

function Control({
  className,
  children,
  leadingVisual,
  trailingVisual,
  ...props
}: Readonly<
  React.HTMLAttributes<HTMLDivElement> & {
    /** Decorative or non-interactive leading content (e.g. icon, flag). */
    leadingVisual?: React.ReactNode;
    /** Decorative or non-interactive trailing content (e.g. spinner). */
    trailingVisual?: React.ReactNode;
  }
>) {
  const ctx = useComboboxCtx();
  const childItems = React.Children.toArray(children);
  const resolvedLeadingVisual = resolveFieldControlSlot(leadingVisual, childItems, LeadingVisual);
  const resolvedTrailingVisual = resolveFieldControlSlot(trailingVisual, childItems, TrailingVisual);
  const inputChild = childItems.find(
    (child) => React.isValidElement(child) && child.type === Input
  );
  const clearChild = childItems.find(
    (child) => React.isValidElement(child) && child.type === ClearButton
  );
  const toggleChild = childItems.find(
    (child) => React.isValidElement(child) && child.type === ToggleButton
  );

  return (
    <BaseCombobox.InputGroup
      {...props}
      className={clsx(
        inputVariants({ size: ctx.size, error: ctx.error }),
        styles.control,
        className
      )}
    >
      {resolvedLeadingVisual ? (
        <div className={clsx(inputStyles.slot, inputStyles['slot-pad'], shellStyles.leadingVisual)}>
          {resolvedLeadingVisual}
        </div>
      ) : null}
      {inputChild && React.isValidElement(inputChild)
        ? React.cloneElement(inputChild, {
            hasLeadingVisual: Boolean(resolvedLeadingVisual),
          } as Partial<InputProps>)
        : null}
      {clearChild ? (
        <div className={clsx(inputStyles.slot, shellStyles.trailingAction)}>{clearChild}</div>
      ) : null}
      {resolvedTrailingVisual ? (
        <div className={clsx(inputStyles.slot, inputStyles['slot-pad'], shellStyles.trailingVisual)}>
          {resolvedTrailingVisual}
        </div>
      ) : null}
      {toggleChild ? (
        <div className={clsx(inputStyles.slot, inputStyles['slot-pad'], shellStyles.trailingAction)}>
          {toggleChild}
        </div>
      ) : null}
    </BaseCombobox.InputGroup>
  );
}

type InputProps = Omit<
  React.ComponentProps<typeof BaseCombobox.Input>,
  'placeholder' | 'className'
> & {
  placeholder?: string;
  autoComplete?: string;
  hasLeadingVisual?: boolean;
  className?: string;
};

function Input({
  className,
  placeholder,
  autoComplete,
  hasLeadingVisual = false,
  ...props
}: Readonly<InputProps>) {
  const ctx = useComboboxCtx();

  return (
    <BaseCombobox.Input
      {...props}
      id={props.id ?? ctx.inputId}
      {...resolveFieldAutofillProps({ autoComplete })}
      placeholder={placeholder ?? ctx.placeholder}
      aria-invalid={ctx.error ? true : undefined}
      className={getInputInnerClassName({
        hasLeadingVisual,
        hasTrailingVisual: true,
        inputClassName: className ?? undefined,
      })}
    />
  );
}

function ClearButton({
  className,
  'aria-label': ariaLabel,
  ...props
}: Readonly<React.ComponentProps<typeof BaseCombobox.Clear>>) {
  const ctx = useComboboxCtx();

  if (!ctx.clearable) return null;

  return (
    <BaseCombobox.Clear
      {...props}
      aria-label={ariaLabel ?? 'Clear selection'}
      className={clsx(shellStyles.iconButton, className)}
    >
      <ClearIcon className={shellStyles.icon} />
    </BaseCombobox.Clear>
  );
}

function ToggleButton({
  className,
  children,
  ...props
}: Readonly<React.ComponentProps<typeof BaseCombobox.Trigger>>) {
  return (
    <BaseCombobox.Trigger
      {...props}
      aria-label={props['aria-label'] ?? 'Toggle options'}
      className={clsx(shellStyles.iconButton, className)}
    >
      {children ?? <ChevronIcon className={shellStyles.icon} />}
    </BaseCombobox.Trigger>
  );
}

function Options({
  className,
  children,
  ...props
}: Readonly<
  Omit<React.ComponentProps<typeof BaseCombobox.List>, 'children'> & {
    /** If omitted, renders filtered options */
    children?: React.ReactNode;
  }
>) {
  const ctx = useComboboxCtx();
  if (ctx.disabled) return null;

  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner
        side="bottom"
        align="start"
        sideOffset={4}
        className={menuStyles.positioner}
      >
        <BaseCombobox.Popup className={clsx(menuStyles.popup, className)}>
          <BaseCombobox.List {...props} className={menuStyles.list}>
            <BaseCombobox.Empty className={menuStyles.empty}>Nothing found.</BaseCombobox.Empty>
            {children ?? (
              <BaseCombobox.Collection>
                {(option: ComboboxOption) => <Option key={option.id} option={option} />}
              </BaseCombobox.Collection>
            )}
          </BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

function Empty({ className, ...props }: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <BaseCombobox.Empty {...props} className={clsx(menuStyles.empty, className)}>
      Nothing found.
    </BaseCombobox.Empty>
  );
}

function Option({
  option,
  className,
  children,
  ...props
}: Readonly<
  Omit<React.ComponentProps<typeof BaseCombobox.Item>, 'value' | 'children'> & {
    option: ComboboxOption;
    children?: React.ReactNode;
  }
>) {
  const ctx = useComboboxCtx();

  return (
    <BaseCombobox.Item
      {...props}
      value={option}
      disabled={option.disabled}
      className={({ highlighted, selected, disabled: optDisabled }) =>
        clsx(
          menuStyles.option,
          highlighted && menuStyles['option-active'],
          selected && menuStyles['option-selected'],
          optDisabled && menuStyles['option-disabled'],
          typeof className === 'function' ? className({ highlighted, selected, disabled: optDisabled }) : className
        )
      }
      render={(itemProps, state) => (
        <div {...itemProps}>
          {children ??
            ctx.renderOption?.(option, {
              active: state.highlighted,
              selected: state.selected,
              disabled: state.disabled,
            }) ??
            option.label}
        </div>
      )}
    />
  );
}

function Hint({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLParagraphElement>>) {
  return <p {...props} className={clsx(captionStyles.hint, className)} />;
}

function ComboboxError({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLParagraphElement>>) {
  return <p {...props} className={clsx(captionStyles.error, className)} />;
}

export const Combobox = {
  Root,
  Label,
  Control,
  LeadingVisual,
  TrailingVisual,
  TrailingAction,
  Input,
  ClearButton,
  ToggleButton,
  Options,
  Option,
  Empty,
  Hint,
  Error: ComboboxError,
} as const;

export { LeadingVisual, TrailingVisual, TrailingAction };

export type { ComboboxRootProps as ComboboxProps };
