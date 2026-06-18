import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';

const meta = {
  title: 'Tokens/Spacing',
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

interface SpacingRowProps {
  token: string;
  rem: string;
  px: string;
}

function SpacingRow({ token, rem, px }: SpacingRowProps) {
  return (
    <div
      data-testid="spacing-row"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-4)',
        paddingBlock: 'var(--spacing-2)',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}
    >
      <span
        style={{
          width: '120px',
          flexShrink: 0,
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-secondary)',
        }}
      >
        var({token})
      </span>

      <div
        style={{
          width: `var(${token})`,
          height: 'var(--spacing-4)',
          backgroundColor: 'var(--color-primary)',
          borderRadius: 'var(--radius-sm)',
          minWidth: '2px',
          flexShrink: 0,
        }}
      />

      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-tertiary)',
        }}
      >
        {rem} · {px}
      </span>
    </div>
  );
}

const TOKENS: SpacingRowProps[] = [
  { token: '--spacing-1',  rem: '0.25rem', px: '4px' },
  { token: '--spacing-2',  rem: '0.5rem',  px: '8px' },
  { token: '--spacing-3',  rem: '0.75rem', px: '12px' },
  { token: '--spacing-4',  rem: '1rem',    px: '16px' },
  { token: '--spacing-6',  rem: '1.5rem',  px: '24px' },
  { token: '--spacing-8',  rem: '2rem',    px: '32px' },
  { token: '--spacing-12', rem: '3rem',    px: '48px' },
  { token: '--spacing-16', rem: '4rem',    px: '64px' },
];

export const Scale: Story = {
  render: () => (
    <div
      style={{
        padding: 'var(--spacing-6)',
        backgroundColor: 'var(--color-bg-primary)',
        maxWidth: '600px',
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
        Spacing Scale
      </h3>
      {TOKENS.map((t) => (
        <SpacingRow key={t.token} {...t} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rows = canvas.getAllByTestId('spacing-row');
    expect(rows).toHaveLength(TOKENS.length);
  },
};
