import { useState, type ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'lg' | 'md' | 'sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Controlled pressed state — used for demos/stories. Actual :active handled by mouse events. */
  pressed?: boolean;
  children: React.ReactNode;
}

const SIZE_CONFIG: Record<ButtonSize, {
  height: string;
  paddingInline: string;
  paddingBlock: string;
  borderRadius: string;
  fontSize: string;
  fontWeight: string | number;
  lineHeight: string;
}> = {
  lg: {
    height: '56px',
    paddingInline: 'var(--spacing-4)',
    paddingBlock: '14px',
    borderRadius: 'var(--radius-lg)',
    fontSize: 'var(--text-xl)',
    fontWeight: 'var(--font-semibold)',
    lineHeight: '28px',
  },
  md: {
    height: '48px',
    paddingInline: 'var(--spacing-4)',
    paddingBlock: '14px',
    borderRadius: 'var(--radius-md)',
    fontSize: 'var(--text-base)',
    fontWeight: 'var(--font-semibold)',
    lineHeight: '24px',
  },
  sm: {
    height: '40px',
    paddingInline: 'var(--spacing-3)',
    paddingBlock: '10px',
    borderRadius: 'var(--radius-md)',
    fontSize: 'var(--text-sm)',
    fontWeight: 'var(--font-normal)',
    lineHeight: '20px',
  },
};

function resolveColors(
  variant: ButtonVariant,
  isDisabled: boolean,
  isPressed: boolean,
): { backgroundColor: string; color: string } {
  if (isDisabled) {
    return {
      backgroundColor: 'var(--color-grey-200)',
      color: 'var(--color-grey-500)',
    };
  }
  if (variant === 'primary') {
    return {
      backgroundColor: isPressed ? 'var(--color-brand-900)' : 'var(--color-brand-800)',
      color: 'var(--color-grey-0)',
    };
  }
  return {
    backgroundColor: isPressed ? 'var(--color-grey-300)' : 'var(--color-grey-200)',
    color: 'var(--color-grey-800)',
  };
}

export function Button({
  variant = 'primary',
  size = 'lg',
  pressed: pressedProp,
  disabled,
  children,
  style,
  className = '',
  onMouseDown,
  onMouseUp,
  onMouseLeave,
  ...rest
}: ButtonProps) {
  const [internalPressed, setInternalPressed] = useState(false);
  const isPressed = pressedProp ?? internalPressed;
  const isDisabled = Boolean(disabled);

  const sizeConfig = SIZE_CONFIG[size];
  const colors = resolveColors(variant, isDisabled, isPressed);

  return (
    <button
      {...rest}
      disabled={isDisabled}
      className={`flex items-center justify-center whitespace-nowrap ${className}`}
      style={{
        ...sizeConfig,
        ...colors,
        border: 'none',
        outline: 'none',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        letterSpacing: '-0.5px',
        fontFamily: 'var(--font-sans)',
        transition: 'background-color 80ms ease',
        userSelect: 'none',
        ...style,
      }}
      onMouseDown={(e) => { setInternalPressed(true); onMouseDown?.(e); }}
      onMouseUp={(e) => { setInternalPressed(false); onMouseUp?.(e); }}
      onMouseLeave={(e) => { setInternalPressed(false); onMouseLeave?.(e); }}
    >
      {children}
    </button>
  );
}

/* ── TwoButton ─────────────────────────────────────────────── */

export type TwoButtonLayout = 'layerpopup' | 'modalPopup' | 'stepper';
export type TwoButtonState = 'default' | 'pressed' | 'disabled';

export interface TwoButtonProps {
  size?: ButtonSize;
  layout?: TwoButtonLayout;
  state?: TwoButtonState;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  className?: string;
}

function resolveWidths(
  size: ButtonSize,
  layout: TwoButtonLayout,
): { secondary: string; primary: string } {
  if (size === 'lg') return { secondary: '200px', primary: '200px' };
  if (size === 'md' && layout === 'modalPopup') return { secondary: '164px', primary: '164px' };
  return { secondary: '80px', primary: '80px' };
}

export function TwoButton({
  size = 'lg',
  layout = 'layerpopup',
  state = 'default',
  primaryLabel = '확인',
  secondaryLabel = '취소',
  onPrimary,
  onSecondary,
  className = '',
}: TwoButtonProps) {
  const isDisabled = state === 'disabled';
  const isPressed = state === 'pressed';
  const widths = resolveWidths(size, layout);

  return (
    <div
      className={`flex items-center ${className}`}
      style={{ gap: 'var(--spacing-2)' }}
    >
      <Button
        variant="secondary"
        size={size}
        pressed={isPressed}
        disabled={isDisabled}
        style={{ width: widths.secondary }}
        onClick={onSecondary}
      >
        {secondaryLabel}
      </Button>
      <Button
        variant="primary"
        size={size}
        pressed={isPressed}
        disabled={isDisabled}
        style={{ width: widths.primary }}
        onClick={onPrimary}
      >
        {primaryLabel}
      </Button>
    </div>
  );
}
