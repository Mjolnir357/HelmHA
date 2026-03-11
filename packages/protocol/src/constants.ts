export const PROTOCOL_VERSION = '1.0.0';

export const HEARTBEAT_INTERVAL_MS = 60000;
export const COMMAND_ACK_TIMEOUT_MS = 5000;
export const COMMAND_COMPLETION_TIMEOUT_MS = 30000;
export const COMMAND_RETRY_MAX = 3;
export const COMMAND_TTL_MS = 300000;

export const BATCH_INTERVAL_MIN_MS = 250;
export const BATCH_INTERVAL_MAX_MS = 1000;
export const BATCH_MAX_EVENTS = 500;
export const BATCH_MAX_BYTES = 1048576;

export const PAIRING_CODE_LENGTH = 6;
export const PAIRING_CODE_EXPIRY_MS = 600000;

export const HIGH_RISK_DOMAINS = [
  'lock',
  'alarm_control_panel',
  'cover',
  'garage_door',
  'safe',
] as const;

export const COMMON_CONTROL_DOMAINS = [
  'light',
  'switch',
  'climate',
  'lock',
  'scene',
  'script',
  'fan',
  'media_player',
] as const;

export const IMPORT_LEVELS = {
  DISCOVERED: 'discovered',
  VISIBLE: 'visible',
  CONTROLLABLE: 'controllable',
  AUTOMATABLE: 'automatable',
} as const;

export const COMMAND_STATUS = {
  PENDING: 'pending',
  ACKNOWLEDGED: 'acknowledged',
  RUNNING: 'running',
  COMPLETED: 'completed',
  FAILED: 'failed',
  EXPIRED: 'expired',
} as const;

export const BRIDGE_STATUS = {
  CONNECTED: 'connected',
  DISCONNECTED: 'disconnected',
  CONNECTING: 'connecting',
  ERROR: 'error',
} as const;

export type ImportLevel = typeof IMPORT_LEVELS[keyof typeof IMPORT_LEVELS];
export type CommandStatus = typeof COMMAND_STATUS[keyof typeof COMMAND_STATUS];
export type BridgeStatus = typeof BRIDGE_STATUS[keyof typeof BRIDGE_STATUS];
export type HighRiskDomain = typeof HIGH_RISK_DOMAINS[number];
