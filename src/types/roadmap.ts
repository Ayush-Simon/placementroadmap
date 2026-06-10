import { z } from "zod";

export const RoadmapStepSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  order: z.number().int().positive(),
  techStack: z.array(z.string()).default([]),
  resources: z.array(z.object({
    title: z.string(),
    url: z.string().url(),
    type: z.enum(["free", "paid"]),
  })).default([]),
});

export const RoadmapResponseSchema = z.array(RoadmapStepSchema);

export type RoadmapStep = z.infer<typeof RoadmapStepSchema>;
