# Helm Bridge Docker Image
# Standalone bridge for connecting Home Assistant to Helm Cloud
# 
# Build with: ./build.sh (compiles TypeScript and builds image)
# Or manually: docker build -t helm-bridge .

FROM node:20-alpine

# Add labels
LABEL org.opencontainers.image.title="Helm Bridge"
LABEL org.opencontainers.image.description="Connect Home Assistant to Helm Smart Home Dashboard"
LABEL org.opencontainers.image.version="1.0.0"
LABEL org.opencontainers.image.source="https://github.com/helm-smart-home/helm-bridge"

# Create app directory
WORKDIR /app

# Create data directory for credentials with secure permissions
RUN mkdir -p /data && chmod 700 /data

# Copy package files first for layer caching
COPY package.json ./

# Install production dependencies only
RUN npm install --only=production

# Copy bundled source (single file created by esbuild in build.sh)
COPY dist/index.js ./dist/

# Environment variables (with defaults)
ENV HA_URL=""
ENV HA_TOKEN=""
ENV CLOUD_URL="https://helm.replit.app"
ENV CREDENTIAL_PATH="/data/credentials.json"
ENV BRIDGE_ID=""
ENV LOG_LEVEL="info"
ENV NODE_ENV="production"

# Health check using Node.js fetch (available in Node 18+)
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://localhost:8099/health').then(r => {if(!r.ok) throw new Error(); return r.json();}).then(d => process.exit(d.status === 'ok' ? 0 : 1)).catch(() => process.exit(1))"

# Expose optional local API port
EXPOSE 8099

# Run the bridge (bundled output)
CMD ["node", "dist/index.js"]
