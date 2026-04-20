import { renderHook, act } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import { useComponentGenerator } from './useComponentGenerator';

function makeSseStream(events: object[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    start(controller) {
      for (const event of events) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
      }
      controller.close();
    },
  });
}

describe('useComponentGenerator - 스트리밍', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('generate 호출 즉시 isLoading이 true가 되고 스트리밍 컴포넌트가 목록에 추가된다', async () => {
    let fetchResolve!: (value: Response) => void;
    vi.mocked(fetch).mockImplementationOnce(
      () => new Promise<Response>((resolve) => { fetchResolve = resolve; }),
    );

    const { result } = renderHook(() => useComponentGenerator());

    act(() => {
      void result.current.generate('버튼 컴포넌트', undefined, 'anthropic');
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.components).toHaveLength(1);
    expect(result.current.components[0].isStreaming).toBe(true);
    expect(result.current.components[0].code).toBe('');

    fetchResolve(
      new Response(makeSseStream([{ done: true, code: 'render(<div />);' }]), { status: 200 }),
    );
    await act(async () => {
      await vi.waitFor(() => !result.current.isLoading);
    });
  });

  it('delta 이벤트를 받으면 컴포넌트 코드가 누적 업데이트된다', async () => {
    const stream = makeSseStream([
      { delta: 'const A' },
      { delta: ' = () => ' },
      { delta: '<div/>;' },
      { done: true, code: 'const A = () => <div/>;\nrender(<A />);' },
    ]);
    vi.mocked(fetch).mockResolvedValueOnce(new Response(stream, { status: 200 }));

    const { result } = renderHook(() => useComponentGenerator());

    await act(async () => {
      await result.current.generate('테스트', undefined, 'anthropic');
    });

    expect(result.current.components[0].code).toBe('const A = () => <div/>;\nrender(<A />);');
    expect(result.current.components[0].isStreaming).toBe(false);
  });

  it('done 이벤트를 받으면 최종 코드로 교체되고 isStreaming이 false, isLoading이 false가 된다', async () => {
    const finalCode = 'const A = () => <div/>;\nrender(<A />);';
    const stream = makeSseStream([
      { delta: 'const A = () => <div/>;' },
      { done: true, code: finalCode },
    ]);
    vi.mocked(fetch).mockResolvedValueOnce(new Response(stream, { status: 200 }));

    const { result } = renderHook(() => useComponentGenerator());

    await act(async () => {
      await result.current.generate('테스트', undefined, 'anthropic');
    });

    expect(result.current.components[0].code).toBe(finalCode);
    expect(result.current.components[0].isStreaming).toBe(false);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('error 이벤트를 받으면 스트리밍 컴포넌트가 목록에서 제거되고 error 상태가 설정된다', async () => {
    const stream = makeSseStream([{ error: 'API 키가 없습니다' }]);
    vi.mocked(fetch).mockResolvedValueOnce(new Response(stream, { status: 200 }));

    const { result } = renderHook(() => useComponentGenerator());

    await act(async () => {
      await result.current.generate('테스트', undefined, 'anthropic');
    });

    expect(result.current.components).toHaveLength(0);
    expect(result.current.error).toBe('API 키가 없습니다');
    expect(result.current.isLoading).toBe(false);
  });
});
