import { useState } from 'react';

export type ViewportSize = 'mobile' | 'tablet' | 'desktop';

export const VIEWPORT_WIDTHS: Record<ViewportSize, number> = {
  mobile: 375,
  tablet: 768,
  desktop: 1024,
};

export function useViewport(initialViewport: ViewportSize = 'desktop') {
  const [viewport, setViewport] = useState<ViewportSize>(initialViewport);

  return {
    viewport,
    setViewport,
    width: VIEWPORT_WIDTHS[viewport],
  };
}
