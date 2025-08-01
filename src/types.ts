export interface ClipboardItem {
  id: string;
  content: string;
  timestamp: number;
  type: 'text' | 'image' | 'file';
  metadata?: Record<string, any>;
}

export interface UseClipboardHistoryOptions {
  maxItems?: number;
  persistToStorage?: boolean;
  storageKey?: string;
  includeImages?: boolean;
  includeFiles?: boolean;
  autoCopy?: boolean;
}

export interface UseClipboardHistoryReturn {
  history: ClipboardItem[];
  addToHistory: (content: string, type?: 'text' | 'image' | 'file', metadata?: Record<string, any>) => void;
  removeFromHistory: (id: string) => void;
  clearHistory: () => void;
  copyToClipboard: (content: string) => Promise<void>;
  copyFromHistory: (id: string) => Promise<void>;
  isSupported: boolean;
}

export interface ClipboardHistoryProviderProps {
  children: React.ReactNode;
  options?: UseClipboardHistoryOptions;
}

export interface ClipboardHistoryContextValue extends UseClipboardHistoryReturn {
  options: UseClipboardHistoryOptions;
} 