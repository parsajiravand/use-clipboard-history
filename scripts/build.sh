#!/bin/bash

echo "🚀 Building use-clipboard-history package..."

# Clean previous build
echo "📁 Cleaning previous build..."
npm run clean

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Run tests
echo "🧪 Running tests..."
npm test

# Build the package
echo "🔨 Building package..."
npm run build

# Check if build was successful
if [ -d "dist" ]; then
    echo "✅ Build successful!"
    echo "📦 Package built in dist/ directory"
    echo "📋 Files included:"
    ls -la dist/
else
    echo "❌ Build failed!"
    exit 1
fi

echo "�� Build complete!" 