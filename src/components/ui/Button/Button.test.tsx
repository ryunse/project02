import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Button, TwoButton } from './Button';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>확인</Button>);
    expect(screen.getByRole('button', { name: '확인' })).toBeInTheDocument();
  });

  it('is not disabled by default', () => {
    render(<Button>확인</Button>);
    expect(screen.getByRole('button')).not.toBeDisabled();
  });

  it('disabled attribute prevents click', () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>확인</Button>);
    const btn = screen.getByRole('button');
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('calls onClick when enabled', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>확인</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('applies primary variant styles', () => {
    render(<Button variant="primary" size="lg">확인</Button>);
    const btn = screen.getByRole('button');
    expect(btn.style.backgroundColor).toBe('var(--color-brand-800)');
    expect(btn.style.color).toBe('var(--color-grey-0)');
  });

  it('applies secondary variant styles', () => {
    render(<Button variant="secondary" size="lg">취소</Button>);
    const btn = screen.getByRole('button');
    expect(btn.style.backgroundColor).toBe('var(--color-grey-200)');
    expect(btn.style.color).toBe('var(--color-grey-800)');
  });

  it('applies disabled styles regardless of variant', () => {
    render(<Button variant="primary" disabled>확인</Button>);
    const btn = screen.getByRole('button');
    expect(btn.style.backgroundColor).toBe('var(--color-grey-200)');
    expect(btn.style.color).toBe('var(--color-grey-500)');
  });

  it('applies pressed styles when pressed prop is true', () => {
    render(<Button variant="primary" pressed>확인</Button>);
    const btn = screen.getByRole('button');
    expect(btn.style.backgroundColor).toBe('var(--color-brand-900)');
  });

  it('applies correct height for each size', () => {
    const { rerender } = render(<Button size="lg">btn</Button>);
    expect((screen.getByRole('button') as HTMLButtonElement).style.height).toBe('56px');
    rerender(<Button size="md">btn</Button>);
    expect((screen.getByRole('button') as HTMLButtonElement).style.height).toBe('48px');
    rerender(<Button size="sm">btn</Button>);
    expect((screen.getByRole('button') as HTMLButtonElement).style.height).toBe('40px');
  });
});

describe('TwoButton', () => {
  it('renders two buttons with labels', () => {
    render(<TwoButton primaryLabel="확인" secondaryLabel="취소" />);
    expect(screen.getByRole('button', { name: '확인' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '취소' })).toBeInTheDocument();
  });

  it('disables both buttons when state is disabled', () => {
    render(<TwoButton state="disabled" primaryLabel="확인" secondaryLabel="취소" />);
    const buttons = screen.getAllByRole('button');
    buttons.forEach((btn) => expect(btn).toBeDisabled());
  });

  it('calls onPrimary when primary button clicked', () => {
    const onPrimary = vi.fn();
    render(<TwoButton onPrimary={onPrimary} primaryLabel="확인" secondaryLabel="취소" />);
    fireEvent.click(screen.getByRole('button', { name: '확인' }));
    expect(onPrimary).toHaveBeenCalledTimes(1);
  });

  it('calls onSecondary when secondary button clicked', () => {
    const onSecondary = vi.fn();
    render(<TwoButton onSecondary={onSecondary} primaryLabel="확인" secondaryLabel="취소" />);
    fireEvent.click(screen.getByRole('button', { name: '취소' }));
    expect(onSecondary).toHaveBeenCalledTimes(1);
  });

  it('applies 200px width for lg layerpopup layout', () => {
    render(<TwoButton size="lg" layout="layerpopup" primaryLabel="확인" secondaryLabel="취소" />);
    const [secondary, primary] = screen.getAllByRole('button');
    expect(secondary.style.width).toBe('200px');
    expect(primary.style.width).toBe('200px');
  });

  it('applies 164px width for md modalPopup layout', () => {
    render(<TwoButton size="md" layout="modalPopup" primaryLabel="확인" secondaryLabel="취소" />);
    const [secondary, primary] = screen.getAllByRole('button');
    expect(secondary.style.width).toBe('164px');
    expect(primary.style.width).toBe('164px');
  });
});
