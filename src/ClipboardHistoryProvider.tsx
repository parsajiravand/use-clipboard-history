import React, { createContext, useContext } from 'react';
import { useClipboardHistory } from './useClipboardHistory';
import { 
  ClipboardHistoryProviderProps, 
  ClipboardHistoryContextValue,
  UseClipboardHistoryOptions 
} from './types';

const ClipboardHistoryContext = createContext<ClipboardHistoryContextValue | null>(null);

export const ClipboardHistoryProvider: React.FC<ClipboardHistoryProviderProps> = ({ 
  children, 
  options = {} 
}) => {
  const clipboardHistory = useClipboardHistory(options);
  
  const contextValue: ClipboardHistoryContextValue = {
    ...clipboardHistory,
    options,
  };

  return (
    <ClipboardHistoryContext.Provider value={contextValue}>
      {children}
    </ClipboardHistoryContext.Provider>
  );
};

export const useClipboardHistoryContext = (): ClipboardHistoryContextValue => {
  const context = useContext(ClipboardHistoryContext);
  
  if (!context) {
    throw new Error(
      'useClipboardHistoryContext must be used within a ClipboardHistoryProvider'
    );
  }
  
  return context;
}; 