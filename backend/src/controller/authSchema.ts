import z from "zod";

export const loginSchema = z.object({
  body: z
    .object({
      email: z.email("Please enter a valid email address!"),
      password: z.string().min(8, { message: "The Length of password should be atleast 8 characters!" }),
    })
    .strict(),
});

export const registerSchema = z.object({
  body: z
    .object({
      fullName: z.string().min(1, { message: "Please enter your full name!" }),
      email: z.email("Please enter your correct email address!"),
      password: z.string().min(8, { message: "Please enter password of length 8 or more!" }),
      confirmPassword: z.string().min(8, { message: "Please enter password of length 8 or more!" }),
    })
    .strict(),
});
