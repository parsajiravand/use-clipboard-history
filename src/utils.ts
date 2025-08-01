import { ClipboardItem } from './types';

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const isClipboardSupported = (): boolean => {
  return typeof navigator !== 'undefined' && 
         typeof navigator.clipboard !== 'undefined' && 
         typeof navigator.clipboard.writeText === 'function';
};

export const copyToClipboard = async (text: string): Promise<void> => {
  if (!isClipboardSupported()) {
    throw new Error('Clipboard API is not supported in this browser');
  }
  
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      document.execCommand('copy');
    } catch (fallbackError) {
      throw new Error('Failed to copy to clipboard');
    } finally {
      document.body.removeChild(textArea);
    }
  }
};

export const readFromClipboard = async (): Promise<string> => {
  if (!isClipboardSupported()) {
    throw new Error('Clipboard API is not supported in this browser');
  }
  
  try {
    return await navigator.clipboard.readText();
  } catch (error) {
    throw new Error('Failed to read from clipboard');
  }
};

export const saveToStorage = (key: string, data: ClipboardItem[]): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to save clipboard history to localStorage:', error);
  }
};

export const loadFromStorage = (key: string): ClipboardItem[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.warn('Failed to load clipboard history from localStorage:', error);
    return [];
  }
};

export const truncateContent = (content: string, maxLength: number = 100): string => {
  if (content.length <= maxLength) return content;
  return content.substring(0, maxLength) + '...';
};

export const formatTimestamp = (timestamp: number): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - timestamp) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
  return date.toLocaleDateString();
}; 