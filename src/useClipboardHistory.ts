import { useState, useEffect, useCallback } from 'react';
import { 
  UseClipboardHistoryOptions, 
  UseClipboardHistoryReturn, 
  ClipboardItem 
} from './types';
import { 
  generateId, 
  isClipboardSupported, 
  copyToClipboard, 
  saveToStorage, 
  loadFromStorage 
} from './utils';

const DEFAULT_OPTIONS: Required<UseClipboardHistoryOptions> = {
  maxItems: 50,
  persistToStorage: false,
  storageKey: 'use-clipboard-history',
  includeImages: false,
  includeFiles: false,
  autoCopy: false,
};

export const useClipboardHistory = (
  options: UseClipboardHistoryOptions = {}
): UseClipboardHistoryReturn => {
  const config = { ...DEFAULT_OPTIONS, ...options };
  const [history, setHistory] = useState<ClipboardItem[]>([]);
  const [isSupported] = useState(isClipboardSupported());

  // Load history from storage on mount
  useEffect(() => {
    if (config.persistToStorage) {
      const storedHistory = loadFromStorage(config.storageKey);
      setHistory(storedHistory);
    }
  }, [config.persistToStorage, config.storageKey]);

  // Save history to storage when it changes
  useEffect(() => {
    if (config.persistToStorage) {
      saveToStorage(config.storageKey, history);
    }
  }, [history, config.persistToStorage, config.storageKey]);

  // Listen for clipboard changes if autoCopy is enabled
  useEffect(() => {
    if (!config.autoCopy || !isSupported) return;

    const handleClipboardChange = async () => {
      try {
        const content = await navigator.clipboard.readText();
        if (content.trim()) {
          addToHistory(content, 'text');
        }
      } catch (error) {
        // Clipboard read requires user permission, so we'll ignore this error
        console.debug('Could not read clipboard automatically:', error);
      }
    };

    // Note: Clipboard change events are not widely supported yet
    // This is a placeholder for future implementation
    document.addEventListener('copy', handleClipboardChange);
    
    return () => {
      document.removeEventListener('copy', handleClipboardChange);
    };
  }, [config.autoCopy, isSupported]);

  const addToHistory = useCallback((
    content: string, 
    type: 'text' | 'image' | 'file' = 'text',
    metadata?: Record<string, any>
  ) => {
    if (!content.trim()) return;

    const newItem: ClipboardItem = {
      id: generateId(),
      content: content.trim(),
      timestamp: Date.now(),
      type,
      metadata,
    };

    setHistory(prevHistory => {
      // Remove duplicate content
      const filteredHistory = prevHistory.filter(item => item.content !== newItem.content);
      
      // Add new item at the beginning
      const updatedHistory = [newItem, ...filteredHistory];
      
      // Limit to maxItems
      return updatedHistory.slice(0, config.maxItems);
    });
  }, [config.maxItems]);

  const removeFromHistory = useCallback((id: string) => {
    setHistory(prevHistory => prevHistory.filter(item => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const copyToClipboardWithHistory = useCallback(async (content: string) => {
    try {
      await copyToClipboard(content);
      addToHistory(content, 'text');
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
      throw error;
    }
  }, [addToHistory]);

  const copyFromHistory = useCallback(async (id: string) => {
    const item = history.find(h => h.id === id);
    if (!item) {
      throw new Error('Item not found in history');
    }

    try {
      await copyToClipboard(item.content);
      // Move the copied item to the top of history
      setHistory(prevHistory => {
        const filtered = prevHistory.filter(h => h.id !== id);
        return [item, ...filtered];
      });
    } catch (error) {
      console.error('Failed to copy from history:', error);
      throw error;
    }
  }, [history]);

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
    copyToClipboard: copyToClipboardWithHistory,
    copyFromHistory,
    isSupported,
  };
}; 