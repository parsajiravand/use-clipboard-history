import React, { useState } from 'react';
import { 
  ClipboardHistoryProvider, 
  ClipboardHistoryWidget,
  ClipboardHistoryList,
  useClipboardHistory,
  useClipboardHistoryContext 
} from 'use-clipboard-history';
import './App.css';

// Basic usage example component
function BasicExample() {
  const { history, copyToClipboard, addToHistory } = useClipboardHistory({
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

  return (
    <div className="basic-example">
      <h3>Basic Hook Usage</h3>
      <div className="copy-buttons">
        <button onClick={() => handleCopy('Hello World!')}>
          Copy "Hello World!"
        </button>
        <button onClick={() => handleCopy('This is a longer text that will be copied to clipboard and added to history automatically.')}>
          Copy Long Text
        </button>
        <button onClick={handleManualAdd}>
          Add Manually
        </button>
      </div>
      
      <div className="history-display">
        <h4>History ({history.length} items):</h4>
        {history.length === 0 ? (
          <p>No clipboard history yet. Try copying some text!</p>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div key={item.id} className="history-item">
                <span>{item.content.length > 50 ? `${item.content.substring(0, 50)}...` : item.content}</span>
                <small>{new Date(item.timestamp).toLocaleString()}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Custom UI Implementation example
function CustomClipboardUI() {
  const { history, copyFromHistory, removeFromHistory } = useClipboardHistoryContext();

  return (
    <div className="custom-clipboard-ui">
      <h3>Custom UI Implementation</h3>
      {history.length === 0 ? (
        <p>No items in custom UI</p>
      ) : (
        history.map(item => (
          <div key={item.id} className="clipboard-item">
            <span>{item.content.length > 40 ? `${item.content.substring(0, 40)}...` : item.content}</span>
            <div className="item-actions">
              <button onClick={() => copyFromHistory(item.id)}>
                Copy
              </button>
              <button onClick={() => removeFromHistory(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

// Note Taking App Example
function NoteEditor() {
  const [notes, setNotes] = useState<string[]>([]);
  const { addToHistory } = useClipboardHistoryContext();

  const addNote = (content: string) => {
    if (content.trim()) {
      setNotes(prev => [...prev, content]);
      addToHistory(content, 'text', { source: 'note-editor' });
    }
  };

  return (
    <div className="note-editor">
      <h3>Note Taking App Example</h3>
      <div className="note-layout">
        <div className="note-input">
          <textarea 
            placeholder="Write your notes..."
            onBlur={(e) => addNote(e.target.value)}
            style={{ width: '100%', minHeight: '100px', padding: '10px' }}
          />
          <p>Blur the textarea to add notes to clipboard history</p>
        </div>
        <div className="note-history">
          <h4>Notes ({notes.length}):</h4>
          {notes.map((note, index) => (
            <div key={index} className="note-item">
              {note}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Main App component
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>use-clipboard-history Demo</h1>
        <p>Test the clipboard history functionality locally</p>
      </header>
      
      <main className="app-content">
        <div className="demo-section">
          <h2>📋 Clipboard History Widget</h2>
          <p>This demonstrates the full-featured widget component:</p>
          
          <ClipboardHistoryProvider 
            options={{
              maxItems: 20,
              persistToStorage: true,
              storageKey: 'demo-clipboard-history',
            }}
          >
            <ClipboardHistoryWidget 
              maxHeight="400px"
              showSearch={true}
              showClearButton={true}
              showStats={true}
              placeholder="Search clipboard history..."
              emptyMessage="No clipboard history yet"
              maxContentLength={80}
            />
          </ClipboardHistoryProvider>
        </div>
        
        <div className="demo-section">
          <h2>🔧 Basic Hook Usage</h2>
          <p>This demonstrates the basic hook functionality:</p>
          
          <ClipboardHistoryProvider 
            options={{
              maxItems: 10,
              persistToStorage: true,
              storageKey: 'basic-demo-history',
            }}
          >
            <BasicExample />
          </ClipboardHistoryProvider>
        </div>
        
        <div className="demo-section">
          <h2>🎨 Custom UI Implementation</h2>
          <p>This demonstrates custom UI using the context:</p>
          
          <ClipboardHistoryProvider 
            options={{
              maxItems: 15,
              persistToStorage: true,
              storageKey: 'custom-ui-history',
            }}
          >
            <CustomClipboardUI />
          </ClipboardHistoryProvider>
        </div>
        
        <div className="demo-section">
          <h2>📝 Note Taking App Example</h2>
          <p>This demonstrates integration with a note-taking app:</p>
          
          <ClipboardHistoryProvider 
            options={{
              maxItems: 20,
              persistToStorage: true,
              storageKey: 'note-app-history',
            }}
          >
            <NoteEditor />
          </ClipboardHistoryProvider>
        </div>
        
        <div className="demo-section">
          <h2>📋 Simple List Component</h2>
          <p>This demonstrates the ClipboardHistoryList component:</p>
          
          <ClipboardHistoryProvider 
            options={{
              maxItems: 12,
              persistToStorage: true,
              storageKey: 'list-demo-history',
            }}
          >
            <ClipboardHistoryList
              maxHeight="300px"
              showTimestamps={true}
              showRemoveButton={true}
              onItemClick={(id, content) => console.log('Clicked:', content)}
              emptyMessage="No items in list"
              maxContentLength={60}
            />
          </ClipboardHistoryProvider>
        </div>
        
        <div className="demo-section">
          <h2>📝 Test Instructions</h2>
          <div className="instructions">
            <ol>
              <li>Try copying text from anywhere on this page</li>
              <li>Use the search box to find specific content</li>
              <li>Click on any item to copy it back to your clipboard</li>
              <li>Use the remove button (×) to delete individual items</li>
              <li>Use "Clear All" to remove all history</li>
              <li>Try the "Add Manually" button to add custom content</li>
              <li>Test the note editor by typing and blurring the textarea</li>
            </ol>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App; 