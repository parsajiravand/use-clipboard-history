import { renderHook, act } from '@testing-library/react';
import { useClipboardHistory } from '../useClipboardHistory';

// Mock clipboard API
const mockClipboard = {
  writeText: jest.fn(),
  readText: jest.fn(),
};

Object.assign(navigator, {
  clipboard: mockClipboard,
});

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('useClipboardHistory', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(null);
  });

  it('should initialize with empty history', () => {
    const { result } = renderHook(() => useClipboardHistory());
    
    expect(result.current.history).toEqual([]);
    expect(result.current.isSupported).toBe(true);
  });

  it('should add items to history', () => {
    const { result } = renderHook(() => useClipboardHistory());
    
    act(() => {
      result.current.addToHistory('test content');
    });
    
    expect(result.current.history).toHaveLength(1);
    expect(result.current.history[0].content).toBe('test content');
    expect(result.current.history[0].type).toBe('text');
  });

  it('should remove items from history', () => {
    const { result } = renderHook(() => useClipboardHistory());
    
    act(() => {
      result.current.addToHistory('test content');
    });
    
    const itemId = result.current.history[0].id;
    
    act(() => {
      result.current.removeFromHistory(itemId);
    });
    
    expect(result.current.history).toHaveLength(0);
  });

  it('should clear all history', () => {
    const { result } = renderHook(() => useClipboardHistory());
    
    act(() => {
      result.current.addToHistory('content 1');
      result.current.addToHistory('content 2');
    });
    
    expect(result.current.history).toHaveLength(2);
    
    act(() => {
      result.current.clearHistory();
    });
    
    expect(result.current.history).toHaveLength(0);
  });

  it('should respect maxItems limit', () => {
    const { result } = renderHook(() => useClipboardHistory({ maxItems: 2 }));
    
    act(() => {
      result.current.addToHistory('content 1');
      result.current.addToHistory('content 2');
      result.current.addToHistory('content 3');
    });
    
    expect(result.current.history).toHaveLength(2);
    expect(result.current.history[0].content).toBe('content 3');
    expect(result.current.history[1].content).toBe('content 2');
  });

  it('should not add duplicate content', () => {
    const { result } = renderHook(() => useClipboardHistory());
    
    act(() => {
      result.current.addToHistory('test content');
      result.current.addToHistory('test content');
    });
    
    expect(result.current.history).toHaveLength(1);
  });

  it('should load from localStorage when persistToStorage is true', () => {
    const mockHistory = [
      {
        id: '1',
        content: 'saved content',
        timestamp: Date.now(),
        type: 'text' as const,
      },
    ];
    
    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockHistory));
    
    const { result } = renderHook(() => 
      useClipboardHistory({ persistToStorage: true })
    );
    
    expect(result.current.history).toEqual(mockHistory);
  });

  it('should save to localStorage when persistToStorage is true', () => {
    const { result } = renderHook(() => 
      useClipboardHistory({ persistToStorage: true })
    );
    
    act(() => {
      result.current.addToHistory('test content');
    });
    
    expect(localStorageMock.setItem).toHaveBeenCalled();
  });

  it('should copy content and add to history', async () => {
    mockClipboard.writeText.mockResolvedValue(undefined);
    
    const { result } = renderHook(() => useClipboardHistory());
    
    await act(async () => {
      await result.current.copyToClipboard('test content');
    });
    
    expect(mockClipboard.writeText).toHaveBeenCalledWith('test content');
    expect(result.current.history).toHaveLength(1);
    expect(result.current.history[0].content).toBe('test content');
  });

  it('should copy from history', async () => {
    mockClipboard.writeText.mockResolvedValue(undefined);
    
    const { result } = renderHook(() => useClipboardHistory());
    
    act(() => {
      result.current.addToHistory('test content');
    });
    
    const itemId = result.current.history[0].id;
    
    await act(async () => {
      await result.current.copyFromHistory(itemId);
    });
    
    expect(mockClipboard.writeText).toHaveBeenCalledWith('test content');
  });

  it('should throw error when copying non-existent item', async () => {
    const { result } = renderHook(() => useClipboardHistory());
    
    await expect(
      act(async () => {
        await result.current.copyFromHistory('non-existent-id');
      })
    ).rejects.toThrow('Item not found in history');
  });
}); 