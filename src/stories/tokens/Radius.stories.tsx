import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';

const meta = {
  title: 'Tokens/Radius',
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

interface RadiusBoxProps {
  token: string;
  label: string;
  value: string;
}

function RadiusBox({ token, label, value }: RadiusBoxProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--spacing-3)',
      }}
    >
      <div
        data-testid="radius-box"
        style={{
          width: '80px',
          height: '80px',
          borderRadius: `var(${token})`,
          backgroundColor: 'var(--color-primary-subtle)',
          border: '2px solid var(--color-primary)',
        }}
      />
      <div style={{ textAlign: 'center' }}>
        <span
          style={{
            display: 'block',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--font-semibold)',
            color: 'var(--color-text-secondary)',
          }}
        >
          {label}
        </span>
        <span
          style={{
            display: 'block',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
          }}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

const TOKENS: RadiusBoxProps[] = [
  { token: '--radius-sm',   label: 'radius-sm',   value: '0.25rem / 4px' },
  { token: '--radius-md',   label: 'radius-md',   value: '0.5rem / 8px' },
  { token: '--radius-lg',   label: 'radius-lg',   value: '0.75rem / 12px' },
  { token: '--radius-xl',   label: 'radius-xl',   value: '1rem / 16px' },
  { token: '--radius-full', label: 'radius-full', value: '9999px' },
];

export const Scale: Story = {
  render: () => (
    <div
      style={{
        padding: 'var(--spacing-8)',
        backgroundColor: 'var(--color-bg-primary)',
        display: 'flex',
        gap: 'var(--spacing-8)',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
      }}
    >
      {TOKENS.map((t) => (
        <RadiusBox key={t.token} {...t} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const boxes = canvas.getAllByTestId('radius-box');
    expect(boxes).toHaveLength(TOKENS.length);
  },
};

export const InContext: Story = {
  name: 'In Context (UI Elements)',
  render: () => (
    <div
      style={{
        padding: 'var(--spacing-6)',
        backgroundColor: 'var(--color-bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-4)',
      }}
    >
      {[
        { token: '--radius-sm', label: 'sm — 태그, 뱃지', height: 'var(--spacing-6)', width: '80px' },
        { token: '--radius-md', label: 'md — 버튼, 입력 필드', height: 'var(--spacing-8)', width: '120px' },
        { token: '--radius-lg', label: 'lg — 카드', height: 'var(--spacing-12)', width: '200px' },
        { token: '--radius-xl', label: 'xl — 패널, 모달', height: 'var(--spacing-16)', width: '260px' },
        { token: '--radius-full', label: 'full — 칩, 아바타, 토글', height: 'var(--spacing-8)', width: '100px' },
      ].map(({ token, label, height, width }) => (
        <div
          key={token}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-4)',
          }}
        >
          <div
            style={{
              width,
              height,
              borderRadius: `var(${token})`,
              backgroundColor: 'var(--color-primary-subtle)',
              border: '2px solid var(--color-primary)',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-secondary)',
            }}
          >
            var({token}) — {label}
          </span>
        </div>
      ))}
    </div>
  ),
};
