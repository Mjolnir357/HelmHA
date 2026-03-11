import { z } from 'zod';
import { HAAreaSchema, HADeviceSchema, HAEntitySchema, HAServiceSchema } from './entities';

export const FullSyncDataSchema = z.object({
  areas: z.array(HAAreaSchema),
  devices: z.array(HADeviceSchema),
  entities: z.array(HAEntitySchema),
  services: z.array(HAServiceSchema),
  syncedAt: z.string().datetime(),
  haVersion: z.string(),
});

export const StateChangedEventSchema = z.object({
  entityId: z.string(),
  oldState: z.object({
    state: z.string(),
    attributes: z.record(z.unknown()),
    lastChanged: z.string(),
    lastUpdated: z.string(),
  }).nullable(),
  newState: z.object({
    state: z.string(),
    attributes: z.record(z.unknown()),
    lastChanged: z.string(),
    lastUpdated: z.string(),
  }),
  timestamp: z.string().datetime(),
});

export const StateBatchSchema = z.object({
  events: z.array(StateChangedEventSchema),
  batchId: z.string(),
  batchedAt: z.string().datetime(),
  isOverflow: z.boolean().default(false),
});

export const SyncStatusSchema = z.object({
  lastFullSync: z.string().datetime().nullable(),
  lastEventReceived: z.string().datetime().nullable(),
  entityCount: z.number(),
  deviceCount: z.number(),
  areaCount: z.number(),
  pendingEvents: z.number(),
});

export type FullSyncData = z.infer<typeof FullSyncDataSchema>;
export type StateChangedEvent = z.infer<typeof StateChangedEventSchema>;
export type StateBatch = z.infer<typeof StateBatchSchema>;
export type SyncStatus = z.infer<typeof SyncStatusSchema>;
