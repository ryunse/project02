import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Alert } from './Alert';

describe('Alert', () => {
  it('renders title for header variants', () => {
    render(<Alert variant="close-button" title="오류 발생" />);
    expect(screen.getByText('오류 발생')).toBeInTheDocument();
  });

  it('does not render title for no-header variants', () => {
    render(<Alert variant="message" title="숨겨진 타이틀" />);
    expect(screen.queryByText('숨겨진 타이틀')).not.toBeInTheDocument();
  });

  it('renders message for close-button', () => {
    render(<Alert variant="close-button" message="내용을 확인해주세요" />);
    expect(screen.getByText('내용을 확인해주세요')).toBeInTheDocument();
  });

  it('renders message for message variant', () => {
    render(<Alert variant="message" message="안내 메시지" />);
    expect(screen.getByText('안내 메시지')).toBeInTheDocument();
  });

  it('calls onPrimary when primary button clicked', () => {
    const onPrimary = vi.fn();
    render(<Alert variant="close-button" primaryLabel="확인" onPrimary={onPrimary} />);
    fireEvent.click(screen.getByRole('button', { name: '확인' }));
    expect(onPrimary).toHaveBeenCalledTimes(1);
  });

  it('calls onSecondary for two-button variant', () => {
    const onSecondary = vi.fn();
    render(
      <Alert
        variant="close-two-button"
        primaryLabel="확인"
        secondaryLabel="취소"
        onSecondary={onSecondary}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: '취소' }));
    expect(onSecondary).toHaveBeenCalledTimes(1);
  });

  it('renders two buttons for two-button variants', () => {
    render(<Alert variant="message-two-button" primaryLabel="확인" secondaryLabel="취소" />);
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });

  it('renders error items for errorcase', () => {
    render(
      <Alert
        variant="errorcase"
        errorItems={[
          { label: '오류코드', value: 'C001' },
          { label: '오류유형', value: 'Bad Request' },
        ]}
        errorMessage="상세 오류 메시지입니다."
      />,
    );
    expect(screen.getByText(/C001/)).toBeInTheDocument();
    expect(screen.getByText(/Bad Request/)).toBeInTheDocument();
    expect(screen.getByText('상세 오류 메시지입니다.')).toBeInTheDocument();
  });

  it('renders error message with icon for errorcase2', () => {
    render(<Alert variant="errorcase2" errorMessage="오류 메시지입니다." />);
    expect(screen.getByText('오류 메시지입니다.')).toBeInTheDocument();
  });

  it('renders bullet items for bullet-list', () => {
    render(
      <Alert
        variant="bullet-list"
        bulletItems={[{ text: '첫 번째 항목' }, { text: '두 번째 항목' }]}
      />,
    );
    expect(screen.getByText('첫 번째 항목')).toBeInTheDocument();
    expect(screen.getByText('두 번째 항목')).toBeInTheDocument();
  });

  it('renders message and bullet items for bullet-list-2', () => {
    render(
      <Alert
        variant="bullet-list-2"
        message="안내 사항입니다"
        bulletItems={[{ text: '첫 번째 항목' }]}
      />,
    );
    expect(screen.getByText('안내 사항입니다')).toBeInTheDocument();
    expect(screen.getByText('첫 번째 항목')).toBeInTheDocument();
  });

  it('renders icon slot for image variants', () => {
    const { container } = render(
      <Alert variant="image" icon={<svg data-testid="test-icon" />} />,
    );
    expect(container.querySelector('[data-testid="test-icon"]')).toBeInTheDocument();
  });

  it('renders icon inside header area for close-image', () => {
    const { container } = render(
      <Alert variant="close-image" title="제목" icon={<svg data-testid="header-icon" />} />,
    );
    expect(container.querySelector('[data-testid="header-icon"]')).toBeInTheDocument();
    expect(screen.getByText('제목')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<Alert variant="message" className="custom-alert" />);
    expect(container.firstChild).toHaveClass('custom-alert');
  });
});
