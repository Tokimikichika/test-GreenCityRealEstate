import { z } from 'zod';

export const ThreatLevelSchema = z.enum(['Low', 'Medium', 'High', 'Critical']);
export type ThreatLevel = z.infer<typeof ThreatLevelSchema>;

export const YokaiStatusSchema = z.enum(['Active', 'Captured']);
export type YokaiStatus = z.infer<typeof YokaiStatusSchema>;

export const YokaiSchema = z.object({
  id: z.string(),
  name: z.string(),
  threatLevel: ThreatLevelSchema,
  location: z.string(),
  status: YokaiStatusSchema,
});

export type Yokai = z.infer<typeof YokaiSchema>;

export const CaptureYokaiResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});

export type CaptureYokaiResponse = z.infer<typeof CaptureYokaiResponseSchema>;

