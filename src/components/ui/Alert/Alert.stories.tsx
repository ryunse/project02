import type { Meta, StoryObj } from '@storybook/react';
import { expect, within, userEvent } from '@storybook/test';
import { Alert } from './Alert';

function AlertIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="28" fill="var(--color-brand-800)" />
      <path d="M28 18v16" stroke="var(--color-grey-0)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="28" cy="41" r="2.5" fill="var(--color-grey-0)" />
    </svg>
  );
}

const DEMO_MESSAGE = '메시지가 길게 나타날 경우에\n메시지 정렬 메시지 정렬\n메시지 정렬 메시지 정렬\n전체 3~4줄 이하로 작성 권장';
const DEMO_ERROR_ITEMS = [
  { label: '오류코드', value: 'C001' },
  { label: '오류유형', value: 'Bad Request' },
];
const DEMO_ERROR_MSG = '오류메시지는 최대 2줄까지 노출됩니다. 넘어갈 경우 세로 스크롤 발생합니다.';
const DEMO_BULLETS = [
  { text: '안내 문구의 Reg, gray 타입입니다. (1depth)' },
  { text: '안내 문구의 Reg, gray 타입입니다. (1depth)' },
  { text: '안내 문구의 Reg, gray 타입입니다. (1depth)' },
];

const wrapStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'center',
  minHeight: '300px',
  padding: 'var(--spacing-8)',
  backgroundColor: 'var(--color-grey-100)',
};

const meta = {
  title: 'UI/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/Y02ynqHuthtrMT7XIrqqdC/?node-id=4030-11567',
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'close-button', 'image-two-button', 'errorcase', 'errorcase2',
        'close-two-button', 'close-image', 'image', 'message',
        'message-two-button', 'bullet-list', 'bullet-list-2',
      ],
    },
    title: { control: 'text' },
    message: { control: 'text' },
    primaryLabel: { control: 'text' },
    secondaryLabel: { control: 'text' },
  },
  args: {
    variant: 'close-button',
    title: '타이틀',
    message: DEMO_MESSAGE,
    primaryLabel: '확인',
    secondaryLabel: '취소',
  },
  decorators: [
    (Story) => (
      <div style={wrapStyle}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── Single-button variants ─────────────────────────────────── */

export const CloseButton: Story = {
  name: 'close-button (title + message + button)',
  args: {
    variant: 'close-button',
    title: '타이틀',
    message: DEMO_MESSAGE,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText('타이틀')).toBeInTheDocument();
    const btn = canvas.getByRole('button', { name: '확인' });
    expect(btn).toBeInTheDocument();
    await userEvent.click(btn);
  },
};

export const ImageVariant: Story = {
  name: 'image (icon + message + button)',
  args: {
    variant: 'image',
    message: '메세지 영역',
    icon: <AlertIcon />,
  },
};

export const CloseImage: Story = {
  name: 'close-image (title + icon + message + button)',
  args: {
    variant: 'close-image',
    title: '타이틀',
    message: '메세지 영역',
    icon: <AlertIcon />,
  },
};

export const Message: Story = {
  name: 'message (message only + button)',
  args: {
    variant: 'message',
    message: DEMO_MESSAGE,
  },
};

export const ErrorCase: Story = {
  name: 'errorcase (title + message + error list + button)',
  args: {
    variant: 'errorcase',
    title: '타이틀',
    message: '메시지가 길게 나타날 경우에\n메시지 정렬 메시지 정렬',
    errorItems: DEMO_ERROR_ITEMS,
    errorMessage: DEMO_ERROR_MSG,
  },
};

/* ── Two-button variants ─────────────────────────────────────── */

export const ImageTwoButton: Story = {
  name: 'image-two-button (title + icon + message + two buttons)',
  args: {
    variant: 'image-two-button',
    title: '타이틀',
    message: '메세지 영역',
    icon: <AlertIcon />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole('button');
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toHaveTextContent('취소');
    expect(buttons[1]).toHaveTextContent('확인');
  },
};

export const CloseTwoButton: Story = {
  name: 'close-two-button (title + message + two buttons)',
  args: {
    variant: 'close-two-button',
    title: '타이틀',
    message: '메시지가 길게 나타날 경우에\n메시지 정렬 메시지 정렬',
  },
};

export const MessageTwoButton: Story = {
  name: 'message-two-button (message + two buttons)',
  args: {
    variant: 'message-two-button',
    message: DEMO_MESSAGE,
  },
};

export const ErrorCase2: Story = {
  name: 'errorcase2 (title + message + error info + two buttons)',
  args: {
    variant: 'errorcase2',
    title: '타이틀',
    message: '메시지가 길게 나타날 경우에\n메시지 정렬 메시지 정렬',
    errorMessage: DEMO_ERROR_MSG,
    secondaryLabel: '아니요',
    primaryLabel: '예',
  },
};

export const BulletList: Story = {
  name: 'bullet-list (bullet items + two buttons)',
  args: {
    variant: 'bullet-list',
    bulletItems: DEMO_BULLETS,
  },
};

export const BulletList2: Story = {
  name: 'bullet-list-2 (message + bullet items + two buttons)',
  args: {
    variant: 'bullet-list-2',
    message: '메시지가 길게 나타날 경우에\n메시지 정렬 메시지 정렬',
    bulletItems: [{ text: '안내 문구의 Reg, gray 타입입니다. (1depth)' }],
  },
};

/* ── All variants overview ────────────────────────────────────── */

export const AllVariants: Story = {
  name: 'All Variants',
  decorators: [
    (Story) => (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 384px)',
          gap: 'var(--spacing-6)',
          padding: 'var(--spacing-8)',
          backgroundColor: 'var(--color-grey-100)',
        }}
      >
        <Story />
      </div>
    ),
  ],
  render: () => (
    <>
      <Alert variant="close-button" title="타이틀" message={DEMO_MESSAGE} />
      <Alert variant="image" message="메세지 영역" icon={<AlertIcon />} />
      <Alert variant="close-image" title="타이틀" message="메세지 영역" icon={<AlertIcon />} />
      <Alert variant="message" message={DEMO_MESSAGE} />
      <Alert
        variant="errorcase"
        title="타이틀"
        message="메시지가 길게 나타날 경우에&#10;메시지 정렬 메시지 정렬"
        errorItems={DEMO_ERROR_ITEMS}
        errorMessage={DEMO_ERROR_MSG}
      />
      <Alert variant="image-two-button" title="타이틀" message="메세지 영역" icon={<AlertIcon />} />
      <Alert variant="close-two-button" title="타이틀" message={DEMO_MESSAGE} />
      <Alert variant="message-two-button" message={DEMO_MESSAGE} />
      <Alert
        variant="errorcase2"
        title="타이틀"
        message="메시지가 길게 나타날 경우에&#10;메시지 정렬 메시지 정렬"
        errorMessage={DEMO_ERROR_MSG}
        primaryLabel="예"
        secondaryLabel="아니요"
      />
      <Alert variant="bullet-list" bulletItems={DEMO_BULLETS} />
      <Alert
        variant="bullet-list-2"
        message="메시지가 길게 나타날 경우에&#10;메시지 정렬 메시지 정렬"
        bulletItems={[{ text: '안내 문구의 Reg, gray 타입입니다. (1depth)' }]}
      />
    </>
  ),
};
