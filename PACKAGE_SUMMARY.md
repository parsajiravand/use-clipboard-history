# use-clipboard-history Package Summary

## 📦 Package Overview

`use-clipboard-history` is a comprehensive React hook package for managing clipboard history with customizable UI components. It's designed for note apps, editors, admin dashboards, and anywhere users frequently copy and paste content.

## 🏗️ Package Structure

```
use-clipboard-history/
├── src/
│   ├── types.ts                    # TypeScript type definitions
│   ├── utils.ts                    # Utility functions
│   ├── useClipboardHistory.ts      # Main hook implementation
│   ├── ClipboardHistoryProvider.tsx # React context provider
│   ├── components/
│   │   ├── ClipboardHistoryList.tsx   # Simple list component
│   │   └── ClipboardHistoryWidget.tsx # Full-featured widget
│   ├── __tests__/
│   │   ├── setup.ts               # Jest test setup
│   │   └── useClipboardHistory.test.ts # Hook tests
│   └── index.ts                   # Main exports
├── examples/
│   ├── basic-usage.tsx            # Basic usage example
│   └── widget-example.tsx         # Widget component example
├── demo/
│   └── index.html                 # Demo page
├── scripts/
│   └── build.sh                   # Build script
├── package.json                   # Package configuration
├── tsconfig.json                  # TypeScript configuration
├── rollup.config.js               # Build configuration
├── jest.config.js                 # Test configuration
├── .eslintrc.js                   # Linting configuration
├── .gitignore                     # Git ignore rules
├── LICENSE                        # MIT license
├── README.md                      # Documentation
└── PACKAGE_SUMMARY.md             # This file
```

## 🚀 Key Features

### Core Functionality
- **Clipboard History Management**: Track and manage copied content
- **Automatic Deduplication**: Prevents duplicate entries
- **Timestamp Tracking**: Each item includes when it was copied
- **Configurable Limits**: Set maximum number of items to keep
- **Persistent Storage**: Optional localStorage persistence

### UI Components
- **ClipboardHistoryWidget**: Complete widget with search and controls
- **ClipboardHistoryList**: Simple list for custom implementations
- **Modern Styling**: Clean, responsive design with hover effects
- **Search Functionality**: Built-in search through clipboard history
- **Remove Controls**: Individual item removal and bulk clear

### Developer Experience
- **TypeScript Support**: Full type definitions included
- **React Context**: Share clipboard history across components
- **Customizable Options**: Extensive configuration options
- **Browser Compatibility**: Modern API with fallbacks
- **Comprehensive Testing**: Jest tests with good coverage

## 📋 API Reference

### useClipboardHistory Hook

```typescript
const {
  history,           // Array of clipboard items
  addToHistory,      // Add item to history
  removeFromHistory, // Remove item by ID
  clearHistory,      // Clear all history
  copyToClipboard,   // Copy content and add to history
  copyFromHistory,   // Copy item from history
  isSupported        // Browser support check
} = useClipboardHistory(options);
```

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `maxItems` | `number` | `50` | Maximum items to keep |
| `persistToStorage` | `boolean` | `false` | Use localStorage |
| `storageKey` | `string` | `'use-clipboard-history'` | Storage key |
| `includeImages` | `boolean` | `false` | Include images |
| `includeFiles` | `boolean` | `false` | Include files |
| `autoCopy` | `boolean` | `false` | Auto-track changes |

### Components

#### ClipboardHistoryWidget
```tsx
<ClipboardHistoryWidget
  maxHeight="400px"
  showSearch={true}
  showClearButton={true}
  showStats={true}
  placeholder="Search clipboard history..."
  emptyMessage="No clipboard history yet"
  maxContentLength={100}
/>
```

#### ClipboardHistoryList
```tsx
<ClipboardHistoryList
  maxHeight="300px"
  showTimestamps={true}
  showRemoveButton={true}
  onItemClick={(id, content) => console.log('Clicked:', content)}
  emptyMessage="No items"
  maxContentLength={80}
/>
```

## 🛠️ Development

### Prerequisites
- Node.js 16+
- npm or yarn

### Setup
```bash
# Clone the repository
git clone https://github.com/parsajiravand/use-clipboard-history.git
cd use-clipboard-history

# Install dependencies
npm install

# Run tests
npm test

# Build package
npm run build

# Development mode
npm run dev
```

### Scripts
- `npm run build` - Build the package
- `npm run dev` - Development mode with watch
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run clean` - Clean build directory

### Testing
The package includes comprehensive tests for:
- Hook functionality
- Component rendering
- User interactions
- Error handling
- Browser compatibility

## 📦 Publishing

### Before Publishing
1. Update version in `package.json`
2. Run tests: `npm test`
3. Build package: `npm run build`
4. Check build output in `dist/`

### Publishing Commands
```bash
# Login to npm (if not already logged in)
npm login

# Publish package
npm publish

# Or use the build script
./scripts/build.sh
```

## 🎯 Use Cases

### Note Taking Apps
```tsx
function NoteEditor() {
  const { addToHistory } = useClipboardHistoryContext();
  
  const handleNoteChange = (content) => {
    addToHistory(content, 'text', { source: 'note-editor' });
  };
  
  return (
    <div>
      <textarea onChange={(e) => handleNoteChange(e.target.value)} />
      <ClipboardHistoryWidget />
    </div>
  );
}
```

### Code Editors
```tsx
function CodeEditor() {
  const { copyToClipboard } = useClipboardHistory();
  
  const handleCopySnippet = async (code) => {
    await copyToClipboard(code);
  };
  
  return (
    <div>
      <button onClick={() => handleCopySnippet('const x = 1;')}>
        Copy Snippet
      </button>
      <ClipboardHistoryList />
    </div>
  );
}
```

### Admin Dashboards
```tsx
function AdminDashboard() {
  return (
    <ClipboardHistoryProvider options={{ maxItems: 200, persistToStorage: true }}>
      <div className="dashboard">
        <ClipboardHistoryWidget 
          maxHeight="600px"
          showSearch={true}
          showStats={true}
        />
      </div>
    </ClipboardHistoryProvider>
  );
}
```

## 🌐 Browser Support

- ✅ Chrome 66+
- ✅ Firefox 63+
- ✅ Safari 13.1+
- ✅ Edge 79+

For older browsers, the package falls back to `document.execCommand('copy')`.

## 📈 Performance Considerations

- **Memory Usage**: History is limited by `maxItems` option
- **Storage**: localStorage usage is optional and configurable
- **Rendering**: Components use React.memo for optimization
- **Search**: Client-side search with debounced input

## 🔧 Customization

### Styling
Components use inline styles by default but can be customized with CSS classes:

```css
.clipboard-history-widget {
  /* Custom styles */
}

.clipboard-history-item {
  /* Custom item styles */
}
```

### Theming
Create custom themes by overriding component styles or extending the base components.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🆘 Support

- GitHub Issues: [Report bugs](https://github.com/parsajiravand/use-clipboard-history/issues)
- Documentation: [README.md](README.md)
- Examples: [examples/](examples/) directory
- Demo: [demo/index.html](demo/index.html)

---

**Made with ❤️ for the React community** 