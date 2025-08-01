import React, { useState } from 'react';
import { useClipboardHistoryContext } from '../ClipboardHistoryProvider';
import { truncateContent, formatTimestamp } from '../utils';

interface ClipboardHistoryListProps {
  maxHeight?: string;
  className?: string;
  itemClassName?: string;
  showTimestamps?: boolean;
  showRemoveButton?: boolean;
  onItemClick?: (id: string, content: string) => void;
  emptyMessage?: string;
  maxContentLength?: number;
}

export const ClipboardHistoryList: React.FC<ClipboardHistoryListProps> = ({
  maxHeight = '400px',
  className = '',
  itemClassName = '',
  showTimestamps = true,
  showRemoveButton = true,
  onItemClick,
  emptyMessage = 'No clipboard history yet',
  maxContentLength = 100,
}) => {
  const { history, copyFromHistory, removeFromHistory } = useClipboardHistoryContext();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleItemClick = async (id: string, content: string) => {
    try {
      await copyFromHistory(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
      
      if (onItemClick) {
        onItemClick(id, content);
      }
    } catch (error) {
      console.error('Failed to copy item:', error);
    }
  };

  const handleRemove = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    removeFromHistory(id);
  };

  if (history.length === 0) {
    return (
      <div className={`clipboard-history-empty ${className}`}>
        <p style={{ 
          textAlign: 'center', 
          color: '#666', 
          fontStyle: 'italic',
          padding: '20px'
        }}>
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div 
      className={`clipboard-history-list ${className}`}
      style={{
        maxHeight,
        overflowY: 'auto',
        border: '1px solid #e1e5e9',
        borderRadius: '8px',
        backgroundColor: '#fff',
      }}
    >
      {history.map((item) => (
        <div
          key={item.id}
          className={`clipboard-history-item ${itemClassName} ${copiedId === item.id ? 'copied' : ''}`}
          onClick={() => handleItemClick(item.id, item.content)}
          style={{
            padding: '12px 16px',
            borderBottom: '1px solid #f0f0f0',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '12px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f8f9fa';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = copiedId === item.id ? '#e8f5e8' : '#fff';
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: '14px',
                lineHeight: '1.4',
                color: '#333',
                wordBreak: 'break-word',
                marginBottom: showTimestamps ? '4px' : '0',
              }}
            >
              {truncateContent(item.content, maxContentLength)}
            </div>
            {showTimestamps && (
              <div
                style={{
                  fontSize: '12px',
                  color: '#666',
                }}
              >
                {formatTimestamp(item.timestamp)}
              </div>
            )}
          </div>
          
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {copiedId === item.id && (
              <span
                style={{
                  fontSize: '12px',
                  color: '#28a745',
                  fontWeight: '500',
                }}
              >
                Copied!
              </span>
            )}
            
            {showRemoveButton && (
              <button
                onClick={(e) => handleRemove(e, item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#dc3545',
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '4px',
                  fontSize: '14px',
                  lineHeight: 1,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f8d7da';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
                title="Remove from history"
              >
                ×
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}; 