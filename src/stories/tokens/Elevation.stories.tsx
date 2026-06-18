import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';

const meta = {
  title: 'Tokens/Elevation',
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

interface ShadowCardProps {
  token: string;
  label: string;
  description: string;
}

function ShadowCard({ token, label, description }: ShadowCardProps) {
  return (
    <div
      data-testid="shadow-card"
      style={{
        padding: 'var(--spacing-6)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: `var(${token})`,
        backgroundColor: 'var(--color-bg-primary)',
        minWidth: '180px',
        flex: 1,
      }}
    >
      <span
        style={{
          display: 'block',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-sm)',
          fontWeight: 'var(--font-semibold)',
          color: 'var(--color-text-primary)',
          marginBottom: 'var(--spacing-1)',
        }}
      >
        {label}
      </span>
      <span
        style={{
          display: 'block',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-secondary)',
          marginBottom: 'var(--spacing-3)',
        }}
      >
        var({token})
      </span>
      <span
        style={{
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-tertiary)',
        }}
      >
        {description}
      </span>
    </div>
  );
}

const SHADOWS: ShadowCardProps[] = [
  {
    token: '--shadow-sm',
    label: 'Shadow SM',
    description: '버튼, 칩, 소형 요소',
  },
  {
    token: '--shadow-md',
    label: 'Shadow MD',
    description: '카드, 드롭다운, 팝오버',
  },
  {
    token: '--shadow-lg',
    label: 'Shadow LG',
    description: '모달, 다이얼로그, 토스트',
  },
];

export const Shadows: Story = {
  render: () => (
    <div
      style={{
        padding: 'var(--spacing-8)',
        backgroundColor: 'var(--color-bg-secondary)',
        borderRadius: 'var(--radius-xl)',
        display: 'flex',
        gap: 'var(--spacing-8)',
        flexWrap: 'wrap',
        alignItems: 'stretch',
      }}
    >
      {SHADOWS.map((s) => (
        <ShadowCard key={s.token} {...s} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cards = canvas.getAllByTestId('shadow-card');
    expect(cards).toHaveLength(SHADOWS.length);
    expect(canvas.getByText('Shadow SM')).toBeInTheDocument();
    expect(canvas.getByText('Shadow MD')).toBeInTheDocument();
    expect(canvas.getByText('Shadow LG')).toBeInTheDocument();
  },
};

export const OnWhite: Story = {
  render: () => (
    <div
      style={{
        padding: 'var(--spacing-8)',
        backgroundColor: 'var(--color-bg-primary)',
        display: 'flex',
        gap: 'var(--spacing-8)',
        flexWrap: 'wrap',
        alignItems: 'stretch',
      }}
    >
      {SHADOWS.map((s) => (
        <ShadowCard key={s.token} {...s} />
      ))}
    </div>
  ),
};
