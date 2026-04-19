import z from "zod";

export const todoSchema = z.object({
  body: z
    .object({
      title: z.string().min(1, { message: "Please enter valid title!" }),
      description: z.string().min(1, { message: "Please enter valid description!" }),
    })
    .strict(),
});
