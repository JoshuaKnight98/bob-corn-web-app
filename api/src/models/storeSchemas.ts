import z from "zod";

export const buyCornSchema = z.object({
    clientId: z.number().min(1)
});