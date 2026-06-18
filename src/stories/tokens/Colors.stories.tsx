import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';

const meta = {
  title: 'Tokens/Colors',
  tags: ['autodocs'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/Y02ynqHuthtrMT7XIrqqdC/?node-id=4030-10356',
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

interface SwatchProps {
  token: string;
  label: string;
}

function Swatch({ token, label }: SwatchProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)', minWidth: '80px' }}>
      <div
        data-testid="swatch"
        style={{
          width: '72px',
          height: '72px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: `var(${token})`,
          border: '1px solid var(--color-border-subtle)',
        }}
      />
      <span
        style={{
          fontSize: 'var(--text-xs)',
          fontFamily: 'var(--font-mono)',
          color: 'var(--color-text-secondary)',
          wordBreak: 'break-all',
          maxWidth: '88px',
        }}
      >
        {token}
      </span>
      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
        {label}
      </span>
    </div>
  );
}

interface SwatchGroupProps {
  title: string;
  tokens: SwatchProps[];
}

function SwatchGroup({ title, tokens }: SwatchGroupProps) {
  return (
    <section style={{ marginBottom: 'var(--spacing-8)' }}>
      <h3
        style={{
          fontSize: 'var(--text-sm)',
          fontWeight: 'var(--font-semibold)',
          color: 'var(--color-text-primary)',
          marginBottom: 'var(--spacing-4)',
          paddingBottom: 'var(--spacing-2)',
          borderBottom: '1px solid var(--color-border-subtle)',
        }}
      >
        {title}
      </h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-4)' }}>
        {tokens.map(({ token, label }) => (
          <Swatch key={token} token={token} label={label} />
        ))}
      </div>
    </section>
  );
}

const BRAND: SwatchProps[] = [
  { token: '--color-brand-brand', label: 'Brand' },
  { token: '--color-brand-100', label: '100' },
  { token: '--color-brand-200', label: '200' },
  { token: '--color-brand-300', label: '300' },
  { token: '--color-brand-400', label: '400' },
  { token: '--color-brand-500', label: '500' },
  { token: '--color-brand-600', label: '600' },
  { token: '--color-brand-700', label: '700' },
  { token: '--color-brand-800', label: '800' },
  { token: '--color-brand-900', label: '900' },
];

const GREY: SwatchProps[] = [
  { token: '--color-grey-0', label: '0 (White)' },
  { token: '--color-grey-100', label: '100' },
  { token: '--color-grey-200', label: '200' },
  { token: '--color-grey-300', label: '300' },
  { token: '--color-grey-400', label: '400' },
  { token: '--color-grey-500', label: '500' },
  { token: '--color-grey-550', label: '550' },
  { token: '--color-grey-600', label: '600' },
  { token: '--color-grey-700', label: '700' },
  { token: '--color-grey-800', label: '800' },
  { token: '--color-grey-900', label: '900' },
];

const FUNCTIONAL: SwatchProps[] = [
  { token: '--color-functional-red', label: 'Red' },
  { token: '--color-functional-green', label: 'Green' },
  { token: '--color-functional-purple-deep', label: 'Purple Deep' },
  { token: '--color-functional-green-deep', label: 'Green Deep' },
  { token: '--color-functional-orange-deep', label: 'Orange Deep' },
  { token: '--color-functional-neutral-gray', label: 'Neutral Gray' },
  { token: '--color-functional-gauge-blue', label: 'Gauge Blue' },
  { token: '--color-functional-gauge-teal', label: 'Gauge Teal' },
  { token: '--color-functional-gauge-purple', label: 'Gauge Purple' },
];

export const Primitives: Story = {
  render: () => (
    <div style={{ padding: 'var(--spacing-6)', backgroundColor: 'var(--color-bg-primary)' }}>
      <SwatchGroup title="Brand Blue" tokens={BRAND} />
      <SwatchGroup title="Grey" tokens={GREY} />
      <SwatchGroup title="Functional" tokens={FUNCTIONAL} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const swatches = canvas.getAllByTestId('swatch');
    expect(swatches.length).toBe(BRAND.length + GREY.length + FUNCTIONAL.length);
  },
};

export const Semantic: Story = {
  render: () => (
    <div style={{ padding: 'var(--spacing-6)', backgroundColor: 'var(--color-bg-primary)' }}>
      <SwatchGroup
        title="Primary"
        tokens={[
          { token: '--color-primary', label: 'Default' },
          { token: '--color-primary-hover', label: 'Hover' },
          { token: '--color-primary-active', label: 'Active' },
          { token: '--color-primary-subtle', label: 'Subtle' },
          { token: '--color-primary-light', label: 'Light' },
          { token: '--color-primary-muted', label: 'Muted' },
        ]}
      />
      <SwatchGroup
        title="Text"
        tokens={[
          { token: '--color-text-primary', label: 'Primary' },
          { token: '--color-text-secondary', label: 'Secondary' },
          { token: '--color-text-tertiary', label: 'Tertiary' },
          { token: '--color-text-disabled', label: 'Disabled' },
          { token: '--color-text-inverse', label: 'Inverse' },
          { token: '--color-text-brand', label: 'Brand' },
          { token: '--color-text-error', label: 'Error' },
          { token: '--color-text-success', label: 'Success' },
        ]}
      />
      <SwatchGroup
        title="Background"
        tokens={[
          { token: '--color-bg-primary', label: 'Primary' },
          { token: '--color-bg-secondary', label: 'Secondary' },
          { token: '--color-bg-tertiary', label: 'Tertiary' },
          { token: '--color-bg-dark', label: 'Dark' },
          { token: '--color-bg-brand', label: 'Brand' },
          { token: '--color-bg-brand-subtle', label: 'Brand Subtle' },
          { token: '--color-bg-error', label: 'Error' },
          { token: '--color-bg-success', label: 'Success' },
        ]}
      />
      <SwatchGroup
        title="Border"
        tokens={[
          { token: '--color-border-default', label: 'Default' },
          { token: '--color-border-strong', label: 'Strong' },
          { token: '--color-border-subtle', label: 'Subtle' },
          { token: '--color-border-brand', label: 'Brand' },
          { token: '--color-border-error', label: 'Error' },
        ]}
      />
      <SwatchGroup
        title="Label"
        tokens={[
          { token: '--color-label-purple', label: 'Purple' },
          { token: '--color-label-green', label: 'Green' },
          { token: '--color-label-orange', label: 'Orange' },
          { token: '--color-label-gray', label: 'Gray' },
        ]}
      />
      <SwatchGroup
        title="Gauge"
        tokens={[
          { token: '--color-gauge-blue', label: 'Blue' },
          { token: '--color-gauge-teal', label: 'Teal' },
          { token: '--color-gauge-purple', label: 'Purple' },
        ]}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const swatches = canvas.getAllByTestId('swatch');
    expect(swatches.length).toBeGreaterThan(0);
  },
};
