import React from 'react';
import { useClipboardHistory } from '../src';

function BasicUsageExample() {
  const { 
    history, 
    copyToClipboard, 
    addToHistory, 
    removeFromHistory, 
    clearHistory,
    isSupported 
  } = useClipboardHistory({
    maxItems: 10,
    persistToStorage: true,
  });

  const handleCopy = async (text: string) => {
    try {
      await copyToClipboard(text);
      console.log('Copied:', text);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleManualAdd = () => {
    const text = prompt('Enter text to add to history:');
    if (text) {
      addToHistory(text, 'text', { source: 'manual' });
    }
  };

  if (!isSupported) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        Clipboard API is not supported in this browser.
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <h1>Basic Clipboard History Example</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Actions</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button 
            onClick={() => handleCopy('Hello World!')}
            style={{ padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Copy "Hello World!"
          </button>
          
          <button 
            onClick={() => handleCopy('This is a longer text that will be copied to clipboard and added to history automatically.')}
            style={{ padding: '8px 16px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Copy Long Text
          </button>
          
          <button 
            onClick={handleManualAdd}
            style={{ padding: '8px 16px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Add Manually
          </button>
          
          <button 
            onClick={clearHistory}
            style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Clear All
          </button>
        </div>
      </div>

      <div>
        <h3>Clipboard History ({history.length} items)</h3>
        {history.length === 0 ? (
          <p style={{ color: '#666', fontStyle: 'italic' }}>
            No clipboard history yet. Try copying some text!
          </p>
        ) : (
          <div style={{ border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' }}>
            {history.map((item, index) => (
              <div 
                key={item.id}
                style={{
                  padding: '12px',
                  borderBottom: index < history.length - 1 ? '1px solid #eee' : 'none',
                  backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', marginBottom: '4px' }}>
                    {item.content.length > 50 
                      ? `${item.content.substring(0, 50)}...` 
                      : item.content
                    }
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {new Date(item.timestamp).toLocaleString()}
                    {item.metadata?.source && ` • Source: ${item.metadata.source}`}
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => copyToClipboard(item.content)}
                    style={{ 
                      padding: '4px 8px', 
                      backgroundColor: '#007bff', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '3px', 
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Copy
                  </button>
                  <button
                    onClick={() => removeFromHistory(item.id)}
                    style={{ 
                      padding: '4px 8px', 
                      backgroundColor: '#dc3545', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '3px', 
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BasicUsageExample; 