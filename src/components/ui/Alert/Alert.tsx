import type { ReactNode } from 'react';
import { Button, TwoButton } from '../Button';

export type AlertVariant =
  | 'close-button'
  | 'image-two-button'
  | 'errorcase'
  | 'errorcase2'
  | 'close-two-button'
  | 'close-image'
  | 'image'
  | 'message'
  | 'message-two-button'
  | 'bullet-list'
  | 'bullet-list-2';

export interface AlertErrorItem {
  label: string;
  value: string;
}

export interface AlertBulletItem {
  text: string;
}

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  message?: string;
  icon?: ReactNode;
  errorItems?: AlertErrorItem[];
  errorMessage?: string;
  bulletItems?: AlertBulletItem[];
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  className?: string;
}

const HEADER_VARIANTS: AlertVariant[] = [
  'close-button', 'image-two-button', 'errorcase', 'errorcase2', 'close-two-button', 'close-image',
];
const ICON_VARIANTS: AlertVariant[] = ['image-two-button', 'close-image', 'image'];
const SINGLE_BTN_VARIANTS: AlertVariant[] = ['close-button', 'image', 'close-image', 'errorcase', 'message'];
const TWO_BTN_VARIANTS: AlertVariant[] = [
  'image-two-button', 'errorcase2', 'close-two-button', 'message-two-button', 'bullet-list', 'bullet-list-2',
];
const BULLET_VARIANTS: AlertVariant[] = ['bullet-list', 'bullet-list-2'];

export function Alert({
  variant = 'close-button',
  title = '타이틀',
  message = '메시지',
  icon,
  errorItems,
  errorMessage,
  bulletItems,
  primaryLabel = '확인',
  secondaryLabel = '취소',
  onPrimary,
  onSecondary,
  className = '',
}: AlertProps) {
  const hasHeader = HEADER_VARIANTS.includes(variant);
  const hasIcon = ICON_VARIANTS.includes(variant);
  const hasBulletSection = BULLET_VARIANTS.includes(variant);
  const isErrorcase = variant === 'errorcase';
  const isErrorcase2 = variant === 'errorcase2';
  const hasSingleButton = SINGLE_BTN_VARIANTS.includes(variant);
  const hasTwoButton = TWO_BTN_VARIANTS.includes(variant);

  // Standalone message: no-header variants that aren't bullet sections
  const showStandaloneMessage = !hasHeader && !hasBulletSection;

  // image-two-button uses wider padding for the icon+message area
  const iconAreaPaddingX = variant === 'image-two-button' ? 'var(--spacing-8)' : 'var(--spacing-6)';

  return (
    <div
      className={className}
      style={{
        backgroundColor: 'var(--color-grey-0)',
        borderRadius: 'var(--radius-xl)',
        width: '384px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--spacing-6)',
        ...(hasHeader
          ? { paddingBottom: 'var(--spacing-6)' }
          : { padding: 'var(--spacing-6)' }),
      }}
    >
      {/* Header section: title row + optional icon + message */}
      {hasHeader && (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              paddingTop: 'var(--spacing-6)',
              paddingBottom: 'var(--spacing-4)',
              paddingInline: 'var(--spacing-6)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 'var(--text-lg)',
                fontWeight: 'var(--font-bold)',
                lineHeight: '26px',
                letterSpacing: '-0.09px',
                color: 'var(--color-grey-900)',
                flex: 1,
                margin: 0,
              }}
            >
              {title}
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingInline: hasIcon ? iconAreaPaddingX : 'var(--spacing-6)',
              gap: hasIcon ? 'var(--spacing-4)' : undefined,
            }}
          >
            {hasIcon && icon && (
              <div style={{ width: '56px', height: '56px', flexShrink: 0 }}>
                {icon}
              </div>
            )}
            <p
              style={{
                fontSize: 'var(--text-base)',
                fontWeight: 'var(--font-normal)',
                lineHeight: '24px',
                letterSpacing: '-0.08px',
                color: 'var(--color-grey-600)',
                width: '100%',
                textAlign: hasIcon ? 'center' : 'left',
                margin: 0,
              }}
            >
              {message}
            </p>
          </div>
        </div>
      )}

      {/* Standalone icon (no-header icon variants: image) */}
      {!hasHeader && hasIcon && icon && (
        <div style={{ width: '56px', height: '56px', flexShrink: 0 }}>
          {icon}
        </div>
      )}

      {/* Standalone message (no-header, non-bullet variants) */}
      {showStandaloneMessage && (
        <div style={{ width: '100%' }}>
          <p
            style={{
              fontSize: 'var(--text-base)',
              fontWeight: 'var(--font-normal)',
              lineHeight: '24px',
              letterSpacing: '-0.08px',
              color: 'var(--color-grey-600)',
              textAlign: hasIcon ? 'center' : 'left',
              margin: 0,
            }}
          >
            {message}
          </p>
        </div>
      )}

      {/* Error case 1: labeled error list + long message */}
      {isErrorcase && (
        <div
          style={{
            backgroundColor: 'var(--color-grey-100)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--spacing-4)',
            width: '336px',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-4)',
          }}
        >
          {errorItems && errorItems.length > 0 && (
            <ul
              style={{
                listStyleType: 'disc',
                paddingLeft: '21px',
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-1)',
              }}
            >
              {errorItems.map((item, i) => (
                <li
                  key={i}
                  style={{
                    fontSize: 'var(--text-sm)',
                    fontWeight: 'var(--font-normal)',
                    lineHeight: '20px',
                    letterSpacing: '-0.07px',
                    color: 'var(--color-grey-600)',
                  }}
                >
                  {item.label} : {item.value}
                </li>
              ))}
            </ul>
          )}
          {errorMessage && (
            <p
              style={{
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--font-normal)',
                lineHeight: '20px',
                letterSpacing: '-0.07px',
                color: 'var(--color-grey-600)',
                margin: 0,
              }}
            >
              {errorMessage}
            </p>
          )}
        </div>
      )}

      {/* Error case 2: info icon + single error message */}
      {isErrorcase2 && (
        <div
          style={{
            backgroundColor: 'var(--color-grey-100)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--spacing-4)',
            width: '336px',
            display: 'flex',
            gap: 'var(--spacing-2)',
            alignItems: 'flex-start',
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            style={{ flexShrink: 0, marginTop: '2px' }}
          >
            <circle cx="8" cy="8" r="7" stroke="var(--color-grey-600)" strokeWidth="1.5" />
            <path d="M8 7v3" stroke="var(--color-grey-600)" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="8" cy="5.5" r="0.75" fill="var(--color-grey-600)" />
          </svg>
          <p
            style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--font-normal)',
              lineHeight: '20px',
              letterSpacing: '-0.07px',
              color: 'var(--color-grey-600)',
              flex: 1,
              margin: 0,
            }}
          >
            {errorMessage}
          </p>
        </div>
      )}

      {/* Bullet list section */}
      {hasBulletSection && (
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-2)',
          }}
        >
          {/* bullet-list-2 shows body message above the bullet items */}
          {variant === 'bullet-list-2' && message && (
            <p
              style={{
                fontSize: 'var(--text-base)',
                fontWeight: 'var(--font-normal)',
                lineHeight: '24px',
                letterSpacing: '-0.08px',
                color: 'var(--color-grey-600)',
                margin: 0,
              }}
            >
              {message}
            </p>
          )}
          {bulletItems?.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start' }}>
              <span
                aria-hidden="true"
                style={{
                  width: '12px',
                  flexShrink: 0,
                  fontSize: 'var(--text-sm)',
                  lineHeight: '20px',
                  color: 'var(--color-grey-600)',
                }}
              >
                •
              </span>
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 'var(--font-normal)',
                  lineHeight: '20px',
                  letterSpacing: '-0.07px',
                  color: 'var(--color-grey-600)',
                  flex: 1,
                  margin: 0,
                }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Single primary button */}
      {hasSingleButton && (
        <Button
          variant="primary"
          size="md"
          style={{ width: '336px' }}
          onClick={onPrimary}
        >
          {primaryLabel}
        </Button>
      )}

      {/* Two buttons */}
      {hasTwoButton && (
        <TwoButton
          size="md"
          layout="modalPopup"
          primaryLabel={primaryLabel}
          secondaryLabel={secondaryLabel}
          onPrimary={onPrimary}
          onSecondary={onSecondary}
        />
      )}
    </div>
  );
}
