import { z } from 'zod';
import { COMMAND_STATUS } from './constants';

export const HACallServicePayloadSchema = z.object({
  domain: z.string(),
  service: z.string(),
  serviceData: z.record(z.unknown()).optional(),
  target: z.object({
    entityId: z.union([z.string(), z.array(z.string())]).optional(),
    deviceId: z.union([z.string(), z.array(z.string())]).optional(),
    areaId: z.union([z.string(), z.array(z.string())]).optional(),
  }).optional(),
});

export const HAFullResyncPayloadSchema = z.object({
  reason: z.string().optional(),
});

export const HARefreshEntityPayloadSchema = z.object({
  entityId: z.string(),
});

export const CommandPayloadSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('ha_call_service'),
    payload: HACallServicePayloadSchema,
  }),
  z.object({
    type: z.literal('ha_full_resync'),
    payload: HAFullResyncPayloadSchema.optional(),
  }),
  z.object({
    type: z.literal('ha_refresh_entity'),
    payload: HARefreshEntityPayloadSchema,
  }),
]);

export const CommandEnvelopeSchema = z.object({
  cmdId: z.string().uuid(),
  tenantId: z.string(),
  issuedAt: z.string().datetime(),
  type: z.enum(['ha_call_service', 'ha_full_resync', 'ha_refresh_entity']),
  payload: z.record(z.unknown()),
  requiresAck: z.boolean().default(true),
  ttlMs: z.number().optional(),
  automationId: z.number().optional(),
});

export const CommandAckSchema = z.object({
  cmdId: z.string().uuid(),
  status: z.literal('acknowledged'),
  receivedAt: z.string().datetime(),
});

export const CommandResultSchema = z.object({
  cmdId: z.string().uuid(),
  status: z.enum(['completed', 'failed', 'expired']),
  completedAt: z.string().datetime(),
  result: z.object({
    changedEntities: z.array(z.string()).optional(),
    haResponse: z.record(z.unknown()).optional(),
  }).optional(),
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.record(z.unknown()).optional(),
  }).optional(),
});

export type HACallServicePayload = z.infer<typeof HACallServicePayloadSchema>;
export type HAFullResyncPayload = z.infer<typeof HAFullResyncPayloadSchema>;
export type HARefreshEntityPayload = z.infer<typeof HARefreshEntityPayloadSchema>;
export type CommandPayload = z.infer<typeof CommandPayloadSchema>;
export type CommandEnvelope = z.infer<typeof CommandEnvelopeSchema>;
export type CommandAck = z.infer<typeof CommandAckSchema>;
export type CommandResult = z.infer<typeof CommandResultSchema>;
