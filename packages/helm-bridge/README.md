# Helm Bridge - Docker Deployment

Connect your Home Assistant instance to the Helm Smart Home Dashboard using Docker.

## Quick Start

### Using Docker Compose (Recommended)

1. **Clone or download the bridge files:**

```bash
mkdir helm-bridge && cd helm-bridge
curl -O https://raw.githubusercontent.com/helm-smart-home/helm-bridge/main/docker-compose.yml
curl -O https://raw.githubusercontent.com/helm-smart-home/helm-bridge/main/.env.example
```

2. **Configure environment variables:**

```bash
cp .env.example .env
nano .env  # Edit with your values
```

Required configuration:
- `HA_URL`: Your Home Assistant URL (e.g., `http://192.168.1.100:8123`)
- `HA_TOKEN`: A Long-Lived Access Token from Home Assistant

3. **Start the bridge:**

```bash
docker-compose up -d
```

4. **Check the logs for the pairing code:**

```bash
docker-compose logs -f helm-bridge
```

5. **Complete pairing in Helm:**
   - Go to [helm.replit.app](https://helm.replit.app)
   - Navigate to **Integrations** → **Home Assistant**
   - Enter the pairing code from the logs
   - Click **Pair**

### Using Docker Run

```bash
docker run -d \
  --name helm-bridge \
  --restart unless-stopped \
  -e HA_URL=http://192.168.1.100:8123 \
  -e HA_TOKEN=your_long_lived_token \
  -e CLOUD_URL=https://helm.replit.app \
  -v helm-bridge-data:/data \
  -p 8099:8099 \
  ghcr.io/helm-smart-home/helm-bridge:latest
```

## Configuration Options

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `HA_URL` | Yes | - | Home Assistant URL |
| `HA_TOKEN` | Yes | - | HA Long-Lived Access Token |
| `CLOUD_URL` | No | `https://helm.replit.app` | Helm Cloud server URL |
| `BRIDGE_ID` | No | Auto-generated | Custom bridge identifier |
| `LOG_LEVEL` | No | `info` | Logging level (debug/info/warn/error) |

## Creating a Home Assistant Token

1. Open your Home Assistant instance
2. Click your profile icon (bottom left of sidebar)
3. Scroll down to **Long-Lived Access Tokens**
4. Click **Create Token**
5. Give it a name like "Helm Bridge"
6. Copy the token immediately (it won't be shown again)

## Building from Source

If you want to build the image yourself:

```bash
# Clone the repository
git clone https://github.com/helm-smart-home/helm-bridge.git
cd helm-bridge

# Build the image
docker build -t helm-bridge .

# Run with your config
docker run -d \
  --name helm-bridge \
  -e HA_URL=http://your-ha:8123 \
  -e HA_TOKEN=your_token \
  -v helm-bridge-data:/data \
  helm-bridge
```

## Updating

### Docker Compose

```bash
docker-compose pull
docker-compose up -d
```

### Docker Run

```bash
docker pull ghcr.io/helm-smart-home/helm-bridge:latest
docker stop helm-bridge
docker rm helm-bridge
# Re-run the docker run command from above
```

## Troubleshooting

### Cannot Connect to Home Assistant

1. Verify the HA_URL is correct and accessible from the Docker container
2. Check if Home Assistant is running
3. Ensure the token is valid and not expired
4. If using hostname, try the IP address instead

```bash
# Test connectivity from inside the container
docker exec helm-bridge ping -c 3 192.168.1.100
```

### Bridge Not Connecting to Cloud

1. Check your internet connection
2. Verify the CLOUD_URL is correct
3. Check the logs for error messages:
   ```bash
   docker logs helm-bridge
   ```

### Pairing Code Not Appearing

1. Ensure the bridge started successfully
2. Check logs for the pairing code or any errors
3. Restart the container to generate a new code:
   ```bash
   docker restart helm-bridge
   ```

### Reset Bridge Credentials

To unpair and re-pair the bridge:

```bash
# Remove the credentials volume
docker-compose down -v
docker-compose up -d
```

Or with docker run:

```bash
docker volume rm helm-bridge-data
# Then restart the container
```

## Networking Notes

### Same Network as Home Assistant

If the bridge runs on the same network as Home Assistant, use the local IP:
```
HA_URL=http://192.168.1.100:8123
```

### Docker Host Network Mode

For simpler networking, you can use host network mode:

```yaml
# In docker-compose.yml
services:
  helm-bridge:
    network_mode: host
    # ... rest of config
```

### Behind Reverse Proxy

If Home Assistant is behind a reverse proxy with HTTPS:
```
HA_URL=https://ha.yourdomain.com
```

## Data Persistence

The bridge stores its credentials in `/data/credentials.json`. This file contains:
- Bridge authentication tokens
- Pairing information
- Cloud connection credentials

The Docker volume `helm-bridge-data` ensures this persists across container restarts.

## Health Check

The bridge exposes a health endpoint at `http://localhost:8099/health` that returns:
- `200 OK` when the bridge is running and connected
- Error status when there are issues

## Security Notes

- The HA_TOKEN should be kept secret and never committed to version control
- All communication with Helm Cloud uses encrypted WebSocket (WSS)
- Device data is only accessible to your authenticated Helm account
- The bridge runs with minimal privileges

## Support

- [Documentation](https://docs.helm-smarthome.com)
- [GitHub Issues](https://github.com/helm-smart-home/helm-bridge/issues)
- [Community Forum](https://community.helm-smarthome.com)

## License

MIT License
