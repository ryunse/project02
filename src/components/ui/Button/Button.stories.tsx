import type { Meta, StoryObj } from '@storybook/react';
import { expect, within, userEvent } from '@storybook/test';
import { Button, TwoButton } from './Button';

const meta = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/Y02ynqHuthtrMT7XIrqqdC/?node-id=16674-7512',
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
    size:    { control: 'select', options: ['lg', 'md', 'sm'] },
    pressed: { control: 'boolean' },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    children: '버튼',
    variant: 'primary',
    size: 'lg',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── Single Button ─────────────────────────────────────────── */

export const Primary: Story = {
  args: { variant: 'primary', size: 'lg', children: '확인' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole('button', { name: '확인' });
    expect(btn).toBeInTheDocument();
    expect(btn).not.toBeDisabled();
    await userEvent.click(btn);
  },
};

export const Secondary: Story = {
  args: { variant: 'secondary', size: 'lg', children: '취소' },
};

export const Pressed: Story = {
  args: { variant: 'primary', size: 'lg', pressed: true, children: '확인' },
};

export const Disabled: Story = {
  args: { variant: 'primary', size: 'lg', disabled: true, children: '확인' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole('button');
    expect(btn).toBeDisabled();
  },
};

/* ── Size variants ─────────────────────────────────────────── */

export const AllSizes: Story = {
  name: 'All Sizes',
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
      <Button variant="primary" size="lg">56px (lg)</Button>
      <Button variant="primary" size="md">48px (md)</Button>
      <Button variant="primary" size="sm">40px (sm)</Button>
    </div>
  ),
};

export const AllStates: Story = {
  name: 'All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      {(['lg', 'md', 'sm'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
          <Button variant="primary" size={size}>Default</Button>
          <Button variant="primary" size={size} pressed>Pressed</Button>
          <Button variant="primary" size={size} disabled>Disabled</Button>
          <Button variant="secondary" size={size}>Secondary</Button>
          <Button variant="secondary" size={size} pressed>Sec Pressed</Button>
          <Button variant="secondary" size={size} disabled>Sec Disabled</Button>
        </div>
      ))}
    </div>
  ),
};

/* ── TwoButton ─────────────────────────────────────────────── */

export const TwoButtonLayerpopup: Story = {
  name: 'TwoButton / Layerpopup (56px)',
  render: () => (
    <TwoButton
      size="lg"
      layout="layerpopup"
      secondaryLabel="취소"
      primaryLabel="확인"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole('button');
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toHaveTextContent('취소');
    expect(buttons[1]).toHaveTextContent('확인');
  },
};

export const TwoButtonModalPopup: Story = {
  name: 'TwoButton / ModalPopup (48px)',
  render: () => (
    <TwoButton
      size="md"
      layout="modalPopup"
      secondaryLabel="취소"
      primaryLabel="확인"
    />
  ),
};

export const TwoButtonStepper: Story = {
  name: 'TwoButton / Stepper (40px)',
  render: () => (
    <TwoButton
      size="sm"
      layout="stepper"
      secondaryLabel="-"
      primaryLabel="+"
    />
  ),
};

export const TwoButtonAllStates: Story = {
  name: 'TwoButton / All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
      {(['default', 'pressed', 'disabled'] as const).map((state) => (
        <div key={state} style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
          <span style={{
            width: '80px',
            fontSize: 'var(--text-xs)',
            fontFamily: 'var(--font-mono)',
            color: 'var(--color-text-secondary)',
          }}>
            {state}
          </span>
          <TwoButton size="lg" layout="layerpopup" state={state} />
        </div>
      ))}
    </div>
  ),
};
