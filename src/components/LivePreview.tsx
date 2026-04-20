import { LiveProvider, LivePreview as ReactLivePreview, LiveError } from 'react-live';
import { useViewport } from '../hooks/useViewport';

interface LivePreviewProps {
  code: string;
}

export function LivePreview({ code }: LivePreviewProps) {
  const { viewport, setViewport, width } = useViewport();

  return (
    <div className="preview-panel">
      <div className="panel-header">
        <h3>미리보기</h3>
        <div className="viewport-buttons">
          <button
            className={`btn-viewport ${viewport === 'mobile' ? 'btn-viewport--active' : ''}`}
            onClick={() => setViewport('mobile')}
          >
            📱 모바일
          </button>
          <button
            className={`btn-viewport ${viewport === 'tablet' ? 'btn-viewport--active' : ''}`}
            onClick={() => setViewport('tablet')}
          >
            📱 태블릿
          </button>
          <button
            className={`btn-viewport ${viewport === 'desktop' ? 'btn-viewport--active' : ''}`}
            onClick={() => setViewport('desktop')}
          >
            🖥️ 데스크탑
          </button>
        </div>
      </div>
      <div className="preview-content">
        <LiveProvider code={code} noInline>
          <div className="preview-render" style={{ width: `${width}px`, margin: '0 auto' }}>
            <ReactLivePreview />
          </div>
          <LiveError className="preview-error" />
        </LiveProvider>
      </div>
    </div>
  );
}
