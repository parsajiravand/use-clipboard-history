import React from 'react';
import { 
  ClipboardHistoryProvider, 
  ClipboardHistoryWidget,
  ClipboardHistoryList 
} from '../src';

function WidgetExample() {
  return (
    <ClipboardHistoryProvider 
      options={{
        maxItems: 20,
        persistToStorage: true,
        storageKey: 'widget-example',
      }}
    >
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1>Clipboard History Widget Examples</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
          {/* Full Widget */}
          <div>
            <h3>Full Widget (with search and controls)</h3>
            <ClipboardHistoryWidget 
              maxHeight="400px"
              showSearch={true}
              showClearButton={true}
              showStats={true}
              placeholder="Search clipboard history..."
              emptyMessage="No clipboard history yet"
              maxContentLength={80}
            />
          </div>

          {/* Simple List */}
          <div>
            <h3>Simple List (customizable)</h3>
            <ClipboardHistoryList
              maxHeight="400px"
              showTimestamps={true}
              showRemoveButton={true}
              onItemClick={(id, content) => {
                console.log('Clicked item:', { id, content });
              }}
              emptyMessage="No items in history"
              maxContentLength={60}
            />
          </div>
        </div>

        {/* Custom Styled Widget */}
        <div style={{ marginTop: '40px' }}>
          <h3>Custom Styled Widget</h3>
          <div style={{ 
            border: '2px solid #007bff', 
            borderRadius: '16px', 
            padding: '20px',
            backgroundColor: '#f8f9fa'
          }}>
            <ClipboardHistoryWidget 
              maxHeight="300px"
              showSearch={true}
              showClearButton={true}
              showStats={true}
              placeholder="Search your clipboard..."
              emptyMessage="Start copying to see your history!"
              maxContentLength={100}
              className="custom-widget"
            />
          </div>
        </div>

        {/* Usage Instructions */}
        <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#e9ecef', borderRadius: '8px' }}>
          <h3>How to Use</h3>
          <ol style={{ lineHeight: '1.6' }}>
            <li>Copy any text from this page or anywhere else</li>
            <li>Use the search box to find specific content</li>
            <li>Click on any item to copy it back to your clipboard</li>
            <li>Use the remove button (×) to delete individual items</li>
            <li>Use "Clear All" to remove all history</li>
          </ol>
          
          <div style={{ marginTop: '20px' }}>
            <h4>Test Content to Copy:</h4>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button 
                onClick={() => navigator.clipboard.writeText('Important meeting at 3 PM tomorrow')}
                style={{ padding: '8px 12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Copy Meeting Reminder
              </button>
              <button 
                onClick={() => navigator.clipboard.writeText('https://github.com/parsajiravand/use-clipboard-history')}
                style={{ padding: '8px 12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Copy GitHub URL
              </button>
              <button 
                onClick={() => navigator.clipboard.writeText('const greeting = "Hello, World!"; console.log(greeting);')}
                style={{ padding: '8px 12px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Copy Code Snippet
              </button>
              <button 
                onClick={() => navigator.clipboard.writeText('This is a very long text that demonstrates how the widget handles content that exceeds the maximum display length. It will be truncated with ellipsis to maintain a clean UI.')}
                style={{ padding: '8px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Copy Long Text
              </button>
            </div>
          </div>
        </div>
      </div>
    </ClipboardHistoryProvider>
  );
}

export default WidgetExample; 