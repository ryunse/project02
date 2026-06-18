import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';

const meta = {
  title: 'Tokens/Typography',
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const SAMPLE = 'The quick brown fox jumps over the lazy dog';

interface TypeRowProps {
  token: string;
  label: string;
  rem: string;
}

function TypeRow({ token, label, rem }: TypeRowProps) {
  return (
    <div
      data-testid="type-row"
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 'var(--spacing-4)',
        paddingBlock: 'var(--spacing-3)',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}
    >
      <div style={{ width: '80px', flexShrink: 0 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-secondary)',
            display: 'block',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
          }}
        >
          {rem}
        </span>
      </div>
      <span
        style={{
          fontSize: `var(${token})`,
          color: 'var(--color-text-primary)',
          lineHeight: 'var(--leading-normal)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          flex: 1,
        }}
      >
        {SAMPLE}
      </span>
    </div>
  );
}

const SIZE_TOKENS: TypeRowProps[] = [
  { token: '--text-xs',   label: 'text-xs',   rem: '0.75rem / 12px' },
  { token: '--text-sm',   label: 'text-sm',   rem: '0.875rem / 14px' },
  { token: '--text-base', label: 'text-base', rem: '1rem / 16px' },
  { token: '--text-lg',   label: 'text-lg',   rem: '1.125rem / 18px' },
  { token: '--text-xl',   label: 'text-xl',   rem: '1.25rem / 20px' },
  { token: '--text-2xl',  label: 'text-2xl',  rem: '1.5rem / 24px' },
  { token: '--text-4xl',  label: 'text-4xl',  rem: '2.25rem / 36px' },
];

interface WeightRowProps {
  token: string;
  label: string;
  value: string;
}

function WeightRow({ token, label, value }: WeightRowProps) {
  return (
    <div
      data-testid="weight-row"
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 'var(--spacing-4)',
        paddingBlock: 'var(--spacing-3)',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}
    >
      <div style={{ width: '120px', flexShrink: 0 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-secondary)',
            display: 'block',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
          }}
        >
          {value}
        </span>
      </div>
      <span
        style={{
          fontSize: 'var(--text-lg)',
          fontWeight: `var(${token})`,
          color: 'var(--color-text-primary)',
        }}
      >
        {SAMPLE}
      </span>
    </div>
  );
}

export const Scale: Story = {
  render: () => (
    <div
      style={{
        padding: 'var(--spacing-6)',
        backgroundColor: 'var(--color-bg-primary)',
        maxWidth: '800px',
      }}
    >
      <h3
        style={{
          fontSize: 'var(--text-sm)',
          fontWeight: 'var(--font-semibold)',
          color: 'var(--color-text-primary)',
          marginBottom: 'var(--spacing-4)',
        }}
      >
        Font Size Scale
      </h3>
      {SIZE_TOKENS.map((t) => (
        <TypeRow key={t.token} {...t} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rows = canvas.getAllByTestId('type-row');
    expect(rows).toHaveLength(SIZE_TOKENS.length);
    const heading = canvas.getByText('Font Size Scale');
    expect(heading).toBeInTheDocument();
  },
};

export const FontWeights: Story = {
  render: () => (
    <div
      style={{
        padding: 'var(--spacing-6)',
        backgroundColor: 'var(--color-bg-primary)',
        maxWidth: '800px',
      }}
    >
      <h3
        style={{
          fontSize: 'var(--text-sm)',
          fontWeight: 'var(--font-semibold)',
          color: 'var(--color-text-primary)',
          marginBottom: 'var(--spacing-4)',
        }}
      >
        Font Weights
      </h3>
      {[
        { token: '--font-normal',   label: 'font-normal',   value: '400' },
        { token: '--font-medium',   label: 'font-medium',   value: '500' },
        { token: '--font-semibold', label: 'font-semibold', value: '600' },
        { token: '--font-bold',     label: 'font-bold',     value: '700' },
      ].map((t) => (
        <WeightRow key={t.token} {...t} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rows = canvas.getAllByTestId('weight-row');
    expect(rows).toHaveLength(4);
  },
};

export const LineHeights: Story = {
  render: () => (
    <div
      style={{
        padding: 'var(--spacing-6)',
        backgroundColor: 'var(--color-bg-primary)',
        maxWidth: '600px',
        display: 'flex',
        gap: 'var(--spacing-6)',
        alignItems: 'flex-start',
      }}
    >
      {[
        { token: '--leading-tight',   label: 'leading-tight',   value: '1.25' },
        { token: '--leading-normal',  label: 'leading-normal',  value: '1.5' },
        { token: '--leading-relaxed', label: 'leading-relaxed', value: '1.625' },
      ].map(({ token, label, value }) => (
        <div
          key={token}
          style={{
            flex: 1,
            backgroundColor: 'var(--color-bg-secondary)',
            padding: 'var(--spacing-4)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-secondary)',
              marginBottom: 'var(--spacing-2)',
            }}
          >
            {label} · {value}
          </span>
          <p
            style={{
              fontSize: 'var(--text-sm)',
              lineHeight: `var(${token})`,
              color: 'var(--color-text-primary)',
              margin: 0,
            }}
          >
            The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.
          </p>
        </div>
      ))}
    </div>
  ),
};
