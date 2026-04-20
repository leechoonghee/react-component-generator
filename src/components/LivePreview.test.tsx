import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LivePreview } from './LivePreview';

vi.mock('react-live', () => ({
  LiveProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  LivePreview: () => <div>Live Preview</div>,
  LiveError: () => <div>Error</div>,
}));

describe('LivePreview', () => {
  const testCode = 'export default function Component() { return <div>Test</div>; }';

  describe('뷰포트 선택 기능', () => {
    it('뷰포트 버튼 3개가 모두 렌더링된다', () => {
      render(<LivePreview code={testCode} />);
      expect(screen.getByRole('button', { name: /모바일/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /태블릿/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /데스크탑/i })).toBeInTheDocument();
    });

    it('초기에 데스크탑 버튼이 활성 상태여야 한다', () => {
      render(<LivePreview code={testCode} />);
      const desktopBtn = screen.getByRole('button', { name: /데스크탑/i });
      expect(desktopBtn).toHaveClass('btn-viewport--active');
    });

    it('모바일 버튼을 클릭하면 활성 상태가 된다', () => {
      render(<LivePreview code={testCode} />);
      const mobileBtn = screen.getByRole('button', { name: /모바일/i });
      mobileBtn.click();
      expect(mobileBtn).toHaveClass('btn-viewport--active');
    });

    it('모바일 버튼 클릭 시 preview-render가 375px 너비를 가진다', () => {
      const { container } = render(<LivePreview code={testCode} />);
      const mobileBtn = screen.getByRole('button', { name: /모바일/i });
      mobileBtn.click();

      const previewRender = container.querySelector('.preview-render') as HTMLElement;
      expect(previewRender).toHaveStyle('width: 375px');
    });

    it('태블릿 버튼을 클릭하면 활성 상태가 된다', () => {
      render(<LivePreview code={testCode} />);
      const tabletBtn = screen.getByRole('button', { name: /태블릿/i });
      tabletBtn.click();
      expect(tabletBtn).toHaveClass('btn-viewport--active');
    });

    it('태블릿 버튼 클릭 시 preview-render가 768px 너비를 가진다', () => {
      const { container } = render(<LivePreview code={testCode} />);
      const tabletBtn = screen.getByRole('button', { name: /태블릿/i });
      tabletBtn.click();

      const previewRender = container.querySelector('.preview-render') as HTMLElement;
      expect(previewRender).toHaveStyle('width: 768px');
    });

    it('데스크탑 버튼 클릭 시 preview-render가 1024px 너비를 가진다', () => {
      const { container } = render(<LivePreview code={testCode} />);
      const desktopBtn = screen.getByRole('button', { name: /데스크탑/i });
      desktopBtn.click();

      const previewRender = container.querySelector('.preview-render') as HTMLElement;
      expect(previewRender).toHaveStyle('width: 1024px');
    });

    it('클릭한 버튼만 활성 상태가 된다', () => {
      render(<LivePreview code={testCode} />);
      const mobileBtn = screen.getByRole('button', { name: /모바일/i });
      const tabletBtn = screen.getByRole('button', { name: /태블릿/i });
      const desktopBtn = screen.getByRole('button', { name: /데스크탑/i });

      mobileBtn.click();
      expect(mobileBtn).toHaveClass('btn-viewport--active');
      expect(tabletBtn).not.toHaveClass('btn-viewport--active');
      expect(desktopBtn).not.toHaveClass('btn-viewport--active');

      tabletBtn.click();
      expect(mobileBtn).not.toHaveClass('btn-viewport--active');
      expect(tabletBtn).toHaveClass('btn-viewport--active');
      expect(desktopBtn).not.toHaveClass('btn-viewport--active');

      desktopBtn.click();
      expect(mobileBtn).not.toHaveClass('btn-viewport--active');
      expect(tabletBtn).not.toHaveClass('btn-viewport--active');
      expect(desktopBtn).toHaveClass('btn-viewport--active');
    });

    it('초기 상태에서 preview-render가 1024px 너비를 가진다', () => {
      const { container } = render(<LivePreview code={testCode} />);
      const previewRender = container.querySelector('.preview-render') as HTMLElement;
      expect(previewRender).toHaveStyle('width: 1024px');
    });
  });
});
