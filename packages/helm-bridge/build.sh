#!/bin/bash
# Build script for Helm Bridge Docker image
# Uses esbuild to bundle all code into a single file for clean Docker deployment

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
BRIDGE_SRC="$PROJECT_ROOT/bridge/src"

echo "================================================"
echo "Building Helm Bridge Docker Image"
echo "================================================"

# Clean previous build
echo "Cleaning previous build..."
rm -rf "$SCRIPT_DIR/dist"
rm -rf "$SCRIPT_DIR/src"
rm -rf "$SCRIPT_DIR/packages"
rm -rf "$SCRIPT_DIR/bridge"

# Create directories
mkdir -p "$SCRIPT_DIR/dist"

# Install esbuild if needed
echo "Installing build dependencies..."
cd "$SCRIPT_DIR"
npm install
npm install --save-dev esbuild typescript @types/node @types/ws

# Bundle with esbuild - creates a single self-contained file
echo "Bundling with esbuild..."
npx esbuild "$BRIDGE_SRC/index.ts" \
  --bundle \
  --platform=node \
  --target=node20 \
  --format=esm \
  --outfile="$SCRIPT_DIR/dist/index.js" \
  --banner:js="import { createRequire } from 'module'; const require = createRequire(import.meta.url);"

# Verify bundle was created
if [ ! -f "$SCRIPT_DIR/dist/index.js" ]; then
  echo "ERROR: Bundle failed - dist/index.js not found"
  exit 1
fi

echo "Bundle created: $(wc -l < "$SCRIPT_DIR/dist/index.js") lines"

echo ""
echo "Building Docker image..."

# Build Docker image
docker build -t helm-bridge:latest "$SCRIPT_DIR"

echo ""
echo "================================================"
echo "Build complete!"
echo ""
echo "To run the bridge:"
echo "  docker run -d \\"
echo "    --name helm-bridge \\"
echo "    -e HA_URL=http://your-ha:8123 \\"
echo "    -e HA_TOKEN=your_token \\"
echo "    -v helm-bridge-data:/data \\"
echo "    helm-bridge:latest"
echo "================================================"
