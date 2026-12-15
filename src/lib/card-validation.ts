import { z } from "zod";
import { slugSchema } from "./validation";

const reference = z.string().trim().min(3).max(191);
export const cardOperationSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("prepare"), requestId: z.uuid(), reference, normalConfirmed: z.literal(true) }).strict(),
  z.object({ action: z.literal("complete"), requestId: z.uuid(), upgradeId: z.uuid(), premiumTested: z.literal(true), normalDisposition: z.enum(["keep", "recycle"]).default("recycle"), normalReturned: z.boolean().optional(), normalKept: z.boolean().optional() }).strict(),
  z.object({ action: z.literal("restore"), requestId: z.uuid(), upgradeId: z.uuid(), normalKept: z.literal(true) }).strict(),
  z.object({ action: z.literal("assign"), requestId: z.uuid(), slug: slugSchema, reference, nfcRewritten: z.literal(true) }).strict(),
]).superRefine((input, context) => {
  if (input.action !== "complete") return;
  if (input.normalDisposition === "recycle" && (input.normalReturned !== true || input.normalKept === true)) context.addIssue({ code: "custom", path: ["normalReturned"], message: "Confirma la recuperación física de la tarjeta normal." });
  if (input.normalDisposition === "keep" && (input.normalKept !== true || input.normalReturned === true)) context.addIssue({ code: "custom", path: ["normalKept"], message: "Confirma que el conductor conserva ambas tarjetas." });
});
export type CardOperation = z.infer<typeof cardOperationSchema>;
