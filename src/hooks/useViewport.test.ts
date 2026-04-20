import { describe, it, expect } from 'vitest';
import { VIEWPORT_WIDTHS } from './useViewport';

describe('useViewport', () => {
  describe('VIEWPORT_WIDTHS 상수', () => {
    it('모바일 너비가 375px이어야 한다', () => {
      expect(VIEWPORT_WIDTHS.mobile).toBe(375);
    });

    it('태블릿 너비가 768px이어야 한다', () => {
      expect(VIEWPORT_WIDTHS.tablet).toBe(768);
    });

    it('데스크탑 너비가 1024px이어야 한다', () => {
      expect(VIEWPORT_WIDTHS.desktop).toBe(1024);
    });

    it('모든 뷰포트 타입이 정의되어야 한다', () => {
      expect(VIEWPORT_WIDTHS).toHaveProperty('mobile');
      expect(VIEWPORT_WIDTHS).toHaveProperty('tablet');
      expect(VIEWPORT_WIDTHS).toHaveProperty('desktop');
    });

    it('뷰포트 너비는 양수여야 한다', () => {
      expect(VIEWPORT_WIDTHS.mobile).toBeGreaterThan(0);
      expect(VIEWPORT_WIDTHS.tablet).toBeGreaterThan(0);
      expect(VIEWPORT_WIDTHS.desktop).toBeGreaterThan(0);
    });

    it('뷰포트 너비는 모바일 < 태블릿 < 데스크탑 순서여야 한다', () => {
      expect(VIEWPORT_WIDTHS.mobile).toBeLessThan(VIEWPORT_WIDTHS.tablet);
      expect(VIEWPORT_WIDTHS.tablet).toBeLessThan(VIEWPORT_WIDTHS.desktop);
    });
  });
});
