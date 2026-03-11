import { z } from 'zod';

export const HAAreaSchema = z.object({
  id: z.string(),
  name: z.string(),
  picture: z.string().optional(),
});

export const HADeviceSchema = z.object({
  id: z.string(),
  name: z.string().nullable(),
  manufacturer: z.string().nullable(),
  model: z.string().nullable(),
  areaId: z.string().nullable(),
  identifiers: z.array(z.array(z.string())).optional(),
  swVersion: z.string().nullable().optional(),
  hwVersion: z.string().nullable().optional(),
  configurationUrl: z.string().nullable().optional(),
});

export const HAEntitySchema = z.object({
  entityId: z.string(),
  domain: z.string(),
  friendlyName: z.string().nullable(),
  deviceId: z.string().nullable(),
  areaId: z.string().nullable(),
  state: z.string(),
  attributes: z.record(z.unknown()),
  lastChanged: z.string(),
  lastUpdated: z.string(),
});

export const HAServiceFieldSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  required: z.boolean().optional(),
  example: z.unknown().optional(),
  selector: z.record(z.unknown()).optional(),
});

export const HAServiceSchema = z.object({
  domain: z.string(),
  services: z.record(z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    fields: z.record(HAServiceFieldSchema).optional(),
    target: z.object({
      entity: z.array(z.object({
        domain: z.string().optional(),
      })).optional(),
      device: z.array(z.unknown()).optional(),
      area: z.array(z.unknown()).optional(),
    }).optional(),
  })),
});

export const ImportedEntitySchema = z.object({
  entityId: z.string(),
  visible: z.boolean().default(false),
  controllable: z.boolean().default(false),
  automatable: z.boolean().default(false),
  riskCategory: z.enum(['normal', 'high']).default('normal'),
});

export const ImportedDeviceSchema = z.object({
  deviceId: z.string(),
  visible: z.boolean().default(false),
  controllable: z.boolean().default(false),
  automatable: z.boolean().default(false),
});

export type HAArea = z.infer<typeof HAAreaSchema>;
export type HADevice = z.infer<typeof HADeviceSchema>;
export type HAEntity = z.infer<typeof HAEntitySchema>;
export type HAService = z.infer<typeof HAServiceSchema>;
export type ImportedEntity = z.infer<typeof ImportedEntitySchema>;
export type ImportedDevice = z.infer<typeof ImportedDeviceSchema>;
