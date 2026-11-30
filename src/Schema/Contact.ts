import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  company: z.string().optional(),
  message: z.string().trim().min(1, "Tell me about your project."),
});

export type Contact = z.infer<typeof contactSchema>;
