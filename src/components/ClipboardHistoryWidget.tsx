import React, { useState, useMemo } from 'react';
import { useClipboardHistoryContext } from '../ClipboardHistoryProvider';
import { ClipboardHistoryList } from './ClipboardHistoryList';
import { truncateContent } from '../utils';

interface ClipboardHistoryWidgetProps {
  maxHeight?: string;
  className?: string;
  showSearch?: boolean;
  showClearButton?: boolean;
  showStats?: boolean;
  placeholder?: string;
  emptyMessage?: string;
  maxContentLength?: number;
}

export const ClipboardHistoryWidget: React.FC<ClipboardHistoryWidgetProps> = ({
  maxHeight = '400px',
  className = '',
  showSearch = true,
  showClearButton = true,
  showStats = true,
  placeholder = 'Search clipboard history...',
  emptyMessage = 'No clipboard history yet',
  maxContentLength = 100,
}) => {
  const { history, clearHistory } = useClipboardHistoryContext();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHistory = useMemo(() => {
    if (!searchTerm.trim()) return history;
    
    return history.filter(item =>
      item.content.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [history, searchTerm]);

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all clipboard history?')) {
      clearHistory();
    }
  };

  return (
    <div 
      className={`clipboard-history-widget ${className}`}
      style={{
        border: '1px solid #e1e5e9',
        borderRadius: '12px',
        backgroundColor: '#fff',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '16px',
          borderBottom: '1px solid #e1e5e9',
          backgroundColor: '#f8f9fa',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#333' }}>
            Clipboard History
          </h3>
          
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {showStats && (
              <span style={{ fontSize: '12px', color: '#666' }}>
                {history.length} items
              </span>
            )}
            
            {showClearButton && history.length > 0 && (
              <button
                onClick={handleClearHistory}
                style={{
                  background: 'none',
                  border: '1px solid #dc3545',
                  color: '#dc3545',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#dc3545';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#dc3545';
                }}
                title="Clear all history"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Search */}
        {showSearch && (
          <input
            type="text"
            placeholder={placeholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '14px',
              outline: 'none',
              transition: 'border-color 0.2s ease',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#007bff';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#ddd';
            }}
          />
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '0' }}>
        {filteredHistory.length === 0 && searchTerm.trim() ? (
          <div style={{ 
            textAlign: 'center', 
            color: '#666', 
            fontStyle: 'italic',
            padding: '20px'
          }}>
            No items match "{searchTerm}"
          </div>
        ) : (
          <ClipboardHistoryList
            maxHeight={maxHeight}
            showTimestamps={true}
            showRemoveButton={true}
            emptyMessage={emptyMessage}
            maxContentLength={maxContentLength}
          />
        )}
      </div>
    </div>
  );
}; 